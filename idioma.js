"use strict";

const selectorIdioma = document.querySelector(".idioma");
const botonIdioma = selectorIdioma.querySelector("summary");
const enlaceIdioma = selectorIdioma.querySelector("a");
const destinoIdioma = new URL(enlaceIdioma.href);
if (destinoIdioma.protocol === "file:") destinoIdioma.pathname += "index.html";

function actualizarIdioma() {
  destinoIdioma.hash = location.hash;
  enlaceIdioma.href = destinoIdioma.href;
  selectorIdioma.open = false;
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
window.addEventListener("hashchange", actualizarIdioma);
window.addEventListener("pageshow", actualizarIdioma);
actualizarIdioma();
