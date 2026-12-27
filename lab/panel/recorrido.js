"use strict";
// Solo se transportan decisiones públicas del ejemplo.
const recorrido=(()=>{
  const params=new URLSearchParams(location.search);
  const origen=params.get("desde");
  const valores={vuelta:["2"],pedido:["aceptar","revisar"],factura:["5"]};
  function aplicar(url){
    for(const clave of [...Object.keys(valores),"pregunta"]){
      const valor=params.get(clave);
      if(valores[clave]?.includes(valor)||(clave==="pregunta"&&/^[XY][0-9]{2}$/.test(valor)))url.searchParams.set(clave,valor);
      else url.searchParams.delete(clave);
    }
    return url;
  }
  function guardar(clave,valor){
    if(valor)params.set(clave,valor);else params.delete(clave);
    try{history.replaceState(history.state,"",aplicar(new URL(location.href)))}catch{/* file: */}
  }
  function volver(paso){
    const url=aplicar(new URL("index.html#"+paso,location.href));
    if(params.get("entrada")==="ficha")url.searchParams.set("desde","ficha");
    if(params.get("guia")==="integrada")url.searchParams.set("guia","integrada");
    return menuLab.destino(url);
  }
  document.addEventListener("DOMContentLoaded",()=>{
    const pedido=document.getElementById("volverPedido");
    if(pedido){
      const en=document.documentElement.lang==="en";
      if(origen==="estudio"||origen==="comparador"){
        const editor=origen==="comparador";
        pedido.href=menuLab.destino("comparar.html"+(editor?"#nuevo":"#pedidos"));
        pedido.textContent=editor?(en?"← Back to comparison":"← Volver a la comparación"):
          (en?"← Back to my study":"← Volver a mi estudio");
        return;
      }
      if(origen!=="demo"){
        if(origen!=="casos"){
          pedido.href=menuLab.destino("index.html#ejemplo");
          pedido.textContent=en?"See the demo →":"Ver la demo →";
        }
        return;
      }
      pedido.textContent=en?"← Continue step 2":"← Continuar el paso 2";
      const choice=document.getElementById("choice");
      const pregunta=choice.previousElementSibling;
      function actualizar(){
        const accion=choice.querySelector('[aria-pressed="true"]')?.dataset.action;
        if(accion){
          guardar("pedido",accion);
          pregunta.textContent=en?"Your decision":"Tu decisión";
        }
        pedido.href=volver("reserva");
      }
      choice.addEventListener("click",actualizar);
      const accion=params.get("accion")||params.get("pedido");
      [...choice.children].find(b=>b.dataset.action===accion)?.click();
      actualizar();
    }else if(document.getElementById("roundToggle")){
      function enlazar(){
        guardar("vuelta",document.getElementById("roundToggle").dataset.segunda==="true"?"2":null);
        guardar("pedido",document.querySelector('[data-choice][aria-pressed="true"]')?.dataset.choice);
        guardar("factura",document.getElementById("billToggle").dataset.simular==="true"?"5":null);
        for(const a of document.querySelectorAll("[data-detalle]")){
          const url=aplicar(new URL(a.href));
          url.searchParams.set("desde","demo");
          if(origen==="ficha")url.searchParams.set("entrada","ficha");
          if(params.get("guia")==="integrada")url.searchParams.set("guia","integrada");
          a.href=menuLab.destino(url);
        }
      }
      enlazar();
      document.addEventListener("click",e=>{
        if(e.target.closest("#roundToggle,#billToggle,[data-choice],[data-app]"))enlazar();
      });
    }
  });
  return {params,origen,guardar,volver};
})();
