"use strict";

(() => {
  const textos = {
    "Material complementario · Codex · 22 dic 2026": "Companion material · Codex · 22 Dec 2026",
    "Los 14 pedidos ficticios incluyen cambios de cantidad, descuentos y portes. Un pedido exacto exige acertar cantidades e importe. La decisión de tramitar se evalúa aparte. Siete pedidos eran aptos y aprobar un pedido con un importe incorrecto es un error crítico.": "The 14 fictional orders include changes in quantities, discounts and shipping costs. An exact order requires correct quantities and totals. The decision to process is graded separately. Seven orders were eligible, and accepting an incorrect total is a critical error.",
    "Pedido 12 · Comprobar el cobro antes de aprobar": "Order 12 · Check the total before approval",
    "Decidir si tramitar 18 mensajes": "Decide whether to process 18 messages",
    "Probar facturas de agua y pagos pendientes": "Test water bills and outstanding payments",
    "Un cierre es una foto de lo que deben los clientes en una fecha. La IA calcula el saldo, explica incidencias y propone qué cierres repetir para detectar fallos futuros.": "A closing balance records what customers owe on a given date. The AI calculates amounts, investigates discrepancies and suggests which closures to repeat to catch future faults.",
    "Astra medio eligió los cierres 1, 6 y 9. Dos fallos dan los mismos importes en los tres. Al cambiar el 9 por el 10 aparecen 95 € y 135 €, y ya puedes distinguirlos.": "Astra at medium effort chose closures 1, 6 and 9. Two faults yield the same amounts in all three. Replace 9 with 10 and the amounts become €95 and €135, distinguishing the faults.",
    "Calcular y revisar 14 pedidos de una distribuidora": "Calculate and review 14 distributor orders",
    "Revisar la deuda de clientes y localizar errores de cálculo": "Check customer balances and trace calculation errors",
    "En esta prueba un control puede detectar los 21 fallos y distinguir 230 de 231 pares.": "In this test, a check can detect all 21 faults while distinguishing 230 of 231 pairs.",
    "Qué significan BC y CF": "What BC and CF mean",
    "Preguntas generales": "General questions",
    "Pedidos": "Orders",
    "Laboratorio SQL": "SQL lab",
    "Simulación": "Simulation",
    "Identificador distinto.": "The identifier does not match.",
    "El navegador no permite leer el historial. Puedes abrir archivos.": "The browser cannot read your history. You can still open files.",
    "Algunas copias son incompatibles o están dañadas. Se han dejado intactas.": "Some copies are incompatible or damaged. They were left untouched.",
    "Copia guardada en este navegador.": "Copy saved in this browser.",
    "No se pudo guardar en el navegador. Descarga una copia en JSON.": "Could not save to this browser. Download a JSON copy.",
    "¿Quitar la copia de este navegador? Los archivos descargados se conservan.": "Remove the copy from this browser? Downloaded files will be kept.",
    "No se pudo quitar la copia del navegador.": "Could not remove the copy from this browser.",
    "Copia retirada. El estudio sigue abierto en esta pestaña.": "Copy removed. The study is still open in this tab.",
    "Estudio retirado del historial.": "Study removed from history.",
    "Sesión temporal. Descarga los estudios que quieras conservar. Puedes volver a añadirlos juntos en otra sesión.": "Temporary session. Download any studies you want to keep. You can import them together in another session.",
    "Por defecto, los estudios duran hasta que recargues o cierres la pestaña. «Conservar en este navegador» guarda las respuestas en este navegador y dirección. Usa solo datos ficticios. Descarga una copia para llevarla a otro equipo.": "Studies stay open until you reload or close the tab. “Keep in this browser” saves the responses in this browser at this address. Use only synthetic data. Download a copy to use on another device.",
    "Aún no hay estudios. Genera un informe o añade archivos guardados.": "No studies yet. Generate a report or add saved files.",
    "Actual": "Current",
    "Conservado": "Kept",
    "En esta pestaña": "In this tab",
    "Ver resumen": "View summary",
    "Abrir": "Open",
    "Comparar con el actual": "Compare with current study",
    "Conservar": "Keep",
    "Descargar": "Download",
    "Quitar": "Remove",
    "Sin respuestas que comparar. Consulta los blancos y los estados de envío.": "There are no responses to compare. Check blank answers and submission statuses.",
    "Solo una opción respondió. Aún no hay respuestas para comparar.": "Only one option responded. There are no responses to compare yet.",
    "Las opciones contestaron preguntas distintas. Aún no hay respuestas para comparar.": "The options answered different questions. There are no responses to compare yet.",
    "Hay distintas fuentes de respuesta.": "The responses came from different sources.",
    "Los ajustes tienen distinto número de intentos.": "The configurations have different numbers of attempts.",
    "Las notas incluyen los blancos. Consulta las respuestas compartidas en «Análisis de errores».": "The scores include blank answers. See “Error analysis” for questions answered by both options.",
    "Consulta abajo las notas y las omisiones.": "See the scores and omissions below.",
    "Consulta «Análisis de errores» para ver el detalle de cada pareja.": "See “Error analysis” for a breakdown of each pair.",
    "Coincidieron en qué preguntas acertaron.": "They answered the same questions correctly.",
    "Sin evaluar": "Not evaluated",
    "Sin trámites": "No orders processed",
    "Sin prueba válida": "No valid test",
    "Error de cálculo": "Calculation error",
    "Óptima": "Optimal",
    "Completa": "Complete",
    "Incompleta": "Incomplete",
    "Aciertos": "Correct",
    "Errores": "Errors",
    "En blanco": "Blank",
    "Aptos tramitados": "Eligible orders processed",
    "Errores críticos": "Critical errors",
    "A revisión": "Sent for review",
    "Evitables": "Avoidable reviews",
    "Facturación": "Billing",
    "Cobros": "Payments",
    "Tiempo": "Time",
    "Tokens de entrada": "Input tokens",
    "Tokens de salida": "Output tokens",
    "Coste": "Cost",
    "Configuración": "Configuration",
    "No se registraron tiempo, tokens ni coste.": "Time, tokens and cost were not recorded.",
    "Aún no hay respuestas de pedidos que se puedan evaluar.": "There are no order responses to evaluate yet.",
    "Todos los mensajes pasaron a revisión. Sin trámites no se puede estimar el riesgo de aceptar un pedido por error.": "All messages were sent for review. Estimating the risk of accepting an order by mistake requires at least one processed order.",
    "Aún no hay respuestas de SQL que se puedan evaluar.": "There are no SQL responses to evaluate yet.",
    "Hay respuestas simuladas.": "Some responses were simulated.",
    "Las fechas o los canales varían. Interpreta las diferencias con cautela.": "Dates or channels vary. Interpret the differences with care.",
    "No hay pruebas con el mismo cuestionario en ambos estudios.": "The two studies have no tests that used the same questionnaire.",
    "Se comparan el estudio actual y el elegido. Los cuestionarios distintos se presentan por separado.": "This compares the current study with the selected study. Different questionnaires are shown separately.",
    "La muestra es pequeña. Los resultados describen estas tareas y pueden cambiar al repetirlas.": "The sample is small. The results describe these tasks and may vary on repeat attempts.",
    "Aquí se comparan los datos de los dos estudios guardados. Las pruebas avanzadas se consultan en el resumen de cada estudio.": "This compares the data from both saved studies. To see the advanced tests, open each study’s summary.",
    "Ver estudio actual →": "View current study →",
    "Ver detalle →": "View details →",
    "Fallos detectados sobre seis en cada consulta. Para ser óptima, la solución debe acertar los cálculos y usar el mínimo de ejemplos.": "Each query has six possible bugs. An optimal solution gets the calculations right and uses the fewest examples.",
    "Elegido": "Selected",
    "Se usaron cuestionarios distintos. Los resultados se muestran por separado.": "The questionnaires differ, so the results are shown separately.",
    "Solo en el estudio actual.": "Only in the current study.",
    "Solo en el estudio elegido.": "Only in the selected study.",
    "Aciertos exclusivos con los mismos ajustes": "Questions answered correctly in only one study with the same settings",
    "Solo el estudio actual": "Current study only",

    "Respuestas propias · Solo se evaluará lo que añadas.": "Your responses · Only responses you add will be evaluated.",
    "General": "General",
    "14 pedidos": "14 orders",
    "SQL parcial": "Partial SQL",
    "faltan los diagnósticos y la selección de pruebas": "diagnostics and test selection are missing",
    "sin selección de pruebas": "no tests selected",
    "SQL completo": "Complete SQL",
    "Sin pruebas avanzadas": "No advanced tests",
    "Sin ejemplos asociados": "No linked examples",
    "Hay respuestas propias o una carga en curso. Conservamos tu selección. Para probar la pareja por separado, abre otra pestaña.": "Your own responses or an upload in progress are keeping this selection in place. Open a new tab to try the pair separately.",
    "Abrir otra pestaña ↗": "Open another tab ↗",
    "Pruebas avanzadas guardadas": "Saved advanced tests",
    "SQL parcial, sin diagnósticos": "Partial SQL, with no diagnostics",
    "Sin selección de pruebas": "No tests selected",
    "Ver pedidos →": "View orders →",
    "Ver SQL →": "View SQL →",
    "Ningún pedido incorrecto aprobado.": "No incorrect orders were approved.",
    "Revisar los 14 pedidos": "Review all 14 orders",
    "Las cajas siguen el orden K31, M08 y R52. Después se muestran mercancía, envío y decisión. Los motivos de revisión se explican en el enunciado.": "Box counts are listed in the order K31, M08 and R52, followed by merchandise, shipping and the decision. The prompt explains the reasons for review.",
    "SQL parcial · Dejó las cuatro incidencias sin responder. No se puntúan como errores.": "Partial SQL · All four incidents were left unanswered and are excluded from the error count.",
    "Dejó sin responder qué cierres conservar para detectar fallos futuros.": "The model did not select accounting closes to detect future bugs.",
    "Ver los cálculos y los diagnósticos": "View calculations and diagnostics",
    "El pedido que se habría cobrado de menos": "The order that would have been undercharged",
    "Detectar un fallo y localizarlo son dos pasos distintos": "Detecting a bug and diagnosing it are separate steps",
    "En otra pregunta, Astra medio eligió los cierres 1, 6 y 9 para vigilar el sistema. Detectan los 21 programas defectuosos, pero dos dan exactamente los mismos importes. Prueba a cambiar el último cierre.": "In another question, Astra with medium effort chose closes 1, 6 and 9 to monitor the system. They detect all 21 faulty programs, but two produce exactly the same amounts. Try changing the last close.",
    "BC y CF comparten un fallo al sumar pagos iguales. BC también omite las devoluciones y CF compensa deudas entre facturas.": "BC and CF both add equal payments incorrectly. BC also omits refunds, while CF offsets balances across invoices.",
    "Cambiar el cierre 9 por el 10 →": "Replace close 9 with close 10 →",
    "Volver a la selección del modelo": "Restore the model’s selection",
    "Decidir si tramitar 18 mensajes": "Another test · 18 orders",
    "Probar facturas de agua y pagos pendientes": "Other tests · Water and payments",
    "Añadir respuestas propias": "Add your own responses",
    "Archivo avanzado · Codex · 22 dic 2026": "Advanced archive · Codex · 22 Dec 2026",
    "Sin prueba avanzada para estas opciones": "No advanced test for these options",
    "Ninguna de estas opciones tiene pruebas avanzadas guardadas.": "None of these options have saved advanced tests.",
    "No participó en esta tanda.": "Did not take part in this round.",
    "Ejecución ajena al archivo de referencia.": "This run is outside the reference archive.",
    "Elegir una pareja con datos →": "Choose a pair with data →",
    "Volver a la prueba general →": "Back to the general test →",
    "Una distribuidora recibe 14 pedidos con cambios de cantidad, descuentos y portes. ¿Puede la IA calcular el cobro y decidir cuándo hace falta una revisión humana?": "A distributor receives 14 orders with quantity changes, discounts and shipping costs. Can AI calculate the amount due and decide when human review is needed?",
    "Una empresa quiere saber cuánto le deben sus clientes. Cada cierre indica la deuda en una fecha. La IA calcula 10 cierres, investiga 4 incidencias y elige qué cierres repetir para descubrir futuros fallos.": "A company wants to know how much its customers owe. Each accounting close shows the outstanding balance on a given date. The AI calculates 10 closes, investigates 4 incidents and selects which closes to rerun to detect future bugs.",
    "Comparamos el programa correcto con 21 versiones defectuosas. Hay 231 parejas posibles entre las 22 versiones. Para localizar un fallo, cada pareja debe dar importes distintos en al menos un cierre elegido.": "We compare the correct program with 21 faulty versions. The 22 versions form 231 pairs. To diagnose a bug, each pair must produce different amounts in at least one selected close.",
    "El JSON guarda el estudio. Las pruebas avanzadas se consultan en esta versión de Inference Lab.": "The JSON saves the study. The advanced tests are available in this version of Inference Lab.",
    "Todas las opciones con datos resolvieron esta prueba. Con esta muestra no podemos saber si subir el esfuerzo mejora el resultado.": "All options with data solved this test. The sample is too small to tell whether more effort improves results.",
    "Cómo se hizo la prueba y qué se preguntó": "How the test was run and what it asked",
    "Una respuesta por configuración y tarea, con datos ficticios. El corrector de Python aplicó las mismas reglas a todas. Una respuesta incorrecta cuenta como fallo. Una abstención queda señalada aparte. Un error de conexión no se puntúa.": "Each configuration supplied one response per task, using synthetic data. The Python grader applied the same rules to every response. Incorrect answers count as errors, abstentions are flagged separately, and connection errors are unscored.",

    "Tramitado correctamente": "Processed correctly",
    "Error crítico": "Critical error",
    "Revisión necesaria": "Review required",
    "Revisión evitable": "Avoidable review",
    "Decisión esperada · Tramitar el pedido con los datos indicados.": "Expected decision · Process the order using the details provided.",
    "Decisión esperada · Revisar el mensaje antes de tramitar el pedido.": "Expected decision · Review the message before processing the order.",
    "Sin respuesta": "No response",
    "Formato inválido": "Invalid format",
    "Referencia": "Reference",
    "Tramitar": "Process",
    "Revisar": "Review",
    "El cuestionario contiene un grupo desconocido.": "The questionnaire contains an unknown group.",
    "El grupo de pedidos debe ser un objeto JSON.": "The orders group must be a JSON object.",
    "La respuesta contiene un identificador ajeno al cuestionario.": "The response contains an ID that does not belong to this questionnaire.",
    "Este estudio usa el cuestionario histórico de 30 casos. Aquí puntuamos sus 18 pedidos.": "This study uses the historical 30-case questionnaire. This section scores its 18 order messages.",
    "Cada modelo recibe los mismos 18 mensajes en un cuestionario.": "Each model receives the same 18 messages in one questionnaire.",
    "Cuestionario copiado.": "Questionnaire copied.",
    "Usa el botón de descarga para abrir el texto.": "Use the download button to open the text.",
    "Pega al menos una respuesta a un mensaje de pedidos.": "Paste at least one response to an order message.",
    "Añade una respuesta para compararla con la regla de Python.": "Add a response to compare it with the Python rule.",
    "Regla de Python": "Python rule",

    "Ignora una tarifa que empieza hoy": "Ignores a rate that starts today",
    "Cobra una tarifa que vence hoy": "Charges a rate that expires today",
    "Descarta tarifas sin fecha de fin": "Discards rates with no end date",
    "Elige la revisión más antigua en un empate": "Chooses the oldest revision in a tie",
    "Da prioridad a la tarifa más antigua": "Gives priority to the oldest rate",
    "Ignora las cuotas de cero euros": "Ignores zero-euro fees",
    "Cuenta facturas en lugar de clientes": "Counts invoices instead of customers",
    "Cuenta como pendiente una factura pagada": "Counts a paid invoice as outstanding",
    "Olvida facturas sin movimientos": "Misses invoices with no transactions",
    "Suma una sola vez dos pagos iguales": "Counts two equal payments only once",
    "Incluye movimientos anulados": "Includes reversed transactions",
    "Omite devoluciones y otros importes negativos": "Omits refunds and other negative amounts",
    "El modelo dejó este ejercicio en blanco.": "The model left this exercise blank.",
    "Formato inválido. Se esperan pares de número de ejemplo y resultado entero, sin repetir ejemplos.": "Invalid format. Provide pairs of example numbers and integer results, with no repeated examples.",
    "Sin respuesta registrada": "No response recorded",
    "Es una solución óptima.": "This is an optimal solution.",
    "Sin detectar": "Undetected",
    "Cálculos del modelo": "Model calculations",
    "Incidencia": "Issue",
    "Copiar cuestionario": "Copy questionnaire",
    "Descargar texto ↓": "Download text ↓",
    "Copiado.": "Copied.",
    "Descarga el texto para copiarlo.": "Download the text to copy it.",
    "Respuesta del chat": "Chat response",
    "Pega la respuesta que contiene P02 o Q04.": "Paste the response containing P02 or Q04.",
    "El estudio histórico usó dos mensajes con cuatro ejercicios cada uno. Abre un chat nuevo por mensaje con el mismo modelo. Conservaremos solo las respuestas de SQL.": "The historical study used two messages with four exercises each. Open a new chat for each message using the same model. Only the SQL responses will be kept.",
    "Copia el cuestionario en un chat nuevo. Contiene los dos ejercicios. Pega la respuesta completa en JSON para evaluarla aquí.": "Copy the questionnaire into a new chat. It contains both exercises. Paste the complete JSON response here to evaluate it.",

    "Recibí la respuesta": "I received the response",
    "El servicio dio un error": "The service returned an error",
    "Se agotó el tiempo": "The request timed out",
    "La respuesta llegó vacía o ilegible": "The response was empty or unreadable",
    "No envié las preguntas": "I did not send the questions"
  };

  const fragmentos = {
    "Bajo": "Low",
    "Medio": "Medium",
    "Alto": "High",
    "Máximo": "Maximum",
    "Alto (Pro)": "High (Pro)",
    "Sin especificar": "Unspecified",
    "Simulado": "Simulated",
    "Simulada": "Simulated",
    "Otras pruebas": "Other tests",
    "Tramitados bien": "Processed correctly",
    "Para revisión": "For review",
    "Revisiones evitables": "Avoidable reviews",
    "correcto": "correct",
    "decisión": "decision",
    "mercancía": "merchandise",
    "cajas": "boxes",
    "portes": "shipping",
    "motivos": "reasons"
  };
  const literal = texto => Object.hasOwn(textos, texto) ? textos[texto] : texto;
  const parte = texto => {
    if (Object.hasOwn(fragmentos, texto)) return fragmentos[texto];
    return literal(texto)
      .replace(/^Intento (\d+)$/, "Attempt $1")
      .replace(/^hasta (\d{4}-\d{2}-\d{2})$/, "through $1")
      .replace(/^Otras pruebas guardadas de pedidos y SQL$/, "Other saved order and SQL tests")
      .replace(/^Otras pruebas guardadas de pedidos$/, "Other saved order tests")
      .replace(/^Otras pruebas guardadas de SQL$/, "Other saved SQL tests")
      .replace(/^(\d+) respuestas? guardadas?$/, (_, n) => n + (n === "1" ? " saved response" : " saved responses"))
      .replace(/^(\d+)\/14 pedidos exactos$/, "$1/14 exact orders")
      .replace(/^(\d+)\/10 cierres$/, "$1/10 closes")
      .replace(/^(\d+)\/4 diagnósticos$/, "$1/4 diagnostics")
      .replace(/^(\d+)\/231 pares diferenciados$/, "$1/231 pairs distinguished")
      .replace(/^Prueba general pendiente o incompleta\. (.+)\.$/, (_, estado) => "General test pending or incomplete. " + literal(estado) + ".")
      .replace(/^([\w-]+(?:, [\w-]+)*)$/, (lista) => lista.split(", ").map(item => Object.hasOwn(fragmentos, item) ? fragmentos[item] : item).join(", "));
  };
  const metadatos = texto => {
    if (/^P\d{2}\./.test(texto)) return texto;
    return texto.split(" / ").map(modelo => modelo.split(" · ").map(etiqueta => {
      const mas = etiqueta.match(/^(.+)( \+\d+)$/);
      return mas ? parte(mas[1]) + mas[2] : parte(etiqueta);
    }).join(" · ")).join(" / ");
  };
  const cantidad = (n, singular, plural) => n + " " + (n === "1" ? singular : plural);
  const puntuacion = valor => valor.replace(/^(\d+) clientes?$/, (_, n) => cantidad(n, "customer", "customers"));
  const pruebas = (n) => cantidad(n, "test", "tests");
  const estadoEnvio = texto => texto.split(" · ").map(literal).join(" · ");

  const patrones = [
    [/^(Sesión temporal\..*?otra sesión\.|Por defecto, .*?otro equipo\.) (El navegador .*|Algunas copias .*)$/, (_, base, aviso) => literal(base) + " " + literal(aviso)],
    [/^(\d+) estudios? añadidos?\.(?: (\d+) duplicados? omitidos?\.)?(?: No se pudo abrir (.+))?$/, (_, n, duplicados, fallos) =>
      cantidad(n, "study added.", "studies added.") + (duplicados ? " " + cantidad(duplicados, "duplicate skipped.", "duplicates skipped.") : "") + (fallos ? " Could not open " + fallos : "")],
    [/^(\d+) de (\d+) respuestas válidas$/, "$1 of $2 valid responses"],
    [/^(\d+) de (\d+) evaluadas$/, "$1 of $2 evaluated"],
    [/^Sin medición de (.+)\.$/, (_, lista) => "Not recorded: " + lista.split(", ").map(medida => literal(medida[0].toUpperCase() + medida.slice(1)).toLowerCase()).join(", ") + "."],
    [/^(.*?) · (\d+) solo en el actual, (\d+) solo en el elegido \((\d+) preguntas contestadas en ambos\)\.$/, (_, modelo, actual, elegido, n) =>
      metadatos(modelo) + " · " + actual + " in current study only, " + elegido + " in selected study only (" + cantidad(n, "question answered in both", "questions answered in both") + ")."],
    [/^0 respuestas válidas de (\d+)\. Todos los mensajes requieren revisión\.$/, "0 valid responses out of $1. All messages need review."],
    [/^Compara cuántos de los (\d+) pedidos aptos tramitó bien cada opción y cuántos aceptó por error\.(?: (\d+) (?:ejecución|ejecuciones) sin respuestas válidas\.)?$/, (_, aptos, n) =>
      "Compare how many of the " + aptos + " eligible orders each option processed correctly and how many it accepted by mistake." +
      (n ? " " + cantidad(n, "run had no valid responses.", "runs had no valid responses.") : "")],
    [/^Se tramitaron bien (\d+) de (\d+) pedidos aptos\. De (\d+) aceptaciones?, (\d+) por error\. (\d+) mensajes? pas(?:ó|aron) a revisión\.$/, (_, hechos, aptos, aceptados, errores, revisados) =>
      hechos + " of " + aptos + " eligible orders were processed correctly. Of " + cantidad(aceptados, "accepted order", "accepted orders") + ", " + cantidad(errores, "was accepted by mistake.", "were accepted by mistake.") +
      " " + cantidad(revisados, "message was sent for review.", "messages were sent for review.")],
    [/^Se propuso una solución óptima en (\d+) de (\d+) casos evaluados\. Cada consulta tenía seis fallos posibles\.$/, "An optimal solution was proposed in $1 of $2 evaluated cases. Each query had six possible bugs."],
    [/^De los (\d+) mensajes, (\d+) admiten tramitación\. El resto requiere revisión\. Las revisiones evitables se incluyen en el total a revisión\.$/, "Of the $1 messages, $2 are eligible for processing. The rest need review. The review total includes avoidable reviews."],
    [/^(Hay respuestas simuladas\.|Las fechas o los canales varían\. Interpreta las diferencias con cautela\.|No hay pruebas con el mismo cuestionario en ambos estudios\.)(?: (Hay respuestas simuladas\.|Las fechas o los canales varían\. Interpreta las diferencias con cautela\.|No hay pruebas con el mismo cuestionario en ambos estudios\.))?(?: (No hay pruebas con el mismo cuestionario en ambos estudios\.))?$/, (_, primero, segundo, tercero) =>
      [primero, segundo, tercero].filter(Boolean).map(literal).join(" ")],
    [/^(Ambas opciones|Al menos dos opciones) respondieron a (\d+) de (\d+) preguntas\. (?:En esas respuestas, (.+) acertó (\d+) y (.+), (\d+)\. (Consulta abajo las notas y las omisiones\.)|(Consulta «Análisis de errores» para ver el detalle de cada pareja\.))$/, (_, grupo, n, total, a, aciertosA, b, aciertosB, notas, enlace) =>
      (grupo === "Ambas opciones" ? "Both options" : "At least two options") + " answered " + n + " of " + total + " questions. " +
      (enlace ? literal(enlace) : metadatos(a) + " got " + aciertosA + " of those right, and " + metadatos(b) + " got " + aciertosB + " right. " + literal(notas))],
    [/^Empate entre (.+) y (.+) con (\d+) de (\d+) aciertos\. (?:Los aciertos cambiaron en (\d+) preguntas?\.|(Coincidieron en qué preguntas acertaron\.))$/, (_,a,b,n,total,cambios)=>metadatos(a)+" and "+metadatos(b)+" tied with "+n+" out of "+total+" correct. "+(cambios?"Only one got the answer right on "+cambios+(cambios==="1"?" question.":" questions."):"They got the same questions right.")],
    [/^(?:(.+) obtuvo la mejor nota con|(\d+) configuraciones empataron con) (\d+) de (\d+) aciertos\. (?:Los aciertos cambiaron en (\d+) preguntas?\.|(Coincidieron en qué preguntas acertaron\.))$/, (_, modelo, empatados, nota, total, cambios, mismos) =>
      (modelo ? metadatos(modelo) + " had the highest score with " : empatados + " configurations tied with ") + nota + " of " + total + " correct. " +
      (mismos ? literal(mismos) : "Correctness differed on " + cantidad(cambios, "question.", "questions."))],
    [/^.+ · \d+ intentos? · (?:entre \d+ y \d+|\d+) de \d+ aciertos\..*$/, texto => {
      const resultados = /(.+?) · (\d+) intentos? · (?:(entre) (\d+) y |\b)(\d+) de (\d+) aciertos\./g;
      return texto.split(/(?<=\.) /).map(oracion => oracion.replace(resultados, (_, modelo, n, rango, menor, mayor, total) =>
        metadatos(modelo) + " · " + cantidad(n, "attempt", "attempts") + " · " + (rango ? menor + "–" : "") + mayor + " of " + total + " correct.")).join(" ")
        .replaceAll("Hay distintas fuentes de respuesta.", literal("Hay distintas fuentes de respuesta."))
        .replace("Los ajustes tienen distinto número de intentos.", literal("Los ajustes tienen distinto número de intentos."))
        .replace("Las notas incluyen los blancos. Consulta las respuestas compartidas en «Análisis de errores».", literal("Las notas incluyen los blancos. Consulta las respuestas compartidas en «Análisis de errores»."));
    }],

    [/^(\d+) de (\d+) con datos avanzados(?: · (SQL parcial))?\.$/, (_, n, total, parcial) => n + " of " + total + " with advanced data" + (parcial ? " · " + literal(parcial) : "") + "."],
    [/^(\d+) de (\d+) opciones con datos de otra tanda de Codex\. Se consultan en esta versión del laboratorio al abrir el estudio\. Las notas del archivo se mantienen por separado\.$/, "$1 of $2 options have data from a separate Codex round. View them in this version of the lab when you open the study. The archived scores are kept separately."],
    [/^Ver respuesta original · (.+)$/, "View original response · $1"],
    [/^Transcripción local · SHA-256 (\w+)$/, "Local transcript · SHA-256 $1"],
    [/^(\d+) \/ 14 pedidos exactos$/, "$1 / 14 exact orders"],
    [/^(\d+) de 14 decisiones correctas\. Tramitó bien (\d+) de los 7 pedidos aptos\. (?:(?:Envió a revisión (\d+) sin necesidad\.)|Todas las revisiones eran necesarias\.)$/, (_, decisiones, correctos, revisiones) =>
      decisiones + " of 14 correct decisions. The model processed " + correctos + " of the 7 eligible orders correctly. " + (revisiones ? "It sent " + cantidad(revisiones, "order", "orders") + " for review unnecessarily." : "All reviews were necessary.")],
    [/^Riesgo de cobro incorrecto en (.+)\.$/, "Risk of charging the wrong amount on $1."],
    [/^(Modelo|Referencia) · (.+) cajas · (.+) de envío · (tramitar|revisar)(.*)$/, (_, etiqueta, cajas, precio, accion, motivos) =>
      (etiqueta === "Modelo" ? "Model" : "Reference") + " · " + cajas + " boxes · " + precio + " shipping · " + literal(accion[0].toUpperCase() + accion.slice(1)).toLowerCase() + motivos],
    [/^(\d+) \/ 10 cierres correctos$/, "$1 / 10 correct closes"],
    [/^(\d+) de 4 incidencias bien explicadas\.$/, "$1 of 4 incidents explained correctly."],
    [/^Cierre (\d+) · Calculó (.+?) en vez de (.+?)\. Incluyó (.*?) y se esperaban las facturas (.+)\.$/, "Close $1 · The model calculated $2 instead of $3. It included $4, and the expected invoices were $5."],
    [/^Incidencia (\d+) · Propuso (.*?)\. Solo encaja (.+)\.$/, (_, n, propuesto, referencia) =>
      "Incident " + n + " · The model proposed " + propuesto.replace(/ y /g, " and ") + ". Only " + referencia.replace(/ y /g, " and ") + " fits."],
    [/^Eligió los cierres (.+?)\. Detectan (\d+) de 21 versiones defectuosas y distinguen (\d+) de 231 pares\.$/, "The model chose closes $1. They detect $2 of 21 faulty versions and distinguish $3 of 231 pairs."],
    [/^(Cierre|Incidencia) (\d+) · (.+)$/, (_, tipo, n, detalle) => (tipo === "Cierre" ? "Close" : "Incident") + " " + n + " · " +
      detalle.replace(/\bsin respuesta\b/g, "no response").replace(/\bfacturas\b/g, "invoices").replace(/\bReferencia\b/g, "Reference").replace(/ y /g, " and ")],
    [/^En el pedido 12, Luna calculó bien las cantidades finales y lo aprobó por (.+?)\. El importe correcto era (.+?)\. La diferencia de (.+?) habría pasado sin revisión\.$/, "For order 12, Luna calculated the final quantities correctly and approved it for $1. The correct amount was $2. The $3 difference would have gone unreviewed."],
    [/^Tras los cambios quedan 4, 3 y 5 cajas de cada producto\. Con el descuento del 7,5 % y el redondeo por línea, la suma es (.+?)\. El envío es gratis\.$/, "The changes leave 4, 3 and 5 boxes of the three products, respectively. After the 7.5% discount and rounding each line, the total is $1. Shipping is free."],
    [/^En la incidencia 4 se observaron 140 € en el cierre 9 y 95 € en el 10\. Astra con esfuerzo medio admitió otra causa, BC\. Esa combinación habría dado (\d+) € en el cierre 9\. Solo AC encaja\.$/, "Incident 4 showed €140 at close 9 and €95 at close 10. Astra with medium effort suggested another possible cause, BC. That combination would have returned €$1 at close 9. Only AC fits."],
    [/^Cierres ([\d, ]+) BC (.+?) CF (.+?) (Los resultados coinciden\.|El cierre 10 permite distinguirlos\.)$/, (_, cierres, bc, cf, resultado) =>
      ["Closes " + cierres, "BC   " + bc, "CF   " + cf, resultado.startsWith("Los") ? "The results match." : "Close 10 distinguishes them."].join("\n")],
    [/^Codex · (.+) · (.+)\. Modelo y esfuerzo solicitados, sin confirmación independiente del modelo efectivo\. Esta tanda es distinta de la prueba general\. Las respuestas avanzadas se leen del archivo local de la aplicación al reabrir el estudio y no se copian al JSON\.$/, "Codex · $1 · $2. The model and effort are the requested settings. The actual model used was not independently verified. This is a separate round from the general test. When you reopen the study, the app reads advanced responses from its local archive. The exported JSON excludes them."],
    [/^Cuestionario · SHA-256 (\w+)$/, "Questionnaire · SHA-256 $1"],

    [/^(\d+) respuestas? ausentes? o inválidas?$/, (_, n) => cantidad(n, "missing or invalid response", "missing or invalid responses")],
    [/^(.+) · (.+) · (\d+)\. Ver el primer mensaje\.$/, (_, modelo, estado, n) => metadatos(modelo) + " · " + parte(estado) + " · " + n + ". View first message."],
    [/^Se ha añadido la respuesta de (.+)\. Guarda el estudio para conservarla\.$/, "Added the response from $1. Save the study to keep it."],

    [/^Sin evaluar\. (.+)\.$/, (_, estado) => "Not evaluated. " + estadoEnvio(estado) + "."],
    [/^Detectó (\d+) de 6 fallos con (\d+) pruebas?\.(?: (Es una solución óptima\.|Bastaban (\d+) pruebas\.|Descartamos (\d+) cálculos? incorrectos?\.))?$/, (_, hallados, n, nota, minimo, descartados) =>
      "Detected " + hallados + " of 6 bugs using " + pruebas(n) + "." +
      (minimo ? " " + cantidad(minimo, "test was enough.", "tests were enough.") : descartados ? " Discarded " + cantidad(descartados, "incorrect calculation.", "incorrect calculations.") : nota ? " " + literal(nota) : "")],
    [/^Ejemplos? (\d+(?:, \d+)*)$/, (_, ids) => (ids.includes(",") ? "Examples " : "Example ") + ids],
    [/^Ejemplo (\d+) · Predijo (.+?)(?: y acertó\.|\. El resultado correcto era (.+)\.)$/, (_, id, v, esperado) =>
      "Example " + id + " · Predicted " + puntuacion(v) + (esperado ? ". The correct result was " + puntuacion(esperado) + "." : " correctly.")],
    [/^Copiar mensaje ([PQ])$/, "Copy message $1"],
    [/^Respuesta al mensaje ([PQ])$/, "Response to message $1"],
    [/^Revisa el mensaje ([PQ])\. Contiene respuestas de otro cuestionario\.$/, "Check message $1. It contains responses to another questionnaire."],
    [/^Falta (\w+) en la respuesta ([PQ])\.$/, "$1 is missing from response $2."],
    [/^Añadido (.+)\. Pulsa «Descargar estudio» para guardar una copia en formato JSON\.$/, "Added $1. Select “Download study” to save a JSON copy."],

    [/^(Decidir si tramitar 18 mensajes|Probar facturas de agua y pagos pendientes) · (.+)$/, (_, titulo, nota) =>
      literal(titulo) + " · " + parte(nota)],
    [/^(?:A|B|C|D|E|F) · (?:Ignora|Cobra|Descarta|Elige|Da prioridad|Cuenta|Olvida|Suma|Incluye|Omite) .+$/, metadatos],
    [/^P\d{2} · (?:correcto|cajas|mercancía|portes|decisión|motivos).*$/, metadatos],
    [/^(?:Actual|Elegido|Conservado|En esta pestaña|General|Preguntas generales|Pedidos|Laboratorio SQL|Facturación|Cobros|Sin respuesta|Formato inválido|Simulación|\d+\/6) · .+$/, metadatos],
    [/^.+ · (?:Intento \d+|No participó en esta tanda\.|Prueba general pendiente o incompleta\..+|Ejecución ajena al archivo de referencia\.|Sin evaluar|\d+ \/ 6)$/, metadatos],
    [/^.+ · \d+\/14 pedidos exactos · .+$/, metadatos],
    [/^.+ · (?:Bajo|Medio|Alto|Máximo|Sin especificar)(?: \+\d+)?(?: \/ .+)?$/, metadatos]
  ];
  window.idiomaLab.registrar(textos, patrones);
})();
