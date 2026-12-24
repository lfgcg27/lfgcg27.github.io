"use strict";

const data = JSON.parse(document.getElementById("study-data").textContent);
const buttons = [...document.querySelectorAll("[data-choice]")];
const scores = [...document.querySelectorAll("[data-score]")];
const scenario = document.getElementById("scenario");
const language = document.getElementById("language");
const alternate = new URL(language.href);
const query = new URLSearchParams(location.search);
// Mantener la procedencia al traducir o abrir el otro caso.
const fromCard=query.get("desde")==="ficha";
const english=document.documentElement.lang==="en";
const originLink=document.querySelector(".lab-portfolio");
originLink.textContent=fromCard?(english?"← Project overview":"← Ficha del proyecto"):
  (english?"← All cases":"← Todos los casos");
originLink.href=fromCard?(english?"../en/":"../")+"index.html?volver=casos#proyecto/inference-lab":
  (english?"en.html":"index.html")+"#menu";
for(const other of document.querySelectorAll('nav a[href^="lab-"]')){
  const next=new URL(other.href);
  next.searchParams.set("desde",fromCard?"ficha":"casos");
  other.href=next.href;
}
const text = (id, value) => { document.getElementById(id).textContent = value; };
const max = Math.max(...data.vectors.map(([expired, lost, stock]) => expired + data.demand - lost + stock));
document.querySelector(".meter").style.setProperty("--receipts", `${100 * data.total / max}%`);

function selectResponse(index) {
  const [expired, lost, stock] = data.vectors[index];
  const served = data.demand - lost;
  const total = expired + served + stock;
  buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  for (const [id, value] of Object.entries({expired, served, stock, total})) text(id, value);
  text("confidence", index === 2 ? "—" : "100/100");
  text("equation", `${expired} + ${served} + ${stock} = ${total}`);
  text("status", data.statuses[index]);
  text("explanation", data.explanations[index]);
  document.getElementById("status").dataset.failure = String(index !== 1);
  document.getElementById("over").style.width = `${Math.max(0, 100 * (total - data.total) / max)}%`;
  alternate.searchParams.set("answer", index);
}

function selectScenario(index) {
  scores.forEach((score, i) => { score.textContent = `${data.scores[index][i]}/${data.denominators[index]}`; });
  text("interpretation", data.interpretation[index]);
  scenario.value = index;
  alternate.searchParams.set("sample", index);
}

function queryIndex(name, size) {
  const index = Number(query.get(name));
  return Number.isInteger(index) && index >= 0 && index < size ? index : 0;
}

const panels = document.querySelectorAll("section details[id]");
for (const panel of panels) {
  panel.open = query.get(panel.id) === "1";
  panel.addEventListener("toggle", updateLanguageLink);
}
function updateLanguageLink() {
  for (const panel of panels) {
    if (panel.open) alternate.searchParams.set(panel.id, "1");
    else alternate.searchParams.delete(panel.id);
  }
  alternate.searchParams.set("desde",fromCard?"ficha":"casos");
  alternate.hash = location.hash;
  language.href = alternate.href;
}

buttons.forEach((button, i) => button.addEventListener("click", () => {
  selectResponse(i);
  updateLanguageLink();
}));
scenario.addEventListener("change", () => {
  selectScenario(Number(scenario.value));
  updateLanguageLink();
});
window.addEventListener("hashchange", updateLanguageLink);
language.addEventListener("click", updateLanguageLink);

selectResponse(queryIndex("answer", buttons.length));
selectScenario(queryIndex("sample", scenario.options.length));
updateLanguageLink();
