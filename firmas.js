"use strict";
// Pequeños dibujos estáticos del listado, sin añadir zonas de interacción.
function dibujarFirmaProyecto(a){
  if(a.querySelector(".trama"))return;
  const canvas=document.createElement("canvas");
  canvas.className="trama";canvas.setAttribute("aria-hidden","true");canvas.width=540;canvas.height=216;
  const ctx=canvas.getContext("2d");ctx.scale(3,3);ctx.globalCompositeOperation="lighter";
  const ink=getComputedStyle(a).getPropertyValue("--tinta").trim();
  const mode=a.hash.split("/")[1];
  const c=ctx.createLinearGradient(0,0,180,0);
  c.addColorStop(0,ink+"00");c.addColorStop(.24,ink);c.addColorStop(.5,"#dcf6ff");
  c.addColorStop(.78,ink);c.addColorStop(1,ink+"00");
  ctx.strokeStyle=c;
  const beam=(x,y)=>{
    ctx.globalAlpha=1;
    const g=ctx.createRadialGradient(x,y,0,x,y,23);
    g.addColorStop(0,"#ecfbff");g.addColorStop(.11,ink+"99");g.addColorStop(.3,ink+"33");g.addColorStop(1,ink+"00");
    ctx.fillStyle=g;ctx.fillRect(x-23,y-23,46,46);
    ctx.fillStyle="white";ctx.beginPath();ctx.arc(x,y,2,0,2*Math.PI);ctx.fill()
  };
  for(let i=0;i<60;i++){
    const z=2*i/59-1,m=Math.sin(i*.25),f=Math.cos(i*.173);
    ctx.globalAlpha=i%9===3?.65:.11;
    ctx.lineWidth=i%9===3?1:.52;
    ctx.beginPath();
    if(mode==="inference-lab"){
      ctx.moveTo(-2,33+12*z);ctx.bezierCurveTo(32,18+22*f,51,46+18*m,76,36);
      const k=i%3-1;
      ctx.bezierCurveTo(106,33+14*k+11*z,126,37+31*k-13*z,182,36+24*k+6*m);
    }else if(mode==="orderlens"){
      const k=i%2?1:-1;ctx.moveTo(-2,36+18*k+12*z);
      ctx.bezierCurveTo(53,38+20*k+12*f,64,33+10*z,98,36);
      ctx.bezierCurveTo(120,39+12*f,155,33-12*f,182,36+8*z);
    }else{
      ctx.moveTo(-2,42+11*m);ctx.bezierCurveTo(38,51+20*z,42,1+18*f,70,26);
      ctx.bezierCurveTo(82,36+12*z,100,60+20*f,119,42);
      ctx.bezierCurveTo(134,23+22*z,158,17-10*f,183,34+9*m);
    }
    ctx.stroke();
  }
  if(mode==="inference-lab"){
    ctx.save();ctx.translate(76,36);ctx.rotate(-.27);ctx.globalAlpha=.77;
    ctx.strokeStyle=ink;ctx.lineWidth=.85;
    for(const x of [-2,1.4]){ctx.beginPath();ctx.ellipse(x,0,7,23,0,0,2*Math.PI);ctx.stroke()}
    ctx.restore();beam(76,36);
  }else if(mode==="orderlens")beam(98,36);
  else {beam(70,26);beam(119,42)}
  a.firstElementChild.after(canvas)
}
