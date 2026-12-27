"use strict";

const $=id=>document.getElementById(id);
const cv="../recursos/Luis-Flores-Godoy-CV-EN.pdf?v=perfil-2612";
const github="https://github.com/lfgcg27";
const linkedin="https://www.linkedin.com/in/luis-flores-godoy/";
const destacados=proyectos.filter(p=>p.destacado);
const seleccion=destacados.length?destacados:proyectos;
const porPagina=3;
const paginas=Math.ceil(seleccion.length/porPagina);
let pagina=0;
let busqueda="";
let posicion=0;
let vistaAnterior="";
const flecha='<i aria-hidden="true"></i>';
const pasos=document.querySelector(".pasos");

function pista(id){
  if(id==="inference-lab"){
    const [medio,alto]=Object.values(ejemplos.rondas[0]);
    const distintas=ejemplos.preguntas.filter(k=>medio.includes(k)!==alto.includes(k));
    const marcas=ejemplos.preguntas.map(k=>distintas.includes(k)?'<b class="distinta"></b>':'<b></b>');
    return `<span aria-hidden="true" class="pista"><span class="serie">${marcas.join("")}</span> ${distintas.length} differences</span>`;
  }
  if(id==="orderlens"){
    const [cruce,agrupados]=ejemplos.ventas;
    return `<span aria-hidden="true" class="pista">${cruce.length} rows → <strong>${agrupados.length} orders</strong></span>`;
  }
  if(id==="alfred")return '<span aria-hidden="true" class="pista">Where did we leave off?</span>';
  return "";
}

function destacar(){
  const grupo=seleccion.slice(pagina*porPagina,(pagina+1)*porPagina);
  $("inicio").classList.toggle("trio",grupo.length===3);
  $("destacados").innerHTML=grupo.map((p,i)=>`
    <a class="destino ${["norte","sur","centro"][i]}" href="#proyecto/${p.id}">
      <span class="punto" aria-hidden="true"></span>
      <span class="tipo">${p.categoria}</span>
      <span class="titulo"><span>${p.tituloCorto||p.titulo}</span> ${flecha}</span>
      <span class="pregunta">${p.pregunta}</span>
      ${pista(p.id)}
    </a>`).join("");
  pasos.hidden=paginas<2;
  pasos.querySelector("span").textContent="Featured projects "+(pagina+1)+" / "+paginas;
}
pasos.querySelectorAll("button").forEach((boton,i)=>{
  boton.onclick=()=>{
    pagina=(pagina+(i?1:-1)+paginas)%paginas;
    destacar();
    actualizarEscena();
  };
});

function volver(destino="inicio",texto="Home"){
  return `<a class="volver" href="#${destino}"><span aria-hidden="true">←</span> ${texto}</a>`;
}
function accion([texto,url]){
  if(/^(?:\.\.\/)?lab\//.test(url))return `<a href="${url}">${texto} <span aria-hidden="true">→</span></a>`;
  const descargar=url===cv||/\.(zip|pdf)$/i.test(url);
  return `<a href="${url}" ${descargar?'download':'target="_blank" rel="noopener noreferrer"'}>${texto}
    ${descargar?'<span class="download" aria-hidden="true"></span>':flecha}</a>`;
}
function perfil(){
  return `${volver()}
    <div class="cabecera">
      <p class="kicker">About me</p><h1>Luis Flores Godoy</h1>
      <p class="bajada">Physics taught me to test models against observations. Today I work with business teams to decide which tasks to entrust to AI and which results need review.</p>
    </div>
    <div class="trayectoria">
      <div>
        <section>
          <h2>Experience</h2>
          <div class="puesto">
            <h3>Vitaly</h3>
            <p>Technical Project Officer (AI and Automation)</p>
            <p class="fecha">April 2025 – present</p>
            <p class="aporte-visible">Technical lead for the first phase of an internal AI portal, including n8n workflows.</p>
            <details><summary>More about Vitaly</summary>
            <p>I was the technical lead for the first phase of an internal AI portal. I reviewed AI-generated Python backend code, integrated n8n workflows and prepared the handover to the Technology team.</p>
            <p>To inform model selection, I compared ChatGPT, Gemini and Claude on writing and analysis tasks. I reviewed scores for anonymised responses and weighted the results by task.</p>
            <p>In Looker Studio I separated total users from recent activity so the team could see both reach and ongoing use.</p>
            </details>
          </div>
          <div class="puesto">
            <h3>Nubita Data Solutions</h3>
            <p>Data Engineering Intern</p>
            <p class="fecha">March – July 2025</p>
            <p class="aporte-visible">Used SQL and Power BI to decide when to reorder in a synthetic inventory case.</p>
            <details><summary>More about Nubita Data Solutions</summary>
            <p>In a synthetic inventory case, I used SQL in Snowflake to classify products by sales and calculate inventory turnover. In Power BI I showed how much to order and when to reorder.</p>
            <p>I learned to turn a metric into a purchasing decision. Products with similar sales can need different reorder schedules if their stock levels differ.</p>
            </details>
          </div>
        </section>
        <section class="idiomas">
          <h2>Languages</h2>
          <p><strong>English · Cambridge B2</strong><br>Comfortable working in English.</p>
          <p><strong>Spanish</strong> · Native</p>
        </section>
      </div>
      <section class="estudios">
        <h2>Education</h2>
        <details>
          <summary>Master’s in Big Data and Data Science</summary>
          <p class="fecha">Universidad Internacional de Valencia · 2024 – 2025</p>
          <p>I prepared data with Python and pandas, trained machine learning models and compared how they performed. I was especially interested in where each model made mistakes.</p>
        </details>
        <details>
          <summary>Electronic Systems Engineering · university-specific master’s qualification</summary>
          <p class="fecha">TECH · 2023 – 2024</p>
          <p>I added an engineering perspective to my physics background and learned to break systems into components and study how they interact.</p>
        </details>
        <details>
          <summary>BSc in Physics</summary>
          <p class="fecha">Universidad de Extremadura · 2018 – 2024</p>
          <p>I learned to model problems mathematically, analyse data and test predictions against observations using scientific programming.</p>
        </details>
        <details>
          <summary>Erasmus exchange in Physics · Florence</summary>
          <p class="fecha">Università degli Studi di Firenze · 2022 – 2023</p>
          <p>During my degree I spent an academic year studying physics in Florence and working in an international university setting.</p>
        </details>
      </section>
    </div>
    <section class="practica">
      <h2>What I work on</h2><p>Each area links to a related personal project.</p>
      <div class="tareas">
        <div><h3>AI evaluation</h3><p>I design tests for language models, compare errors and assess which answers are usable for each task.</p>
        <a href="#proyecto/inference-lab" class="enlace">Compare AI errors in Inference Lab ${flecha}</a></div>
        <div><h3>Automation</h3><p>I connect services using n8n, APIs and webhooks. I have integrated Supabase search with language model APIs.</p>
        <a href="#proyecto/alfred/presupuestos/ofertas/agentes/ofertas/original/base/perfil" class="enlace">Alfred demo · Reviewing quotes with n8n ${flecha}</a></div>
        <div><h3>Data analysis</h3><p>I check data with Python and SQL and use Power BI and Looker Studio to explain results to teams.</p>
        <a href="#proyecto/orderlens" class="enlace">See how OrderLens checks sales totals ${flecha}</a></div>
      </div>
    </section>
    <div class="botones">${accion(["Download CV",cv])}${accion(["LinkedIn",linkedin])}${accion(["GitHub",github])}<a href="#contacto">Contact ${flecha}</a></div>`;
}
function contacto(){
  return `${volver()}
    <div class="cabecera"><p class="kicker">Contact · Badajoz, Spain</p>
    <h1>Get in touch</h1><p class="bajada">I'm interested in model evaluation, AI workflow automation and data analysis. You can reach me on LinkedIn.</p></div>
    <div class="botones">${accion(["Contact me on LinkedIn",linkedin])}${accion(["GitHub",github])}${accion(["Download CV",cv])}</div>
    <a class="enlace" href="#perfil">View my experience ${flecha}</a>`;
}
function catalogo(){
  return `${volver()}
    <div class="cabecera"><p class="kicker">Luis Flores Godoy</p><h1>All projects</h1></div>
    <div class="filtros" ${proyectos.length<6?"hidden":""}>
      <input id="buscar" type="search" aria-label="Search projects" placeholder="Search by project, topic or technology">
      <span id="cantidad" role="status"></span>
    </div>
    <div id="listado"></div>`;
}
function filtrar(){
  const normalizar=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const palabras=normalizar(busqueda).trim().split(/\s+/);
  const lista=proyectos.filter(p=>{
    const contenido=normalizar([p.titulo,p.tituloCorto,p.categoria,p.resumen,p.funcion,p.descripcion,...(p.tecnologias||[])].join(" "));
    return palabras.every(palabra=>contenido.includes(palabra));
  });
  $("cantidad").textContent=lista.length+" of "+proyectos.length;
  $("listado").innerHTML=lista.map(p=>`<a class="fila" href="#proyecto/${p.id}">
    <div><span class="kicker">${p.categoria}</span><h2>${p.titulo}</h2></div>
    <p>${p.resumen}</p>${flecha}</a>`).join("")||'<p class="vacio">Try another name or technology.</p>';
  document.querySelectorAll("#listado .fila").forEach(dibujarFirmaProyecto);
}

function ejemploModelos(){
  return `<div class="linea"><h2>First example · Comparing two settings</h2>
      <div class="selector"><button>First run</button><button>Repeat run</button></div></div>
    <p>These are saved GPT-6.2 Sol responses. Each position represents the same question in both rows.</p>
    <p class="leyenda"><span>✓ Correct</span><span>× Incorrect</span></p>
    <div class="comparacion" id="notas"></div>
    <p role="status" id="conclusion"></p>
    <a id="detalle" class="enlace" hreflang="en">View original answers and answer keys ${flecha}</a>
    <div class="criterio">
      <h3>Would I choose high effort by default?</h3>
      <p>Two runs are too few to make that decision. For order processing, I would first check whether high effort avoids accepting contradictory data. A mistaken acceptance can cost more than an unnecessary review.</p>
    </div>
    <details class="metodo">
      <summary>How I compared the answers</summary>
      <p>Both settings answered the same two 12-question forms. I matched the outcomes by question ID and compared which answers were correct.</p>
      <p>In the first run, medium effort missed X07 and X12. High effort missed X09 and Y04. Four questions were answered correctly by only one setting. The total score hides those differences.</p>
      <p>I repeated the comparison with the same questions to check whether the pattern held. Switch runs above to see the results and inspect the original answers.</p>
    </details>`;
}
function verRonda(i){
  const ronda=ejemplos.rondas[i];
  $("notas").innerHTML=Object.entries(ronda).map(([nivel,errores])=>`
    <div class="resultado">
      <span>${nivel==="Medio"?"Medium":"High"} effort</span>
      <div class="marcas" role="img" aria-label="Incorrect answers: ${errores.join(", ")||"none"}">
        ${ejemplos.preguntas.map(k=>errores.includes(k)?
          `<b class="fallo" title="${k} · Incorrect">×</b>`:`<b title="${k} · Correct">✓</b>`).join("")}
      </div>
      <strong>${24-errores.length} / 24</strong>
    </div>`).join("");
  $("conclusion").textContent=i===0?
    "Both got 22 out of 24 right. They agreed on 20 correct answers. On the other four questions, each setting got two right that the other missed. In one question, the proposed production cost was 90, one below the minimum of 91.":
    "I ran the same questions again. This time, high effort got four more right, with 24 correct compared with 20 at medium effort.";
  const segunda=i===1?"&vuelta=2":"";
  $("detalle").href="../lab/explorar.html?lang=en&desde=ficha&v=pasos-2712-1"+segunda+"#empate";
  const demo=document.querySelector(".entrar-lab a");
  demo.href=demo.href.split("?")[0]+"?desde=ficha&v=pasos-2712-1"+segunda+"#ejemplo";
}
function ejemploVentas(){
  return `<div class="linea"><h2>Sales by channel</h2><div class="selector"><button>Joined rows</button><button>Count each order once</button></div></div>
    <p>Five confirmed orders in this fictional exercise total €60. An order can have several channel records. The joined report shows €100. Which orders were counted twice?</p>
    <div class="ventas">
      <table><thead><tr><th>Order</th><th>Channel</th><th>Amount</th></tr></thead><tbody id="filas"></tbody></table>
      <div role="status"><span id="recuento"></span><strong id="importe"></strong><p id="lectura"></p></div>
    </div>
    <div class="criterio">
      <h3>Which total would I use to make an investment decision?</h3>
      <p>Confirmed sales total €60. The channel is clear for €25 (€20 web and €5 shop). The remaining €35 needs a channel (€20 for P02 with two channels and €15 for P03 with none). P05 is a valid €0 order. I would resolve P02 and P03 before allocating the budget.</p>
    </div>
    <details class="metodo">
      <summary>Why group before joining the tables?</summary>
      <ol><li>Validate sale amounts. Count the repeated sale P01 once, set aside P06 for conflicting amounts and P07 for the missing amount. Five sales remain. The SQL groups records by order ID with <code>GROUP BY id</code>.</li><li>Check each order’s channel records separately. <code>COUNT(DISTINCT canal)</code> counts different channels, so the two identical web records for P01 count as one channel while P02 stays in review.</li><li>Keep all five sales, including orders with no channel. A <code>LEFT JOIN</code> preserves those orders in the report.</li></ol>
      <p>Switch views to see the difference. The original calculation compares Python and SQLite amounts by order and checks that all five sales and the €60 total are preserved.</p>
    </details>
    <details class="metodo" id="conexion">
      <summary>Another batch · Prevent an incomplete report</summary>
      <p>In this saved local test, orders A–D belong to a separate batch. The shop sends records in two parts. At the second part the server is temporarily unavailable (HTTP 503). Python keeps the first part, with a provisional €55 subtotal, and requests only the missing part once more.</p>
      <div class="selector red" role="group" aria-label="Retry outcome">
        <button type="button" aria-pressed="true">Retry succeeds</button>
        <button type="button" aria-pressed="false">Retry fails</button>
      </div>
      <div id="respuesta-red" role="status" aria-atomic="true"></div>
      <p>Choose an outcome to see the saved result from the local simulation. The web page works offline.</p>
    </details>`;
}

function iniciarConexion(){
  const botones=document.querySelectorAll("#conexion button");
  const resultados=[
    `<strong>Both parts received</strong>
    <p>€20 from A and €0 from C are confirmed. A appears twice and counts once. B has conflicting amounts (€35 and €38) and D has a missing amount. Both need review.</p>`,
    `<strong>Report stopped</strong>
    <p>One part is still missing. The program stops the report and keeps the provisional €55 subtotal from the first part.</p>`
  ];
  function mostrar(i){
    $("conexion").dataset.opcion=i;
    botones.forEach((b,j)=>b.setAttribute("aria-pressed",i===j));
    $("respuesta-red").innerHTML=resultados[i];
  }
  botones.forEach((b,i)=>b.onclick=()=>mostrar(i));
  $("conexion").open=leerOpcionDemo("lote");
  mostrar(Number(leerOpcionDemo("reintento")));
}
function verVentas(i){
  const ventas=ejemplos.ventas[i];
  $("filas").innerHTML=ventas.map(([id,canal,centimos])=>`
    <tr class="${["P01","P02"].includes(id)?"relevante":""}">
      <td>${id}</td><td>${({"Tienda":"Shop","Sin asignar":"Unassigned","En conflicto":"Conflict"})[canal]||canal}</td><td>€${centimos/100}</td>
    </tr>`).join("");
  $("recuento").textContent=ventas.length+(i===0?" rows · Joined records":" orders · Counted once");
  $("importe").textContent="€"+ventas.reduce((n,f)=>n+f[2],0)/100;
  $("lectura").textContent=i===0?
    "P01 repeats the web channel. P02 appears under two different channels. Each adds an extra €20 to the report. Removing identical rows would still leave P02 counted twice.":
    "€25 has a clear sales channel and €35 is still unassigned. P02 has conflicting channels and P03 has none.";
}
const demos=Object.assign(Object.create(null),{
  "inference-lab":{plantilla:ejemploModelos,mostrar:verRonda},
  orderlens:{plantilla:ejemploVentas,mostrar:verVentas,preparar:iniciarConexion}
});
function detalleProyecto(p){
  const ejemplo=demos[p.id];
  const siguiente=proyectos[(proyectos.indexOf(p)+1)%proyectos.length];
  const [principal,...resto]=p.enlaces||[];
  const casos=p.id==="inference-lab"?resto.slice(0,-1):[];
  const externas=principal?accion(casos.length?resto.at(-1):principal):"";
  return `<div class="linea">${vueltaFicha()}</div>
    <div class="cabecera">
      <p class="kicker">${p.categoria}</p>
      <h1>${p.titulo}</h1>
      <h2>${p.funcion}</h2>
      <p class="bajada">${p.descripcion||""}</p>
    </div>
    ${casos.length?`<div class="botones entrar-lab">${accion(principal)}
      <a href="../lab/en.html?desde=ficha&v=pasos-2712-1#menu">Explore cases →</a>
      <a href="../lab/comparar.html?lang=en&desde=ficha&v=pasos-2712-1#nuevo">Create a study →</a></div>`:""}
    ${ejemplo?`<div id="demo">${ejemplo.plantilla()}</div>`:""}
    ${externas?`<div class="botones">${externas}</div>`:""}
    ${casos.length?`<details class="metodo"><summary>Other cases</summary><div class="botones">${casos.map(accion).join("")}</div></details>`:""}
    <div class="columnas">
      ${p.aportacion?`<div><h2>My contribution</h2><p>${p.aportacion}</p></div>`:""}
      ${p.limite?`<div><h2>Scope</h2><p>${p.limite}</p></div>`:""}
    </div>
    <div class="cierre linea">
      <span>${(p.tecnologias||[]).join(" · ")}</span>
      ${siguiente!==p?`<a class="enlace" href="#proyecto/${siguiente.id}">Next · ${siguiente.titulo} · ${siguiente.pistaSiguiente} ${flecha}</a>`:""}
    </div>`;
}
function iniciarDemo(demo){
  demo.preparar?.();
  const botones=document.querySelectorAll("#demo > .linea .selector button");
  function elegir(i){
    botones.forEach((b,j)=>b.setAttribute("aria-pressed",j===i));
    $("demo").dataset.opcion=i;
    demo.mostrar(i);
  }
  botones.forEach((b,i)=>b.onclick=()=>elegir(i));
  const clave=location.hash==="#proyecto/inference-lab"?"ronda":"ventas";
  elegir(Number(leerOpcionDemo(clave)));
}

function leerOpcionDemo(clave){
  return recorrido.opcion(clave);
}

function navegar(){
  if(location.hash==="#contenido"&&vistaAnterior){
    history.replaceState(history.state,"","#"+vistaAnterior);
    saltarAlContenido();
    return;
  }
  if(location.hash==="#proyecto/pedidos")history.replaceState(null,"","#proyecto/orderlens");
  const ruta=location.hash.slice(1)||"inicio";
  const vistas={perfil,contacto,proyectos:catalogo};
  const seccion=ruta.startsWith("proyecto/alfred/")?"proyecto/alfred":ruta;
  const proyecto=proyectos.find(p=>seccion==="proyecto/"+p.id);
  if(!proyecto&&ruta!=="inicio"&&!Object.hasOwn(vistas,ruta)){
    location.replace("#proyectos");
    return;
  }
  recorrido.preparar(ruta,vistaAnterior);
  if(vistaAnterior==="proyectos")posicion=scrollY;
  const inicio=ruta==="inicio";
  const interior=$("interior");
  $("inicio").hidden=!inicio;
  interior.hidden=inicio;
  if(inicio){
    document.title="Luis Flores Godoy · Applied AI and data";
    if(vistaAnterior)document.querySelector(".marca").focus({preventScroll:true});
  }else{
    interior.dataset.pagina=proyecto?.id||ruta;
    if(proyecto?.id==="alfred"){
      alfred.mostrar(interior,proyecto,ruta.split("/").slice(2));
    }else{
      interior.innerHTML=proyecto?detalleProyecto(proyecto):vistas[ruta]();
    }
    if(proyecto&&demos[proyecto.id])iniciarDemo(demos[proyecto.id]);
    if(ruta==="proyectos"){
      $("buscar").value=busqueda;
      $("buscar").oninput=e=>{busqueda=e.target.value;filtrar()};
      filtrar();
    }
    document.title=(ruta==="perfil"?"Experience and education":interior.querySelector("h1").textContent)+" · Luis Flores Godoy";
    interior.focus({preventScroll:true});
  }
  actualizarEscena();
  window.scrollTo(0,ruta==="proyectos"&&vistaAnterior.startsWith("proyecto/")?posicion:0);
  recorrido.mostrar(ruta);
  vistaAnterior=ruta;
}
function saltarAlContenido(){
  const encabezado=document.querySelector("#inicio:not([hidden]) h1,#interior:not([hidden]) h1");
  if(!encabezado)return;
  encabezado.tabIndex=-1;
  encabezado.focus({preventScroll:true});
  encabezado.scrollIntoView({block:"start"});
}
document.querySelector(".skip").addEventListener("click",event=>{
  event.preventDefault();
  saltarAlContenido();
});
dibujarFirma();
destacar();
const actualizarEscena=crearEscena();
history.scrollRestoration="manual";
window.addEventListener("hashchange",navegar);
navegar();
