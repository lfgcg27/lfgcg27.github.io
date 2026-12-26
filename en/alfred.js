"use strict";

const alfred=(()=>{

  const raiz="#proyecto/alfred";
  const repositorio="https://github.com/lfgcg27/alfred-assistant-design";
  const piezas=[
    ["memoria","Memory","Retrieves the current information the request needs."],
    ["guias","Work guides (skills)","Reusable guides for carrying out a task."],
    ["agentes","Task-specific helpers (subagents)","They receive a bounded assignment and return evidence."],
    ["herramientas","Tools","They perform specific operations and return verifiable results."],
    ["rutinas","Automations","A local process saves progress between runs."],
    ["movil","Requests from your phone","Connects the phone to the computer that holds the authoritative record."]
  ];
  // Cada fila de motivos corresponde a una pieza. Las conexiones indican participación.
  const rutas=[
    {
      id:"ofertas", nombre:"Compare quotes", color:"menta", activas:[1,2,3], inicial:2,
      pregunta:"I need CSV export. Which quote fits €350 for the first month?",
      resultado:"Brisa meets the requirements at €330.", detalle:"Both include CSV export. Atlas lists €280, with a €90 setup fee. The purchase decision stays with you.",
      motivos:[
        [2,"The request and both quotes contain the budget and terms. Personal history would add nothing to the calculation."],
        [1,"The comparison guide adds the setup fee and checks the export clause against the same version of each quote."],
        [3,"One reviewer calculates the first payment. Another checks the CSV clause. Alfred matches both answers by supplier and version. Two short quotes could also be checked directly."],
        [3,"Add the charges to verify each amount. Atlas costs €280 + €90 = €370. Brisa costs €330 + €0 = €330."],
        [6,"The request is for a one-off comparison. Weekly price monitoring would need a separate request."],
        [5,"Both quotes are already in the chat. The request can be completed on this device."]
      ]
    },
    {
      id:"python", nombre:"Resume Python practice", color:"azul", activas:[0,1], inicial:0,
      pregunta:"Let's pick up where I stopped. Give me just one hint.",
      resultado:"“What type are the two values?”", detalle:"Nora expected 61 when adding “28” and “33”. She got “2833”. Alfred waits for her next attempt before marking the exercise complete.",
      motivos:[
        [2,"Nora's record shows her last unfinished attempt. The plan moves on to lists next, but she is still working on addition."],
        [4,"The memory and project guides distinguish the last attempt from the next planned lesson. Tutoring mode honours the request for a single hint."],
        [3,"Alfred needs Nora's next answer. Another reviewer cannot supply it."],
        [4,"The quotation marks are enough for a hint. Running a solution would give away part of the exercise."],
        [6,"The conversation resumes when Nora replies. It can wait without a scheduled task."],
        [5,"The desktop session already has the exercise. The computer retains her progress."]
      ]
    },
    {
      id:"plazos", nombre:"Review deadlines", color:"naranja", activas:[1,3,4], inicial:4,
      pregunta:"Which calls close today? Draft a notice for the team.",
      resultado:"C-24 closes at 14:00 UTC.", detalle:"The calendar stopped before page two. Recovering it reveals C-24. The notice is ready for human review.",
      motivos:[
        [7,"The deadlines come from two sources. SQLite tracks the missing page separately from personal memory."],
        [11,"One guide defines which changes matter. Another explains how to report incomplete coverage."],
        [7,"The missing page and deadline can be checked with precise rules. The missing data must come from the source."],
        [7,"Two readers normalise a JSON bulletin and a CSV calendar. The call ID identifies duplicates."],
        [10,"Reading resumes from the missing page. If the inbox reply is missing, another send could duplicate the notice. Alfred first looks for the receipt."],
        [6,"Delivery goes to a simulated inbox. The phone needs no data for this request."]
      ]
    },
    {
      id:"tarea", nombre:"Complete a task", color:"violeta", activas:[0,3,5], inicial:5,
      pregunta:"I'm on my phone. Mark task T-08 complete.",
      resultado:"The task moves to version 5.", detalle:"The computer checks the permission and whether version 4 is still current. Repeating the same request returns the receipt without changing the task again.",
      motivos:[
        [2,"The computer holds the authoritative record. A new request referring to version 4 stops if version 5 already exists."],
        [1,"The request specifies the action, task and version. The program can validate these fields directly."],
        [9,"Rules check permissions and versions. A second opinion cannot resolve a version conflict."],
        [9,"The local process stores the outcome under the request ID. It rejects changed content submitted under the same ID."],
        [6,"The bridge runs its own process. This request is limited to the task update."],
        [9,"The phone leaves the request pending while the computer is off. It can receive confirmation even if permission to share the updated record is absent."]
      ]
    }
  ];
  const criterios=["Alfred can recommend a quote. A person must approve any purchase.", "Alfred gives the level of help requested and keeps the exercise open.", "Alfred retrieves only the missing page before preparing the notice.", "A version identifies the state of the record. A repeated request does not update the task again."];
  const temas=["Guides", "Current information", "Delegation", "Tutoring", "Data separation", "Permission to send", "Missing source", "Approving changes", "Repeated requests", "Missing receipt", "Missing report", "Monitoring success", "Diagnosing failures", "Privacy"];
  const grupos=["Context and delegation", "Controls and permissions", "Failures and retries", "Oversight"];
  const decisiones=[
    ["How can a request avoid loading an entire manual?","Shared instructions grew with every feature. I kept common rules at the entry point and used an index to lead to the relevant guide.","A guide can be available and still be overlooked. Test whether it is chosen when nobody mentions it."],
    ["What information is current?","A lesson plan and actual progress could be confused. Each topic has a record of the last confirmed attempt. The session reads the relevant portion.","Saving a note accurately does not guarantee its truth. Conflicts need review."],
    ["When is delegation worthwhile?","Independent checks can go to different reviewers. Each gets the evidence needed. The main session checks versions and combines the findings.","Overlapping reviews do not prove time savings. A short query may be easier to handle directly."],
    ["One hint or the full solution?","The same exercise calls for different answers depending on what the learner asks. The help adapts while the progress record stays available.","Seeing a worked solution does not show that the learner can reproduce it."],
    ["How can the code be separated from personal records?","Records, run data and design have different life cycles. The reproducible technical work lives separately.","Review file contents and history too, since an included file can still contain private data."],
    ["Does the ability to send imply approval?","An available tool could be mistaken for an approved action. The process checks that the task is active and that permission covers the specific effect.","In the exercise, editing the message requires fresh approval. Tests check that any recipient other than the fixed one is rejected."],
    ["How can work resume when one source fails?","When the calendar was interrupted, starting over would repeat confirmed work. SQLite saves the data, source progress and page log in one transaction.","A stored position can point to a different row if the source changes. The exercise detects file changes and requires a fresh review."],
    ["Who applies a proposed improvement?","Finding a problem, sharing the diagnosis and changing the system have different consequences. The reviewer proposes a fix and checks who can apply it.","A supervised review exercise cannot demonstrate that a scheduled audit runs on its own."],
    ["What happens if the phone repeats a request?","Two editable copies could diverge. The computer holds the authoritative record and stores the outcome with the request ID and payload.","A new request with an old version conflicts. With no connection, confirmation can wait."],
    ["What if the reply is lost?","A send may finish before its receipt arrives. The system reserves a reference before sending and checks the inbox for the same text, version and recipient.","If the process stops after reserving and before sending, nothing may have arrived. Without reliable evidence, the case needs manual review."],
    ["Why was a report missing?","An internal identifier triggered a filter intended for text. Validated metadata and content were separated. A rejected item is marked pending.","A later report was received. If all items fail, coverage is reported as incomplete and an empty report is withheld."],
    ["How can a 95% success rate hide failures?","In this fictional example, 90 successful queries and 5 successful reports out of 10 yield 95% overall. The two processes show that only half the reports arrived.","The share of successful attempts does not measure uptime."],
    ["Was the underlying fault resolved?","Terminal windows appeared during a background run. The affected calls were adjusted while preserving error details.","No windows appeared on the observed retry. The cause of all the earlier windows remained unverified."],
    ["How can the system be demonstrated without exposing data?","Even a simulation could load private settings. This standalone edition recreates the decisions with fictional inputs and a local inbox.","The exercise verifies the rules for this case. A real service may lack an equivalent receipt lookup."]
  ];

  function icono(tipo){
    const paths={
      mapa:"M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17",
      ofertas:"M3 5h18M8 5v14m8-14v14M3 19h18M5 10h6m2 4h6",
      python:"m7 6-5 6 5 6m10-12 5 6-5 6m-3-15-4 18",
      plazos:"M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-12 5 2 2 5-4",
      tarea:"M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2M9 11l2 2 4-4m-4 10h2",
      aviso:"M2 5h20v14H2zM2 6l10 8L22 6"
    };
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[tipo]}"/></svg>`;
  }

  // Los extremos coinciden con los centros de las filas HTML. El mapa no intercepta pulsaciones.
  function conexiones(r){
    const activo=rutas.indexOf(r);
    const haz=(x,y,x2,y2,usar)=>{
      const medio=(x+x2)/2;
      return Array.from({length:usar?17:1},(_,i)=>{
        const d=usar?(i-8)*2:0;
        return `<path d="M${x} ${y} C${medio+d} ${y+d},${medio+d} ${y2-d},${x2} ${y2}" opacity="${usar?.21:.27}" ${usar?'':'stroke="#8993ab" stroke-dasharray="3 5"'}/>`;
      }).join("");
    };
    const entradas=rutas.map((_,i)=>haz(0,39+78*i,142,156,i===activo)).join("");
    const salidas=piezas.map((_,i)=>haz(142,156,284,26+52*i,r.activas.includes(i))).join("");
    const nucleo=Array.from({length:56},(_,i)=>`<ellipse cx="0" cy="0" rx="${52+7*Math.cos(i*.33)}" ry="${31+5*Math.sin(i*.27)}" transform="rotate(${i*3.22})"/>`).join("");
    return `<svg viewBox="0 0 284 312" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true"><g class="af-entrada">${entradas}</g>${salidas}</svg>
      <svg class="af-nucleo" viewBox="-80 -80 160 160" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".58" stroke-opacity=".52">${nucleo}</g><circle r="26" fill="#080b15"/>
      <text x="0" y="5" text-anchor="middle" fill="#fff" font-size="15" font-weight="600">Alfred</text></svg>`;
  }
  const numero=i=>String(i).padStart(2,"0");
  function ficha(p){
    return `<div class="linea">${vueltaFicha()}</div>
      <div class="af-intro">
        <p class="kicker">Personal project · Applied AI</p>
        <h1>Alfred</h1><h2>${p.funcion}</h2><p class="bajada">${p.descripcion}</p>
        <div class="af-pruebas">
          <button type="button" class="af-atajo" id="af-ir-mapa"><span class="kicker">${icono("mapa")} Interactive map</span>
          <strong>Explore four tasks ${flecha}</strong><span>Choose a request to see what Alfred remembers and which tools it uses.</span></button>
          <a id="af-ofertas" class="af-atajo"><span class="kicker">${icono("ofertas")} Local n8n run</span>
          <strong>Compare two quotes ${flecha}</strong><span>Check the PDFs and see what happens if a price changes.</span></a>
          <a id="af-atajo" class="af-atajo"><span class="kicker">${icono("aviso")} Simulated inbox · Python</span>
          <strong>Avoid duplicate messages ${flecha}</strong><span>Check whether a notice arrived when the delivery receipt is missing.</span></a>
        </div>
      </div>
      <section id="af-mapa" aria-label="Illustrated architecture walkthrough">
        <div class="af-titulo"><h2>What would you ask Alfred?</h2><p>Choose a request, then select a component to see whether it is involved and why.</p></div>
        <div class="af-tablero">
          <div class="af-red">
            <div class="af-encargos" role="group" aria-label="Example requests">${rutas.map(r=>`<button data-encargo="${r.id}" style="--acento:var(--${r.color})">${icono(r.id)}<span>${r.nombre}</span></button>`).join("")}</div>
            <div class="af-hilos"></div>
            <div class="af-piezas" role="group" aria-label="Assistant components">${piezas.map(([id,n])=>`<button data-pieza="${id}">${n}</button>`).join("")}</div>
          </div>
          <div class="af-respuesta" aria-live="polite" aria-atomic="true"></div>
        </div>
      </section>
      <div class="af-fondo">
        <section class="af-inicios"><p class="kicker">Architecture</p><h2>Three entry points</h2>
          <p>In chat I can ask Alfred to research a topic and prepare a report. I can also schedule regular checks for updates or mark a task as done from my phone. My computer verifies the request before updating the list.</p>
          <details class="metodo"><summary>What is stored, and where?</summary>
          <p>An index points to Markdown records. The conversation loads relevant excerpts. SQLite saves job progress and receipts. The phone sees only records approved for sharing.</p></details>
          <details class="metodo"><summary>How do skills and subagents help?</summary>
          <p>Eight guides cover memory, projects, monitoring, reporting, delegation, improvement, maintenance and administration. They help the assistant select context, review updates, divide and verify work, and control changes and recovery.</p>
          <p>A guide defines a procedure. A subagent analyses an assigned part of the task. Up to three may work in parallel at one level. The main session verifies their findings and keeps the original permission limits.</p></details>
        </section>
        <section id="af-decisiones"><p class="kicker">14 design decisions</p><h2>Design problems and decisions</h2>
          <p>These decisions draw on my experience with the original assistant. The notice exercise demonstrates some of them with fictional data.</p>
          ${[[1,2,3,4],[5,6,8,14],[7,9,10],[11,12,13]].map((grupo,j)=>`
          <h3>${grupos[j]}</h3>
          ${grupo.map(d=>{
            const [titulo,razon,limite]=decisiones[d-1];
            return `<details class="metodo" id="af-d${d}"><summary><span><small>${numero(d)}</small>${temas[d-1]}</span></summary>
            <h4>${titulo}</h4><p>${razon}</p><p><strong>Limit.</strong> ${limite}</p>
            <button class="af-link" data-volver>↑ Back to the request</button></details>`;
          }).join("")}`).join("")}
        </section>
      </div>
      <div class="botones" style="justify-content:center"><a href="${repositorio}" target="_blank" rel="noopener noreferrer">View the assistant code and Python tests on GitHub ${flecha}</a></div>
      <div class="columnas"><div><h2>My contribution</h2><p>${p.aportacion}</p></div><div><h2>Scope</h2><p>${p.limite}</p></div></div>
      <div class="cierre linea"><span>${p.tecnologias.join(" · ")}</span></div>`;
  }
  function seleccion(id,componente){
    const ruta=rutas.find(r=>r.id===id)||rutas[0];
    const index=piezas.findIndex(p=>p[0]===componente);
    return [ruta,index<0?ruta.inicial:index];
  }
  const origen=(r,i)=>`${r.id}/${piezas[i][0]}`;
  // En una sola columna se pueden leer las dos respuestas a la vez.
  const dosColumnas=matchMedia("(min-width:941px)");
  function agruparPreguntas(){
    for(const pregunta of document.querySelectorAll(".af-inicios > details")){
      if(dosColumnas.matches)pregunta.setAttribute("name","af-inicios");
      else pregunta.removeAttribute("name");
    }
  }
  dosColumnas.addEventListener("change",agruparPreguntas);
  function mapa(el,p,args){
    el.innerHTML=ficha(p);
    agruparPreguntas();
    $("af-ir-mapa").onclick=()=>{
      const mapa=$("af-mapa");
      mapa.tabIndex=-1;
      mapa.focus();
      mapa.scrollIntoView({block:"start"});
    };
    let [r,i]=args.length ? seleccion(...args) : seleccion("python");

    const tablero=el.querySelector(".af-tablero");
    const entradas=el.querySelectorAll("[data-encargo]");
    const nodos=el.querySelectorAll("[data-pieza]");
    const irAviso=paso=>`${raiz}/aviso/lost-reply/${paso}/${origen(r,i)}`;
    const base=origen(rutas[0],rutas[0].inicial);
    $("af-atajo").href=`${raiz}/aviso/lost-reply/E1/${base}/general`;
    $("af-ofertas").href=`${raiz}/presupuestos/${base}/ofertas/original/base/general`;
    function actualizar(cambiaRuta){
      if(cambiaRuta){
        tablero.style.setProperty("--activo",`var(--${r.color})`);
        entradas.forEach(b=>b.setAttribute("aria-pressed",b.dataset.encargo===r.id));
        tablero.querySelector(".af-hilos").innerHTML=conexiones(r);
      }
      nodos.forEach((b,k)=>{
        const activo=r.activas.includes(k);
        b.classList.toggle("participa",activo);
        b.setAttribute("aria-pressed",i===k);
        b.setAttribute("aria-label",`${piezas[k][1]}, ${activo?"in use":"outside this request"}`);
      });
      const [d,razon]=r.motivos[i];
      el.querySelectorAll("#af-decisiones details").forEach(panel=>{
        const vinculado=panel.id==="af-d"+d;
        panel.classList.toggle("af-vinculada",vinculado);
        panel.querySelector("[data-volver]").textContent="↑ Back to "+piezas[i][1];
      });

      tablero.querySelector(".af-respuesta").innerHTML=`
        <span class="kicker">Illustrated example</span>
        <p class="af-frase">«${r.pregunta}»</p>
        <h3>${r.resultado}</h3><p>${r.detalle}</p><p><strong>${criterios[rutas.indexOf(r)]}</strong></p>
        ${r.id==="ofertas"?`<a class="af-link" href="${raiz}/presupuestos/${origen(r,i)}">See the PDFs and the n8n runs →</a>`:""}
        ${r.id==="plazos"?`<a class="af-link" href="${irAviso("R1")}">Recover the missing page →</a>`:""}
        <div class="af-motivo"><h3>${piezas[i][1]} <small>${r.activas.includes(i)?"Would take part":"Would stay out"}</small></h3>
        <p>${piezas[i][2]} ${razon}</p>
        <button class="af-link" id="af-explica">See decision ${numero(d)} · ${temas[d-1]} ↓</button></div>`;
      $("af-explica").onclick=()=>{
        const decision=$("af-d"+d);
        decision.open=true;
        decision.querySelector("summary").focus({preventScroll:true});
        decision.scrollIntoView({block:"start"});
      };
    }
    function elegir(ruta,pieza){
      const cambia=ruta!==r;
      r=ruta;
      i=pieza;
      history.replaceState(null,"",`${raiz}/${origen(r,i)}`);
      actualizarIdioma();
      actualizar(cambia);
    }
    function acercar(destino,block="nearest"){
      const rect=destino.getBoundingClientRect();
      if(rect.top<0||rect.bottom>innerHeight)destino.scrollIntoView({block});
    }
    entradas.forEach((b,k)=>b.onclick=()=>{
      elegir(rutas[k],rutas[k].inicial);
      acercar(tablero,"start");
    });
    nodos.forEach((b,k)=>b.onclick=event=>{
      elegir(r,k);
      if(!event.detail)return;
      if(innerWidth<=940)acercar(tablero.querySelector(".af-respuesta"));
      else acercar(tablero);
    });
    el.querySelectorAll("[data-volver]").forEach(b=>b.onclick=()=>{
      nodos[i].focus({preventScroll:true});
      $("af-mapa").scrollIntoView({block:"start"});
    });
    actualizar(true);
    const decision=$("af-d"+args[3]);
    if(args[2]==="decision"&&decision){
      decision.open=true;
      requestAnimationFrame(()=>decision.scrollIntoView({block:"start"}));
    }
  }

  const titulos={
    "lost-reply":"Reply lost",normal:"Inbox replies on send",
    "blocked-retry":"Click Send again",unavailable:"What if the lookup fails?",
    discard:"Draft discarded",edited:"Approved text changed",
    empty:"Two empty sources","incomplete-empty":"One source unavailable"
  };
  const fases={review:"Review",resume:"Resume",draft:"Draft",approve:"Approve",send:"Send",verify:"Verify",discard:"Discard",edit:"Edit",replay:"Repeat"};
  const estados={partial:"Partial coverage",complete:"Complete coverage",draft:"Draft",approved:"Approved",pending:"Unconfirmed",confirmed:"Confirmed",discarded:"Discarded"};
  const escapar=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  function mensaje(s){
    const textos={
      incomplete:s.references===0?["Zero results and one missing source.","The bulletin is empty and the calendar is missing. We still need the calendar to know whether any calls close today."]:["A calendar page is missing.","A coordinator checks which training calls close today. The bulletin and calendar both mention C-17. The second calendar page was unavailable."],
      no_notices:["No new calls in this period.","Both sources responded. Neither listed any new calls in the period reviewed."],
      ready_to_draft:["One call closes today.","The retry fetched only the second calendar page. It lists C-24, which closes at 14:00 UTC. C-17 closes on another day."],
      draft_created:["Notify the team?","Alfred drafts a notice for the training team. You can approve this version or discard it."],
      approved:["This version is approved.","Approval covers the text and recipient shown here. Try changing the text or simulating a lost reply."],
      discarded:["The draft was discarded.","The review ends here. The decision to discard the notice is recorded."],
      approval_required:["The revised draft needs approval.","A request for review was added. The deadline stays the same, and the previous approval covered only version one."],
      reply_lost:["Did the notice arrive?","Alfred tried to tell the team that C-24 closes today at 14:00 UTC. The receipt is missing. Before sending it again, check whether the mailbox already received it."],
      historical_response:["The previous response is replayed.","The second click carries the same reference. Alfred recognises the request and returns its previous result. Delivery remains unconfirmed."],
      send_blocked:s.state==="pending"?["The repeat send is blocked.","The original delivery is still unconfirmed. A request with a new ID cannot reuse the same approval."]:["The send is blocked.","The text changed after approval. Review and approve the new version before sending."],
      confirmed:s.action==="send"?["The inbox confirms delivery.","The reply matches the reference, version, recipient and approved text. The case can be closed."]:["The original delivery is confirmed.","Alfred looked up the original receipt. Its reference and content match the approval, so the first send is confirmed."],
      inbox_unavailable:["Delivery is still unconfirmed.","The inbox did not respond to the lookup. The notice awaits manual review. Open the simulated inbox to see what happened."]
    };
    return textos[s.reason];
  }
  // Solo se cambia de caso donde las secuencias comparten los pasos anteriores.
  function caminos(c,s){
    if(c==="empty")return [["Compare with one source missing","incomplete-empty","R1"]];
    if(c==="incomplete-empty")return [["Compare with two empty sources","empty","R1"]];
    const opciones={
      R1:[["Recover the missing page",c,"R2"]],
      R2:[["Draft the notice",c,"D1"]],
      D1:[["Approve the notice",c==="discard"?"lost-reply":c,"P1"],["Discard","discard","X1"]],
      P1:[["Send and simulate a lost reply",["edited","normal"].includes(c)?"lost-reply":c,"E1"],["Send with a reply","normal","E1"],["Edit the text","edited","M1"]],
      M1:[["Try sending before reapproval","edited","E1"]],
      E1:s.reason==="reply_lost"?[["Check delivery","lost-reply","V1"]]:[],
      "E1-again":[["Simulate a new send",c,"E2"]],
      E2:[["Check delivery",c,"V1"]]
    };
    return opciones[s.id]||[];
  }
  function evidencia(t,s){
    const prueba=datosAlfred.pruebas[s.check];
    const {observer,...datos}=s;
    return `<details class="metodo af-evidencia"><summary>Related Python test ID · ${s.check}</summary>
      <p>This excerpt shows the rule tested in <a class="af-link" href="${repositorio}/blob/main/${prueba.archivo}" target="_blank" rel="noopener noreferrer">${prueba.archivo} ${flecha}</a>. This step's log comes from <code>${t.case}.json</code>.</p>
      <pre tabindex="0" aria-label="Test excerpt">${escapar(prueba.codigo)}</pre>
      <p class="kicker">Sender log · ${t.case} · ${s.id}</p>
      <pre tabindex="0" data-registro aria-label="Step data">${escapar(JSON.stringify(datos,null,2))}</pre>
      <h3>Run locally</h3><p>Download <a class="af-link" href="${repositorio}" target="_blank" rel="noopener noreferrer">Alfred on GitHub ${flecha}</a>. With Python 3.12, run both commands from the project directory. The web page replays saved results.</p>
      <pre tabindex="0">python -m briefing scenario ${t.case} --json\npython -m unittest discover -s tests</pre>
      <p>Briefing ${t.program_version} · format ${t.format_version} · fixture ${t.fixture} · ${t.start} to ${t.now}</p>
      </details>`;
  }
  function buzon(s){
    return `<details class="af-buzon"><summary>What you can see as an observer <span aria-hidden="true">＋</span></summary>
      <p>Observer view. The sender can confirm delivery only after receiving a valid receipt.</p>
      <dl>${["Attempts that reached the inbox","Messages stored","Deliveries confirmed to the sender"].map((n,i)=>`<div><dt>${n}</dt><dd>${s.observer[["calls","received","confirmed"][i]]}</dd></div>`).join("")}</dl>
      </details>`;
  }
  function aviso(el,[c,paso,id,pieza,contexto]){
    const [r,k]=seleccion(id,pieza);
    const retorno=origen(r,k);
    if(!Object.hasOwn(titulos,c))c="lost-reply";
    const t=datosAlfred.casos[c];
    const i=Math.max(0,t.steps.findIndex(s=>s.id===paso));
    const s=t.steps[i];
    const general=contexto==="general"||!id;
    const ruta=(nombre,p)=>`${raiz}/aviso/${nombre}/${p}/${retorno}${general?"/general":""}`;
    const [titulo,explicacion]=mensaje(s);
    const opciones=caminos(c,s);
    const destino=general?raiz:`${raiz}/${retorno}`;
    const regreso=general?"Back to Alfred’s demos":"Back to Alfred’s map";
    const final=i===t.steps.length-1;
    const n=s.notice;
    const pendiente=s.state==="pending"||s.state==="partial";
    const acento=pendiente?"naranja":s.state==="confirmed"?"menta":"violeta";
    el.innerHTML=`
        ${final?"":`<a class="af-link af-regreso" href="${destino}">← ${regreso}</a>`}
      <section class="af-aviso" style="--estado:var(--${acento})">
        <p class="kicker">Alfred · Test replay</p>
        <div class="af-caso">
          <div class="af-duda">
            <h1>Avoid duplicate notices</h1>
            <p class="kicker">Step ${i+1} of ${t.steps.length} · Saved test</p>
            ${s.reason==="reply_lost"?`<p>The notice had already been approved. The test inbox did not return a delivery receipt.</p>`:""}
            <h2>${titulo}</h2>
            <p class="bajada">${explicacion}</p>
            <div class="af-opciones">${opciones.map(([label,caso,p])=>`<a href="${ruta(caso,p)}">${label} →</a>`).join("")}
            ${final?`<a href="${destino}">${regreso} →</a>`:""}</div>
            <p class="af-nota">Saved Python results from a simulated inbox. The choices replay decisions from the test.</p>
          </div>
          <div class="af-recibo">
            <p class="kicker">${n?"What Alfred knows":"Sources checked"}</p>
            <h2>${estados[s.state]}</h2>
            ${n?`<div class="af-sobre">${icono("aviso")}<div><span lang="en">${escapar(n.recipient)}</span> · Version ${n.version}<p lang="en">${escapar(n.body)}</p></div></div>`:
              `<p>${s.references} ${s.references===1?"reference":"references"} · ${s.codes.length} ${s.codes.length===1?"call":"calls"} ${s.codes.join(", ")}</p>`}
            <div class="af-cobertura"><span>Bulletin ${s.coverage.bulletin?"complete":"incomplete"}</span><span>Calendar ${s.coverage.calendar?"complete":"incomplete"}</span></div>
            ${buzon(s)}
          </div>
        </div>
        <div class="af-paso">
          ${i?`<a class="af-link" href="${ruta(c,t.steps[i-1].id)}">← Previous step</a>`:""}
          <button type="button" class="af-link" id="af-detalles" aria-expanded="false" aria-controls="af-panel">Details and variants</button>
        </div>
        <div id="af-panel" hidden>
          <p class="kicker">${titulos[c]}</p>
          <nav class="af-secuencia" aria-label="Replay steps">
            ${t.steps.map((e,j)=>j===i?`<span aria-current="step"><small>${numero(j+1)}</small> ${fases[e.action]}</span>`:`<a href="${ruta(c,e.id)}"><small>${numero(j+1)}</small> ${fases[e.action]}</a>`).join("")}
          </nav>
          <a class="af-link" href="${ruta("lost-reply","R1")}">Start the main scenario from the beginning ↺</a>
          <h3>Permission and receipt</h3>
          <p>Approval covers the agreed text and recipient. Editing the message requires fresh approval. Alfred confirms delivery only when the receipt matches the text, version and recipient. If the receipt is missing, Alfred checks the inbox before considering another send.</p>
          ${evidencia(t,s)}
          <section class="af-variantes"><h3>Eight variants</h3>
          <p>Jump to where each scenario changes. Use the earlier steps to see how it got there.</p>
          <div>${Object.entries(titulos).map(([nombre,texto])=>{
            const h=datosAlfred.casos[nombre];
            const inicio={"lost-reply":"E1","blocked-retry":"E1-again",edited:"M1"}[nombre]||h.steps.at(-1).id;
            return `<a class="af-link" href="${ruta(nombre,inicio)}">${texto} ${flecha}</a>`;
          }).join("")}</div>
          </section>
          <a class="af-link" href="${raiz}/${retorno}">Explore Alfred’s architecture →</a>
          <button type="button" class="af-link" id="af-cerrar">Close details ↑</button>
        </div>
      </section>`;
    const boton=$("af-detalles"), panel=$("af-panel");
    function desplegar(abrir){
      panel.hidden=!abrir;
      boton.setAttribute("aria-expanded",abrir);
      if(!abrir)boton.focus();
    }
    boton.onclick=()=>desplegar(panel.hidden);
    $("af-cerrar").onclick=()=>desplegar(false);
    panel.onkeydown=boton.onkeydown=e=>{if(e.key==="Escape"&&!panel.hidden)desplegar(false)};
  }
  function mostrar(el,p,args){
    if(args[0]==="aviso")aviso(el,args.slice(1));
    else if(args[0]==="presupuestos"){
      const [r,i]=seleccion(args[1],args[2]);
      presupuestos(el,origen(r,i),r.nombre,args.slice(3),!args[1]);
    }else mapa(el,p,args);
  }
  return {mostrar};
})();
