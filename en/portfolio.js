"use strict";

const $=id=>document.getElementById(id);
const languageLink=document.getElementById("espanol");
function updateLanguageLink(){
  const url=new URL("https://lfgcg27.github.io/");
  url.hash=location.hash;
  languageLink.href=url.href;
}
window.addEventListener("hashchange",updateLanguageLink);
updateLanguageLink();
const cv="../recursos/Luis-Flores-Godoy-CV-EN.pdf";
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
  if(id==="alfred")return '<span aria-hidden="true" class="pista">Did the notice arrive?</span>';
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
  const descargar=/\.(zip|pdf)$/i.test(url);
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
          <details>
            <summary><span>Vitaly <small>Technical Project Officer (AI and Automation)</small></span></summary>
            <p class="fecha">April 2025 – present</p>
            <p>I was the technical lead for the first phase of an internal AI portal. I reviewed AI-generated Python backend code, integrated n8n workflows and prepared the handover to the Technology team.</p>
            <p>To inform model selection, I compared ChatGPT, Gemini and Claude on writing and analysis tasks. I reviewed scores for anonymised responses and weighted the results by task.</p>
            <p>In Looker Studio I separated total users from recent activity so the team could see both reach and ongoing use.</p>
          </details>
          <details>
            <summary><span>Nubita Data Solutions <small>Data Engineering Intern</small></span></summary>
            <p class="fecha">March – July 2025</p>
            <p>In a synthetic inventory case, I used SQL in Snowflake to classify products by sales and calculate inventory turnover. In Power BI I showed how much to order and when to reorder.</p>
            <p>I learned to turn a metric into a purchasing decision. Products with similar sales can need different reorder schedules if their stock levels differ.</p>
          </details>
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
      <h2>What I work on</h2>
      <div class="tareas">
        <div><h3>AI evaluation</h3><p>I design tests for language models, compare errors and assess which answers are usable for each task.</p>
        <a href="#proyecto/inference-lab" class="enlace">Explore Inference Lab ${flecha}</a></div>
        <div><h3>Automation</h3><p>I connect services using n8n, APIs and webhooks. I have integrated Supabase search with language model APIs.</p>
        <a href="#proyecto/alfred" class="enlace">Explore Alfred ${flecha}</a></div>
        <div><h3>Data analysis</h3><p>I check data with Python and SQL and use Power BI and Looker Studio to explain results to teams.</p>
        <a href="#proyecto/orderlens" class="enlace">Explore OrderLens ${flecha}</a></div>
      </div>
    </section>
    <div class="botones">${accion(["Download CV",cv])}${accion(["LinkedIn",linkedin])}${accion(["GitHub",github])}<a href="#contacto">Contact ${flecha}</a></div>`;
}
function contacto(){
  return `${volver()}
    <div class="cabecera"><p class="kicker">Contact · Badajoz, Spain</p>
    <h1>Get in touch</h1><p class="bajada">I'm interested in model evaluation, workflow automation and data analysis. You can reach me on LinkedIn.</p></div>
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
    const contenido=normalizar([p.titulo,p.tituloCorto,p.categoria,p.pregunta,p.descripcion,...(p.tecnologias||[])].join(" "));
    return palabras.every(palabra=>contenido.includes(palabra));
  });
  $("cantidad").textContent=lista.length+" of "+proyectos.length;
  $("listado").innerHTML=lista.map(p=>`<a class="fila" href="#proyecto/${p.id}">
    <div><span class="kicker">${p.categoria}</span><h2>${p.titulo}</h2></div>
    <p>${p.pregunta}</p>${flecha}</a>`).join("")||'<p class="vacio">Try another name or technology.</p>';
}

function ejemploModelos(){
  return `<div class="linea"><h2>Sol 6.2 · 24 questions</h2>
      <div class="selector"><button>First run</button><button>Repeat run</button></div></div>
    <p>Compare the same model at two effort levels. Each mark represents one question, in the same order for both settings.</p>
    <div class="comparacion" id="notas"></div>
    <p class="leyenda"><span>✓ Correct</span><span>× Incorrect</span></p>
    <p role="status" id="conclusion"></p>
    <a id="detalle" class="enlace" target="_blank" rel="noopener" hreflang="es">View original answers and answer keys (Spanish) ${flecha}</a>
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
    "Both scored 22 out of 24. They differed on four questions. Each got two right that the other missed.":
    "The tie disappeared on the same questions. High effort got all 24 right and medium effort missed four.";
  $("detalle").href=i===0?"../lab/explorar.html#empate":"../lab/explorar.html?vuelta=2#empate";
}
function ejemploVentas(){
  return `<div class="linea"><h2>Sales by channel</h2><div class="selector"><button>Direct join</button><button>Group by order</button></div></div>
    <p>Compare the two queries on the same data. Look at orders P01 and P02.</p>
    <div class="ventas">
      <table><thead><tr><th>Order</th><th>Channel</th><th>Amount</th></tr></thead><tbody id="filas"></tbody></table>
      <div role="status"><span id="recuento"></span><strong id="importe"></strong><p id="lectura"></p></div>
    </div>
    <div class="criterio">
      <h3>Which total would I use to make an investment decision?</h3>
      <p>I would confirm €60 in sales. Only €25 has a clear channel. Before comparing the website and the shop, I would review P02 (€20), listed under both channels, and P03 (€15), which has no channel.</p>
    </div>
    <details class="metodo">
      <summary>Why group before joining the tables?</summary>
      <p>We start with five confirmed orders. Before the join, we count the repeated sale P01 once, set aside P06 for conflicting amounts and set aside P07 for a missing amount.</p>
      <p>Joining each sale to all its matches repeats the amount for each channel row. P01 has two identical rows and P02 has two different channels. The direct join counts both orders twice.</p>
      <p>In the reconciliation query, <code>GROUP BY id</code> leaves one row per order and <code>COUNT(DISTINCT canal)</code> distinguishes duplicates from conflicts. A <code>LEFT JOIN</code> then retains sales with no channel.</p>
      <p>Switch views to see the difference. The original calculation compares Python and SQLite amounts by order and checks that all five sales and the €60 total are preserved.</p>
    </details>
    <details class="metodo" id="conexion">
      <summary>What if the shop connection fails?</summary>
      <p>This simulation uses a different batch. The first page gives a provisional subtotal of €55. The second returns HTTP 503. Python keeps the first page and retries the second once.</p>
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
    `<strong>€20 confirmed</strong>
    <p>Order A appears twice at €20 and counts once. Order B has conflicting amounts (€35 and €38) and goes to review. C is a valid €0 order. D is missing the amount and also goes to review.</p>`,
    `<strong>Report stopped</strong>
    <p>The second page is missing. The first page's €55 remains provisional. The program stops with a warning and withholds the incomplete total.</p>`
  ];
  function mostrar(i){
    botones.forEach((b,j)=>b.setAttribute("aria-pressed",i===j));
    $("respuesta-red").innerHTML=resultados[i];
  }
  botones.forEach((b,i)=>b.onclick=()=>mostrar(i));
  mostrar(0);
}
function verVentas(i){
  const ventas=ejemplos.ventas[i];
  $("filas").innerHTML=ventas.map(([id,canal,centimos])=>`
    <tr class="${["P01","P02"].includes(id)?"relevante":""}">
      <td>${id}</td><td>${({"Tienda":"Shop","Sin asignar":"Unassigned","En conflicto":"Conflict"})[canal]||canal}</td><td>€${centimos/100}</td>
    </tr>`).join("");
  $("recuento").textContent=ventas.length+" rows · "+(i===0?"Direct join":"Grouped by order");
  $("importe").textContent="€"+ventas.reduce((n,f)=>n+f[2],0)/100;
  $("lectura").textContent=i===0?
    "P01 and P02 are worth €20 each and both appear twice. P01 has a duplicate Web row. P02 has two different channels.":
    "Each sale now counts once. P02 still has a conflict and P03 is unassigned. €35 still needs a channel assignment.";
}
const demos=Object.assign(Object.create(null),{
  "inference-lab":{plantilla:ejemploModelos,mostrar:verRonda},
  orderlens:{plantilla:ejemploVentas,mostrar:verVentas,preparar:iniciarConexion}
});
function detalleProyecto(p){
  const ejemplo=demos[p.id];
  const siguiente=proyectos[(proyectos.indexOf(p)+1)%proyectos.length];
  const externas=(p.enlaces||[]).map(accion).join("");
  return `<div class="linea">${volver()} ${volver("proyectos","All projects")}</div>
    <div class="cabecera">
      <p class="kicker">${p.categoria}</p>
      <h1>${p.titulo}</h1>
      <h2>${p.pregunta}</h2>
      <p class="bajada">${p.descripcion||""}</p>
    </div>
    ${ejemplo?`<div id="demo">${ejemplo.plantilla()}</div>`:""}
    ${externas?`<div class="botones">${externas}</div>`:""}
    <div class="columnas">
      ${p.aportacion?`<div><h2>My contribution</h2><p>${p.aportacion}</p></div>`:""}
      ${p.limite?`<div><h2>Scope</h2><p>${p.limite}</p></div>`:""}
    </div>
    <div class="cierre linea">
      <span>${(p.tecnologias||[]).join(" · ")}</span>
      ${siguiente!==p?`<a class="enlace" href="#proyecto/${siguiente.id}">Next · ${siguiente.titulo} ${flecha}</a>`:""}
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
  elegir(0);
}

function navegar(){
  if(location.hash==="#proyecto/pedidos")history.replaceState(null,"","#proyecto/orderlens");
  updateLanguageLink();
  const ruta=location.hash.slice(1)||"inicio";
  const vistas={perfil,contacto,proyectos:catalogo};
  const seccion=ruta.startsWith("proyecto/alfred/")?"proyecto/alfred":ruta;
  const proyecto=proyectos.find(p=>seccion==="proyecto/"+p.id);
  if(!proyecto&&ruta!=="inicio"&&!Object.hasOwn(vistas,ruta)){
    location.replace("#proyectos");
    return;
  }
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
    document.title=interior.querySelector("h1").textContent+" · Luis Flores Godoy";
    interior.focus({preventScroll:true});
  }
  actualizarEscena();
  window.scrollTo(0,ruta==="proyectos"&&vistaAnterior.startsWith("proyecto/")?posicion:0);
  if($("af-mapa")&&vistaAnterior.startsWith("proyecto/alfred/aviso/")&&!inicio){
    $("af-mapa").scrollIntoView({block:"start"});
    interior.querySelector("[data-pieza][aria-pressed=true]").focus({preventScroll:true});
  }
  vistaAnterior=ruta;
}
dibujarFirma();
destacar();
const actualizarEscena=crearEscena();
history.scrollRestoration="manual";
window.addEventListener("hashchange",navegar);
navegar();
