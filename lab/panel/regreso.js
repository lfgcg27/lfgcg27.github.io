"use strict";
// Puente de un solo uso entre páginas del mismo sitio. La URL nunca lleva respuestas.
const regresoEstudio=(()=>{
  const clave="inference-lab.regreso.1";
  const rutas=["nuevo","servicios","historial","resumen","inicio","pedidos","sql","resultados","diferencias","omisiones","metodo"];
  const texto=(es,en)=>document.documentElement.lang==="en"?en:es;
  let saliendo=false, permiso=false, pendiente=null;
  const controles=f=>[...f.querySelectorAll("input[name]:not([type=file]),textarea[name],select[name]")];
  const leer=f=>Object.fromEntries(controles(f).map(c=>[c.name,c.value]));
  const escribir=(f,campos)=>{
    for(const c of controles(f))if(typeof campos[c.name]==="string")c.value=campos[c.name];
  };
  function hayBorradores(){
    return Object.keys(porRestaurar).length>0||
      [...document.querySelectorAll("#formPedidos textarea,#formSQL textarea")].some(t=>t.value.trim());
  }
  function capturar(){
    const filas=[...$("entries").children].map(f=>({
      campos:leer(f),registro:f.registro,inicial:f.manualInicial,
      abiertos:[...f.querySelectorAll("details")].map(d=>d.open)
    }));
    const modulos={...porRestaurar};
    for(const id of ["Pedidos","SQL"]){
      if(modulos[id])continue;
      const form=$("form"+id),campos=leer(form);
      if(campos.modelo||campos.esfuerzo||campos.chat!=="ChatGPT"||
          [...form.querySelectorAll("textarea")].some(t=>t.value)){
        modulos[id]={campos,abierto:$("nuevaPrueba"+id).open};
      }
    }
    const historial=cuaderno.sesion();
    const propio=Object.keys(modulos).length>0||
      [...$("entries").children].some(f=>f.registro||f.querySelector(".model").value==="manual"||sinEvaluar(f))||
      historial.entradas.some(({doc,archivo,borradores})=>archivo||borradores&&Object.keys(borradores).length||
        [doc.general||doc,doc.pedidos,doc.sql].some(b=>b?.series?.some(s=>!s.archivo)));
    if(!propio&&!documento&&!historial.entradas.length&&!$("protocol").open){
      const originales=avanzada.seleccionInicial();
      if(filas.length===originales.length&&filas.every(({campos:c},i)=>
        modelos[c.configuracion]?.[c.nivel]?.carpeta===originales[i]))return null;
    }
    return {filas,modulos,historial,propio,activo:documento?.sha256,ruta:location.hash.slice(1),
      preguntaElegida,filtroActual,filtroPar,par,area:$("skill").value,protocolo:$("protocol").open,
      servicios:menuLab.leer(),metodo:$("metodoEstudio").open};
  }
  function salir(evento){
    const a=evento.target.closest("a[href]");
    if(!a||a.hasAttribute("download")||a.target||evento.defaultPrevented||evento.button!==0||
        evento.ctrlKey||evento.metaKey||evento.shiftKey||evento.altKey)return;
    const url=new URL(a.href);
    if(url.origin!==location.origin||url.pathname===location.pathname||!url.pathname.endsWith(".html"))return;
    if($("entries").querySelector("[aria-busy]")||$("importLog").disabled||
        document.querySelector("form button[type=submit]:disabled")){
      evento.preventDefault();
      alert(texto("Espera a que termine la operación antes de salir.","Wait for the current operation to finish before leaving."));
      return;
    }
    const datos=capturar();
    if(!datos)return;
    if(datos.propio&&!permiso){
      permiso=confirm(texto(
        "¿Conservar temporalmente las respuestas y los borradores en esta pestaña para poder volver? No se enviarán a ningún servidor. Si cancelas, seguirás aquí.",
        "Keep answers and drafts temporarily in this tab so you can return? Nothing will be sent to a server. Cancel to stay here."));
      if(!permiso){evento.preventDefault();return}
    }
    try{
      pendiente=JSON.stringify({...datos,permiso});
      sessionStorage.setItem(clave,pendiente);
    }catch{
      pendiente=null;
      if(!confirm(texto(
        "No hay espacio o el navegador impide conservar el estudio. Si sales, puedes perderlo. Cancela para seguir aquí y descargarlo. ¿Salir de todos modos?",
        "Storage is full or unavailable. Leaving may lose your work. Cancel to stay and download your study. Leave anyway?"))){
        evento.preventDefault();return;
      }
    }
    saliendo=true;
  }
  function recuperarFila({registro,campos:c,inicial,abiertos}){
    if(registro)leerSerie(registro,ids,["X","Y"]);
    const f=agregar(registro||{});
    const modelo=f.querySelector(".model");
    modelo.value=c.configuracion;
    if(!modelo.value)throw new Error("Modelo no disponible");
    modelo.onchange();
    escribir(f,c);
    f.manualInicial=inicial;
    f.querySelectorAll("details").forEach((d,i)=>d.open=!!abiertos[i]);
    comprobarPartes(f);
  }
  async function recuperar(datos){
    const estudioActivo=await cuaderno.recuperar(datos.historial,datos.activo);
    if(estudioActivo){
      documento=estudioActivo.salida;
      informe=estudioActivo.resultado;
      portada();
    }
    $("entries").replaceChildren();
    datos.filas.forEach(recuperarFila);
    numerar();
    permiso=datos.permiso===true;
    if(datos.servicios.length&&!location.search.includes("servicios=")&&location.hash!=="#servicios"){
      menuLab.elegir(datos.servicios);
    }
    porRestaurar=datos.modulos;
    $("protocol").open=!!datos.protocolo;
    $("metodoEstudio").open=!!datos.metodo;
    $("skill").value=datos.area;
    preguntaElegida=datos.preguntaElegida;
    filtroActual=datos.filtroActual;
    filtroPar=datos.filtroPar;
    par=datos.par;
    if(!location.hash||location.hash==="#retomar"){
      const ruta=rutas.includes(datos.ruta)?datos.ruta:documento?"resumen":"nuevo";
      history.replaceState(history.state,"","#"+ruta);
    }
  }
  async function iniciar(){
    document.addEventListener("click",salir);
    window.addEventListener("pageshow",e=>{
      if(!e.persisted)return;
      saliendo=false;
      try{
        const copia=sessionStorage.getItem(clave);
        if(copia&&copia!==pendiente){saliendo=true;location.reload();return}
        if(copia)sessionStorage.removeItem(clave);
      }catch{}
      pendiente=null;
    });
    let copia;
    try{copia=sessionStorage.getItem(clave)}catch{}
    if(!copia)return;
    $("main").inert=true;
    try{
      await recuperar(JSON.parse(copia));
      sessionStorage.removeItem(clave);
    }catch{
      try{sessionStorage.removeItem(clave)}catch{}
      $("error13").textContent=texto("No se pudo recuperar el estudio temporal. Puedes abrir el archivo descargado.",
        "The temporary study could not be restored. You can open a downloaded copy.");
    }finally{$("main").inert=false}
  }
  return {iniciar,hayBorradores,saliendo:()=>saliendo};
})();
