"use strict";

// Los mensajes y las capturas son los originales de la prueba, en español.
function presupuestos(el, origen, nombre, [vista, prueba, variante, contexto], sinOrigen=false) {
  const en = document.documentElement.lang === "en";
  const t = (es, ingles) => en ? ingles : es;
  const {pdf, registros, probar} = datosPresupuestos;
  const carpeta = (en ? "../" : "") + "recursos/presupuestos/";

  const ruta = "#proyecto/alfred/presupuestos/" + origen;
  const vistas = ["ofertas","n8n","casos"];
  const titulos = [t("Presupuestos","Quotes"),t("Flujo en n8n","n8n workflow"),t("Probar casos","Try scenarios")];
  const pagina = vistas.includes(vista) ? vista : vistas[0];
  let indice = Math.max(0,pdf.ensayos.slice(0,3).findIndex(e=>e.caso===prueba));
  let caso = Object.hasOwn(registros.porCaso,variante) ? variante : "base";
  const perfil=contexto==="perfil";
  const general=contexto==="general"||sinOrigen;
  const destino=perfil?"#perfil":general?"#proyecto/alfred":"#proyecto/alfred/"+origen;
  const archivos=t("Archivos de la prueba","Test files");
  const direccion = (v,seleccion=caso) => [ruta,v,pdf.ensayos[indice].caso,seleccion,perfil?"perfil":general?"general":""].filter(Boolean).join("/");
  const escapar = s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  const num = n=>String(n).padStart(2,"0");
  const euros = c => c===null ? t("Por confirmar","Unknown") :
    (c/100).toLocaleString(en?"en-IE":"es-ES",{style:"currency",currency:"EUR",minimumFractionDigits:c%100?2:0});
  const archivo = (path,label,descarga=false)=>`<a class="af-link" href="${carpeta+path}" ${descarga?'download':'target="_blank" rel="noopener noreferrer"'}>${label} ${descarga?"↓":flecha}</a>`;
  const anterior = perfil?t("Volver al perfil","Back to profile"):general?t("Volver a las pruebas de Alfred","Back to Alfred’s demos"):t("Volver al mapa","Back to the map")+" · "+nombre;
  function guardar(){
    history.replaceState(null,"",direccion(pagina));
    el.querySelectorAll("[data-vista]").forEach(a=>a.href=direccion(a.dataset.vista));
    actualizarIdioma();
  }
  function avanzar(v,label){
    return `<a class="pf-siguiente" data-vista="${v}" href="${direccion(v)}">${label} <span aria-hidden="true">→</span></a>`;
  }
  function grafico(){
    return `<figure class="pf-grafico">
      <figcaption class="kicker">${t("Primer pago · impuestos incluidos","First payment · tax included")}</figcaption>
      <div class="pf-escala" aria-hidden="true"><span>${t("Tope","Limit")} ${euros(35000)}</span></div>
      ${pdf.proveedores.map(f=>`<div class="pf-barra" style="--estado:var(--${f.total>35000?"naranja":"menta"})">
        <div class="linea"><strong>${f.nombre}</strong><b>${euros(f.total)}</b></div>
        <div class="pf-pista" aria-hidden="true"><span style="width:${f.cuota/400}%"></span><span style="width:${f.alta/400}%"></span></div>
        <div class="linea"><span>${euros(f.cuota)} ${t("de cuota","monthly")} + ${euros(f.alta)} ${t("de alta","setup")}</span>
          <strong>${f.total>35000?t("Excede en 20 €","€20 over"):t("Sobran 20 €","€20 left")}</strong></div>
      </div>`).join("")}
    </figure>`;
  }
  function documento(f){
    const correo = "documentos/correos/"+f.nombre.toLowerCase()+".eml";
    return `<article class="pf-doc">
      <div class="linea"><h3>${f.nombre}</h3>${archivo("documentos/"+f.fichero,t("Abrir PDF de ","Open PDF from ")+f.nombre)}</div>
      <p>${t("Incluye ","Includes ")}${en?f.formato.replace(" y "," and "):f.formato} · ${t("Alta","Setup")} ${euros(f.alta)}</p>
      <details class="metodo"><summary>${t("Leer correo y cláusulas","Read email and extracted terms")} · ${f.nombre}</summary>
        <div lang="es"><strong>${escapar(f.asunto)}</strong><p>${escapar(f.de)}</p>
          <p class="pf-mensaje">${escapar(f.texto.trim().replace(/\r/g,"").replace(/([^\n])\n(?=[a-záéíóú])/g,"$1 "))}</p></div>
        <p>${t("Texto extraído del PDF por n8n","Text extracted from the PDF by n8n")}</p>
        <pre lang="es">${escapar(f.clausulas.join("\n"))}</pre>
        ${archivo(correo,t("Descargar correo de prueba","Download sample email")+" · "+f.nombre+" (.eml)",true)}
      </details>
    </article>`;
  }
  function ofertas(){
    return `<div class="pf-intro">
      <div><p class="kicker">${t("Alfred · Caso ficticio de compras","Alfred · Fictional purchase scenario")}</p>
        <h1>${t("Comparar presupuestos con un límite de gasto","Compare quotes within a budget")}</h1>
        <p class="bajada">${t("En una prueba local, n8n leyó dos PDF ficticios y sumó cuota y alta. La tienda necesita exportar ventas a CSV y tiene 350 € para el primer mes, con impuestos incluidos. La tienda decide si contrata.","In a local test, n8n read two fictional PDFs and added the monthly and setup fees. The shop needs CSV sales exports and can spend €350 in the first month, including tax. The shop decides whether to buy.")}</p>
        <h2>${t("¿Qué oferta cumple las condiciones?","Which quote meets those requirements?")}</h2>
      </div>${grafico()}
    </div>
    <div class="pf-veredicto">
      <div class="af-recibo"><h2>${t("Solo Brisa cumple","Only Brisa qualifies")}</h2>
      <p>${t("Ambas incluyen CSV. Con Brisa quedan 20 € de margen. Alfred prepara la propuesta y la tienda decide si la acepta.","Both include CSV. Brisa leaves €20 to spare. Alfred prepares a recommendation and the shop decides whether to accept it.")}</p></div>
      ${avanzar("n8n",t("Ver qué hizo n8n","See what n8n did"))}
    </div>
    <section class="pf-seccion">
      <h2>${t("Del correo al primer pago","From email to first payment")}</h2>
      <p>${t("La tienda, los proveedores y los correos son ficticios. En una prueba local, n8n abrió los dos mensajes, extrajo los importes de los PDF y sumó una cuota y el alta. No se envió ningún correo ni se contrató nada.","The shop, suppliers and emails are fictional. In a local test, n8n opened both messages, read the amounts from the PDFs and added the one-off setup fee to the first month. No emails were sent or purchases made. Original evidence is in Spanish.")}</p>
      <div class="pf-documentos">${pdf.proveedores.map(documento).join("")}</div>
    </section>`;
  }
  const capturas=[
    [t("Primer registro","First run"),t("Se guarda la propuesta de Brisa","Brisa is saved for review"),
     t("La línea verde sube. La solicitud COM-17 es nueva y Brisa cumple por 330 €. n8n guarda la propuesta en la primera fila de la tabla. La compra sigue pendiente de revisión.","The green line goes up. Request COM-17 is new and Brisa qualifies at €330. n8n saves the proposal in the first row of the table. The purchase still needs human review.")],
    [t("Correo repetido","Resent email"),t("La copia no crea otra propuesta","The duplicate creates no new proposal"),
     t("La línea verde baja. La misma solicitud ya tiene una propuesta con los mismos datos. n8n reconoce el reenvío y conserva una sola fila.","The green line goes down. The same request already has a proposal with identical terms. n8n recognises the duplicate and keeps just one row.")],
    [t("Precio modificado","Price change"),t("El nuevo precio exige una aclaración","The new price needs clarification"),
     t("Brisa cambia el alta de 0 € a 45 € sin cambiar la versión. Ahora costaría 375 € y ninguna oferta cumple. La línea verde baja. Se conserva la propuesta original y compras debe aclarar qué versión es válida.","Brisa changes the setup fee from €0 to €45 under the same revision. At €375, neither quote qualifies. The green line goes down. The original proposal stays on file until the buyer confirms which version is valid.")]
  ];
  function tabla(){
    const cambios=t(["Original","Reenvío idéntico","Alta de 45 €","Alta sin confirmar","Vuelve el original"],["Original","Exact duplicate","€45 setup fee","Unknown fee","Original again"]);
    const efectos=t(["Brisa queda pendiente de revisión","Se conserva la única fila","Se bloquea el cambio","Se pide aclarar el alta","Se reconoce la copia"],["Brisa awaits review","One row retained","Change blocked","Fee needs clarification","Duplicate identified"]);
    return pdf.ensayos.map((e,i)=>`<li><span>${num(pdf.historial[i].id)}</span><strong>${cambios[i]}</strong>
        <span>Brisa · ${euros(e.totales[1])}</span><span>${efectos[i]}</span></li>`).join("");
  }
  function flujo(){
    return `<div class="pf-titulo"><p class="kicker">Alfred · n8n ${pdf.version} · ${t("Prueba local con PDF","Local PDF test")}</p>
      <h1>${t("Cómo evité duplicar o sustituir una propuesta en n8n","How I kept n8n from duplicating or replacing a proposal")}</h1>
      <p class="bajada">${t("n8n encadena lectura, comprobación y registro. Cinco ejecuciones locales de la misma solicitud dejaron una única fila pendiente de revisión. Aquí puedes ver tres capturas y sus registros.","n8n connects reading, validation and record keeping. Five local runs for the same request left one row awaiting review. Explore three screenshots and their run records.")}</p></div>
    <div class="selector pf-controles" role="group" aria-label="${t("Ejecuciones guardadas","Recorded runs")}">
      ${capturas.map(([n],i)=>`<button data-prueba="${i}">${n}</button>`).join("")}
    </div>
    <div class="pf-visor">
      <div><div class="af-recibo" aria-live="polite" aria-atomic="true" id="pf-resultado"></div>
        <div class="pf-pie"><a id="pf-registro" class="af-link" target="_blank" rel="noopener">${t("Registro de esta captura","Run record for this screenshot")} ${flecha}</a><button id="pf-zoom" class="af-link" aria-controls="pf-imagen"></button></div>
      </div>
      <a id="pf-imagen" target="_blank" rel="noopener"><span class="pf-captura"><img width="2300" height="1040" alt=""></span><span class="af-link">${t("Captura completa","Full screenshot")} ${flecha}</span></a>
    </div>
    <p class="pf-nota">${t("Capturas originales del editor de n8n en español con mensajes ficticios. Al cambiar de caso consultas resultados guardados.","These are the original Spanish-language n8n screenshots with fictional emails. Switching cases displays saved results.")}</p>
    <section class="pf-seccion">
      <h2>${t("Cinco ejecuciones, un único registro","Five runs, one record")}</h2>
      <p>${t("El mismo flujo de 12 pasos se ejecutó cinco veces seguidas. La tabla de n8n conservó intacta la propuesta inicial. Los registros están en los archivos de la prueba.","The same 12-node workflow ran five times in sequence. The n8n table kept the original proposal intact. See the test files for individual records.")}</p>
      <ol class="pf-tabla">${tabla()}</ol>
      <details class="metodo"><summary>${t("Qué se probó y qué queda fuera","What the test covered and its limits")}</summary>
        <p>${t("El mapa de Alfred ilustra cómo podría repartir la revisión. Para esta prueba en n8n bastaron reglas de cálculo y comprobación, sin modelos de IA ni subagentes.","Alfred’s map illustrates how it could split the review between agents. This n8n test used calculation and validation rules without AI models or subagents.")}</p>
        <p>${t("Se leyeron dos archivos de correo con PDF de texto. La tabla era real y temporal. No se probaron escaneos, llegadas simultáneas, reinicios ni recuperación tras una caída. El flujo quedó inactivo y el entorno se retiró. No se conectó un buzón real ni se envió o aprobó ninguna compra.","The workflow read two email files with text-based PDFs. The temporary table was real. Scans, concurrent arrivals, restarts and crash recovery were outside the test. The workflow stayed inactive and the environment was removed. No live inbox, messages, approvals or purchases were involved.")}</p>
      </details>
      <details class="metodo"><summary>${archivos}</summary>
        <div class="pf-pie">${pdf.ensayos.map((e,i)=>archivo("evidencia/pdf/"+e.caso+".json",t("Registro ","Run ")+num(i+1))).join("")}</div>
        <div class="pf-pie">${archivo("documentos/exportado-pdf.n8n.json",t("Flujo con PDF","PDF workflow")+" · JSON")}
        ${archivo("evidencia/pdf/resultados.json",t("Historial de las cinco pruebas","All five runs")+" · JSON")}</div></details>
    </section>
    <div class="pf-pie">${avanzar("casos",t("Probar casos simulados","Try simulated scenarios"))}</div>`;
  }
  function iniciarFlujo(){
    const visor = $("pf-imagen");
    let cerca = false;
    function ampliar(){
      visor.classList.toggle("pf-cerca",cerca);
      $("pf-zoom").textContent = cerca?t("Ver todo el flujo","Show all steps"):t("Ampliar la decisión","Zoom in on decision");
      visor.parentNode.classList.toggle("pf-completo",!cerca);
    }
    function mostrar(){
      const e = pdf.ensayos[indice];
      const [n,h,p] = capturas[indice];
      const src = carpeta+"evidencia/pdf/"+e.caso+".png";
      const img = visor.querySelector("img");
      img.alt = "n8n · "+n+" · "+t("Último paso en verde","Last green step")+" · "+(en?(indice?"Stop and explain":"Save proposal"):e.ultimo);
      $("pf-registro").href=carpeta+"evidencia/pdf/"+e.caso+".json";
      img.src = visor.href = src;
      $("pf-resultado").innerHTML=`<span class="kicker">${t("Ejecución","Run")} ${num(pdf.historial[indice].id)} · ${en?(indice?"Stop and explain":"Save proposal"):e.ultimo}</span><h2>${h}</h2><p>${p}</p>`;
      el.querySelectorAll("[data-prueba]").forEach((b,i)=>b.setAttribute("aria-pressed",i===indice));
    }
    el.querySelectorAll("[data-prueba]").forEach((b,i)=>b.onclick=()=>{indice=i;mostrar();guardar()});
    $("pf-zoom").onclick=()=>{cerca=!cerca;ampliar()};
    ampliar(); mostrar();
  }
  // Cada variante se calcula de nuevo a partir de sus mensajes ficticios.
  const textos = t({
    base:["Ofertas originales","Atlas cobra 50 € menos al mes, pero suma 90 € de alta. Brisa deja 20 € de margen y ambas incluyen CSV.","Comprueba el alta gratuita en el presupuesto de Brisa. Después prueba «Falta el precio del alta»."],
    desconocida:["Falta el precio del alta","Brisa deja el alta pendiente. Una cuota de 330 € no basta para calcular el primer pago.","Pregunta cuánto cuesta el alta. Hasta 20 € inclusive encajaría en el presupuesto."],
    duplicado:["Correo repetido","De tres mensajes, dos traen la misma oferta de Brisa. Se procesa dos veces la solicitud y solo queda una propuesta en este ensayo.","Comprueba los dos intentos en el registro antes de revisar la propuesta."],
    contradiccion:["Dos precios de alta","El mismo documento indica 0 € y 45 € de alta. Un importe entra en el presupuesto y el otro lo supera.","Pide a Brisa que confirme por escrito cuál es el precio válido."],
    caida:["Archivo inaccesible","Un fallo simulado impide abrir el adjunto de Brisa. Los importes de otro caso no sirven para decidir.","Recupera el archivo de Brisa antes de comparar."],
    limite:["Justo 350 €","El alta de Atlas baja a 70 €. Alcanzar el límite está permitido y las dos ofertas incluyen CSV.","Decide qué otro criterio importa, como el coste de los meses siguientes."],
    centimo:["Un céntimo de más","La cuota de Brisa pasa a 350,01 €. Incluso sin pagar el alta, supera el máximo por un céntimo.","Pide otra oferta sin redondear el precio a la baja."],
    formato:["CSV sin confirmar","El precio de Brisa encaja. Su oferta permite descargar informes, pero omite el formato.","Pregunta si el precio incluye la descarga en CSV."],
    revision:["Otra revisión","Brisa envía la revisión 2. La tienda pidió la primera versión de ambos presupuestos.","Confirma qué versión debe compararse antes de usar los importes."],
    moneda:["Otra moneda","Brisa indica 330 USD. El límite está en euros y el documento no incluye una equivalencia.","Solicita una cuota en euros."],
    conflicto:["Copias incompatibles","Dos archivos de Brisa con la misma referencia indican cuotas de 330 € y 310 €. Se conservan ambos para comprobar la diferencia.","Pide a Brisa que confirme qué copia es válida."],
    sinAlta:["Sin línea de alta","El presupuesto de Brisa omite el alta. Esa ausencia no demuestra que sea gratuita.","Pregunta si el alta obligatoria supera 20 €."],
    cero:["Alta de 0,00 €","Brisa especifica 0,00 EUR. El cero escrito permite confirmar que el primer pago equivale a la cuota.","Compara este resultado con «Falta el precio del alta»."],
    ninguna:["Ambas fuera del límite","Brisa cobra 21 € de alta. El primer pago suma 351 € y Atlas también supera el límite.","Solicita otra oferta antes de decidir."]
  },{
    base:["Original quotes","Atlas charges €50 less per month but adds €90 for setup. Brisa leaves €20 to spare. Both include CSV.","Check the free setup in Brisa’s quote. Then try “Missing setup price”."],
    desconocida:["Missing setup price","Brisa leaves the setup price open. The €330 monthly fee alone cannot establish the first payment.","Ask about the setup charge. Any fee up to and including €20 fits."],
    duplicado:["Resent email","Two of the three emails carry the same Brisa quote. Processing the request twice leaves a single simulated proposal.","Check both attempts in the log before reviewing the proposal."],
    contradiccion:["Two setup prices","The same document lists both €0 and €45 for setup. One price fits, the other exceeds the limit.","Ask Brisa to confirm the correct fee in writing."],
    caida:["File unavailable","A simulated error prevents access to Brisa’s attachment. Prices from a different case cannot fill the gap.","Recover the attachment before comparing quotes."],
    limite:["Exactly €350","Atlas lowers its setup fee to €70. The limit is inclusive and both quotes include CSV.","Choose another criterion, such as the cost of later months."],
    centimo:["One cent over","Brisa now charges €350.01. Even with free setup this exceeds the limit by one cent.","Ask for another quote without rounding the price down."],
    formato:["CSV unconfirmed","The price fits. Brisa offers report downloads but leaves the format unspecified.","Ask if the price includes CSV exports."],
    revision:["Different revision","Brisa sends revision 2. The shop asked to compare the first revision from each supplier.","Confirm which revision to compare before using these figures."],
    moneda:["Different currency","Brisa quotes 330 USD. The shop’s budget is in euros and no equivalent price is given.","Request the monthly fee in euros."],
    conflicto:["Conflicting copies","Two files with the same reference quote monthly fees of €330 and €310. Both are retained for review.","Ask Brisa to confirm which file is valid."],
    sinAlta:["Setup line omitted","Brisa omits setup from the quote. An absent price cannot establish that setup is free.","Ask whether the mandatory fee exceeds €20."],
    cero:["Explicit €0.00 fee","Brisa explicitly lists setup at 0,00 EUR. This confirms that only the monthly fee is due.","Compare this with “Missing setup price”."],
    ninguna:["Both over budget","Brisa’s €21 setup charge brings the total to €351. Atlas also exceeds the limit.","Request another quote before deciding."]
  });
  const claves=Object.keys(textos);
  function casos(){
    return `<div class="pf-titulo"><p class="kicker">${t("Alfred · Simulación en el navegador","Alfred · Browser simulation")}</p>
      <h1>${t("Simular cambios en los presupuestos","Simulate changes to the quotes")}</h1>
      <p class="bajada">${t("Cambia una condición y comprueba si la tienda aún puede exportar a CSV por un máximo de 350 € el primer mes. Cada caso se calcula desde cero en tu navegador con ofertas de texto ficticias.","Change one condition and check whether the shop can still get CSV exports for up to €350 in the first month. Your browser calculates each case from scratch using fictional text quotes.")}</p>
    </div>
    <div class="pf-elegir" role="group" aria-label="${t("Cambiar de ejemplo","Change scenario")}">
      ${claves.slice(0,5).map(k=>`<button data-caso="${k}">${textos[k][0]}</button>`).join("")}
      <select aria-label="${t("Otros casos","Other scenarios")}" id="pf-mas"><option value="">${t("Más casos…","More cases…")}</option>
        ${claves.slice(5).map(k=>`<option value="${k}">${textos[k][0]}</option>`).join("")}</select>
      <select aria-label="${t("Caso simulado","Simulated scenario")}" id="pf-todos">
        ${[claves.slice(0,5),claves.slice(5)].map((grupo,i)=>`<optgroup label="${i?t("Otros casos","Other scenarios"):t("Casos principales","Main scenarios")}">${grupo.map(k=>`<option value="${k}">${textos[k][0]}</option>`).join("")}</optgroup>`).join("")}
      </select>
    </div>
    <div id="pf-respuesta" aria-live="polite" aria-atomic="true"></div>
    <div class="pf-documentos" id="pf-fichas"></div>
    <section class="pf-seccion" id="pf-detalle"></section>`;
  }
  function ficha(f,entrada){
    const estado = {apta:t("Cumple","Qualifies"),excluida:t("Excluida","Over budget"),pendiente:t("Por aclarar","Needs review")}[f.estado];
    const csv = f.csv===null?t("Sin confirmar","Unconfirmed"):f.csv?t("Sí","Yes"):t("No","No");
    const cuentas=[[t("Cuota mensual","Monthly fee"),euros(f.cuotaCent)],[t("Alta · pago único","One-off setup"),euros(f.altaCent)],["CSV",csv],[t("Primer mes","First month"),euros(f.totalCent)]];
    const mensajes=entrada.lotes[0].mensajes.filter(m=>m.adjunto===f.archivo);
    return `<article class="pf-doc ${f.estado}">
      <div class="linea"><h3>${f.nombre}</h3><strong>${estado}</strong></div>
      <dl>${cuentas.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      <details class="metodo"><summary>${f.nombre==="Brisa"&&caso==="caida"?t("Ver el error de Brisa","See the Brisa error"):t("Ver el presupuesto de ","See the quote from ")+f.nombre}</summary>
        ${f.texto?`<p>${f.prefijo}-P · ${t("Precios","Prices")} &nbsp; ${f.prefijo}-F · ${t("Formatos","Formats")}</p>`:""}
        ${mensajes.map(m=>`<p>${escapar(m.de)} · ${escapar(m.asunto)} · ${escapar(m.adjunto)}</p>
          <pre>${m.texto?escapar(m.texto.split("\n").map((l,i)=>"L"+(i+1)+"  "+l).join("\n")):t("Error simulado ","Simulated error ")+escapar(m.estado)}</pre>`).join("")}
      </details></article>`;
  }
  function iniciarCasos(){
    const mas=$("pf-mas");
    function mostrar(k){
      caso=k;
      el.querySelectorAll("[data-caso]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.caso===k));
      $("pf-todos").value=k;
      mas.value=claves.indexOf(k)>=5?k:"";
      mas.classList.toggle("pf-activo",!!mas.value);
      const {entrada,salida}=probar(k);
      const r=salida.nuevos[0], h=registros.porCaso[k];
      const titulo={Proponer:t("Solo Brisa cumple","Only Brisa qualifies"),Comparar:t("Las dos ofertas cumplen","Both quotes qualify"),
        Ninguna:t("Ninguna oferta cumple","Neither quote qualifies"),Aclarar:t("Faltan datos fiables de Brisa","Brisa needs clarification")}[r.propuesta];
      const [etiqueta,razon,paso]=textos[k];
      $("pf-respuesta").innerHTML=`<div><p class="kicker">${t("Simulación","Simulation")} · ${etiqueta}</p><p>${razon}</p><h2>${titulo}</h2></div>
        <div class="af-recibo"><h3>${t("Revisión humana","Human review")}</h3><p>${paso}</p><p>${t("La tienda debe aprobar la compra antes de contratar. La simulación solo prepara una recomendación.","The shop must approve any purchase before signing up. The simulation only makes a recommendation.")}</p></div>`;
      $("pf-fichas").innerHTML=r.filas.map(f=>ficha(f,entrada)).join("");
      const calculos=r.filas.map(f=>f.nombre+" · "+(f.totalCent===null?t("total sin confirmar","total unconfirmed"):
        euros(f.cuotaCent)+" + "+euros(f.altaCent)+" = "+euros(f.totalCent))).join(" / ");
      $("pf-detalle").innerHTML=`<h2>${t("Resultado de la simulación","Simulation result")}</h2>
        <p>${t("Ha comprobado los adjuntos, ha sumado la cuota y el alta cuando se conocían y ha contrastado el resultado con el límite y el requisito de CSV.","It checked the attachments, added the monthly and setup fees where known, then checked the budget and CSV requirement.")}</p>
        <p class="pf-cuentas">${calculos}</p>
        <details class="metodo"><summary>${t("Registro simulado y comprobaciones","Simulated record and checks")} · ${r.clave}</summary>
        <p>${t("Intentos","Attempts")} · ${salida.eventos.length} &nbsp; ${t("Propuestas","Proposals")} · ${salida.nuevos.length}</p>
        <pre>${escapar(JSON.stringify({eventos:salida.eventos,comprobaciones:r.filas.map(({nombre,campos,estado,motivos})=>({nombre,campos,estado,motivos}))},null,2))}</pre></details>
        <h3>${t("Comprobación independiente en n8n","Independent n8n check")} ${registros.version} · ${t("Consola","CLI")} ${num(h.id)}</h3>
        <p>${t("Las 14 variantes de texto se ejecutaron por consola. Los nueve pasos de este caso terminaron y su resultado coincide con el cálculo del navegador. La bandeja, el error 503 y el registro son simulados. Solo el flujo con PDF conservó una fila entre ejecuciones de n8n.","All 14 text variants ran from the command line. All nine steps in this case completed and the result matches the browser calculation. The inbox, 503 error and record are simulated. Only the PDF workflow kept a row across n8n runs.")}</p>
        <details class="metodo"><summary>${archivos}</summary>
        <div class="pf-pie">${archivo("evidencia/n8n/"+k+".json",t("Resultado de este caso","This case’s output"))}
          ${archivo("evidencia/n8n/historial.json",t("Historial","History"))}${archivo("evidencia/n8n/resultados.json",t("14 resultados","14 results"))}
          ${archivo("exportacion-limpia.n8n.json",t("Flujo de texto","Text workflow")+" · JSON")}</div></details>`;
    }
    function elegir(k){mostrar(k);guardar()}
    el.querySelectorAll("[data-caso]").forEach(b=>b.onclick=()=>elegir(b.dataset.caso));
    $("pf-todos").onchange=e=>elegir(e.target.value);
    mas.onchange=()=>elegir(mas.value||"base");
    mostrar(caso);
  }
  el.innerHTML=`
    <section class="pf">
      <div class="af-secuencia" role="group" aria-label="${t("Comparación de presupuestos","Quote comparison")}">
        ${vistas.map((v,i)=>`<span ${v===pagina?'aria-current="step"':""}><small>${num(i+1)}</small> ${titulos[i]}</span>`).join("")}
      </div>
      <details class="pf-saltar"><summary class="af-link">${t("Ir a otra etapa","Jump to another stage")}</summary>
        <div class="pf-pie">${vistas.map((v,i)=>v===pagina?"":`<a class="af-link" data-vista="${v}" href="${direccion(v)}">${titulos[i]} →</a>`).join("")}</div>
      </details>
      ${({ofertas, n8n:flujo, casos})[pagina]()}

      <div class="pf-final"><a class="af-link" href="${destino}">← ${anterior}</a>
        <span>${t("Ejercicio ficticio · Sin envíos ni compras","Fictional exercise · No messages sent or purchases made")}</span>
      </div>
    </section>`;
  if(pagina==="n8n") iniciarFlujo();
  if(pagina==="casos") iniciarCasos();
}
