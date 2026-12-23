"use strict";

const $=id=>document.getElementById(id);
const cv="recursos/Luis-Flores-Godoy-CV.pdf";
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
    return `<span aria-hidden="true" class="pista"><span class="serie">${marcas.join("")}</span> ${distintas.length} diferencias</span>`;
  }
  if(id==="orderlens"){
    const [cruce,agrupados]=ejemplos.ventas;
    return `<span aria-hidden="true" class="pista">${cruce.length} filas → <strong>${agrupados.length} pedidos</strong></span>`;
  }
  if(id==="alfred")return '<span aria-hidden="true" class="pista">¿Llegó el aviso?</span>';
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
  pasos.querySelector("span").textContent="Destacados "+(pagina+1)+" / "+paginas;
}
pasos.querySelectorAll("button").forEach((boton,i)=>{
  boton.onclick=()=>{
    pagina=(pagina+(i?1:-1)+paginas)%paginas;
    destacar();
    actualizarEscena();
  };
});

function volver(destino="inicio",texto="Inicio"){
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
      <p class="kicker">Sobre mí</p><h1>Luis Flores Godoy</h1>
      <p class="bajada">En Física aprendí a contrastar un modelo con los datos. Hoy trabajo con equipos de negocio para decidir qué tareas confiar a la IA y qué resultados conviene revisar.</p>
    </div>
    <div class="trayectoria">
      <div>
        <section>
          <h2>Experiencia</h2>
          <details>
            <summary><span>Vitaly <small>Técnico de proyectos (IA y automatización)</small></span></summary>
            <p class="fecha">Abril de 2025 – actualidad</p>
            <p>Fui responsable técnico de la primera fase de un portal de IA. Revisé el código en Python generado con IA para el servidor, integré flujos de n8n y preparé el traspaso al equipo de Tecnología.</p>
            <p>Para orientar la elección de modelos, comparé respuestas de ChatGPT, Gemini y Claude en tareas de redacción y análisis. Revisé las puntuaciones sobre respuestas anonimizadas y ponderé los resultados según la tarea.</p>
            <p>En Looker Studio separé el número de usuarios acumulados de la actividad reciente. Así el equipo podía distinguir el alcance de la herramienta del uso que seguía teniendo.</p>
          </details>
          <details>
            <summary><span>Nubita Data Solutions <small>Prácticas en ingeniería de datos</small></span></summary>
            <p class="fecha">Marzo – julio de 2025</p>
            <p>En un caso de inventario con datos ficticios, usé SQL en Snowflake para clasificar productos por ventas y calcular su rotación. En Power BI mostré cuánto pedir y cuándo reponer.</p>
            <p>Aprendí a convertir una métrica en una decisión de compra. Dos productos con ventas parecidas pueden necesitar reposiciones distintas si sus existencias son diferentes.</p>
          </details>
        </section>
        <section class="idiomas">
          <h2>Idiomas</h2>
          <p><strong>Inglés · B2 de Cambridge</strong><br>Me siento cómodo trabajando en inglés.</p>
          <p><strong>Español</strong> · Nativo</p>
        </section>
      </div>
      <section class="estudios">
        <h2>Formación</h2>
        <details>
          <summary>Máster en Big Data y Ciencia de Datos</summary>
          <p class="fecha">Universidad Internacional de Valencia · 2024 – 2025</p>
          <p>Aprendí a preparar datos con Python y pandas, entrenar modelos de aprendizaje automático y comparar sus resultados. Me interesó especialmente entender en qué casos se equivocaba cada modelo.</p>
        </details>
        <details>
          <summary>Máster propio en Ingeniería de Sistemas Electrónicos</summary>
          <p class="fecha">TECH · 2023 – 2024</p>
          <p>Amplié mi formación en Física con una perspectiva de ingeniería. Me ayudó a pensar en un sistema por partes y a estudiar cómo se relacionan sus componentes.</p>
        </details>
        <details>
          <summary>Grado en Física</summary>
          <p class="fecha">Universidad de Extremadura · 2018 – 2024</p>
          <p>Aprendí a representar problemas con modelos matemáticos, analizar datos y utilizar la programación científica para contrastar predicciones con observaciones.</p>
        </details>
        <details>
          <summary>Erasmus en Física · Florencia</summary>
          <p class="fecha">Università degli Studi di Firenze · 2022 – 2023</p>
          <p>Durante el grado estudié un curso en Florencia. Aprendí a adaptarme a otra forma de estudiar Física y a desenvolverme en un entorno universitario internacional.</p>
        </details>
      </section>
    </div>
    <section class="practica">
      <h2>En qué trabajo</h2>
      <div class="tareas">
        <div><h3>Evaluación de IA</h3><p>Diseño pruebas para modelos de lenguaje, comparo sus errores y reviso qué respuesta sirve para cada tarea.</p>
        <a href="#proyecto/inference-lab" class="enlace">Ver Inference Lab ${flecha}</a></div>
        <div><h3>Automatización</h3><p>Conecto servicios con n8n, APIs y webhooks. He integrado búsquedas en Supabase con modelos de lenguaje.</p>
        <a href="#proyecto/alfred" class="enlace">Ver Alfred ${flecha}</a></div>
        <div><h3>Análisis de datos</h3><p>Reviso datos con Python y SQL. Uso Power BI y Looker Studio para explicar los resultados a los equipos.</p>
        <a href="#proyecto/orderlens" class="enlace">Ver OrderLens ${flecha}</a></div>
      </div>
    </section>
    <div class="botones">${accion(["Descargar CV",cv])}${accion(["LinkedIn",linkedin])}${accion(["GitHub",github])}<a href="#contacto">Contacto ${flecha}</a></div>`;
}
function contacto(){
  return `${volver()}
    <div class="cabecera"><p class="kicker">Contacto · Badajoz, España</p>
    <h1>Hablemos</h1><p class="bajada">Me interesa trabajar en evaluación de modelos, automatización de procesos y análisis de datos. Puedes escribirme a través de LinkedIn.</p></div>
    <div class="botones">${accion(["Contactar en LinkedIn",linkedin])}${accion(["GitHub",github])}${accion(["Descargar CV",cv])}</div>
    <a class="enlace" href="#perfil">Ver mi trayectoria ${flecha}</a>`;
}
function catalogo(){
  return `${volver()}
    <div class="cabecera"><p class="kicker">Luis Flores Godoy</p><h1>Todos los proyectos</h1></div>
    <div class="filtros" ${proyectos.length<6?"hidden":""}>
      <input id="buscar" type="search" aria-label="Buscar proyectos" placeholder="Buscar por proyecto, tema o tecnología">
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
  $("cantidad").textContent=lista.length+" de "+proyectos.length;
  $("listado").innerHTML=lista.map(p=>`<a class="fila" href="#proyecto/${p.id}">
    <div><span class="kicker">${p.categoria}</span><h2>${p.titulo}</h2></div>
    <p>${p.pregunta}</p>${flecha}</a>`).join("")||'<p class="vacio">Prueba con otro nombre o tecnología.</p>';
}

function ejemploModelos(){
  return `<div class="linea"><h2>Sol 6.2 · 24 preguntas</h2>
      <div class="selector"><button>Primera prueba</button><button>Repetición</button></div></div>
    <p>Compara el mismo modelo con dos niveles de esfuerzo. Cada símbolo corresponde a una pregunta, siempre en el mismo orden.</p>
    <div class="comparacion" id="notas"></div>
    <p class="leyenda"><span>✓ Acierto</span><span>× Error</span></p>
    <p role="status" id="conclusion"></p>
    <a id="detalle" class="enlace" target="_blank" rel="noopener">Ver respuestas y soluciones ${flecha}</a>
    <div class="criterio">
      <h3>¿Activaría siempre el esfuerzo alto?</h3>
      <p>Con estas dos rondas aún no lo elegiría por defecto. Para tramitar pedidos, por ejemplo, comprobaría primero si evita aceptar datos contradictorios. Ese error puede tener más consecuencias que pedir una revisión innecesaria.</p>
    </div>
    <details class="metodo">
      <summary>Cómo comparé las respuestas</summary>
      <p>Cada ajuste respondió a los mismos dos formularios de 12 preguntas. Comparé el acierto o error de cada respuesta con el del otro ajuste usando el identificador de la pregunta.</p>
      <p>En la primera ronda, el esfuerzo medio falló X07 y X12. El alto falló X09 e Y04. Hay cuatro preguntas en las que uno acierta y el otro falla. La nota total oculta esa diferencia.</p>
      <p>Después repetí la comparación con las mismas preguntas para ver si el patrón se mantenía. Puedes cambiar de ronda arriba y consultar las respuestas originales.</p>
    </details>`;
}
function verRonda(i){
  const ronda=ejemplos.rondas[i];
  $("notas").innerHTML=Object.entries(ronda).map(([nivel,errores])=>`
    <div class="resultado">
      <span>Esfuerzo ${nivel.toLowerCase()}</span>
      <div class="marcas" role="img" aria-label="Errores en ${errores.join(", ")||"ninguna pregunta"}">
        ${ejemplos.preguntas.map(k=>errores.includes(k)?
          `<b class="fallo" title="${k} · Error">×</b>`:`<b title="${k} · Acierto">✓</b>`).join("")}
      </div>
      <strong>${24-errores.length} / 24</strong>
    </div>`).join("");
  $("conclusion").textContent=i===0?
    "Ambos acertaron 22 de 24. En cuatro preguntas el resultado fue distinto. Cada ajuste acertó dos que el otro falló.":
    "El empate desapareció al repetir las mismas preguntas. El esfuerzo alto acertó las 24 y el medio falló cuatro.";
  $("detalle").href=i===0?"lab/explorar.html#empate":"lab/explorar.html?vuelta=2#empate";
}
function ejemploVentas(){
  return `<div class="linea"><h2>Ventas por canal</h2><div class="selector"><button>Cruce directo</button><button>Agrupar por pedido</button></div></div>
    <p>Compara las dos consultas con los mismos datos. Fíjate en los pedidos P01 y P02.</p>
    <div class="ventas">
      <table><thead><tr><th>Pedido</th><th>Canal</th><th>Importe</th></tr></thead><tbody id="filas"></tbody></table>
      <div role="status"><span id="recuento"></span><strong id="importe"></strong><p id="lectura"></p></div>
    </div>
    <div class="criterio">
      <h3>¿Qué cifra usaría para decidir la inversión?</h3>
      <p>Confirmaría 60 € en ventas. Solo 25 € tienen un canal claro. Antes de comparar la web con la tienda, revisaría los 20 € de P02, que figura en ambos canales, y los 15 € de P03, que no tiene canal.</p>
    </div>
    <details class="metodo">
      <summary>Por qué agrupar antes de unir las tablas</summary>
      <p>Partimos de cinco pedidos confirmados. Antes del cruce ya hemos contado una sola vez la venta repetida de P01 y apartado P06 por tener importes contradictorios y P07 por no tener importe.</p>
      <p>Al unir cada venta con todas sus coincidencias, SQL repite el importe por cada fila de canal. P01 tiene dos filas idénticas. P02 tiene dos canales diferentes. El cruce directo cuenta dos veces cada uno de esos pedidos.</p>
      <p>En la consulta de conciliación, <code>GROUP BY id</code> deja una fila por pedido y <code>COUNT(DISTINCT canal)</code> distingue una repetición de un conflicto. Después, <code>LEFT JOIN</code> conserva incluso las ventas sin canal.</p>
      <p>Puedes comprobar la diferencia alternando las dos vistas de la tabla. El cálculo original contrasta los importes de Python y SQLite por pedido y comprueba que el reparto conserva las cinco ventas y los 60 €.</p>
    </details>
    <details class="metodo" id="conexion">
      <summary>Otro caso · ¿Y si falla la conexión con la tienda?</summary>
      <p>Esta simulación usa otro lote. La primera página da un subtotal provisional de 55 €. La segunda devuelve un error HTTP 503. Python conserva la primera página y vuelve a pedir la segunda una sola vez.</p>
      <div class="selector red" role="group" aria-label="Resultado del reintento">
        <button type="button" aria-pressed="true">Se recupera</button>
        <button type="button" aria-pressed="false">Vuelve a fallar</button>
      </div>
      <div id="respuesta-red" role="status" aria-atomic="true"></div>
      <p>Elige una opción para ver el resultado guardado. Los resultados proceden de una simulación local. Esta página no realiza peticiones a la tienda.</p>
    </details>`;
}

function iniciarConexion(){
  const botones=document.querySelectorAll("#conexion button");
  const resultados=[
    `<strong>20 € confirmados</strong>
    <p>El pedido A aparece dos veces con 20 € y se cuenta una vez. B llega con dos importes, 35 € y 38 €, y queda en revisión. C vale 0 €. D llega sin importe y también requiere revisión.</p>`,
    `<strong>Informe detenido</strong>
    <p>Falta la segunda página. Los 55 € de la primera son provisionales. El programa termina con un aviso y evita publicar un total incompleto.</p>`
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
      <td>${id}</td><td>${canal}</td><td>${centimos/100} €</td>
    </tr>`).join("");
  $("recuento").textContent=ventas.length+" filas · "+(i===0?"Cruce directo":"Agrupación por pedido");
  $("importe").textContent=ventas.reduce((n,f)=>n+f[2],0)/100+" €";
  $("lectura").textContent=i===0?
    "Los pedidos P01 y P02 suman 20 € cada uno y ambos aparecen dos veces. P01 repite el canal web. P02 tiene dos canales distintos.":
    "Ahora cada venta cuenta una vez. P02 sigue en conflicto y P03 está sin asignar. Quedan 35 € por atribuir a un canal.";
}
const demos=Object.assign(Object.create(null),{
  "inference-lab":{plantilla:ejemploModelos,mostrar:verRonda},
  orderlens:{plantilla:ejemploVentas,mostrar:verVentas,preparar:iniciarConexion}
});
function detalleProyecto(p){
  const ejemplo=demos[p.id];
  const siguiente=proyectos[(proyectos.indexOf(p)+1)%proyectos.length];
  const externas=(p.enlaces||[]).map(accion).join("");
  return `<div class="linea">${volver()} ${volver("proyectos","Todos los proyectos")}</div>
    <div class="cabecera">
      <p class="kicker">${p.categoria}</p>
      <h1>${p.titulo}</h1>
      <h2>${p.pregunta}</h2>
      <p class="bajada">${p.descripcion||""}</p>
    </div>
    ${ejemplo?`<div id="demo">${ejemplo.plantilla()}</div>`:""}
    ${externas?`<div class="botones">${externas}</div>`:""}
    <div class="columnas">
      ${p.aportacion?`<div><h2>Mi aportación</h2><p>${p.aportacion}</p></div>`:""}
      ${p.limite?`<div><h2>Alcance</h2><p>${p.limite}</p></div>`:""}
    </div>
    <div class="cierre linea">
      <span>${(p.tecnologias||[]).join(" · ")}</span>
      ${siguiente!==p?`<a class="enlace" href="#proyecto/${siguiente.id}">Siguiente · ${siguiente.titulo} ${flecha}</a>`:""}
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

function actualizarIdioma(){
  $("english").href="en/"+location.hash;
}

function navegar(){
  if(location.hash==="#proyecto/pedidos")history.replaceState(null,"","#proyecto/orderlens");
  actualizarIdioma();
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
    document.title="Luis Flores Godoy · IA aplicada y datos";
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
