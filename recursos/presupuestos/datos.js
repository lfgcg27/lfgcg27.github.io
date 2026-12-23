"use strict";
const datosPresupuestos = (()=>{
const original = {"expediente":"COM-17","revision":1,"limiteCent":35000,"obligatorio":"CSV","ofertas":[{"nombre":"Atlas","prefijo":"A","revision":1,"archivo":"atlas.txt"},{"nombre":"Brisa","prefijo":"B","revision":1,"archivo":"brisa.txt"}],"mensajes":[{"id":"M-81","de":"equipo@atlas.example","asunto":"Propuesta de suscripción Atlas","adjunto":"atlas.txt","estado":"ok","texto":"Presupuesto Atlas | revisión 1\nA-P | Cuota mensual: 280,00 EUR\nA-P | Alta obligatoria: 90,00 EUR\nA-F | Exportación incluida: CSV y PDF\nCondiciones | Impuestos incluidos. Al inicio se cobra una cuota y el alta. Sin otros cargos."},{"id":"M-82","de":"ventas@brisa.example","asunto":"Condiciones de Brisa","adjunto":"brisa.txt","estado":"ok","texto":"Presupuesto Brisa | revisión 1\nB-P | Cuota mensual: 330 EUR\nB-P | Alta obligatoria: 0 EUR\nB-F | Exportación incluida: CSV\nCondiciones | Impuestos incluidos. Al inicio se cobra una cuota y el alta. Sin otros cargos."}]};
function preparar(original, escenario) {
  const lote = JSON.parse(JSON.stringify(original));
  lote.expediente += '-' + escenario;
  const [a,b] = lote.mensajes;
  function cambiar(m, anterior, nuevo) {
    if (!m.texto.includes(anterior)) throw new Error('Revisar el documento de prueba');
    m.texto = m.texto.replace(anterior, nuevo);
  }
  switch (escenario) {
    case 'base': break;
    case 'desconocida': cambiar(b,'0 EUR\nB-F','pendiente\nB-F'); break;
    case 'duplicado':
      lote.mensajes.push({...b, id:'M-83'});
      return {lotes:[lote, JSON.parse(JSON.stringify(lote))], previos:[]};
    case 'contradiccion': b.texto += '\nB-P | Alta obligatoria: 45 EUR'; break;
    case 'caida': b.estado = '503'; delete b.texto; break;
    case 'limite': cambiar(a,'90,00 EUR','70,00 EUR'); break;
    case 'centimo': cambiar(b,'330 EUR','350,01 EUR'); break;
    case 'formato': cambiar(b, 'incluida: CSV','incluida: descarga de informes'); break;
    case 'revision': cambiar(b,'revisión 1','revisión 2'); break;
    case 'moneda': cambiar(b,'330 EUR','330 USD'); break;
    case 'conflicto': lote.mensajes.push({...b,texto:b.texto.replace('330 EUR','310 EUR')}); break;
    case 'sinAlta': cambiar(b,'B-P | Alta obligatoria: 0 EUR\n',''); break;
    case 'cero': cambiar(b,'0 EUR\nB-F','0,00 EUR\nB-F'); break;
    case 'ninguna': cambiar(b,'0 EUR\nB-F','21 EUR\nB-F'); break;
    default: throw new Error('Escenario desconocido');
  }
  return {lotes:[lote],previos:[]};
}
function recibir(lote) {
  const {expediente,revision,limiteCent,obligatorio,ofertas,mensajes} = lote;
  if (!/^[a-zA-Z0-9-]+$/.test(expediente) || !Number.isSafeInteger(revision) || revision < 1 ||
      !Number.isSafeInteger(limiteCent) || limiteCent < 0 || obligatorio !== 'CSV' ||
      ofertas.length !== 2 || new Set(ofertas.map(o=>o.archivo)).size !== 2)
    throw new Error('Solicitud fuera del contrato');
  const filas = ofertas.map(o => {
    const fuentes = mensajes.filter(m => m.adjunto === o.archivo);
    const problemas = [];
    const distintas = new Set(fuentes.map(m => JSON.stringify([m.estado,m.texto])));
    if (!fuentes.length) problemas.push('Falta el documento');
    else if (distintas.size > 1 || fuentes.some(m=>mensajes.some(n=>n.id===m.id && n.adjunto!==m.adjunto)))
      problemas.push('Copias incompatibles');
    else if (fuentes[0].estado !== 'ok' || typeof fuentes[0].texto !== 'string')
      problemas.push('Fuente no disponible (' + fuentes[0].estado + ')');
    return {...o, mensajes:fuentes.map(m=>m.id), problemas,
      repetidos:fuentes.length-distintas.size, texto:problemas.length ? null : fuentes[0].texto};
  });
  return {clave:expediente+'-v'+revision, limiteCent, obligatorio, filas};
}
function extraer(lote) {
  return {...lote, filas:lote.filas.map(f => {
    const problemas = [...f.problemas];
    const campos = {cuota:[],alta:[],formato:[]};
    const lineas = f.texto === null ? [] : f.texto.trim().split(/\r?\n/);
    const cabecera = 'Presupuesto ' + f.nombre + ' | revisión ' + f.revision;
    if (f.texto !== null && lineas[0] !== cabecera) problemas.push('Identidad o revisión incorrecta');
    const patrones = [
      ['cuota',f.prefijo+'-P | Cuota mensual: '],
      ['alta',f.prefijo+'-P | Alta obligatoria: '],
      ['formato',f.prefijo+'-F | Exportación incluida: ']
    ];
    let condiciones = 0;
    if (!problemas.length) for (let i=1; i<lineas.length; i++) {
      const linea = lineas[i].trim();
      if (!linea) continue;
      if (linea === 'Condiciones | Impuestos incluidos. Al inicio se cobra una cuota y el alta. Sin otros cargos.') {
        condiciones++; continue;
      }
      const patron = patrones.find(([,p])=>linea.startsWith(p));
      if (!patron) { problemas.push('Línea sin reconocer L'+(i+1)); continue; }
      const [campo,p] = patron;
      campos[campo].push({linea:i+1,clausula:p.slice(0,3),valor:linea.slice(p.length).trim()});
    }
    if (!problemas.length && condiciones !== 1) problemas.push('Condiciones de cobro sin confirmar');
    return {...f,problemas,campos};
  })};
}
function normalizar(lote) {
  function euros(s) {
    const m = /^(\d{1,9})(?:[,.](\d{1,2}))? EUR$/.exec(s);
    return m ? Number(m[1])*100 + Number((m[2]||'').padEnd(2,'0')) : null;
  }
  return {...lote, filas:lote.filas.map(f=>{
    const problemas = [...f.problemas];
    function unico(campo, convertir, etiqueta) {
      if (f.problemas.length) return null;
      const valores = new Set(f.campos[campo].map(c=>convertir(c.valor)));
      if (valores.size > 1) problemas.push(etiqueta+' contradictori'+(campo==='formato'?'o':'a'));
      else if (!valores.size || valores.has(null)) problemas.push(etiqueta+' sin confirmar');
      else return [...valores][0];
      return null;
    }
    const cuotaCent = unico('cuota',euros,'Cuota');
    const altaCent = unico('alta',euros,'Alta');
    const csv = unico('formato',s=>['CSV','CSV y PDF'].includes(s) ? true : s==='solo PDF' ? false : null,'CSV');
    return {...f,cuotaCent,altaCent,csv,problemas};
  })};
}
function comprobar(lote) {
  return {...lote, filas:lote.filas.map(f=>{
    const {cuotaCent,altaCent,csv} = f;
    const totalCent = cuotaCent===null || altaCent===null ? null : cuotaCent+altaCent;
    const margenCent = totalCent===null ? null : lote.limiteCent-totalCent;
    const excede = (cuotaCent ?? 0)+(altaCent ?? 0) > lote.limiteCent; // cota inferior, nunca total imputado
    const estado = excede || csv===false ? 'excluida' :
      totalCent===null || csv===null ? 'pendiente' : 'apta';
    const motivos = [...f.problemas];
    if (excede) motivos.push('Supera el límite del primer mes');
    if (csv===false) motivos.push('CSV excluido');
    if (estado==='apta') motivos.push('Dentro del límite y con CSV');
    return {...f,totalCent,margenCent,estado,motivos};
  })};
}
function decidir(lote) {
  const nombres = estado => lote.filas.filter(f=>f.estado===estado).map(f=>f.nombre);
  const aptas = nombres('apta'), pendientes = nombres('pendiente');
  const propuesta = pendientes.length ? 'Aclarar' : aptas.length>1 ? 'Comparar' : aptas.length ? 'Proponer' : 'Ninguna';
  return {...lote,aptas,pendientes,propuesta};
}
function revisar(lote) {
  const tareas = [];
  for (const f of lote.filas.filter(f=>f.estado==='pendiente')) {
    for (const problema of f.problemas) {
      let accion = 'Pedir documento válido de la revisión '+f.revision;
      if (problema.startsWith('Fuente') || problema.startsWith('Falta')) accion = 'Recuperar el adjunto y comprobar su revisión';
      if (problema.startsWith('Alta')) accion = 'Confirmar el alta obligatoria en EUR'+
        (f.cuotaCent===null ? '' : ' (máximo '+((lote.limiteCent-f.cuotaCent)/100).toFixed(2).replace('.',',')+' €)');
      if (problema.startsWith('Cuota')) accion = 'Verificar la cuota mensual en EUR';
      if (problema.startsWith('CSV')) accion = 'Confirmar CSV incluido sin suplemento';
      tareas.push(f.nombre+' · '+accion);
    }
  }
  if (!tareas.length) tareas.push({
    Proponer:'Revisar el cálculo y las cláusulas de '+lote.aptas[0]+' antes de decidir.',
    Comparar:'Ambas cumplen. Pedir un criterio de desempate.',
    Ninguna:'Revisar las exclusiones y decidir si se solicitan alternativas.'
  }[lote.propuesta]);
  return {...lote,revisionHumana:{estado:'pendiente',tareas,destino:'Bandeja de revisión simulada'}};
}
function registrar({lotes,previos}) {
  const indice = new Map(previos.map(r=>[r.clave,r]));
  const nuevos = [], eventos = [];
  for (const lote of lotes) {
    const anterior = indice.get(lote.clave);
    const contenido = r=>JSON.stringify([r.limiteCent,r.obligatorio,r.filas.map(f=>
      [f.nombre,f.revision,f.archivo,f.texto,f.problemas])]);
    let resultado = 'registrada';
    if (anterior) resultado = contenido(anterior)===contenido(lote) ? 'repetida' : 'conflicto';
    else { nuevos.push(lote); indice.set(lote.clave,lote); }
    eventos.push({clave:lote.clave,resultado,
      accion:resultado==='conflicto'?'Bloquear y revisar el cambio de versión':null,
      adjuntosRepetidos:lote.filas.reduce((s,f)=>s+f.repetidos,0)});
  }
  return {nuevos,eventos};
}
function ejecutar(entrada) {
  return registrar({...entrada,lotes:entrada.lotes.map(l=>etapas.reduce((x,fn)=>fn(x),l))});
}
const etapas = [recibir,extraer,normalizar,comprobar,decidir,revisar];
return {pdf:{"proveedores":[{"nombre":"Atlas","cuota":28000,"alta":9000,"total":37000,"formato":"CSV y PDF","de":"equipo@atlas.example","asunto":"Propuesta de suscripción Atlas · COM-17","texto":"Buenos días,\r\n\r\nAdjuntamos la propuesta solicitada para preparar los informes de\r\nventas de Tienda Olmo. Encontraréis la cuota y la activación en las\r\ncondiciones económicas.\r\n\r\nUn saludo,\r\nEquipo comercial de Atlas\r\n\r\nMensaje ficticio de demostración.\r\n","fichero":"atlas.pdf","clausulas":["A-P | Cuota mensual: 280,00 EUR","A-P | Alta obligatoria: 90,00 EUR","A-F | Exportación incluida: CSV y PDF"]},{"nombre":"Brisa","cuota":33000,"alta":0,"total":33000,"formato":"CSV","de":"ventas@brisa.example","asunto":"Condiciones de Brisa · COM-17","texto":"Buenos días,\r\n\r\nOs enviamos la propuesta para el equipo de compras. El documento\r\nrecoge los formatos de descarga incluidos y las condiciones del\r\nprimer pago.\r\n\r\nUn saludo,\r\nEquipo comercial de Brisa\r\n\r\nMensaje ficticio de demostración.\r\n","fichero":"brisa.pdf","clausulas":["B-P | Cuota mensual: 330 EUR","B-P | Alta obligatoria: 0 EUR","B-F | Exportación incluida: CSV"]}],"version":"3.7.5","ensayos":[{"caso":"original","resultado":"registrada","ultimo":"Guardar propuesta","totales":[37000,33000],"aptas":["Brisa"],"filasPrevias":0,"filaConservada":1,"propuesta":"Proponer"},{"caso":"reenvio","resultado":"repetida","ultimo":"Detener y explicar","totales":[37000,33000],"aptas":["Brisa"],"filasPrevias":1,"filaConservada":1,"propuesta":"Proponer"},{"caso":"modificado","resultado":"conflicto","ultimo":"Detener y explicar","totales":[37000,37500],"aptas":[],"filasPrevias":1,"filaConservada":1,"propuesta":"Ninguna"},{"caso":"desconocido","resultado":"conflicto","ultimo":"Detener y explicar","totales":[37000,null],"aptas":[],"filasPrevias":1,"filaConservada":1,"propuesta":"Aclarar"},{"caso":"restaurado","resultado":"repetida","ultimo":"Detener y explicar","totales":[37000,33000],"aptas":["Brisa"],"filasPrevias":1,"filaConservada":1,"propuesta":"Proponer"}],"historial":[{"id":1,"workflowId":"FlujoPdfDemo0017","status":"success","mode":"manual","startedAt":"2026-12-23 10:47:28.355","stoppedAt":"2026-12-23 10:47:29.081"},{"id":2,"workflowId":"FlujoPdfDemo0017","status":"success","mode":"manual","startedAt":"2026-12-23 10:47:31.722","stoppedAt":"2026-12-23 10:47:31.904"},{"id":3,"workflowId":"FlujoPdfDemo0017","status":"success","mode":"manual","startedAt":"2026-12-23 10:47:34.437","stoppedAt":"2026-12-23 10:47:34.603"},{"id":4,"workflowId":"FlujoPdfDemo0017","status":"success","mode":"manual","startedAt":"2026-12-23 10:47:37.132","stoppedAt":"2026-12-23 10:47:37.310"},{"id":5,"workflowId":"FlujoPdfDemo0017","status":"success","mode":"manual","startedAt":"2026-12-23 10:47:39.720","stoppedAt":"2026-12-23 10:47:39.886"}]}, registros:{"version":"3.7.5","porCaso":{"base":{"id":1,"flujo":"FlujoPrivado0001","nodos":9,"fecha":"2026-12-23"},"desconocida":{"id":2,"flujo":"FlujoPrivado0002","nodos":9,"fecha":"2026-12-23"},"duplicado":{"id":3,"flujo":"FlujoPrivado0003","nodos":9,"fecha":"2026-12-23"},"contradiccion":{"id":4,"flujo":"FlujoPrivado0004","nodos":9,"fecha":"2026-12-23"},"caida":{"id":5,"flujo":"FlujoPrivado0005","nodos":9,"fecha":"2026-12-23"},"limite":{"id":6,"flujo":"FlujoPrivado0006","nodos":9,"fecha":"2026-12-23"},"centimo":{"id":7,"flujo":"FlujoPrivado0007","nodos":9,"fecha":"2026-12-23"},"formato":{"id":8,"flujo":"FlujoPrivado0008","nodos":9,"fecha":"2026-12-23"},"revision":{"id":9,"flujo":"FlujoPrivado0009","nodos":9,"fecha":"2026-12-23"},"moneda":{"id":10,"flujo":"FlujoPrivado0010","nodos":9,"fecha":"2026-12-23"},"conflicto":{"id":11,"flujo":"FlujoPrivado0011","nodos":9,"fecha":"2026-12-23"},"sinAlta":{"id":12,"flujo":"FlujoPrivado0012","nodos":9,"fecha":"2026-12-23"},"cero":{"id":13,"flujo":"FlujoPrivado0013","nodos":9,"fecha":"2026-12-23"},"ninguna":{"id":14,"flujo":"FlujoPrivado0014","nodos":9,"fecha":"2026-12-23"}},"total":14},
probar(caso){const entrada=preparar(original,caso);return {entrada,salida:ejecutar(entrada)};}};
})();
