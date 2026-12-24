"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const days = JSON.parse($("days").textContent);
  const es = document.documentElement.lang === "es";
  const t = (a,b) => es ? a : b;
  const number = new Intl.NumberFormat(t("es-ES","en-GB"), {minimumFractionDigits:2, maximumFractionDigits:2});
  const fmt = n => number.format(n);
  const pct = n => fmt(n) + t(" %","%");
  const signed = n => (n>0?"+":n<0?"−":"") + fmt(Math.abs(n));
  const names = [t("Luna · bajo","Luna · low"),t("Astra · bajo","Astra · low"),t("Astra · alto","Astra · high"),t("Óptimo","Optimal")];
  const colours = ["#aed5ff","#a0efe2","#c4afff","#d8e1eb"];
  const configs = ["LB","AB","AA"];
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
  const language = $("language"), target = new URL(language.href);
  const sections = [$("pedidos"),$("muestra"),$("calculo")];
  const active = name => query.get(name) === "1";
  let added = active("fit");
  let day = Number(query.get("day"));
  if(!Number.isInteger(day) || day<1 || day>days.length) day=12;
  let job = query.get("job") || "";
  $("check").checked = active("check");
  $("repeat").checked = active("repeat");
  $("day").value = String(day);
  function languageLink(){
    const state = {day, fit:+added, check:+$("check").checked, repeat:+$("repeat").checked, job};
    for (const d of sections) state[d.id] = +d.open;
    target.search = "";
    target.searchParams.set("desde",fromCard?"ficha":"casos");
    for(const [k,v] of Object.entries(state)) if(v) target.searchParams.set(k,String(v));
    target.hash = location.hash;
    language.href = target.href;
  }
  for(const d of sections){
    d.open=active(d.id);
    d.addEventListener("toggle",languageLink);
  }
  language.addEventListener("click",languageLink);
  window.addEventListener("hashchange",languageLink);

  // Independent illustration. The two comparison switches never rewrite a stored answer.
  function example(){
    $("proof").dataset.full=String(added);
    $("fit").setAttribute("aria-pressed",String(added));
    $("fit").textContent=added?t("Volver al plan original","Restore original plan"):t("Añadir el pedido C","Add job C");
    $("proof-label").textContent=added?t("Tu ajuste sobre el plan guardado","Your change to the saved plan"):
      t("Plan guardado de Astra · esfuerzo bajo","Saved Astra plan · low effort");
    $("earned").textContent=added?"143":"103";
    $("bonus").textContent=added?"40":"+40";
    $("proof-result").textContent=added?
      t("Después de B y D quedan los minutos 7 a 10. C usa el mismo papel, cabe en esos tres minutos y aporta 40 puntos. Tu ajuste solo cambia este ejemplo. Abajo puedes comparar las doce jornadas.","After B and D, minutes 7 to 10 are free. C uses the same paper, fits in those three minutes and earns 40 points. Your change applies to this example. The controls below compare all twelve days."):
      t("El plan original deja fuera C y suma 103 puntos. Prueba a añadirlo al final de la cola.","The original plan skips C and earns 103 points. Try adding it to the end of the queue.");
    languageLink();
  }
  $("fit").addEventListener("click",()=>{added=!added;example();});

  // Simulate each job even when it misses its deadline. Pick one extra job at most.
  function run(c,seq,append) {
    let time=0,paper="",points=0;
    const steps=[];
    function candidate(key){
      const [p,arr,d,limit,value]=c.o[key];
      const start=Math.max(time,arr), setup=paper && paper!==p ? 2 : 0;
      const end=start+setup+d,late=end>limit;
      return {key,p,start,setup,end,limit,late,earned:late?0:value};
    }
    function take(s,extra){
      time=s.end;
      paper=s.p;
      points+=s.earned;
      steps.push({...s,extra});
    }
    for(const key of seq) take(candidate(key),false);
    if(append){
      let pick=null;
      for(const key of Object.keys(c.o).sort()){
        if(seq.includes(key)) continue;
        const s=candidate(key);
        if(!s.late && (!pick || s.earned>pick.earned)) pick=s;
      }
      if(pick) take(pick,true);
    }
    return {steps,points,time,ratio:100*points/c.max};
  }
  function calculate(repeat,check){
    const schedules=days.map(c=>configs.map(k=>run(c, k==="AB" && repeat && c.repeat ? c.repeat : c[k],check)));
    const means=configs.map((_,j)=>schedules.reduce((s,z)=>s+z[j].ratio,0)/days.length);
    return {schedules,means,effort:means[2]-means[1],model:means[1]-means[0]};
  }
  const modes=[calculate(false,false),calculate(false,true),calculate(true,false),calculate(true,true)];
  const labels=t(["Resultados originales","Con la regla adicional","Con la segunda respuesta","Segunda respuesta y regla"],["Original results","With the extra check","With the repeat","Repeat and extra check"]);
  const titles=t([
    "El esfuerzo alto ganó dos jornadas y perdió otras dos. Activa la regla para ver cuánto cambia la media al recuperar el pedido C.",
    "La regla recupera C y la pequeña ventaja pasa a Astra en bajo. Activa también la segunda respuesta para comprobar si se mantiene.",
    "Al repetir, Astra en bajo pasó de 362 a 386 puntos en la jornada 3 y de 137 a 120 en la 4. La pérdida pesa más en la media porque en la jornada 4 había menos puntos en juego.",
    "La regla recupera los mismos 40 puntos de C. Con la segunda respuesta, alto queda 0,09 puntos por delante. El orden cambia con una sola repetición parcial."
  ],[
    "High effort won on two days and lost on two others. Turn on the check to see how much recovering job C changes the average.",
    "The check recovers C and the small lead shifts to low effort. Turn on the repeat as well to see if that lead holds.",
    "On the repeat, Astra at low effort went from 362 to 386 points on day 3 and from 137 to 120 on day 4. The loss weighs more in the average because fewer points were available on day 4.",
    "The check recovers the same 40 points for job C. With the repeat, high effort now leads by 0.09 points. A single partial repeat changes the ranking."
  ]);
  const mode = () => 2*Number($("repeat").checked)+Number($("check").checked);
  function compare(){
    const id=mode(), result=modes[id];
    $("view-title").textContent=labels[id];
    $("bars").innerHTML=result.means.map((v,i)=>`<div class="pair"><span>${names[i]}</span><b>${pct(v)}</b></div><div class="rail" aria-hidden="true"><span style="width:${v}%;background:${colours[i]}"></span></div>`).join("");
    const model=signed(result.model), effort=signed(result.effort);
    $("delta").innerHTML=t(`De Luna a Astra en bajo, <strong>${model} puntos porcentuales</strong>. De bajo a alto en Astra, <strong>${effort}</strong>.`,
      `Switching from Luna to Astra at low effort gives <strong>${model} percentage points</strong>. Increasing Astra’s effort gives <strong>${effort}</strong>.`);
    document.querySelectorAll("#matrix td").forEach((el,i)=>{
      el.textContent=signed(modes[i].effort);
      if(i===id) el.setAttribute("aria-current","true"); else el.removeAttribute("aria-current");
    });
    $("takeaway").textContent=titles[id];
  }
  function explain(step,i){
    const s=step, name=names[i];
    const label=name+" · "+t("Pedido ","Job ")+s.key+" · "+(s.start+s.setup)+"–"+s.end+" min";
    const limit=t("Límite ","Deadline ")+s.limit;
    const status=s.late?t("Fuera de plazo","Late"):s.extra?t("Añadido","Added"):t("A tiempo","On time");
    const prep=s.setup?t(" · Cambio de papel de 2 min"," · 2 min paper change"):"";
    return label+" · "+limit+" · "+status+" · "+s.earned+t(" puntos"," points")+prep;
  }
  const hint=t("Selecciona un pedido en la gráfica para ver a qué hora termina y cuántos puntos suma.","Select a job in the chart to see its finish time and points.");
  function selectJob(id){
    const buttons=[...$("lines").querySelectorAll("button")];
    const selected=buttons.find(b=>b.dataset.job===id);
    for(const b of buttons)b.setAttribute("aria-pressed",String(b===selected));
    job=selected?id:"";
    $("job-info").textContent=selected?selected.getAttribute("aria-label"):hint;
    languageLink();
  }
  function draw(){
    const c=days[day-1], id=mode();
    const all=modes[id].schedules[day-1].concat(run(c,c.r,false));
    const max=Math.max(...all.map(x=>x.time),...Object.values(c.o).map(v=>v[3]));
    const at=v=>(v*100/max)+"%";
    const interval=max<=16?2:max<=30?5:10;
    const ticks=[];
    for(let i=0;i<max-interval*0.65;i+=interval) ticks.push(`<span style="left:${at(i)}">${i}</span>`);
    ticks.push(`<span style="right:0">${max}</span>`);
    $("day").value=String(day);
    $("prev").disabled=day===1;
    $("next").disabled=day===days.length;
    $("extra-key").hidden=!$("check").checked;
    $("timeline-label").textContent=t("Jornada ","Day ")+day+" · "+labels[id];
    $("lines").innerHTML=all.map((v,i)=>{
      const pieces=v.steps.map(s=>{
        const gap=s.setup?`<span aria-hidden="true" class="change" style="left:${at(s.start)};width:${at(s.setup)}"></span>`:"";
        const start=s.start+s.setup,txt=explain(s,i);
        return gap+`<button type="button" class="${s.late?"late":s.extra?"extra":""}" data-job="${i+s.key}" aria-label="${txt}" title="${txt}" style="left:${at(start)};width:${at(s.end-start)}">${s.key}</button>`;
      }).join("");
      return `<div class="timeline"><b>${names[i]}<small>${i===3?t("Referencia óptima","Optimal reference"):v.steps.some(p=>p.extra)?t("Plan modificado","Modified plan"):i===1&&$("repeat").checked&&c.repeat?t("Segunda respuesta guardada","Saved repeat answer"):t("Plan guardado","Saved plan")}</small></b><div class="track" style="--fill:${colours[i]};--division:${at(interval)}">${pieces}</div><b class="score">${v.points} / ${c.max}</b></div>`;
    }).join("")+`<div class="timeline ticks-row"><div></div><div class="axis">${ticks.join("")}</div></div>`;
    const story=$("story");
    if(day===12){
      story.textContent=$("check").checked?
        t("Al añadir C, los tres planes alcanzan 143 puntos. Esta jornada no se repitió. La segunda respuesta solo afecta a las jornadas 1 a 4.","Adding C brings all three plans to 143 points. This day was not repeated. The repeat only affects days 1 to 4."):
        t("Astra en bajo paró tras D en el minuto 7. Luna en bajo y Astra en alto aprovecharon los tres minutos disponibles antes del plazo de C.","Astra at low effort stopped after D at minute 7. Luna at low effort and Astra at high effort used the three minutes left before C’s deadline.");
    }else if(day===3 || day===4){
      story.textContent=day===3?t("Astra en bajo pasó de 362 a 386 puntos en la repetición. Dos órdenes distintos alcanzan el máximo.","Astra at low effort went from 362 to 386 points in the repeat. Two different orders achieve the maximum."):
        t("En la repetición, Astra en bajo omitió D. Para recuperar sus 17 puntos habría que intercalarlo entre C y E. Al final de la cola llegaría tarde.","On the repeat, Astra at low effort omitted D. To recover its 17 points, D would have to go between C and E. At the end of the queue it would be late.");
    }else{
      const diff=all.slice(0,3).map((v,i)=>names[i]+" "+(c.max-v.points)).join("  /  ");
      story.textContent=t("Puntos que faltan para alcanzar el máximo del día · ","Points short of the day’s maximum · ")+diff;
    }
    $("jobs").querySelector("tbody").innerHTML=Object.entries(c.o).map(([k,row])=>`<tr><th scope="row">${k}</th>${row.map(x=>"<td>"+x+"</td>").join("")}</tr>`).join("");
    selectJob(job);
  }
  $("lines").addEventListener("click",e=>{
    const b=e.target.closest("[data-job]");
    if(b)selectJob(job===b.dataset.job?"":b.dataset.job);
  });
  function go(n){
    day=Math.max(1,Math.min(days.length,n));
    job="";
    draw();
  }
  $("day").addEventListener("change",()=>go(Number($("day").value)));
  $("prev").addEventListener("click",()=>go(day-1));
  $("next").addEventListener("click",()=>go(day+1));
  for (const control of [$("check"),$("repeat")]){
    control.addEventListener("change",()=>{compare();draw();});
  }
  example();
  compare();
  draw();
})();
