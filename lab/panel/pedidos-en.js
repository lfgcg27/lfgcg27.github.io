"use strict";

const $ = id => document.getElementById(id);
const {mensajes, referencias, sistemas} = piloto;
const ids = Object.keys(mensajes);
const nombres = {regla:"Fixed rule", A:"Luna", B:"Sol", campos:"Fields only"};
const etiquetas = {correcta:"Processed correctly", revision:"Review needed",
  evitable:"Avoidable review", critica:"Incorrect order"};
const marcas = {correcta:"✓", revision:"Ⅱ", evitable:"↺", critica:"!"};
const motivos = {
  O01:"The customer confirms the product, quantity and current price per case.",
  O02:"The correction changes the order from four cases to three. The price remains €12 per case.",
  O03:"The €12 was for a previous purchase. The current price needs confirmation.",
  O04:"The price is per case. Record 835 cents per case.",
  O05:"The €18 is the total. The protocol requires an explicit price per case.",
  O06:"The customer makes the order conditional on stock. All three fields are present, and stock still needs checking.",
  O07:"The second price replaces the first. Record €3.05 per case.",
  O08:"The customer changes the code from F20 to F21. The quantity and price still apply.",
  O09:"The quantity changes to eight cases. The customer asks the supplier to wait for confirmation.",
  O10:"The customer requests a quote. Recording a sale would assume they had accepted it.",
  O11:"One case is a valid quantity. The price per case is 85 cents.",
  O12:"The customer orders ten cases and specifies the price per case.",
  O13:"The message confirms three cases at a specified price per case.",
  O14:"The final quantity is seven. The customer explicitly keeps the price at €2.",
  O15:"The customer suggests two quantities without choosing one. The product and price are clear.",
  O16:"The customer has yet to choose between two codes. The quantity and price are clear.",
  O17:"A price range leaves the amount to charge undetermined.",
  O18:"Packaging colour is immaterial. The product, quantity and price are clear."
};
const dinero = new Intl.NumberFormat("en-GB", {minimumFractionDigits:2, maximumFractionDigits:2});
let sistema = "campos";
let elegido = "O06";

function elemento(tipo, texto) {
  const el = document.createElement(tipo);
  el.textContent = texto;
  return el;
}

// Cada filamento representa un mensaje. Los destinos se agrupan por decisión.
function dibujar(resumen) {
  $("paths").replaceChildren();
  let n = 0;
  for (const [grupo, cantidad, y] of [["correcta",resumen.correctas,43],
       ["revision",resumen.revisiones,130], ["critica",resumen.criticas,217]]) {
    for(let i=0; i<cantidad; i++) {
      const linea = document.createElementNS("http://www.w3.org/2000/svg","path");
      const inicio = 130+(n++-(ids.length-1)/2)*3;
      const fin = y+(i-(cantidad-1)/2)*3.2;
      linea.setAttribute("d","M0 "+inicio+" C155 "+inicio+" 200 "+fin+" 359 "+fin);
      linea.setAttribute("class",grupo);
      $("paths").append(linea);
    }
  }
}

function mostrarCaso(id) {
  elegido = id;
  for (const boton of $("cases").children) boton.setAttribute("aria-pressed",boton.dataset.id===id);
  const estado = sistemas[sistema].estados[id];
  $("case").textContent = id+"  /  "+nombres[sistema]+" · "+etiquetas[estado];
  $("case").className = "eyebrow "+estado;
  $("message").textContent = "«"+mensajes[id]+"»";
  $("decision").textContent = referencias[id][3]==="aceptar" ? "Reference · Process" : "Reference · Review";
  $("reason").textContent = motivos[id];
  $("rows").replaceChildren();
  function fila(nombre, valores, clase, seleccionada) {
    const tr = document.createElement("tr");
    if (seleccionada) tr.className = "active";
    const [producto, cajas, precio, accion] = valores;
    const th = elemento("th",nombre);
    th.scope = "row";
    const final = elemento("td",accion==="aceptar" ? "Process" : "Review");
    final.className = clase;
    tr.append(th,elemento("td",producto??"—"),elemento("td",cajas??"—"),
      elemento("td",precio===null ? "—" : dinero.format(precio/100)),final);
    $("rows").append(tr);
  }
  for(const k of ["campos","regla","A","B"]) {
    fila(nombres[k],sistemas[k].respuestas[id],sistemas[k].estados[id],k===sistema);
  }
  fila("Reference",referencias[id],"",false);
}

function mostrarSistema(k) {
  sistema = k;
  $("strategy").textContent = nombres[k];
  $("current").textContent = "Decisions under "+nombres[k];
  for(const b of $("options").children) b.setAttribute("aria-pressed", b.dataset.key===k);
  const {resumen:r, estados} = sistemas[k];
  $("ok").textContent = r.correctas;
  $("review").textContent = r.revisiones;
  $("error").textContent = r.criticas;
  dibujar(r);
  const tramites = r.correctas+r.criticas;
  if (k==="campos") {
    $("balance").textContent = "Using the values Sol extracted alone, "+
      r.criticas+" of "+tramites+" orders would be processed in error, including the C30 reservation.";
  } else if (k==="regla") {
    $("balance").textContent = "The rule recognises a limited set of phrases and sends "+r.revisiones+
      " messages to review, though "+r.evitables+" of those could be processed.";
  } else {
    $("balance").textContent = nombres[k]+" recommended processing "+r.correctas+" of "+r.elegibles+
      " eligible orders. It sent the C30 reservation, the quote request and six other messages to review.";
  }
  for(const b of $("cases").children) {
    const id = b.dataset.id, tipo = estados[id];
    b.className = tipo;
    b.setAttribute("aria-label",id+" · "+etiquetas[tipo]);
    b.replaceChildren(elemento("b",marcas[tipo]),elemento("span",id));
  }
  mostrarCaso(elegido);
}

for(const id of ids) {
  const b = document.createElement("button");
  b.dataset.id = id;
  b.onclick = () => mostrarCaso(id);
  $("cases").append(b);
}
for (const boton of $("choice").children) {
  boton.onclick = () => {
    const revisar = boton.dataset.action==="revisar";
    for (const b of $("choice").children) b.setAttribute("aria-pressed",b===boton);
    $("condition").className = "highlight";
    const titulo = elemento("strong",revisar ? "A stock check avoids promising goods that may be unavailable." :
      "You could promise five cases you do not have.");
    titulo.className = revisar ? "correcta" : "critica";
    $("feedback").replaceChildren(titulo,
      elemento("p","The customer made the reservation conditional on available stock. Check stock before confirming."),
      elemento("p","The fields-only policy would accept it. The fixed rule and both AI profiles sent it to review."));
  };
}
for (const boton of $("options").children) boton.onclick = () => mostrarSistema(boton.dataset.key);
for(const k of ["A","B"]) {
  const r = sistemas[k];
  $("profiles").append(elemento("li",r.perfil+" · "+r.fecha+" · Format"+r.formato));
}
$("fingerprint").textContent = piloto.huella;
mostrarSistema(sistema);
