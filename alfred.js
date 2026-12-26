"use strict";

const alfred=(()=>{

  const raiz="#proyecto/alfred";
  const repositorio="https://github.com/lfgcg27/alfred-assistant-design";
  const piezas=[
    ["memoria","Memoria","Busca el dato vigente que necesita la petición."],
    ["guias","Guías de trabajo (skills)","Son guías reutilizables para abordar una tarea."],
    ["agentes","Ayudantes con una tarea concreta (subagentes)","Son ayudantes que reciben un encargo acotado y devuelven evidencias."],
    ["herramientas","Herramientas","Realizan operaciones concretas y devuelven un resultado comprobable."],
    ["rutinas","Automatizaciones","Un proceso local conserva el avance entre ejecuciones."],
    ["movil","Peticiones desde el móvil","Comunica el teléfono con el equipo que guarda la versión válida."]
  ];
  // Cada fila de motivos corresponde a una pieza. Las conexiones indican participación.
  const rutas=[
    {
      id:"ofertas", nombre:"Comparar ofertas", color:"menta", activas:[1,2,3], inicial:2,
      pregunta:"Necesito exportar a CSV. ¿Qué oferta cabe en 350 € el primer mes?",
      resultado:"Brisa cumple por 330 €.", detalle:"Las dos incluyen CSV. Atlas anuncia 280 €, pero cobra 90 € de alta. Recomendar una oferta deja la compra en tus manos.",
      motivos:[
        [2,"El presupuesto y las condiciones están en la petición y en las dos ofertas. Consultar el historial personal no mejoraría el cálculo."],
        [1,"La guía de comparación pide sumar el alta y comprobar la cláusula de exportación en la misma versión de cada oferta."],
        [3,"Un revisor calcula el primer pago. Otro busca la cláusula de CSV. Alfred contrasta las dos respuestas por proveedor y versión. Con dos ofertas breves también podría hacerlo solo."],
        [3,"Una suma permite comprobar los importes. Atlas cuesta 280 + 90 = 370 €. Brisa cuesta 330 + 0 = 330 €."],
        [6,"Se pide una comparación puntual. Vigilar precios cada semana requeriría otro encargo."],
        [5,"Las dos ofertas ya están en el chat. No hay motivo para compartirlas con otro dispositivo."]
      ]
    },
    {
      id:"python", nombre:"Retomar Python", color:"azul", activas:[0,1], inicial:0,
      pregunta:"Sigamos donde lo dejé. Dame solo una pista.",
      resultado:"«¿De qué tipo son los dos valores?»", detalle:"Nora esperaba 61 al sumar «28» y «33». Obtuvo «2833». Alfred espera su próximo intento antes de dar el ejercicio por resuelto.",
      motivos:[
        [2,"La ficha de Nora conserva el último intento pendiente. El plan dice que después tocan listas, pero la suma sigue sin resolver."],
        [4,"Las guías de memoria y proyectos distinguen el intento de la clase prevista. El modo de tutoría respeta la petición de dar una pista."],
        [3,"El dato que falta es la respuesta de Nora. Otro revisor no puede aportarla."],
        [4,"Basta con observar las comillas del ejemplo. Ejecutar una solución ahora revelaría parte del ejercicio."],
        [6,"La conversación avanza cuando Nora responde. No hace falta programar una tarea."],
        [5,"La sesión de escritorio ya tiene acceso al ejercicio. El progreso se mantiene en el equipo."]
      ]
    },
    {
      id:"plazos", nombre:"Revisar plazos", color:"naranja", activas:[1,3,4], inicial:4,
      pregunta:"¿Qué convocatorias cierran hoy? Prepara un aviso para el equipo.",
      resultado:"C-24 cierra a las 14:00 UTC.", detalle:"El calendario se cortó en la segunda página. Al recuperarla aparece C-24. El aviso queda listo para que alguien lo revise.",
      motivos:[
        [7,"Los plazos proceden de dos fuentes. La página pendiente se guarda en SQLite, separada de los recuerdos personales."],
        [11,"Una guía delimita qué cambios interesan. Otra indica cómo informar de fuentes incompletas sin ocultar el fallo."],
        [7,"La página que falta y la hora límite se pueden comprobar con reglas precisas. Otro modelo no aporta el dato ausente."],
        [7,"Dos lectores convierten un boletín JSON y un calendario CSV al mismo formato. El código de cada convocatoria permite reconocer duplicados."],
        [10,"La lectura continúa desde la página pendiente. Si lo que falta es la respuesta del buzón, repetir la acción podría duplicar el aviso. Alfred busca primero el justificante."],
        [6,"La entrega se dirige a un buzón de ensayo. No hay que enviar datos al teléfono."]
      ]
    },
    {
      id:"tarea", nombre:"Cerrar una tarea", color:"violeta", activas:[0,3,5], inicial:5,
      pregunta:"Estoy en el móvil. Marca la tarea T-08 como terminada.",
      resultado:"La tarea pasa a la versión 5.", detalle:"El equipo comprueba el permiso y que sigue vigente la versión 4. Si el móvil repite la misma solicitud, recibe el justificante sin volver a modificar la tarea.",
      motivos:[
        [2,"La ficha del equipo es la referencia. Una nueva petición que todavía indique la versión 4 se detiene si ya existe la 5."],
        [1,"La solicitud ya indica la acción, la tarea y su versión. El programa puede comprobar esos campos sin consultar una guía para cada registro."],
        [9,"El permiso y la versión se comprueban con reglas. Pedir una opinión sobre la tarea no resuelve un conflicto entre versiones."],
        [9,"El proceso local guarda el resultado con el identificador de la petición. Si cambia el contenido bajo el mismo identificador, lo rechaza."],
        [6,"El puente tiene su propio proceso. Revisar convocatorias o iniciar un informe programado queda fuera de esta petición."],
        [9,"El móvil deja la solicitud en espera si el equipo está apagado. Puede recibir la confirmación del cambio aunque falte permiso para compartir la ficha actualizada."]
      ]
    }
  ];
  const criterios=["Alfred puede recomendar una oferta. Una persona debe aprobar la compra.", "Alfred respeta el nivel de ayuda solicitado y conserva el intento abierto.", "Alfred recupera solo la página pendiente antes de preparar el aviso.", "La versión identifica el estado del registro. Repetir la solicitud no vuelve a actualizar la tarea."];
  const temas=["Guías", "Datos vigentes", "Reparto", "Tutoría", "Separación de datos", "Permiso de envío", "Fuente incompleta", "Aprobación de cambios", "Peticiones repetidas", "Justificante perdido", "Informe ausente", "Seguimiento", "Diagnóstico de fallos", "Privacidad"];
  const grupos=["Contexto y reparto", "Control y permisos", "Fallos y reintentos", "Supervisión"];
  const decisiones=[
    ["¿Cómo evitar que cada petición cargue un manual entero?","Las instrucciones comunes crecían con cada función. Dejé en la entrada las reglas compartidas y un índice que lleva a la guía adecuada.","Una guía puede estar disponible y pasar inadvertida. Hay que comprobar que se elige también cuando nadie la menciona."],
    ["¿Qué dato se puede dar por vigente?","El plan de una clase y el progreso real podían confundirse. Una ficha por tema conserva el último intento confirmado. La sesión consulta solo el fragmento útil.","Guardar una nota correctamente no garantiza que sea cierta. Las contradicciones requieren revisión."],
    ["¿Cuándo compensa repartir el trabajo?","Comprobaciones independientes pueden ir a revisores distintos. Cada uno recibe la evidencia necesaria. La sesión principal contrasta versiones y reúne los resultados.","Que dos revisiones coincidan en el tiempo no demuestra un ahorro. En una consulta breve puede ser más sencillo resolverlo directamente."],
    ["¿Una pista o la solución completa?","El mismo ejercicio exige dos respuestas distintas según lo que pida el alumno. Cambia la forma de ayudar y se conserva la ficha de progreso.","Ver una solución con ayuda no demuestra que el alumno pueda reproducirla."],
    ["¿Cómo separar el código del historial personal?","Los registros, los datos de ejecución y el diseño tienen ciclos de vida distintos. Se conserva por separado la parte técnica que interesa reproducir.","Excluir carpetas no elimina datos escritos dentro de un archivo permitido. También hay que revisar el contenido y el historial."],
    ["¿Poder enviar implica tener permiso?","Una herramienta disponible podía confundirse con una acción aprobada. El proceso comprueba si la tarea está activa y si el permiso cubre el efecto concreto.","En el ensayo, editar el mensaje exige volver a aprobarlo. El destinatario es fijo. Las pruebas comprueban que se rechaza cualquier otro."],
    ["¿Cómo continuar si falla una sola fuente?","Al interrumpirse el calendario, repetir todo desperdiciaba el trabajo confirmado. SQLite guarda los datos, el avance de cada fuente y el registro de la página en una sola transacción.","Una posición puede apuntar a otra fila si la fuente cambia. El ejercicio detecta cambios en los archivos y exige una revisión nueva."],
    ["¿Quién aplica una mejora propuesta?","Detectar un fallo, compartir el diagnóstico y cambiar el sistema tienen consecuencias distintas. El revisor propone una corrección y se comprueba quién puede aplicarla.","Un ensayo supervisado de revisión no demuestra que una auditoría periódica funcione sola."],
    ["¿Qué pasa si el móvil repite una petición?","Dos copias editables podían divergir. El equipo conserva el registro válido y guarda el resultado con el identificador y los datos de la solicitud.","Una petición nueva con una versión antigua da conflicto. Si falta conexión, la confirmación puede esperar."],
    ["¿Qué hacer cuando se pierde la respuesta?","Un envío puede haberse completado sin que llegue su justificante. Se reserva una referencia antes de enviar y se comprueba que el buzón registra el mismo texto, versión y destino.","Si el proceso se detiene después de reservar y antes de enviar, puede que nada haya llegado. Sin evidencia fiable, el caso requiere revisión manual."],
    ["¿Por qué faltaba un informe?","Un identificador interno activó un filtro pensado para texto. Se separaron los metadatos validados y el contenido. Un elemento rechazado queda señalado como pendiente.","Se comprobó la recepción de un informe posterior. Si fallan todos los elementos, se indica la falta de cobertura y se evita publicar un informe vacío."],
    ["¿Cómo puede ocultar fallos un 95 % de éxito?","Ejemplo ficticio. Si funcionan 90 consultas y solo 5 de 10 informes, el total da un 95 %. Separar ambos procesos revela que solo se recibió la mitad de los informes.","La proporción de intentos correctos no mide cuánto tiempo estuvo disponible el servicio."],
    ["¿Se resolvió el fallo o solo el síntoma?","Aparecían ventanas de terminal durante una ejecución en segundo plano. Se ajustaron las llamadas afectadas y se conservó información útil sobre los errores.","En el reintento observado no hubo ventanas. Quedaba por comprobar el origen de todas las anteriores."],
    ["¿Cómo enseñar el sistema sin exponer datos?","Incluso una simulación podía cargar ajustes privados. Esta edición reconstruye decisiones con entradas ficticias y un buzón local, en un proyecto independiente.","El ensayo permite comprobar las reglas del ejemplo. Un servicio real puede carecer de una consulta de justificantes equivalente."]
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
        <p class="kicker">Proyecto personal · IA aplicada</p>
        <h1>Alfred</h1><h2>${p.funcion}</h2><p class="bajada">${p.descripcion}</p>
        <div class="af-pruebas">
          <button type="button" class="af-atajo" id="af-ir-mapa"><span class="kicker">${icono("mapa")} Mapa interactivo</span>
          <strong>Explorar cuatro tareas ${flecha}</strong><span>Elige una petición y descubre qué recuerda Alfred y qué herramientas usa.</span></button>
          <a id="af-ofertas" class="af-atajo"><span class="kicker">${icono("ofertas")} Prueba local de n8n</span>
          <strong>Comparar presupuestos ${flecha}</strong><span>Comprueba los dos PDF y descubre qué pasa si cambia un precio.</span></a>
          <a id="af-atajo" class="af-atajo"><span class="kicker">${icono("aviso")} Buzón simulado · Python</span>
          <strong>Evitar un segundo envío ${flecha}</strong><span>Comprueba si llegó un aviso cuando falta el justificante de entrega.</span></a>
        </div>
      </div>
      <section id="af-mapa" aria-label="Ejemplo ilustrado de la arquitectura">
        <div class="af-titulo"><h2>¿Qué le pedirías?</h2><p>Elige una petición y toca una pieza para ver por qué interviene o se queda fuera.</p></div>
        <div class="af-tablero">
          <div class="af-red">
            <div class="af-encargos" role="group" aria-label="Peticiones de ejemplo">${rutas.map(r=>`<button data-encargo="${r.id}" style="--acento:var(--${r.color})">${icono(r.id)}<span>${r.nombre}</span></button>`).join("")}</div>
            <div class="af-hilos"></div>
            <div class="af-piezas" role="group" aria-label="Componentes del asistente">${piezas.map(([id,n])=>`<button data-pieza="${id}">${n}</button>`).join("")}</div>
          </div>
          <div class="af-respuesta" aria-live="polite" aria-atomic="true"></div>
        </div>
      </section>
      <div class="af-fondo">
        <section class="af-inicios"><p class="kicker">Arquitectura</p><h2>Tres formas de empezar</h2>
          <p>En el chat puedo pedirle que investigue un tema y prepare un informe. También puedo programar una revisión periódica de fuentes o marcar una tarea como terminada desde el móvil. El ordenador comprueba la solicitud antes de actualizar la lista.</p>
          <details class="metodo"><summary>¿Qué se guarda y dónde?</summary>
          <p>Un índice apunta a fichas en Markdown. El contexto de una conversación solo incluye lo necesario para responder. SQLite guarda el avance de los procesos y sus justificantes. El móvil ve una selección autorizada.</p></details>
          <details class="metodo"><summary>¿Qué aportan las skills y los subagentes?</summary>
          <p>Las ocho guías del asistente se agrupan por función. Memoria y proyectos organizan el contexto. Vigilancia e informes revisan novedades. Delegación y mejora ayudan a repartir y contrastar el trabajo. Mantenimiento y administración acotan cambios y su recuperación.</p>
          <p>Una guía orienta. Un subagente recibe una parte del trabajo y devuelve un análisis. El diseño admite hasta tres ayudantes a la vez en un único nivel. La sesión principal contrasta sus respuestas y mantiene los permisos iniciales.</p></details>
        </section>
        <section id="af-decisiones"><p class="kicker">14 decisiones de diseño</p><h2>Problemas y soluciones</h2>
          <p>Estas decisiones recogen mi experiencia con el asistente original. En la prueba del aviso puedes comprobar cómo se aplican algunas de ellas con datos ficticios.</p>
          ${[[1,2,3,4],[5,6,8,14],[7,9,10],[11,12,13]].map((grupo,j)=>`
          <h3>${grupos[j]}</h3>
          ${grupo.map(d=>{
            const [titulo,razon,limite]=decisiones[d-1];
            return `<details class="metodo" id="af-d${d}"><summary><span><small>${numero(d)}</small>${temas[d-1]}</span></summary>
            <h4>${titulo}</h4><p>${razon}</p><p><strong>Límite.</strong> ${limite}</p>
            <button class="af-link" data-volver>↑ Volver a la petición</button></details>`;
          }).join("")}`).join("")}
        </section>
      </div>
      <div class="botones" style="justify-content:center"><a href="${repositorio}" target="_blank" rel="noopener noreferrer">Ver código del asistente y pruebas de Python en GitHub ${flecha}</a></div>
      <div class="columnas"><div><h2>Mi aportación</h2><p>${p.aportacion}</p></div><div><h2>Alcance</h2><p>${p.limite}</p></div></div>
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
        b.setAttribute("aria-label",`${piezas[k][1]}, ${activo?"participa":"fuera de esta petición"}`);
      });
      const [d,razon]=r.motivos[i];
      el.querySelectorAll("#af-decisiones details").forEach(panel=>{
        const vinculado=panel.id==="af-d"+d;
        panel.classList.toggle("af-vinculada",vinculado);
        panel.querySelector("[data-volver]").textContent="↑ Volver a "+piezas[i][1];
      });

      tablero.querySelector(".af-respuesta").innerHTML=`
        <span class="kicker">Ejemplo ilustrado</span>
        <p class="af-frase">«${r.pregunta}»</p>
        <h3>${r.resultado}</h3><p>${r.detalle}</p><p><strong>${criterios[rutas.indexOf(r)]}</strong></p>
        ${r.id==="ofertas"?`<a class="af-link" href="${raiz}/presupuestos/${origen(r,i)}">Ver los PDF y las pruebas en n8n →</a>`:""}
        ${r.id==="plazos"?`<a class="af-link" href="${irAviso("R1")}">Recuperar la página →</a>`:""}
        <div class="af-motivo"><h3>${piezas[i][1]} <small>${r.activas.includes(i)?"Participaría":"Quedaría fuera"}</small></h3>
        <p>${piezas[i][2]} ${razon}</p>
        <button class="af-link" id="af-explica">Ver decisión ${numero(d)} · ${temas[d-1]} ↓</button></div>`;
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
    "lost-reply":"Se pierde la respuesta",normal:"El buzón responde al enviar",
    "blocked-retry":"Simular un segundo clic",unavailable:"¿Y si falla la consulta?",
    discard:"Se descarta el borrador",edited:"Se cambia el texto aprobado",
    empty:"Dos fuentes vacías","incomplete-empty":"Una fuente no responde"
  };
  const fases={review:"Revisión",resume:"Recuperación",draft:"Borrador",approve:"Aprobación",send:"Envío",verify:"Comprobación",discard:"Descarte",edit:"Edición",replay:"Repetición"};
  const estados={partial:"Lectura parcial",complete:"Lectura completa",draft:"Borrador",approved:"Aprobado",pending:"Sin confirmar",confirmed:"Confirmado",discarded:"Descartado"};
  const escapar=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  function mensaje(s){
    const textos={
      incomplete:s.references===0?["Cero resultados, con una duda.","El boletín está vacío y falta el calendario. No podemos afirmar que hoy no haya convocatorias."]:["Falta una página del calendario.","Una persona revisa qué convocatorias de formación cierran hoy. El boletín y el calendario mencionan la misma convocatoria, C-17. La segunda página del calendario no se pudo leer."],
      no_notices:["Sin novedades en el intervalo.","Ambas fuentes respondieron. No se publicaron convocatorias en el intervalo revisado."],
      ready_to_draft:["Una convocatoria cierra hoy.","Solo se recuperó la segunda página del calendario. Ahí aparece C-24, que cierra a las 14:00 UTC. C-17 cierra otro día."],
      draft_created:["¿Avisamos al equipo?","Alfred prepara un mensaje para el equipo de formación. Puedes aprobar esta versión o descartarla."],
      approved:["Hay permiso para esta versión.","La aprobación cubre el texto y el destino que ves aquí. Prueba qué pasa si cambia la redacción o si se pierde la respuesta."],
      discarded:["El borrador se ha descartado.","La revisión termina aquí. La decisión de descartar el aviso queda registrada."],
      approval_required:["El permiso ha caducado.","Se añadió una petición de revisión. Aunque el plazo siga igual, la aprobación anterior solo cubría la primera versión."],
      reply_lost:["¿Llegó el aviso?","Alfred intentó avisar al equipo de que la convocatoria C-24 cierra hoy a las 14:00 UTC. No llegó el justificante. Antes de repetir el envío, comprueba si el buzón ya lo recibió."],
      historical_response:["Se recupera la respuesta guardada.","El segundo clic lleva la misma referencia. Alfred reconoce la petición y devuelve el resultado anterior. El estado sigue sin confirmar."],
      send_blocked:s.state==="pending"?["El reenvío queda bloqueado.","La primera entrega sigue pendiente de confirmación. Una petición con otro identificador tampoco permite usar dos veces el mismo permiso."]:["El envío queda bloqueado.","El texto cambió después de la aprobación. Hace falta revisar y aprobar la nueva versión."],
      confirmed:s.action==="send"?["El buzón confirma la entrega.","La respuesta coincide con la referencia, la versión, el equipo y el texto aprobados. Se puede cerrar el caso."]:["Sí, hay justificante de entrega.","Alfred consultó el justificante de la entrega original. La referencia y el contenido coinciden con lo aprobado. No hizo falta reenviar."],
      inbox_unavailable:["La entrega sigue sin confirmar.","El buzón no respondió a la consulta. El aviso queda pendiente de revisión manual. Abre el buzón simulado para descubrir qué pasó."]
    };
    return textos[s.reason];
  }
  // Solo se cambia de caso donde las secuencias comparten los pasos anteriores.
  function caminos(c,s){
    if(c==="empty")return [["Comparar con una fuente ausente","incomplete-empty","R1"]];
    if(c==="incomplete-empty")return [["Comparar con dos fuentes vacías","empty","R1"]];
    const opciones={
      R1:[["Recuperar la página",c,"R2"]],
      R2:[["Preparar el aviso",c,"D1"]],
      D1:[["Aprobar el aviso",c==="discard"?"lost-reply":c,"P1"],["Descartar","discard","X1"]],
      P1:[["Enviar y perder la respuesta",["edited","normal"].includes(c)?"lost-reply":c,"E1"],["Enviar con respuesta","normal","E1"],["Cambiar el texto","edited","M1"]],
      M1:[["Intentar enviar sin aprobar de nuevo","edited","E1"]],
      E1:s.reason==="reply_lost"?[["Comprobar el aviso","lost-reply","V1"]]:[],
      "E1-again":[["Simular un envío nuevo",c,"E2"]],
      E2:[["Comprobar el aviso",c,"V1"]]
    };
    return opciones[s.id]||[];
  }
  function evidencia(t,s){
    const prueba=datosAlfred.pruebas[s.check];
    const {observer,...datos}=s;
    return `<details class="metodo af-evidencia"><summary>Identificador de prueba de Python · ${s.check}</summary>
      <p>Este extracto ilustra la regla que se prueba en <a class="af-link" href="${repositorio}/blob/main/${prueba.archivo}" target="_blank" rel="noopener noreferrer">${prueba.archivo} ${flecha}</a>. El registro de este paso procede de <code>${t.case}.json</code>.</p>
      <pre tabindex="0" aria-label="Extracto de la prueba">${escapar(prueba.codigo)}</pre>
      <p class="kicker">Registro del remitente · ${t.case} · ${s.id}</p>
      <pre tabindex="0" data-registro aria-label="Datos del paso">${escapar(JSON.stringify(datos,null,2))}</pre>
      <h3>Ejecutar en tu equipo</h3><p>Descarga <a class="af-link" href="${repositorio}" target="_blank" rel="noopener noreferrer">Alfred en GitHub ${flecha}</a>. Con Python 3.12, ejecuta las dos órdenes desde la carpeta del proyecto. Esta página solo muestra resultados guardados.</p>
      <pre tabindex="0">python -m briefing scenario ${t.case} --json\npython -m unittest discover -s tests</pre>
      <p>Briefing ${t.program_version} · formato ${t.format_version} · datos ${t.fixture} · ${t.start} a ${t.now}</p>
      </details>`;
  }
  function buzon(s){
    return `<details class="af-buzon"><summary>Lo que puedes ver como observador <span aria-hidden="true">＋</span></summary>
      <p>Vista del observador. El remitente solo puede confirmar la entrega si recibe un justificante válido.</p>
      <dl>${["Intentos que llegaron al buzón","Mensajes guardados","Entregas confirmadas al remitente"].map((n,i)=>`<div><dt>${n}</dt><dd>${s.observer[["calls","received","confirmed"][i]]}</dd></div>`).join("")}</dl>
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
    const regreso=general?"Volver a las pruebas de Alfred":"Volver al mapa de Alfred";
    const final=i===t.steps.length-1;
    const n=s.notice;
    const pendiente=s.state==="pending"||s.state==="partial";
    const acento=pendiente?"naranja":s.state==="confirmed"?"menta":"violeta";
    el.innerHTML=`
        ${final?"":`<a class="af-link af-regreso" href="${destino}">← ${regreso}</a>`}
      <section class="af-aviso" style="--estado:var(--${acento})">
        <p class="kicker">Alfred · Reproducción de una prueba</p>
        <div class="af-caso">
          <div class="af-duda">
            <h1>Evitar avisos duplicados</h1>
            <p class="kicker">Paso ${i+1} de ${t.steps.length} · Prueba guardada</p>
            ${s.reason==="reply_lost"?`<p>El aviso ya estaba aprobado. Tras el envío al buzón de prueba faltó el justificante.</p>`:""}
            <h2>${titulo}</h2>
            <p class="bajada">${explicacion}</p>
            <div class="af-opciones">${opciones.map(([label,caso,p])=>`<a href="${ruta(caso,p)}">${label} →</a>`).join("")}
            ${final?`<a href="${destino}">${regreso} →</a>`:""}</div>
            <p class="af-nota">Las opciones reproducen decisiones guardadas de Python con un buzón ficticio.</p>
          </div>
          <div class="af-recibo">
            <p class="kicker">${n?"Lo que sabe Alfred":"Fuentes consultadas"}</p>
            <h2>${estados[s.state]}</h2>
            ${n?`<div class="af-sobre">${icono("aviso")}<div><span lang="en">${escapar(n.recipient)}</span> · Versión ${n.version}<p>La convocatoria C-24 cierra a las 14:00 UTC.${n.version>1?" Esta versión añade una petición de revisión.":""}</p><details><summary>Mensaje original en inglés</summary><p lang="en">${escapar(n.body)}</p></details></div></div>`:
              `<p>${s.references} ${s.references===1?"referencia":"referencias"} · ${s.codes.length} ${s.codes.length===1?"convocatoria":"convocatorias"} ${s.codes.join(", ")}</p>`}
            <div class="af-cobertura"><span>Boletín ${s.coverage.bulletin?"completo":"incompleto"}</span><span>Calendario ${s.coverage.calendar?"completo":"incompleto"}</span></div>
            ${buzon(s)}
          </div>
        </div>
        <div class="af-paso">
          ${i?`<a class="af-link" href="${ruta(c,t.steps[i-1].id)}">← Paso anterior</a>`:""}
          <button type="button" class="af-link" id="af-detalles" aria-expanded="false" aria-controls="af-panel">Detalles y variantes</button>
        </div>
        <div id="af-panel" hidden>
          <p class="kicker">${titulos[c]}</p>
          <nav class="af-secuencia" aria-label="Pasos de la prueba">
            ${t.steps.map((e,j)=>j===i?`<span aria-current="step"><small>${numero(j+1)}</small> ${fases[e.action]}</span>`:`<a href="${ruta(c,e.id)}"><small>${numero(j+1)}</small> ${fases[e.action]}</a>`).join("")}
          </nav>
          <a class="af-link" href="${ruta("lost-reply","R1")}">Ver desde el inicio del caso principal ↺</a>
          <h3>Permiso y justificante</h3>
          <p>El permiso cubre el texto aprobado y el destinatario previsto. Si cambia el texto, hay que aprobarlo de nuevo. Alfred solo confirma la entrega cuando el justificante coincide con el mensaje, su versión y su destino. Si falta, consulta el buzón antes de plantearse otro envío.</p>
          ${evidencia(t,s)}
          <section class="af-variantes"><h3>Ocho variantes</h3>
          <p>Salta al momento en que cambia cada historia. Puedes retroceder para ver cómo se llegó hasta allí.</p>
          <div>${Object.entries(titulos).map(([nombre,texto])=>{
            const h=datosAlfred.casos[nombre];
            const inicio={"lost-reply":"E1","blocked-retry":"E1-again",edited:"M1"}[nombre]||h.steps.at(-1).id;
            return `<a class="af-link" href="${ruta(nombre,inicio)}">${texto} ${flecha}</a>`;
          }).join("")}</div>
          </section>
          <a class="af-link" href="${raiz}/${retorno}">Consultar la arquitectura de Alfred →</a>
          <button type="button" class="af-link" id="af-cerrar">Cerrar detalles ↑</button>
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
