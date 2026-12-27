"use strict";
// Cada entrada del historial conserva solo decisiones públicas de la demostración.
const recorrido=(()=>{
  const es=document.documentElement.lang==="es";
  const rutaActual=()=>location.hash.slice(1)||"inicio";
  const principales=["inicio","perfil","proyectos"];
  const consultas=new URLSearchParams(location.search);
  const origen=consultas.get("desde");
  const inicial=rutaActual();
  let padre="proyectos", activa="", anterior="", restaurar=null;
  const posiciones=new Map();
  function guardar(){
    if(!activa || activa!==rutaActual())return;
    const demo=document.getElementById("demo"), lote=document.getElementById("conexion");
    const datos={ruta:activa,padre,y:scrollY};
    if(demo){
      datos.ronda=datos.ventas=demo.dataset.opcion==="1";
      datos.lote=!!lote?.open;
      datos.reintento=lote?.dataset.opcion==="1";
    }
    const panel=document.getElementById("af-panel");
    if(panel)datos.detalles=!panel.hidden;
    if(principales.includes(activa)||demo){
      datos.abiertos=Array.from(document.querySelectorAll("#interior details"),(d,i)=>d.open?i:-1).filter(i=>i>=0);
      posiciones.set(activa,datos);
    }
    history.replaceState({...history.state,lectura:datos},"");
  }
  document.addEventListener("click",guardar);
  document.addEventListener("toggle",guardar,true);
  let espera;
  addEventListener("scroll",()=>{
    clearTimeout(espera);
    espera=setTimeout(guardar,120);
  },{passive:true});
  function preparar(ruta,previa){
    anterior=previa;
    activa="";
    restaurar=history.state?.lectura;
    if(restaurar?.ruta!==ruta)restaurar=null;
    if(restaurar)padre=restaurar.padre;
    else if(principales.includes(previa))padre=previa;
    else if(!previa&&principales.includes(origen))padre=origen;
    else if(!ruta.startsWith("proyecto/alfred")||!previa.startsWith("proyecto/alfred"))padre="proyectos";
    if(!restaurar&&principales.includes(ruta)&&previa.startsWith("proyecto/"))restaurar=posiciones.get(ruta);
    const contacto=document.querySelector("header .contacto");
    if(ruta==="contacto")contacto.setAttribute("aria-current","page");
    else contacto.removeAttribute("aria-current");
  }
  function opcion(k){
    return restaurar?.[k]??(rutaActual()===inicial&&consultas.get(k)==="1");
  }
  function accesoEstudio(){
    const a=document.querySelector('#interior a[href*="lab/comparar.html"][href$="#nuevo"],#interior a[href*="lab/comparar.html"][href$="#retomar"]');
    if(!a)return;
    let pendiente=false;
    try{pendiente=!!sessionStorage.getItem("inference-lab.regreso.1")}catch{}
    a.hash=pendiente?"retomar":"nuevo";
    a.textContent=pendiente?(es?"Retomar estudio →":"Resume study →"):(es?"Crear estudio →":"Create a study →");
  }
  window.addEventListener("pageshow",accesoEstudio);
  function mostrar(ruta){
    if(ruta==="proyecto/inference-lab")accesoEstudio();
    const ficha=ruta==="proyecto/alfred";
    const general=ficha&&/^proyecto\/alfred\/(aviso|presupuestos)/.test(anterior);
    const mapa=/^proyecto\/alfred\/[^/]+\/[^/]+$/.test(ruta)&&document.getElementById("af-mapa");
    if(restaurar?.abiertos)document.querySelectorAll("#interior details").forEach((d,i)=>d.open=restaurar.abiertos.includes(i));
    if(restaurar?.detalles&&document.getElementById("af-panel")?.hidden)document.getElementById("af-detalles").click();
    if(general){
      const boton=document.getElementById(anterior.includes("/aviso")?"af-atajo":"af-ofertas");
      document.querySelector(".af-pruebas")?.scrollIntoView({block:"start"});
      boton?.focus({preventScroll:true});
    }else if(mapa&&/^proyecto\/alfred\/(aviso|presupuestos)/.test(anterior)){
      mapa.scrollIntoView({block:"start"});
      mapa.querySelector("[data-pieza][aria-pressed=true]")?.focus({preventScroll:true});
    }else if(restaurar){
      window.scrollTo(0,restaurar.y);
      if(principales.includes(ruta)){
        const prefijo=anterior.split("/").slice(0,2).join("/");
        const contenedor=document.getElementById(ruta==="inicio"?"inicio":"interior");
        [...contenedor.querySelectorAll("a")].find(a=>a.hash.startsWith("#"+prefijo))?.focus({preventScroll:true});
      }
    }else if(!anterior&&ruta==="proyecto/inference-lab"&&consultas.get("volver")==="casos"){
      const casos=document.querySelector("#interior details:has(a[href*='lab-1'])");
      if(casos){casos.open=true;casos.querySelector("summary").focus()}
    }else if(!anterior&&ruta==="proyecto/inference-lab"&&consultas.get("volver")==="detalle"){
      document.getElementById("detalle")?.focus();
    }
    activa=ruta;
    guardar();
  }
  function vuelta(){
    return volver(padre,({perfil:es?"Volver al perfil":"Back to profile",inicio:es?"Volver al inicio":"Back home",proyectos:es?"Todos los proyectos":"All projects"})[padre]);
  }
  return {preparar,mostrar,opcion,vuelta,get padre(){return padre}};
})();
function vueltaFicha(){return recorrido.vuelta()}
