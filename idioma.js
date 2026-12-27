"use strict";

const enlaceIdioma = document.querySelector(".idioma a");
const destinoIdioma = new URL(enlaceIdioma.href);
if (destinoIdioma.protocol === "file:") destinoIdioma.pathname += "index.html";

function actualizarIdioma() {
  destinoIdioma.hash=location.hash;
  destinoIdioma.searchParams.delete("desde");
  if(location.hash.startsWith("#proyecto/"))destinoIdioma.searchParams.set("desde",recorrido.padre);
  for(const clave of ["ronda","ventas","lote","reintento","pedido","factura"])destinoIdioma.searchParams.delete(clave);
  const opcion=document.getElementById("demo")?.dataset.opcion;
  if(location.hash==="#proyecto/inference-lab" && opcion==="1"){
    destinoIdioma.searchParams.set("ronda","1");
  }
  if(location.hash==="#proyecto/inference-lab"){
    for(const [k,v] of new URLSearchParams(recorrido.pasosLab()))destinoIdioma.searchParams.set(k,v);
  }
  if(location.hash==="#proyecto/orderlens"){
    const lote=document.getElementById("conexion");
    if(opcion==="1")destinoIdioma.searchParams.set("ventas","1");
    if(lote?.open)destinoIdioma.searchParams.set("lote","1");
    if(lote?.dataset.opcion==="1")destinoIdioma.searchParams.set("reintento","1");
  }
  enlaceIdioma.href=destinoIdioma.href;
}

document.addEventListener("click", actualizarIdioma);
document.addEventListener("toggle", actualizarIdioma, true);
window.addEventListener("hashchange", actualizarIdioma);
window.addEventListener("pageshow", actualizarIdioma);
actualizarIdioma();
