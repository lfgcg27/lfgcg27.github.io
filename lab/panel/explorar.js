"use strict";
window.addEventListener("DOMContentLoaded",()=>{
 const {origen,params,guardar,volver}=recorrido;
 const inicial=location.hash.slice(1);
 const series=Object.values(reto.modelos);
 const total=(s,n)=>Object.keys(reto.preguntas).length-s[n].errores.length;
 $("gains").textContent=series.filter(s=>total(s,"Alto")>total(s,"Medio")).length+" de "+series.length+" modelos";

 const vueltas=[reto.modelos["GPT-6.2 Sol"],reto.repeticion_sol];
 const claves=Object.keys(reto.preguntas);
 const notas={
   X01:"El último número cuenta los grupos con la carga máxima. Medio obtuvo 30 y alto acertó los 31.",
   X03:"La caché registra cuatro aciertos. Medio contó cinco. Los demás valores coinciden.",
   Y01:"Hay 66 grupos válidos y 35 alcanzan la carga máxima. Medio se quedó a uno en ambos recuentos.",
   Y08:"El tercer total suma 10 + 10 + 14 + 7. Alto dio 41 y medio, 46."
 };
 function diferencia(serie,k){
   guardar("vuelta",serie===vueltas[1]?"2":null);
   guardar("pregunta",k);
   actualizarRetornos();
   const [,enunciado,ref]=reto.preguntas[k];
   $("diffTitle").textContent=tarea(k)[0];
   $("diffTask").textContent=tarea(k)[1];
   $("diffPrompt").textContent=enunciado;
   if(serie===vueltas[0]){
     $("pair").value=k;
     $("pair").dispatchEvent(new Event("change"));
     $("diffText").textContent=$("reason").textContent;
   }else $("diffText").textContent=notas[k];
   $("diffRows").replaceChildren();
   $("allValues").replaceChildren();
   const fallo=[serie.Medio,serie.Alto].find(s=>estado(s,k)!=="yes").respuestas[k];
   const indice=ref.findIndex((v,i)=>fallo[i]!==v);
   const etiqueta=document.createElement("b");
   etiqueta.textContent=tarea(k)[2][indice]+" · "+k;
   $("diffRows").append(etiqueta);
   for(const n of ["Solución","Medio","Alto"]){
     const s=serie[n];
     const row=document.createElement("div"),nombre=document.createElement("span"),valor=document.createElement("samp");
     nombre.textContent=n;
     if(s){
       const ok=estado(s,k)==="yes";
       row.className=ok?"right":"wrong";
       nombre.textContent+=ok?" · 1 punto":" · 0 puntos";
     }
     const valores=s?s.respuestas[k]:ref;
     valor.textContent=valores[indice];
     const titulo=document.createElement("strong"),detalle=document.createElement("p");
     titulo.textContent=n;
     detalle.textContent=leerRespuesta(k,valores);
     $("allValues").append(titulo,detalle);
     row.append(nombre,valor);
     $("diffRows").append(row);
   }
   for(const b of $("differences").children)b.setAttribute("aria-pressed",b.dataset.id===k);
   for(const m of $("traces").querySelectorAll("i"))m.classList.toggle("chosen",m.dataset.id===k);
 }
 function traza(serie,nivel){
   const s=serie[nivel];
   const fila=document.createElement("div");
   fila.className="trace";
   const etiqueta=document.createElement("div");
   etiqueta.className="level";
   etiqueta.textContent=nivel;
   fila.append(etiqueta);
   for(const letra of ["X","Y"]){
     const bloque=document.createElement("span");
     bloque.setAttribute("aria-hidden","true");
     for(const k of claves.filter(id=>id.startsWith(letra))){
       const marca=document.createElement("i");
       marca.dataset.id=k;
       const error=estado(s,k)!=="yes";
       marca.title=k+(error?" · Error":" · Acierto");
       if(error){marca.className="miss";marca.textContent="×"}
       bloque.append(marca);
     }
     fila.append(bloque);
   }
   const nota=document.createElement("strong");
   nota.textContent=total(serie,nivel)+" / "+claves.length;
   fila.append(nota);
   return fila;
 }
 function mostrar(i){
   const serie=vueltas[i];
   $("turnTitle").textContent=i===0?"La misma nota, distintos errores":"El empate no se repitió";
   $("firstTurn").setAttribute("aria-pressed",i===0);
   $("secondTurn").setAttribute("aria-pressed",i===1);
   $("traces").replaceChildren(traza(serie,"Medio"),traza(serie,"Alto"));
   $("turnSummary").textContent=i===0?
     "Empataron a 22. Acertaron 20 preguntas en común. En las otras cuatro, cada nivel acertó dos que el otro falló.":
     "Con las mismas preguntas, alto acertó las 24 y medio falló cuatro. Los errores de medio cambiaron respecto a la primera vuelta.";
   $("differences").replaceChildren();
   const cambios=claves.filter(k=>estado(serie.Medio,k)!==estado(serie.Alto,k));
   for(const k of cambios){
     const boton=document.createElement("button");
     boton.dataset.id=k;
     boton.textContent=tarea(k)[0]+(cambios.some(id=>id!==k&&id.slice(1)===k.slice(1))?(k[0]==="X"?" · 1":" · 2"):"");
     boton.onclick=()=>diferencia(serie,k);
     $("differences").append(boton);
   }
   diferencia(serie,cambios.includes(params.get("pregunta"))?params.get("pregunta"):i===0?"X12":cambios[0]);
 }
 $("firstTurn").onclick=()=>mostrar(0);
 $("secondTurn").onclick=()=>mostrar(1);
 const casos="← Volver a Casos";
 const resultados="← Volver a los resultados publicados";
 const rutas={
   modelos:["← Volver a la tabla","criterio"],
   empate:["← Volver a la comparación","criterio"],
   laboratorio:["← Volver al laboratorio SQL","regresion"]
 };
 let procedencia=Object.hasOwn(rutas,params.get("origen"))?params.get("origen"):null;
 let foco=null;
 function actualizarRetornos(){
   for(const a of document.querySelectorAll(".retorno")){
     const vista=a.closest("section").dataset.vista;
     const esMetodo=vista==="metodo";
     const esCaso=["empate","laboratorio"].includes(vista);
     let texto=esCaso?casos:resultados;
     let destino=menuLab.destino(esCaso?"index.html#menu":"index.html#resultados");
     a.hidden=false;
     if(origen==="estudio"&&vista==="laboratorio"){
       a.textContent="← Volver a mi estudio";
       a.href=menuLab.destino("comparar.html#sql");
       continue;
     }
     if(esMetodo&&procedencia){
       texto=rutas[procedencia][0];
       destino="#"+procedencia;
     }else if(vista===inicial&&origen==="demo"){
       const uno=vista==="empate";
       texto=uno?"← Continuar el paso 1":"← Continuar el paso 3";
       destino=volver(uno?"ejemplo":"factura");
     }else if(vista===inicial&&origen==="ficha"){
       a.hidden=true;
     }else if(esCaso&&vista===inicial&&!origen){
       texto="Ver la demo →";
       destino=menuLab.destino("index.html#ejemplo");
     }else if(vista==="modelos"&&inicial==="empate"){
       texto=rutas.empate[0];
       destino="#empate";
     }
     a.textContent=texto;
     a.href=destino;
   }
 }
 $("questions").addEventListener("click",e=>{foco=e.target.closest("button")});
 $("matrix").addEventListener("click",e=>{foco=e.target.closest("button")});
 $("question").addEventListener("close",()=>{
   if(location.hash==="#modelos"&&foco?.isConnected)foco.focus();
 });
 function navegar(evento){
   const vista=location.hash.slice(1);
   if(!Object.hasOwn(rutas,vista)&&vista!=="metodo"){
     location.replace(menuLab.destino("index.html#resultados"));
     return;
   }
   const anterior=evento?new URL(evento.oldURL).hash.slice(1):null;
   if(vista==="metodo"&&Object.hasOwn(rutas,anterior)){
     procedencia=anterior;
     for(const a of document.querySelectorAll('a[href*="informe-"]')){
       const url=new URL(a.href);
       url.searchParams.set("origen",procedencia);
       a.href=url.href;
     }
   }
   actualizarRetornos();
   const encabezado=document.querySelector('[data-vista="'+vista+'"] h1');
   document.title=encabezado.textContent+" · Inference Lab";
   let objetivo;
   if(vista==="metodo"&&procedencia)objetivo=$(rutas[procedencia][1]);
   if(anterior==="metodo"&&vista===procedencia){
     objetivo=vista==="modelos"?(foco?.isConnected?foco:$("matrix").querySelector('[aria-pressed="true"]')):
       vista==="empate"?$("differences").querySelector('[aria-pressed="true"]'):$("switch");
   }
   if(objetivo){
     objetivo.focus({preventScroll:true});
     objetivo.scrollIntoView({block:vista==="metodo"?"start":"center"});
   }
 }
 if(params.get("factura")==="5")diagrama(true);
 $("switch").addEventListener("click",()=>{
   guardar("factura",params.get("factura")==="5"?null:"5");
   actualizarRetornos();
 });
 mostrar(params.get("vuelta")==="2"?1:0);
 window.addEventListener("hashchange",navegar);
 navegar();
});
