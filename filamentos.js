"use strict";

function dibujarFirma(){
  const ctx=document.getElementById("firma").getContext("2d");
  const colores=ctx.createLinearGradient(10,80,147,18);
  colores.addColorStop(0,"#72ebd1");
  colores.addColorStop(.55,"#9bddff");
  colores.addColorStop(1,"#c2abff");
  ctx.strokeStyle=colores;
  ctx.lineWidth=5;
  ctx.lineCap="round";
  for(let i=0;i<5;i++){
    ctx.beginPath();
    ctx.moveTo(6,64+i*6);
    ctx.bezierCurveTo(36,64+i*6,39,9+i*9,65,9+i*9);
    ctx.bezierCurveTo(86,9+i*9,87,76-i*8,108,76-i*8);
    ctx.bezierCurveTo(128,76-i*8,135,25-i*4,153,25-i*4);
    ctx.stroke();
  }
}

// La geometría parte de los enlaces HTML. El dibujo se adapta a sus posiciones.
function crearEscena(){
  const escena=document.getElementById("inicio");
  const lienzo=document.getElementById("ondas");
  const ctx=lienzo.getContext("2d");
  const fondo=document.createElement("canvas");
  const tinta=fondo.getContext("2d");
  const boton=document.getElementById("pausa");
  const reducir=matchMedia("(prefers-reduced-motion: reduce)");
  const colores=["#9bddff","#72ebd1","#c2abff","#ffb387"];
  let ancho,alto,escala,tramos=[],enlaces=[],puntos=[];
  let pausa=reducir.matches,peticion=0,tiempo=0,ultimo=0,seleccion=-1,raton=null;
  const tau=Math.PI*2;
  const punto=(x,y)=>[x*ancho,y*alto];
  const mover=([x,y],dx,dy)=>[x+ancho*dx,y+alto*dy];

  function crearTramo(inicio,c1,c2,fin,grosor,paleta,desde,hasta){
    const muestras=[];
    const pasos=Math.max(60,Math.ceil((Math.hypot(fin[0]-inicio[0],fin[1]-inicio[1])+grosor)/3));
    for(let i=0;i<=pasos;i++){
      const t=i/pasos,s=1-t;
      const [x,y]=inicio.map((v,eje)=>s*s*s*v+3*s*s*t*c1[eje]+3*s*t*t*c2[eje]+t*t*t*fin[eje]);
      const [dx,dy]=inicio.map((v,eje)=>s*s*(c1[eje]-v)+2*t*s*(c2[eje]-c1[eje])+t*t*(fin[eje]-c2[eje]));
      const longitud=Math.hypot(dx,dy)||1;
      muestras.push({x,y,nx:-dy/longitud,ny:dx/longitud,t});
    }
    tramos.push({muestras,grosor,paleta,desde,hasta});
  }

  function componer(){
    const [ia,pedidos]=puntos,catalogo=puntos.at(-1);
    const g=Math.min(ancho*.092,alto*.175,195);
    tramos=[];
    if(puntos.length===4){
      const centro=puntos[2];
      if(ancho<=900){
        const r=ancho<=610?48:78;
        crearTramo(punto(1.3,.24),punto(.86,.35),mover(ia,.44,.03),ia,r*1.6,["#7762c9","#628fe8","#87d6ff"],0,0);
        crearTramo(ia,mover(ia,-.2,0),mover(pedidos,.16,-.05),pedidos,r*.62,["#9bdcff","#92cdff","#62ead6"],0,1);
        crearTramo(pedidos,mover(pedidos,-.13,.04),punto(-.13,.46),punto(-.34,.52),r,["#78ffde","#28d0c0","#077a84"],1,1);
        crearTramo(ia,mover(ia,.85,.06),mover(centro,.23,-.025),centro,r*1.5,["#71c6ff","#9580ed","#c4a0ff"],0,2);
        crearTramo(centro,mover(centro,-.32,.04),mover(catalogo,.18,-.045),catalogo,r,["#c4a0ff","#b778c0","#ffaf77"],2,3);
        crearTramo(catalogo,mover(catalogo,-.18,.05),punto(-.1,.86),punto(-.4,.93),r,["#ffaf77","#91405e","#59354b"],3,3);
      }else{
        crearTramo(punto(-.2,.93),punto(-.04,.83),mover(pedidos,-.12,-.015),pedidos,g*1.22,["#097b9a","#25c7bf","#8affde"],1,1);
        crearTramo(pedidos,mover(pedidos,.18,.013),mover(centro,-.12,.08),centro,g*.74,["#73efd3","#5698cf","#b69aff"],1,2);
        crearTramo(centro,mover(centro,.12,-.08),mover(ia,-.135,.002),ia,g*.7,["#bc9dff","#5a88ff","#97ddff"],2,0);
        crearTramo(ia,mover(ia,.15,-.007),punto(1.025,.42),punto(1.18,.06),g*1.6,["#9bdfff","#638ff4","#7658dc"],0,0);
        crearTramo(centro,mover(centro,.13,-.055),mover(catalogo,-.103,-.012),catalogo,g*.56,["#c3a2ff","#bf75cf","#ffac7b"],2,3);
        crearTramo(catalogo,mover(catalogo,.127,.015),punto(1.04,.46),punto(1.2,.73),g*1.15,["#ffb989","#f77f51","#ff956d"],3,3);
      }
      return;
    }
    // Un último proyecto sin pareja conserva su propio recorrido hasta el catálogo.
    if(puntos.length===1)return;
    if(puntos.length===2){
      const estrecho=ancho<=900;
      crearTramo(punto(-.19,.84),punto(.14,.66),mover(ia,-.18,.03),ia,g*1.1,["#3de5cc","#a785f4","#96dcff"],0,0);
      crearTramo(ia,mover(ia,.44,-.06),mover(catalogo,estrecho?.8:.36,-.09),catalogo,g*1.35,["#9bdfff","#a782ef","#ffac7b"],0,1);
      crearTramo(catalogo,mover(catalogo,-.24,.06),punto(.18,.75),punto(-.26,.94),g*.75,["#ffaf77","#91405e","#59354b"],1,1);
      return;
    }
    if(ancho<=900){
      const movil=ancho<=610;
      const grosor=movil?54:91;
      crearTramo(punto(1.25,.28),punto(.88,.4),mover(ia,.49,.04),ia,grosor*1.6,["#7762c9","#628fe8","#87d6ff"],0,0);
      crearTramo(ia,mover(ia,-.18,-.015),mover(pedidos,.16,-.05),pedidos,grosor*.55,["#9bdcff","#92cdff","#62ead6"],0,1);
      crearTramo(pedidos,mover(pedidos,-.13,.04),punto(-.13,.46),punto(-.34,.52),grosor,["#78ffde","#28d0c0","#077a84"],1,1);
      crearTramo(ia,mover(ia,.57,.03),mover(catalogo,.42,-.07),catalogo,grosor*1.6,["#71c6ff","#aa7ef4","#fb9a6d"],0,2);
      crearTramo(catalogo,mover(catalogo,-.26,.04),punto(-.16,.84),punto(-.32,.93),grosor*.7,["#ffaf77","#91405e","#59354b"],2,2);
      return;
    }
    const cruce=punto(.503,.607);
    crearTramo(punto(-.22,.93),punto(-.03,.86),mover(pedidos,-.146,-.015),pedidos,g*1.24,["#097b9a","#25c7bf","#8affde"],1,1);
    crearTramo(pedidos,mover(pedidos,.115,.008),mover(cruce,-.126,.15),cruce,g*.8,["#73efd3","#5698cf","#a690ff"],1,0);
    crearTramo(cruce,mover(cruce,.081,-.097),mover(ia,-.087,.004),ia,g*.7,["#aa8dff","#5a88ff","#97ddff"],0,0);
    crearTramo(ia,mover(ia,.15,-.007),punto(1.025,.42),punto(1.18,.06),g*1.6,["#9bdfff","#638ff4","#7658dc"],0,0);
    crearTramo(cruce,mover(cruce,.093,-.055),mover(catalogo,-.099,-.003),catalogo,g*.68,["#b18fff","#bf75cf","#ffac7b"],2,2);
    crearTramo(catalogo,mover(catalogo,.127,.005),punto(1.04,.46),punto(1.2,.73),g*1.15,["#ffb989","#f77f51","#ff956d"],2,2);
  }

  function halo(contexto,x,y,radio,color,fuerza){
    const brillo=contexto.createRadialGradient(x,y,0,x,y,radio);
    brillo.addColorStop(0,color);
    brillo.addColorStop(1,color+"00");
    contexto.fillStyle=brillo;
    contexto.globalAlpha=fuerza;
    contexto.fillRect(x-radio,y-radio,radio*2,radio*2);
  }

  // Los hilos y las motas se calculan al redimensionar. En cada cuadro
  // solo cambia la luz que recorre las curvas y la respuesta al puntero.
  function tejer(){
    let semilla=4675;
    const azar=()=>((semilla=(Math.imul(1664525,semilla)+1013904223)>>>0)/4294967296);
    tinta.globalCompositeOperation="lighter";
    for(const {muestras,grosor,paleta} of tramos){
      const a=muestras[0],b=muestras.at(-1);
      const degradado=tinta.createLinearGradient(a.x,a.y,b.x,b.y);
      paleta.forEach((c,i)=>degradado.addColorStop(i/2,c));
      for(let i=0;i<muestras.length;i+=8){
        const {x,y,t}=muestras[i];
        halo(tinta,x,y,grosor*(.5+Math.sin(Math.PI*t)),paleta[Math.round(t*2)],.017);
      }
      const hilos=ancho<700?94:156;
      for(let i=0;i<hilos;i++){
        const u=i/hilos,grupo=i%3,variacion=azar(),fase=u*tau;
        const intensidad=.052+variacion*.111;
        tinta.globalAlpha=intensidad;
        tinta.lineWidth=(i%29===0?1.34:.39+azar()*.45);
        tinta.strokeStyle=degradado;
        tinta.beginPath();
        for(const {x,y,nx,ny,t} of muestras){
          const peso=Math.sin(t*Math.PI);
          const giro=Math.sin(t*5.9+fase+grupo*.4);
          const forma=.53*giro+.3*Math.cos(t*9.5+u*3+grupo*1.9)+.23*Math.sin(u*2.7+t*4)+.07*(variacion-.5);
          const dist=grosor*peso*forma*(grupo===1?1.17:.9);
          const px=x+nx*dist,py=y+ny*dist;
          tinta.lineTo(px,py);
          if(azar()<.085){
            const r=azar();
            const extension=grosor*(.035+.8*r*r);
            const tam=.38+azar()**4*1.66;
            tinta.fillStyle=degradado;
            tinta.globalAlpha=(1-r*.82)*.46;
            tinta.fillRect(px+(azar()-.5)*extension,py+(azar()-.5)*extension,tam,tam);
            tinta.globalAlpha=intensidad;
          }
        }
        tinta.stroke();
      }
    }
    tinta.globalAlpha=1;
  }
  const colorPunto=i=>i===enlaces.length-1?colores.at(-1):colores[i];
  function pintar(){
    ctx.globalCompositeOperation="source-over";
    ctx.globalAlpha=1;
    ctx.clearRect(0,0,ancho,alto);
    ctx.drawImage(fondo,0,0,ancho,alto);
    ctx.globalCompositeOperation="lighter";
    for(const {muestras,grosor,paleta,desde,hasta} of tramos){
      const activo=seleccion===desde||seleccion===hasta;
      const cantidad=ancho<700?14:32;
      for(let j=0;j<cantidad;j++){
        const t=(tiempo*.000068*(1+j%4*.19)+j*.618033)%1;
        const p=muestras[Math.floor(t*(muestras.length-1))];
        const d=Math.sin(j*31+t*6)*grosor*Math.sin(t*Math.PI)*.41;
        const x=p.x+p.nx*d,y=p.y+p.ny*d;
        if(j%8===0)halo(ctx,x,y,activo?40:23,paleta[1],activo?.15:.074);
        ctx.fillStyle=paleta[1];
        ctx.globalAlpha=activo?.97:.55;
        ctx.beginPath();
        ctx.arc(x,y,j%8===0?1.52:.86,0,tau);
        ctx.fill();
      }
    }
    puntos.forEach(([x,y],i)=>{
      const activo=i===seleccion;
      halo(ctx,x,y,activo?134:69,colorPunto(i),activo?.22:.084+.023*Math.sin(tiempo*.0015+i));
    });
    if(raton&&seleccion>=0)halo(ctx,...raton,94,colorPunto(seleccion),.11);
  }
  function fotograma(ahora){
    peticion=0;
    if(document.hidden||escena.hidden||pausa)return;
    if(ahora-ultimo>=32){
      tiempo+=Math.min(ahora-ultimo,60);
      ultimo=ahora;
      pintar();
    }
    peticion=requestAnimationFrame(fotograma);
  }
  function animar(){
    cancelAnimationFrame(peticion);
    if(!pausa&&!escena.hidden&&!document.hidden)peticion=requestAnimationFrame(fotograma);
  }
  const presentacion=escena.querySelector(".presentacion");
  function ajustarEscena(){
    escena.classList.remove("en-flujo");
    if(escena.clientWidth<=900)return;
    const cajaPresentacion=presentacion.getBoundingClientRect();
    const textos=[...presentacion.children].flatMap(e=>{
      if(e.matches("a"))return [e.getBoundingClientRect()];
      const rango=document.createRange();
      rango.selectNodeContents(e);
      return [...rango.getClientRects()];
    });
    const cajas=[...escena.querySelectorAll(".destino")].map(e=>e.getBoundingClientRect());
    const margen=18;
    const seCruzan=(a,b)=>a.left<b.right+margen&&a.right>b.left-margen&&
      a.top<b.bottom+margen&&a.bottom>b.top-margen;
    const invadeTexto=cajas.some(b=>textos.some(a=>seCruzan(a,b)));
    const sinEspacio=cajaPresentacion.bottom>escena.querySelector(".pie").getBoundingClientRect().top-margen;
    escena.classList.toggle("en-flujo",invadeTexto||sinEspacio);
  }
  function adaptar(){
    if(escena.hidden){animar();return}
    ajustarEscena();
    const caja=escena.getBoundingClientRect();
    ancho=caja.width;
    alto=caja.height;
    // Si la segunda pregunta necesita otra línea, deja espacio para el paginador.
    const sur=escena.querySelector(".sur");
    if(sur){
      sur.style.marginTop="";
      if(ancho>900&&!escena.classList.contains("en-flujo")){
        const limite=escena.querySelector(".pie").getBoundingClientRect().top-18;
        sur.style.marginTop=Math.min(0,limite-sur.getBoundingClientRect().bottom)+"px";
      }
    }
    escala=Math.min(2,devicePixelRatio||1);
    for(const c of [lienzo,fondo]){
      c.width=Math.round(ancho*escala);
      c.height=Math.round(alto*escala);
      c.getContext("2d").setTransform(escala,0,0,escala,0,0);
    }
    enlaces=[...escena.querySelectorAll(".destino")];
    puntos=enlaces.map(a=>{
      const r=a.querySelector(".punto").getBoundingClientRect();
      return [r.left+r.width/2-caja.left,r.top+r.height/2-caja.top];
    });
    seleccion=-1;
    enlaces.forEach(a=>a.classList.remove("activo"));
    raton=null;
    componer();
    tejer();
    pintar();
    animar();
  }
  function apuntar(i){
    if(i===seleccion)return;
    seleccion=i;
    enlaces.forEach((a,j)=>a.classList.toggle("activo",j===i));
    if(pausa)pintar();
  }
  function localizar(x,y){
    let distancia=ancho<700?16:31,resultado=-1;
    for(const tramo of tramos){
      for(const p of tramo.muestras){
        const d=Math.hypot(p.x-x,p.y-y);
        if(d<distancia){
          distancia=d;
          resultado=p.t<.5?tramo.desde:tramo.hasta;
        }
      }
    }
    return resultado;
  }
  escena.addEventListener("pointermove",e=>{
    if(e.pointerType==="touch")return;
    const r=escena.getBoundingClientRect();
    raton=[e.clientX-r.left,e.clientY-r.top];
    const i=e.target===lienzo?localizar(...raton):enlaces.indexOf(e.target.closest(".destino"));
    lienzo.style.cursor=i<0?"default":"pointer";
    apuntar(i);
  });
  escena.addEventListener("pointerleave",()=>{raton=null;apuntar(-1)});
  lienzo.addEventListener("click",e=>{
    const i=localizar(e.offsetX,e.offsetY);
    enlaces[i]?.click();
  });
  escena.addEventListener("focusin",e=>apuntar(enlaces.indexOf(e.target.closest(".destino"))));
  escena.addEventListener("focusout",()=>apuntar(-1));
  function cambiarMovimiento(parar){
    pausa=parar;
    boton.classList.toggle("parado",pausa);
    boton.setAttribute("aria-label",pausa?"Reanudar animación":"Pausar animación");
    boton.title=boton.getAttribute("aria-label");
    animar();
  }
  boton.onclick=()=>cambiarMovimiento(!pausa);
  reducir.addEventListener("change",()=>cambiarMovimiento(reducir.matches));
  cambiarMovimiento(pausa);
  document.addEventListener("visibilitychange",animar);
  const observador=new ResizeObserver(adaptar);
  observador.observe(escena);
  observador.observe(presentacion);
  return adaptar;
}
