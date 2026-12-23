"use strict";
const porId=id=>document.getElementById(id);
const opciones=[...document.querySelectorAll("[data-app]")];
function marcar(lista){
  for(const b of opciones)b.setAttribute("aria-pressed",lista.includes(b.dataset.app));
  const titulos=lista.map(k=>menuLab.nombres[k]).join(", ");
  porId("enter").href=menuLab.destino("comparar.html",lista);
  porId("enter").textContent=lista.length?"Continue to study builder →":"Open study builder →";
  porId("skipServices").hidden=!lista.length;
  porId("skipServices").href=menuLab.destino("comparar.html",[]);
  porId("selectionStatus").textContent=titulos||"No services selected";
}
for(const boton of opciones)boton.onclick=()=>{
  boton.setAttribute("aria-pressed",boton.getAttribute("aria-pressed")!=="true");
  const servicios=opciones.filter(b=>b.getAttribute("aria-pressed")==="true").map(b=>b.dataset.app);
  menuLab.elegir(servicios);
  marcar(servicios);
};
function abrir(){
  const hash=location.hash;
  if(["#empate","#modelos","#laboratorio","#metodo"].includes(hash)){
    location.replace(menuLab.destino("explorar.html"+hash));return;
  }
  const ruta=hash.slice(1);
  const id=["servicios","ejemplo","reserva","factura"].includes(ruta)?ruta:
    ruta==="menu"||ruta==="inicio"?"home":"portico";
  for(const sec of document.querySelectorAll("main section"))sec.hidden=sec.id!==id;
  const lista=menuLab.leer();
  marcar(lista);
  porId("optionsLink").textContent=lista.length?"My services ("+lista.length+")":"Choose services";
  porId("how").querySelector(".explain").textContent=lista.length>1?
    "Compare answers from "+lista.length+" services.":lista.length?
    "Use archived answers or try "+menuLab.nombres[lista[0]]+".":"Compare two models or two settings for one model.";
  window.scrollTo(0,0);
  porId("main").focus({preventScroll:true});
}
function firma(){
  const grupo=porId("trazos");
  for(let i=0;i<100;i++){
    const a=i/99,b=Math.sin(a*6.28),d=Math.cos(a*3.14);
    const p=document.createElementNS("http://www.w3.org/2000/svg","path");
    p.setAttribute("d",`M-8 ${155+155*a} C 170 ${320-140*a}, 227 ${15+260*a}, 441 ${200+22*b} S 707 ${388-130*a}, 921 ${177+40*b} S 1208 ${12+202*a}, 1448 ${260+95*d}`);
    p.setAttribute("stroke-width",i%19===0?1.6:.8);
    p.setAttribute("opacity",i%19===0?.85:.22+.12*b);
    grupo.append(p);
    if(i%19===0){
      const halo=p.cloneNode();
      halo.setAttribute("filter","url(#bruma)");
      halo.setAttribute("stroke-width","8");
      halo.setAttribute("opacity",".45");
      grupo.prepend(halo);
    }
  }
}
// El recorrido lee las mismas respuestas y resultados de SQLite que las vistas detalladas.
function mostrarVuelta(segunda){
  porId("roundToggle").dataset.segunda=String(segunda);
  const reto=estudio.reto;
  const datos=segunda?reto.repeticion_sol:reto.modelos["GPT-6.2 Sol"];
  const preguntas=Object.keys(reto.preguntas).sort();
  const panel=porId("roundGrid");
  panel.replaceChildren();
  for(const nivel of ["Medio","Alto"]){
    const errores=datos[nivel].errores;
    const linea=document.createElement("div");
    const nota=document.createElement("strong");
    nota.textContent=(preguntas.length-errores.length)+" / "+preguntas.length;
    linea.append((nivel==="Medio"?"Medium":"High")+" effort",nota);
    const marcas=document.createElement("div");
    marcas.className="marks";
    marcas.setAttribute("aria-label","Incorrect answers: "+(errores.join(", ")||"none"));
    marcas.setAttribute("role","img");
    for(const id of preguntas){
      const fallo=errores.includes(id);
      const punto=document.createElement("span");
      punto.textContent=fallo?"×":"";
      punto.title=id+(fallo?" · Incorrect":" · Correct");
      marcas.append(punto);
    }
    panel.append(linea,marcas);
  }
  porId("roundSource").textContent="Codex · "+(segunda?"Repeat run":"First run")+" · "+datos.Medio.fecha;
  porId("roundStory").textContent=segunda?
    "On the same questions, high effort got four more answers right than medium. Two runs are too few to recommend a setting.":
    "Both settings answered 22 questions correctly. Each missed two that the other got right.";
  porId("roundDetails").href=menuLab.destino(segunda?"explorar.html?vuelta=2#empate":"explorar.html#empate");
  porId("roundToggle").textContent=segunda?"Back to the first run":"See the repeat run";
  porId("roundToggle").onclick=()=>mostrarVuelta(!segunda);
}
function probarPedido(){
  porId("orderQuote").textContent="«"+piloto.mensajes.O06+"»";
  const botones=document.querySelectorAll("[data-choice]");
  for(const b of botones)b.onclick=()=>{
    for(const opcion of botones)opcion.setAttribute("aria-pressed",opcion===b);
    const acierto=b.dataset.choice===piloto.referencias.O06[3];
    porId("orderStory").textContent=(acierto?"Review is appropriate. ":"A reservation would be premature. ")+
      "The customer's condition requires a stock check. Both models sent this message for review.";
  };
}
function probarFactura(simular){
  porId("billToggle").dataset.simular=String(simular);
  const caso=estudio.laboratorio;
  const pruebas=caso.ejemplos["GPT-6.2 Sol · Medio"].map(([id,v])=>[id,simular&&id===6?5:v]);
  const {detecciones,total}=corregirSQL(caso,pruebas);
  porId("billSource").textContent=simular?"Simulation · €5 for bill 6":"Sol · Medium effort · €0 for bill 6";
  porId("billCount").textContent=total+" of 6 defects detected";
  porId("faults").replaceChildren(...detecciones.map((ids,i)=>{
    const marca=document.createElement("span");
    marca.textContent="ABCDEF"[i]+(ids.length?" ✓":" ×");
    marca.classList.toggle("miss",!ids.length);
    return marca;
  }));
  porId("billStory").textContent=simular?
    "An expected amount of €5 is incorrect, so this test is excluded. Two defects, B and F, go undetected.":
    "Sol expected €0. Its three tests caught all six defects. What if it had expected €5?";
  porId("billToggle").textContent=simular?"Restore Sol's result":"Try an expected charge of €5";
  porId("billToggle").onclick=()=>probarFactura(!simular);
}
firma();
mostrarVuelta(new URLSearchParams(location.search).get("vuelta")==="2");
probarPedido();
probarFactura(false);
abrir();
window.addEventListener("hashchange",abrir);
filamentos({inicio:"Examples",ejemplo:"Same score, different errors",reserva:"Order automation",factura:"SQL quality checks",bienvenida:"Lab home",servicios:"Choose services"});
