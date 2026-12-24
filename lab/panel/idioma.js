"use strict";
// Las vistas con formularios cambian de idioma sin volver a cargar el estudio.
window.idiomaLab=(()=>{
  const archivo=location.pathname.split("/").pop()||"index.html";
  const parejas={"index.html":"en.html","en.html":"index.html",
    "parse-or-pause.html":"parse-or-pause-en.html","parse-or-pause-en.html":"parse-or-pause.html"};
  const parametros=new URLSearchParams(location.search);
  let ingles=parejas[archivo]?document.documentElement.lang==="en":parametros.get("lang")==="en";
  const palabras=new Map(), patrones=[], originales=new WeakMap();
  function registrar(mapa,reglas=[]){
    for(const [k,v] of Object.entries(mapa)) palabras.set(normalizar(k),v);
    patrones.push(...reglas);
  }
  function normalizar(s){return s.trim().replace(/\s+/g," ")}
  function traducir(s){
    if(!ingles||!s)return s;
    const es=normalizar(s);
    if(!es)return s;
    let en=palabras.get(es);
    if(!en)for(const [re,sustituto] of patrones){
      re.lastIndex=0;
      if(re.test(es)){en=es.replace(re,sustituto);if(en!==es)break}
    }
    return en&&en!==es?s.replace(s.trim(),()=>en):s;
  }
  registrar({"Activar movimiento":"Enable motion","Pausar movimiento":"Pause motion",
    "← Mi estudio":"← My study","← Portada":"← Lab home","← Inicio":"← Home",
    "← Inicio de Inference Lab":"← Inference Lab home",
    "Índice de resultados ↗":"Results index ↗",
    "Volver al paso 1 · Comparar respuestas →":"Back to step 1 · Compare answers →",
    "Volver al paso 3 · Facturación →":"Back to step 3 · Billing →",
    "Volver al método":"Back to the method","Cerrar":"Close","Otro":"Other"});
  function localizar(url){
    const nombre=url.pathname.split("/").pop();
    if(/^lab-[14](?:-en)?\.html$/.test(nombre)){
      url.pathname=url.pathname.slice(0,-nombre.length)+nombre.replace(/(?:-en)?\.html$/,ingles?"-en.html":".html");
      return url;
    }
    if(!/^(index|en|parse-or-pause(?:-en)?|comparar|explorar|informe-(ronda|regresion|auditoria))\.html$/.test(nombre))return url;
    if(parejas[nombre]){
      const esIngles=nombre==="en.html"||nombre==="parse-or-pause-en.html";
      if(esIngles!==ingles)url.pathname=url.pathname.slice(0,-nombre.length)+parejas[nombre];
      url.searchParams.delete("lang");
    }else if(ingles)url.searchParams.set("lang","en");
    else url.searchParams.delete("lang");
    url.searchParams.set("v","bi1");
    return url;
  }
  // Conservar exactamente el texto fuente incluso si el visitante cambia varias veces.
  function convertir(nodo,campo){
    const valor=campo?nodo.getAttribute(campo):nodo.data;
    let datos=originales.get(nodo);
    const guardado=datos?.get(campo);
    const fuente=guardado?.salida===valor?guardado.fuente:valor;
    const desglose=!campo&&nodo.parentElement.matches("#allValues p,#evidence samp,#comparison pre,#rawAnswers samp");
    const salida=desglose?fuente.split("\n").map(linea=>{
      const i=linea.indexOf(" · ");
      return i<0?traducir(linea):traducir(linea.slice(0,i))+linea.slice(i);
    }).join("\n"):traducir(fuente);
    if(valor===salida)return;
    if(!datos){datos=new Map();originales.set(nodo,datos)}
    datos.set(campo,{fuente,salida});
    if(campo)nodo.setAttribute(campo,salida);
    else{
      const padre=nodo.parentElement;
      if(padre.tagName==="OPTION"&&!padre.hasAttribute("value"))padre.value=padre.value;
      nodo.data=salida;
    }
  }
  const atributos=["aria-label","aria-description","title","placeholder","alt","data-label"];
  const omitir="script,style,textarea,code,pre,samp,#mensajePedido,#enunciadoSQL,#originalSQL,#casoPedido,#prompt,.lab-bar,[translate=no]";
  function traducirNodo(n){
    if(n.nodeType===3){
      const p=n.parentElement;
      if(p&&(!p.closest(omitir)||p.matches("#evidence samp,#comparison pre,#answers samp,#rawAnswers samp")||
        p.id==="json"&&(originales.has(n)||n.data.trim()==="Completa las sumas con números enteros.")))convertir(n,"");
    }else if(n.nodeType===1&&!n.closest(".lab-bar,[translate=no]")){
      for(const atributo of atributos)if(n.hasAttribute(atributo))convertir(n,atributo);
      if(n.matches('input[type="submit"][value],input[type="button"][value]'))convertir(n,"value");
    }
  }
  function recorrer(n){
    traducirNodo(n);
    if(n.nodeType!==1)return;
    const iter=document.createTreeWalker(n,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
    while(iter.nextNode())traducirNodo(iter.currentNode);
  }
  const observar=new MutationObserver(cambios=>{
    observar.disconnect();
    for(const c of cambios){
      if(c.type==="childList"){for(const n of c.addedNodes)if(n.isConnected)recorrer(n)}
      else traducirNodo(c.target);
    }
    vigilar();
  });
  function vigilar(){
    if(ingles&&!parejas[archivo])observar.observe(document.documentElement,{
      subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:atributos});
  }
  function barra(conVolver){
    const div=document.createElement("div");
    div.className="lab-bar";
    div.innerHTML=(conVolver?'<a class="lab-portfolio">← Portfolio</a>':'')+
      '<details class="idioma"><summary></summary><div class="opciones-idioma">'+
      '<button type="button" lang="es">Español</button><button type="button" lang="en">English</button></div></details>';
    const lista=div.querySelector("details"), boton=div.querySelector("summary");
    const cerrar=()=>{lista.open=false;boton.focus({preventScroll:true})};
    for(const opcion of div.querySelectorAll("button"))opcion.onclick=()=>{
      cerrar();
      if(opcion.lang!==document.documentElement.lang)cambiar();
    };
    lista.addEventListener("keydown",ev=>{
      if(ev.key==="Escape"&&lista.open){ev.preventDefault();ev.stopPropagation();cerrar()}
    });
    function fuera(ev){if(!lista.contains(ev.target))lista.open=false}
    document.addEventListener("click",fuera);
    document.addEventListener("focusin",fuera);
    window.addEventListener("hashchange",()=>lista.open=false);
    return div;
  }
  function actualizar(){
    const lang=ingles?"en":"es";
    document.documentElement.lang=lang;
    for(const div of document.querySelectorAll(".lab-bar")){
      const volver=div.querySelector(".lab-portfolio");
      if(volver){
        volver.textContent=ingles?"← Project overview":"← Ficha del proyecto";
        volver.href=(ingles?"../en/":"../")+"index.html?v=lab-i18n-1#proyecto/inference-lab";
      }
      div.querySelector("summary").textContent=ingles?"Select language":"Seleccionar idioma";
      for(const b of div.querySelectorAll("button")){
        if(b.lang===lang)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current");
      }
    }
    for(const a of document.links){
      if(a.closest(".lab-bar")||a.getAttribute("href").startsWith("#"))continue;
      const url=new URL(a.href);
      if(new URL(".",url).href===new URL(".",location.href).href)a.href=localizar(url).href;
    }
    if(!parejas[archivo]){
      observar.disconnect();
      recorrer(document.documentElement);
      vigilar();
    }
  }
  function cambiar(){
    ingles=!ingles;
    const url=localizar(new URL(location.href));
    if(parejas[archivo]){
      // Solo viajan selecciones públicas de la demo, nunca campos de estudio.
      const seleccion=(selector,atributo)=>document.querySelector(selector+'[aria-pressed="true"]')?.dataset[atributo];
      const datos=archivo.startsWith("parse-")?
        {caso:seleccion("#cases button","id"),sistema:seleccion("#options button","key"),accion:seleccion("#choice button","action")}:
        {vuelta:document.getElementById("roundToggle").dataset.segunda==="true"?"2":null,
         factura:document.getElementById("billToggle").dataset.simular==="true"?"5":null,
         pedido:seleccion("[data-choice]","choice"),
         servicios:[...document.querySelectorAll('[data-app][aria-pressed="true"]')].map(b=>b.dataset.app).join(",")};
      for(const [k,v] of Object.entries(datos))if(v)url.searchParams.set(k,v);else url.searchParams.delete(k);
      location.assign(url.href);
    }else{
      try{history.replaceState(history.state,"",url.href)}catch{/* file: puede restringir cambios de consulta */}
      actualizar();
    }
  }
  function iniciar(){
    document.body.prepend(barra(true));
    for(const n of document.querySelectorAll("#mensajePedido,#enunciadoSQL,#prompt,#prompt13,#diffPrompt,#sampleX,#sampleY,#casoPedido"))n.lang="es";
    for(const dialog of document.querySelectorAll("dialog"))dialog.prepend(barra(false));
    if(parejas[archivo]){
      const restaurar=(clave,atributo)=>{
        const id=parametros.get(clave);
        if(id)[...document.querySelectorAll("button")].find(b=>b.dataset[atributo]===id)?.click();
      };
      if(archivo.startsWith("parse-")){
        restaurar("sistema","key");restaurar("caso","id");restaurar("accion","action");
      }else{
        restaurar("pedido","choice");
        if(parametros.get("factura")==="5")document.getElementById("billToggle").click();
      }
    }
    actualizar();
  }
  document.addEventListener("DOMContentLoaded",iniciar);
  return {registrar,localizar,traducir};
})();
