"use strict";

const selectorIdioma = document.querySelector(".idioma");
const botonIdioma = selectorIdioma.querySelector("summary");
const enlaceIdioma = selectorIdioma.querySelector("a");
const destinoIdioma = new URL(enlaceIdioma.href);
if (destinoIdioma.protocol === "file:") destinoIdioma.pathname += "index.html";

function actualizarDestinoIdioma() {
  destinoIdioma.hash=location.hash;
  for(const clave of ["ronda","ventas","lote","reintento"])destinoIdioma.searchParams.delete(clave);
  const opcion=document.getElementById("demo")?.dataset.opcion;
  if(location.hash==="#proyecto/inference-lab" && opcion==="1"){
    destinoIdioma.searchParams.set("ronda","1");
  }
  if(location.hash==="#proyecto/orderlens"){
    const lote=document.getElementById("conexion");
    if(opcion==="1")destinoIdioma.searchParams.set("ventas","1");
    if(lote?.open)destinoIdioma.searchParams.set("lote","1");
    if(lote?.dataset.opcion==="1")destinoIdioma.searchParams.set("reintento","1");
  }
  enlaceIdioma.href=destinoIdioma.href;
}

function actualizarIdioma() {
  actualizarDestinoIdioma();
  selectorIdioma.open=false;
}

function cerrarIdioma() {
  selectorIdioma.open = false;
  botonIdioma.focus({ preventScroll: true });
}

selectorIdioma.querySelector("button").addEventListener("click", cerrarIdioma);
selectorIdioma.addEventListener("keydown", event => {
  if (event.key === "Escape" && selectorIdioma.open) {
    event.preventDefault();
    cerrarIdioma();
  }
});

function cerrarSiFuera(event) {
  if (selectorIdioma.open && !selectorIdioma.contains(event.target)) {
    selectorIdioma.open = false;
  }
}

document.addEventListener("click", cerrarSiFuera);
document.addEventListener("focusin", cerrarSiFuera);
document.addEventListener("click", actualizarDestinoIdioma);
document.addEventListener("toggle", actualizarDestinoIdioma, true);
window.addEventListener("hashchange", actualizarIdioma);
window.addEventListener("pageshow", actualizarIdioma);
actualizarIdioma();
