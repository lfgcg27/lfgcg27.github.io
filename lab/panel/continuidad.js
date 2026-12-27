(()=>{
"use strict";

function dibujarFirma(){
  const ctx=document.getElementById("firma").getContext("2d");
  const colores=ctx.createLinearGradient(10,80,147,18);
  colores.addColorStop(0,"#72ebd1");
  colores.addColorStop(.55,"#9bddff");
  colores.addColorStop(1,"#c2abff");
  ctx.strokeStyle=colores;
  ctx.lineWidth=5;
  ctx.lineCap="round";
  for(let i=0;i<5;i++){
    ctx.beginPath();
    ctx.moveTo(6,64+i*6);
    ctx.bezierCurveTo(36,64+i*6,39,9+i*9,65,9+i*9);
    ctx.bezierCurveTo(86,9+i*9,87,76-i*8,108,76-i*8);
    ctx.bezierCurveTo(128,76-i*8,135,25-i*4,153,25-i*4);
    ctx.stroke();
  }
}

document.addEventListener("DOMContentLoaded",()=>{
  let header=document.querySelector("body>.lab-bar,main>header.lab-bar");
  if(!header)return;
  if(header.tagName!=="HEADER"){
    const banner=document.createElement("header");
    banner.className=header.className;
    banner.append(...header.childNodes);
    header.replaceWith(banner);
    header=banner;
  }
  const compact=matchMedia("(max-width:650px)");
  const desktop=matchMedia("(min-width:1024px)");
  const guide=!!document.getElementById("roundToggle");
  const isEN=()=>document.documentElement.lang==="en";
  const t=(es,en)=>isEN()?en:es;
  const returnLink=header.querySelector(".lab-portfolio");
  const bar=document.createElement("div");
  bar.className="v-logo";
  bar.innerHTML='<a class="v-author"><canvas id="firma" width="160" height="96" aria-hidden="true"></canvas><span>LFG</span></a><span class="v-name" translate="no">Inference Lab</span>';
  header.classList.add("v-head");
  if(header.parentElement.tagName==="MAIN")document.body.insertBefore(header,header.parentElement);
  header.prepend(bar);
  const mark=bar.querySelector(".v-author");
  dibujarFirma();
  const choose=()=>header.classList.toggle("v-full",desktop.matches);
  choose();desktop.addEventListener("change",choose);
  header.insertAdjacentHTML("beforeend",'<a class="v-cv" download></a><a class="v-contact"></a>');
  const route=()=>(isEN()?"../en/":"../")+"index.html?v=simple-2712-1";
  const skip=document.querySelector("body>a.skip")||document.createElement("a");
  skip.classList.add("lab-skip");
  skip.href="#main";
  const main=document.querySelector("main");
  main.id ||= "main";
  skip.href="#"+main.id;
  skip.addEventListener("click",event=>{
    event.preventDefault();
    const heading=[...main.querySelectorAll("h1")].find(h=>!h.closest("[hidden]"));
    const target=heading||main;
    target.tabIndex=-1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:"start"});
  });
  document.body.prepend(skip);
  const integrada=guide&&new URLSearchParams(location.search).get("guia")==="integrada";
  function accesoComparador(){
    const a=document.querySelector(".comparar-propias");
    if(!a)return;
    let pendiente=false;
    try{pendiente=!!sessionStorage.getItem("inference-lab.regreso.1")}catch{}
    a.textContent=pendiente?t("Retomar estudio →","Resume study →"):t("Crear mi comparación →","Create my comparison →");
    a.href=menuLab.destino("comparar.html?desde=casos"+(pendiente?"#retomar":"#nuevo"));
  }
  function update(){
    skip.textContent=t("Saltar al contenido","Skip to content");
    if(returnNav)returnNav.setAttribute("aria-label",t("Volver desde el caso","Back from the case"));
    mark.href=route()+"#inicio";
    mark.setAttribute("aria-label",t("LFG · Luis Flores Godoy, inicio","LFG · Luis Flores Godoy, home"));
    const cv=header.querySelector(".v-cv"), contact=header.querySelector(".v-contact");
    cv.href="../recursos/Luis-Flores-Godoy-CV"+(isEN()?"-EN":"")+".pdf?v=perfil-2612";
    cv.textContent=t("Descargar CV","Download CV");
    contact.textContent=t("Contacto","Contact");
    contact.href=route()+"#contacto";
    const label=t("← Ficha de Inference Lab","← Inference Lab overview");
    if(nested&&!guide&&returnLink){
      if(!returnLink.querySelector(".v-return-full")){
        const full=document.createElement("span");
        const short=document.createElement("span");
        full.className="v-return-full";
        short.className="v-return-short";
        returnLink.replaceChildren(full,short);
      }
      const full=returnLink.querySelector(".v-return-full");
      const short=returnLink.querySelector(".v-return-short");
      const visible=t("Ficha del proyecto","Project overview");
      full.textContent="← "+visible;
      short.textContent=t("Ficha","Project");
      returnLink.setAttribute("aria-label",compact.matches?t("Ficha","Project"):visible);
    }
    if(guide){
      const view=document.querySelector("main section:not([hidden])");
      const entry=view?.querySelector(".openingTop .menuLink,#scene>.menuLink");
      if(entry){
        entry.href=returnLink.href;
        entry.textContent=integrada&&view.id==="reserva"?t("← Paso anterior","← Previous step"):label;
        entry.onclick=()=>{
          returnLink.onclick?.();
          const url=new URL(returnLink.href);
          if(integrada){
            const pedido=document.querySelector('[data-choice][aria-pressed="true"]');
            if(pedido)url.searchParams.set("pedido",pedido.dataset.choice);
            if(document.getElementById("billToggle").dataset.simular==="true")url.searchParams.set("factura","5");
          }
          entry.href=url.href;
        };
      }
      returnLink.hidden=!!entry;
      if(!entry) returnLink.textContent=label;
    }
  }
  // En las vistas de trabajo, el retorno a la ficha convive con la vuelta local.
  const nested=document.querySelector("main .backline,main header.withMenu,main #builder,body>nav");
  let returnNav;
  if(guide){
    header.hidden=false;
    const step1=document.querySelector("#ejemplo h1");
    step1.textContent=t("Comparar respuestas de IA","Compare AI responses");
    document.querySelector("#ejemplo .openingTop a:last-child").textContent=t("Casos →","Cases →");
    for(const id of ["reserva","factura"]){
      const top=document.querySelector("#"+id+" .openingTop");
      const local=top.querySelector("a:not(.menuLink)");
      if(integrada&&id==="reserva"){
        // En este paso la ficha ya es el paso anterior.
        local.href="#menu";
        local.textContent=t("Ver los cinco casos →","Explore all five cases →");
      }else{
        local.textContent=t("← Paso anterior","← Previous step");
        top.prepend(local);
      }
    }
    accesoComparador();
    window.addEventListener("pageshow",accesoComparador);
    document.querySelectorAll(".walk .step").forEach((el,i)=>{
      el.textContent=t("Paso "+(i+1)+" de 3","Step "+(i+1)+" of 3")+" · "+el.textContent.replace(/^\d+\s*\/\s*\d+\s+/,"");
    });
    document.querySelector("#ejemplo .walkFoot .goLab").innerHTML=t("Siguiente · Revisar un pedido","Next · Review an order")+' <span>→</span>';
    document.querySelector("#reserva .walkFoot .goLab").innerHTML=t("Siguiente · Comprobar una factura","Next · Check a bill")+' <span>→</span>';
    document.querySelector("#portico .openingTop").hidden=true;
    document.querySelector('#portico').prepend(returnLink);
    addEventListener("hashchange",update);
  }else if(!nested){
    returnNav=document.createElement("div");
    returnNav.setAttribute("role","navigation");
    returnNav.className="v-return-nav";
    returnNav.append(returnLink);
    header.after(returnNav);
    returnLink.classList.add("v-return");
  }else{
    header.classList.add("v-nested");
  }
  const refs=document.querySelector('[data-vista="metodo"] .files');
  if(refs){
    for(const node of [...refs.childNodes])if(node.nodeType===3&&node.textContent.trim()==="·")node.remove();
  }
  if(document.querySelector(".menuRow,.backline")){
    const fondo=()=>document.body.classList.toggle("v-desplazada",scrollY>0);
    fondo();
    window.addEventListener("scroll",fondo,{passive:true});
    window.addEventListener("pageshow",fondo);
  }
  if(document.getElementById("protocol")&&location.hash==="#servicios"){
    requestAnimationFrame(()=>document.querySelector("#protocol")?.scrollIntoView({block:"start"}));
  }
  update();
  compact.addEventListener("change",update);
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
});
})();
