"use strict";

const $=id=>document.getElementById(id);
const cv="recursos/Luis-Flores-Godoy-CV.pdf?v=perfil-2612";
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
  if(id==="alfred")return '<span aria-hidden="true" class="pista">¿Dónde lo dejamos?</span>';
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
  if(/^(?:\.\.\/)?lab\//.test(url))return `<a href="${url}">${texto} <span aria-hidden="true">→</span></a>`;
  const descargar=url===cv||/\.(zip|pdf)$/i.test(url);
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
          <div class="puesto">
            <h3>Vitaly</h3>
            <p>Técnico de proyectos (IA y automatización)</p>
            <p class="fecha">Abril de 2025 – actualidad</p>
            <p class="aporte-visible">Responsable técnico de la primera fase de un portal de IA, con integración de flujos de n8n.</p>
            <details><summary>Más sobre Vitaly</summary>
            <p>Fui responsable técnico de la primera fase de un portal de IA. Revisé el código en Python generado con IA para el servidor, integré flujos de n8n y preparé el traspaso al equipo de Tecnología.</p>
            <p>Para orientar la elección de modelos, comparé respuestas de ChatGPT, Gemini y Claude en tareas de redacción y análisis. Revisé las puntuaciones sobre respuestas anonimizadas y ponderé los resultados según la tarea.</p>
            <p>En Looker Studio separé el número de usuarios acumulados de la actividad reciente. Así el equipo podía distinguir el alcance de la herramienta del uso que seguía teniendo.</p>
            </details>
          </div>
          <div class="puesto">
            <h3>Nubita Data Solutions</h3>
            <p>Prácticas en ingeniería de datos</p>
            <p class="fecha">Marzo – julio de 2025</p>
            <p class="aporte-visible">Apliqué SQL y Power BI para decidir cuándo reponer en un caso de inventario ficticio.</p>
            <details><summary>Más sobre Nubita Data Solutions</summary>
            <p>En un caso de inventario con datos ficticios, usé SQL en Snowflake para clasificar productos por ventas y calcular su rotación. En Power BI mostré cuánto pedir y cuándo reponer.</p>
            <p>Aprendí a convertir una métrica en una decisión de compra. Dos productos con ventas parecidas pueden necesitar reposiciones distintas si sus existencias son diferentes.</p>
            </details>
          </div>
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
      <h2>En qué trabajo</h2><p>Cada área enlaza a un ejemplo de mis proyectos personales.</p>
      <div class="tareas">
        <div><h3>Evaluación de IA</h3><p>Diseño pruebas para modelos de lenguaje, comparo sus errores y reviso qué respuesta sirve para cada tarea.</p>
        <a href="#proyecto/inference-lab" class="enlace">Comparar errores de IA en Inference Lab ${flecha}</a></div>
        <div><h3>Automatización</h3><p>Conecto servicios con n8n, APIs y webhooks. He integrado búsquedas en Supabase con modelos de lenguaje.</p>
        <a href="#proyecto/alfred/presupuestos/ofertas/agentes/ofertas/original/base/perfil" class="enlace">Demo de Alfred · Revisar presupuestos con n8n ${flecha}</a></div>
        <div><h3>Análisis de datos</h3><p>Reviso datos con Python y SQL. Uso Power BI y Looker Studio para explicar los resultados a los equipos.</p>
        <a href="#proyecto/orderlens" class="enlace">Ver cómo compruebo las ventas en OrderLens ${flecha}</a></div>
      </div>
    </section>
    <div class="botones">${accion(["Descargar CV",cv])}${accion(["LinkedIn",linkedin])}${accion(["GitHub",github])}<a href="#contacto">Contacto ${flecha}</a></div>`;
}
function contacto(){
  return `${volver()}
    <div class="cabecera"><p class="kicker">Contacto · Badajoz, España</p>
    <h1>Hablemos</h1><p class="bajada">Me interesa trabajar en evaluación de modelos, automatización de procesos con IA y análisis de datos. Puedes escribirme a través de LinkedIn.</p></div>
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
    const contenido=normalizar([p.titulo,p.tituloCorto,p.categoria,p.resumen,p.funcion,p.descripcion,...(p.tecnologias||[])].join(" "));
    return palabras.every(palabra=>contenido.includes(palabra));
  });
  $("cantidad").textContent=lista.length+" de "+proyectos.length;
  $("listado").innerHTML=lista.map(p=>`<a class="fila" href="#proyecto/${p.id}">
    <div><span class="kicker">${p.categoria}</span><h2>${p.titulo}</h2></div>
    <p>${p.resumen}</p>${flecha}</a>`).join("")||'<p class="vacio">Prueba con otro nombre o tecnología.</p>';
  document.querySelectorAll("#listado .fila").forEach(dibujarFirmaProyecto);
}

function enlaceCodigo(url){
  if(!url)return "";
  return `<a class="codigo-proyecto" href="${url}" target="_blank" rel="noopener noreferrer"
    aria-label="Ver código y pruebas en GitHub"><span>Ver código en</span> GitHub ${flecha}</a>`;
}

function ejemploModelos(){
  return `<div class="linea"><h2><small>Paso 1 de 3</small>Comparar respuestas</h2>
      <div class="selector"><button>Primera prueba</button><button>Repetición</button></div></div>
    <p>Respuestas guardadas de GPT-6.2 Sol. Cada posición corresponde a la misma pregunta.</p>
    <p class="leyenda"><span>✓ Acierto</span><span>× Error</span></p>
    <div class="comparacion" id="notas"></div>
    <p role="status" id="conclusion"></p>
    <div class="continuar-demo">
      <a id="siguiente-pedido">Siguiente · Revisar un pedido →</a>
      <a id="ver-casos">Ver los cinco casos →</a>
      <a id="retomar" href="lab/comparar.html?desde=ficha&v=simple-2712-1#retomar" hidden>Retomar estudio →</a>
    </div>
    <details class="metodo">
      <summary>Cómo hice la prueba y qué respondió el modelo</summary>
      <p>Cada ajuste respondió a los mismos dos formularios de 12 preguntas. Comparé el acierto o error de cada respuesta con el del otro ajuste usando el identificador de la pregunta.</p>
      <p>En la primera ronda, el esfuerzo medio falló X07 y X12. El alto falló X09 e Y04. Hay cuatro preguntas en las que uno acierta y el otro falla. La nota total oculta esa diferencia.</p>
      <p>Después repetí la comparación con las mismas preguntas para ver si el patrón se mantenía. Puedes cambiar de ronda arriba y consultar las respuestas originales.</p>
      <a id="detalle" class="enlace">Ver respuestas y soluciones ${flecha}</a>
      <div class="criterio">
        <h3>¿Activaría siempre el esfuerzo alto?</h3>
        <p>Con estas dos rondas aún no lo elegiría por defecto. Para tramitar pedidos, por ejemplo, comprobaría primero si evita aceptar datos contradictorios. Ese error puede tener más consecuencias que pedir una revisión innecesaria.</p>
      </div>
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
  document.querySelector(".cabecera h2").textContent=i===0?
    proyectos.find(p=>p.id==="inference-lab").funcion:
    "Al repetir la prueba, un ajuste acertó las 24 preguntas y el otro, 20.";
  $("conclusion").textContent=i===0?
    "En cuatro preguntas, solo uno de los dos ajustes acertó. La puntuación total ocultaba esa diferencia.":
    "Al repetir la prueba, el ajuste alto acertó cuatro preguntas más. Dos rondas son pocas para recomendarlo en todas las tareas.";
  const segunda=i===1?"&vuelta=2":"";
  $("detalle").href="lab/explorar.html?desde=ficha&v=simple-2712-1"+segunda+"#empate";
  const guia="lab/index.html?desde=ficha&guia=integrada&v=simple-2712-1"+segunda+recorrido.pasosLab();
  $("siguiente-pedido").href=guia+"#reserva";
  $("ver-casos").href=guia+"#menu";
}
function ejemploVentas(){
  return `<div class="linea"><h2>Ventas por canal</h2><div class="selector"><button>Filas del cruce</button><button>Contar cada pedido una vez</button></div></div>
    <p>Partimos de cinco pedidos confirmados que suman 60 € en un ejercicio ficticio. Un pedido puede tener más de un registro de canal. Al unir las tablas, el informe muestra 100 €. ¿Qué pedidos se han contado dos veces?</p>
    <div class="ventas">
      <table><thead><tr><th>Pedido</th><th>Canal</th><th>Importe</th></tr></thead><tbody id="filas"></tbody></table>
      <div role="status"><span id="recuento"></span><strong id="importe"></strong><p id="lectura"></p></div>
    </div>
    <div class="criterio">
      <h3>¿Qué cifra usaría para decidir la inversión?</h3>
      <p>Las ventas confirmadas suman 60 €. Tienen un canal claro 25 € (20 web y 5 tienda). Quedan 35 € por asignar a un canal (20 de P02, con dos canales, y 15 de P03, sin canal). P05 es un pedido válido de 0 €. Aclararía P02 y P03 antes de repartir el presupuesto.</p>
    </div>
    <details class="metodo">
      <summary>Por qué agrupar antes de unir las tablas</summary>
      <ol><li>Valida los importes. Cuenta una vez la venta repetida P01 y aparta P06 por importes contradictorios y P07 por importe ausente. Quedan cinco ventas. La consulta agrupa por identificador con <code>GROUP BY id</code>.</li><li>Revisa por separado los registros de canal por pedido. <code>COUNT(DISTINCT canal)</code> cuenta canales distintos. Los dos registros web idénticos de P01 cuentan como un canal y P02 sigue en revisión.</li><li>Conserva las cinco ventas, incluidas las que no tienen canal. Un <code>LEFT JOIN</code> mantiene esos pedidos en el informe.</li></ol>
      <p>Puedes comprobar la diferencia alternando las dos vistas de la tabla. El cálculo original contrasta los importes de Python y SQLite por pedido y comprueba que el reparto conserva las cinco ventas y los 60 €.</p>
    </details>
    <details class="metodo" id="conexion">
      <summary>Otro lote · Evitar publicar un informe incompleto</summary>
      <p>En esta prueba local guardada, A–D son pedidos de otro lote. La tienda entrega los datos en dos partes. En la segunda, el servidor no está disponible temporalmente (HTTP 503). Python conserva la primera, con un subtotal provisional de 55 €, y vuelve a pedir solo la que falta.</p>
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
    `<strong>Llegaron ambas partes</strong>
    <p>Se confirman 20 € de A y 0 € de C. A aparece dos veces y se cuenta una. B tiene dos importes, 35 € y 38 €, y D llega sin importe. Ambos quedan en revisión.</p>`,
    `<strong>Informe detenido</strong>
    <p>Sigue faltando una parte. El programa detiene el informe y conserva el subtotal provisional de 55 € de la primera parte.</p>`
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
      <td>${id}</td><td>${canal}</td><td>${centimos/100} €</td>
    </tr>`).join("");
  $("recuento").textContent=ventas.length+(i===0?" filas · Registros unidos":" pedidos · Contados una vez");
  $("importe").textContent=ventas.reduce((n,f)=>n+f[2],0)/100+" €";
  $("lectura").textContent=i===0?
    "P01 repite el canal web. P02 aparece en dos canales distintos. Cada uno añade 20 € de más al informe. Eliminar filas idénticas aún dejaría P02 contado dos veces.":
    "25 € tienen un canal claro y 35 € quedan por atribuir. P02 tiene canales en conflicto y P03 sigue sin canal.";
}
const demos=Object.assign(Object.create(null),{
  "inference-lab":{plantilla:ejemploModelos,mostrar:verRonda},
  orderlens:{plantilla:ejemploVentas,mostrar:verVentas,preparar:iniciarConexion}
});
function detalleProyecto(p){
  const ejemplo=demos[p.id];
  const siguiente=proyectos[(proyectos.indexOf(p)+1)%proyectos.length];
  return `<div class="linea">${vueltaFicha()}${enlaceCodigo(p.repositorio)}</div>
    <div class="cabecera">
      <p class="kicker">${p.categoria}</p>
      <h1>${p.titulo}</h1>
      <h2>${p.funcion}</h2>
      <p class="bajada">${p.descripcion||""}</p>
    </div>
    ${ejemplo?`<div id="demo">${ejemplo.plantilla()}</div>`:""}
    <div class="columnas">
      ${p.aportacion?`<div><h2>Mi aportación</h2><p>${p.aportacion}</p></div>`:""}
      ${p.limite?`<div><h2>Alcance</h2><p>${p.limite}</p></div>`:""}
    </div>
    <div class="cierre linea">
      <span>${(p.tecnologias||[]).join(" · ")}</span>
      ${siguiente!==p?`<a class="enlace" href="#proyecto/${siguiente.id}">Siguiente · ${siguiente.titulo} · ${siguiente.pistaSiguiente} ${flecha}</a>`:""}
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
    document.title=(ruta==="perfil"?"Experiencia y formación":interior.querySelector("h1").textContent)+" · Luis Flores Godoy";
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
