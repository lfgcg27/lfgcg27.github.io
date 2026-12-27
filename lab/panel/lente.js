/* Casos de Inference Lab. Cada hilo y sus destellos atraviesan la lente sin interrupción. */
function filamentos(titulos) {
  "use strict";
  const $=id=>document.getElementById(id);
  const scene=$("scene"), main=$("home"), field=$("hebras"), brush=field.getContext('2d'),
    links=[...scene.querySelectorAll('.caso')];
  const es=document.documentElement.lang==="es", t=(s,e)=>es?s:e;
  const pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos,clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
  const spectrum=["#74f3dc","#82e1fa","#91c9ff","#a8afff","#cca2ff"];
  const narrow=matchMedia("(max-width:900px)"), reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const base=document.createElement("canvas"),ink=base.getContext("2d");
  let W=0,H=0,dpr=1,selected=-1,run=0,time=0,last=0,stopped=reduce.matches,inView=true,
      tracks=[],glints=[],seed=29,pending=0;
  const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  const tint=(hex,alpha)=>hex+Math.round(clamp(alpha,0,1)*255).toString(16).padStart(2,'0');
  function glow(ctx,x,y,r,color,strength=1,squash=1){
    const g=ctx.createRadialGradient(x,0,0,x,0,r);
    for(const [p,a] of [[0,1],[.14,.63],[.42,.235],[.8,.026],[1,0]])g.addColorStop(p,tint(color,a*strength));
    ctx.save();ctx.translate(0,y);ctx.scale(1,squash);ctx.fillStyle=g;ctx.fillRect(x-r,-r,2*r,2*r);ctx.restore();
  }
  function dot(ctx,x,y,r,col){
    ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
  }
  function path(ctx,pts,col,width,alpha=1){
    ctx.beginPath();
    for(const [x,y] of pts)ctx.lineTo(x,y);
    ctx.strokeStyle=col;ctx.lineWidth=width;ctx.globalAlpha=alpha;ctx.stroke();ctx.globalAlpha=1;
  }
  function curve(a,b,c,d,steps=110){
    return Array.from({length:steps+1},(_,k)=>{
      const u=k/steps,v=1-u;
      return [0,1].map(i=>a[i]*v*v*v+3*b[i]*u*v*v+3*c[i]*v*u*u+d[i]*u*u*u)
    });
  }
  function spot(node,relative=field){
    const a=node.getBoundingClientRect(),b=relative.getBoundingClientRect();
    return [a.x+a.width/2-b.x,a.y+a.height/2-b.y];
  }
  function raster(canvas,ctx,w,h){
    const d=dpr;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
    ctx.setTransform(d,0,0,d,0,0);ctx.lineJoin="round";ctx.lineCap="round";
  }
  function glass(x,y,r,angle,front){
    ink.save();ink.translate(x,y);ink.rotate(angle);
    const ell=(c,rx,ry,start=0,end=tau)=>{
      ink.beginPath();ink.ellipse(c,0,rx,ry,0,start,end);
    };
    function rim(c,rx,ry,alpha,lw){
      ell(c,rx,ry);
      const g=ink.createLinearGradient(-r*.25,-r,r*.26,r);
      [[0,"#b2f6ff"],[.11,"#74ceff"],[.33,"#2865bd"],[.52,"#91eaff"],[.66,"#305cac"],[.85,"#7295ff"],[.96,"#e1fbff"],[1,"#86c7ff"]].forEach(([p,c])=>g.addColorStop(p,c));
      ink.globalAlpha=alpha;ink.strokeStyle=g;ink.lineWidth=lw;ink.stroke();ink.globalAlpha=1;
    }
    const small=narrow.matches;
    ink.globalCompositeOperation="lighter";
    if(!front){
      glow(ink,0,0,r*.68,"#4379fa",.26,2.1);
      const glass=ink.createLinearGradient(-r*.36,0,r*.36,0);
      [[0,.22],[.1,.07],[.28,0],[.75,.023],[.9,.13],[1,.23]].forEach(([p,a])=>glass.addColorStop(p,tint("#4ba1ff",a)));
      ell(0,r*.345,r);ink.fillStyle=glass;ink.fill();
      rim(-r*.06,.293*r,r,.65,1.1);rim(.06*r,r*.29,r,.5,.7);
      for(let j=0;j<20;j++){
        rim((j/20-.5)*r*.126,.29*r,r*(.99+.009*cos(j/9)),.046,.6)
      }
      for(let j=0;j<146;j++){
        const a=tau*j/146,x=cos(a),y=sin(a),rx=r*.45,ry=r*1.135;
        const u=x/rx,v=y/ry,len=Math.hypot(u,v),d=j%9===1?6:2.5;
        path(ink,[[rx*x,ry*y],[rx*x+u*d/len,ry*y+v*d/len]],"#77cdff",.75,small?.26:.48);
      }
    }else{
      rim(0,.35*r,r,.5,.75);rim(.052*r,.284*r,r*.98,.73,small?.64:1.04);
      for(const [p,l] of [[1.42,.39],[4.30,.64],[5.78,.41],[2.68,.17]]){
        ink.lineWidth=small?.9:1.6;ink.strokeStyle="#b6e2ffc5";
        ell(.051*r,.282*r,r*.98,p,p+l);ink.stroke()
      }
      for(const [u,v] of [[-.071,-.934],[.13,.934]]){
        glow(ink,u*r,v*r,r*.246,"#438bff",.43);glow(ink,u*r,v*r,.073*r,"#b9ecff",.84)
      }
      glow(ink,0,0,r*.84,"#377bff",.43,.95);
      glow(ink,0,0,r*.44,"#58bbff",.55,.65);
      glow(ink,-r*.015,0,r*.28,"#acf5ff",.44,.2);
      glow(ink,0,0,r*.142,"#66ddff",.53,1.9);
    }
    ink.restore();
  }
  // Distribución por distancia. Un destello conserva su velocidad al pasar por el foco.
  function equalSteps(points){
    const distances=[0];
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i], [a,b]=points[i-1];
      distances.push(distances[i-1]+Math.hypot(x-a,y-b));
    }
    const length=distances.at(-1),count=Math.max(50,Math.round(length/3)),result=[];
    let j=1;
    for(let k=0;k<=count;k++){
      const d=length*k/count;
      while(j<points.length-1&&distances[j]<d)j++;
      const part=(d-distances[j-1])/(distances[j]-distances[j-1]||1);
      result.push(points[j-1].map((v,n)=>v+(points[j][n]-v)*part));
    }
    return {pts:result,length};
  }
  function drawLens(){
    const mini=narrow.matches;
    const ends=links.map(a=>spot(a.querySelector(".receptor")));
    const ref=scene.querySelector(".entrada").getBoundingClientRect().bottom-field.getBoundingClientRect().top;
    const free=H-ref;
    const r=mini?clamp(W*.096,30,61):Math.min(W*.11,H*.217,free*.366);
    const cx=mini?W*.472:W*.253;
    const cy=mini?ref+(ends[0][1]-ref)*.421:Math.max(ref+r*1.25,H*.656);
    const tilt=mini?2.75:-.29;
    glass(cx,cy,r,tilt,false);
    ink.save();ink.globalCompositeOperation="lighter";
    const count=mini?30:70;
    const aperture=v=>[cx-sin(tilt)*v,cy+cos(tilt)*v];
    const start=mini?[W*1.08,cy+r*.20]:[-W*.069,cy+H*.08];
    const entryControl=mini?[W*.88,cy-r*.94]:[W*.062,cy-r*1.13];
    for(const [i,[x,y]] of ends.entries()){
      const n=(i-2)/2,dist=x-cx,phase=1.36*i;
      // Cada familia comparte dirección a ambos lados del centro y se abre gradualmente.
      const centre=aperture(r*n*(mini?.195:.147));
      const angle=tilt+(mini?.075:.137)*n;
      const tangent=d=>[centre[0]+d*cos(angle),centre[1]+d*sin(angle)];
      const leftHandle=mini?.144*W:.109*W;
      const incoming=curve(start,entryControl,tangent(-leftHandle),centre,92);
      let outgoing;
      if(mini){
        const edge=Math.max(x-W*(.05+.021*i),W*.014+(4-i)*4);
        const mid=Math.min(cy+r*1.36,ends[0][1]-24);
        const first=curve(centre,tangent(.164*W),[edge,cy+r*(.37-.27*n)],[edge,mid],69);
        const h=Math.min(y-mid,34),dy=y-h-mid;
        const down=Array.from({length:Math.max(0,Math.ceil(dy/3))},(_,j)=>[edge,mid+dy*(j+1)/Math.ceil(dy/3)]);
        const turn=curve([edge,y-h],[edge,y-h*.28],[x-11,y],[x,y],26);
        outgoing=first.concat(down,turn.slice(1));
      }else{
        outgoing=curve(centre,tangent(dist*(i===0?.53:i===1?.43:.34)),
          [x-dist*(i===0?.252:.34),y-n*r*.068],[x,y],132);
      }
      const col=spectrum[i],split=incoming.length-1;
      const route=incoming.concat(outgoing.slice(1));
      const width=mini?clamp(W*.01,3,7):r*(.248+.094*Math.abs(n));
      const vector=route.map(([x0,y0],k)=>{
        const [u,v]=route[Math.min(k+1,route.length-1)],[a,b]=route[Math.max(0,k-1)];
        const length=Math.hypot(u-a,v-b)||1;
        return [(b-v)/length,(u-a)/length]
      });
      const gradient=ink.createLinearGradient(start[0],0,x,0);
      const focus=(cx-start[0])/(x-start[0]);
      gradient.addColorStop(0,"#406fd784");
      gradient.addColorStop(focus*.64,"#88d9ff79");
      gradient.addColorStop(focus*.9,"#a4e5ff83");
      gradient.addColorStop(focus,"#aedfff6a");
      gradient.addColorStop(focus+(1-focus)*.26,"#83c2ffdf");
      gradient.addColorStop(focus+(1-focus)*.88,col);
      gradient.addColorStop(1,col);
      for(let j=0;j<route.length;j+=6){
        const [gx,gy]=route[j];
        const radius=j<split?r*.83:Math.max(width*1.44,mini?12:38);
        glow(ink,gx,gy,radius,j<split?"#4d9dff":col,j<split?.008:.032);
      }
      for(let j=0;j<count;j++){
        const s=j/(count-1),a=2*s-1,theta=s*tau*1.72+phase,tweak=random()-.5;
        const phi=theta+.69*i;
        // La separación individual y su derivada son continuas incluso en el cristal.
        const slit=r*(mini?.045:.052)*(.66*a+.25*cos(phi)+.23*tweak);
        const thread=route.map(([px,py],k)=>{
          const u=k<split?k/split:(k-split)/(outgoing.length-1);
          const [nx,ny]=vector[k];
          let drift;
          if(k<split){
            const spread=(1-u)*(1-u)*(1+2*u);
            const wave=.51*cos(4.5*u+phi)+.34*a+.16*sin(8.7*u+phi*.6)+.14*tweak;
            drift=r*(mini?.68:.88)*(wave*(1-u*.54)+.21*sin(8*u-1.6)*sin(pi*u))*spread;
          }else{
            const shape=(.35+.46*sin(pi*s))*sin(4.2*u+theta)+.38*a+.19*sin(u*7.2+phase+theta*.63)+.11*tweak;
            const envelope=sin(pi*u)*(1-u*u)*Math.min(1,u*7);
            drift=width*envelope*(shape+.17*sin(5*u+phase*.6));
          }
          const offset=drift+slit*(k<split?1:1-u*u);
          const fx=px+nx*offset,fy=py+ny*offset;
          if(random()<(mini?.021:.045)*(k<split?.48:1)){
            const spread=k<split?r*.88:width;
            const dx=fx+(random()-.5)*spread*1.23,dy=fy+(random()-.5)*spread*1.48;
            dot(ink,dx,dy,random()*(mini?.6:.86)+.17,tint(k<split?"#8bcbfa":col,.067+random()*.48));
            if(random()<.034)glints.push([dx,dy,random()*tau,i]);
          }
          return [fx,fy];
        });
        const high=j%17===2;
        // Un único trazo, un único degradado y una única trayectoria de partículas por fibra.
        path(ink,thread,gradient,high?.98:(.39+random()*.51),(high?.34:.105+.045*cos(theta*1.4))*(mini?.91:1));
        if(j===2||j===Math.floor(count*.56)||j===count-4){
          tracks.push({...equalSteps(thread),key:i,col,main:j===2,delay:random()});
        }
      }
      glow(ink,x,y,mini?28:64,col,.13);
    }
    ink.restore();
    glass(cx,cy,r,tilt,true);
  }
  function animateLens(){
    brush.globalCompositeOperation="lighter";
    const mobile=narrow.matches;
    for(const {pts,key,col,main,length,delay} of tracks){
      const hot=selected===key;
      if(hot&&main){
        path(brush,pts,col,2.4,.29);path(brush,pts,"#e5fbff",.85,.64);
      }
      const count=main?2:1;
      const speed=(mobile?.075:.137)*(main?1:.76);
      for(let k=0;k<count;k++){
        const u=(time*speed/length+k/count+delay)%1;
        const v=u*(pts.length-1),ix=v|0,f=v-ix;
        const [x,y]=pts[ix].map((p,j)=>p+(pts[ix+1][j]-p)*f);
        const amount=Math.min(1,sin(pi*u)*3)*(hot?1:main?.9:.49);
        if(hot)path(brush,pts.slice(Math.max(0,ix-7),ix+1),col,1.67,.68*amount);
        const r=(hot?2.24:main?1.54:1.04)*(mobile?.73:1);
        glow(brush,x,y,r*6,col,.46*amount);dot(brush,x,y,r,tint("#f6fdff",amount));
      }
    }
    for(const [x,y,p,k] of glints)dot(brush,x,y,k===selected?1.06:.71,tint("#cfeaff",.3+.29*sin(time*.00143+p)));
    brush.globalCompositeOperation="source-over";
  }
  function paint() {
    if(main.hidden||!W||!H)return;
    brush.globalCompositeOperation="source-over";brush.clearRect(0,0,W,H);brush.drawImage(base,0,0,W,H);
    animateLens();
  }
  function resize(){
    pending=0;
    if(main.hidden)return;
    dpr=Math.min(devicePixelRatio||1,2);
    seed=4182;tracks=[];glints=[];
    W=field.clientWidth;H=field.clientHeight;
    if(!W||!H)return;
    raster(base,ink,W,H);raster(field,brush,W,H);
    drawLens();
    paint();
  }
  function schedule(){if(!pending)pending=requestAnimationFrame(resize)}
  function frame(t){
    run=0;
    if(stopped||document.hidden||main.hidden||!inView)return;
    if(t-last>32){time+=Math.min(t-last,70);last=t;paint()}
    play();
  }
  function play(){if(!run&&!main.hidden&&!document.hidden&&!stopped&&inView)run=requestAnimationFrame(frame)}
  function pause(on){
    stopped=on;
    const btn=$("movimiento"),label=on?t("Activar movimiento","Enable motion"):t("Pausar movimiento","Pause motion");
    btn.title=label;btn.setAttribute("aria-label",label);
    btn.innerHTML='<svg fill="currentColor" aria-hidden="true" viewBox="0 0 20 20"><path d="'+(on?"M5 3V17L17 10Z":"M5 4H7.4V16H5ZM12.6 4H15V16H12.6Z")+'"/></svg>';
    if(on){cancelAnimationFrame(run);run=0}else play();
  }
  function select(index){
    if(index===selected)return;
    selected=index;
    links.forEach((a,i)=>a.classList.toggle("vivo",i===selected));
    paint();
  }
  function branch(event){
    if(narrow.matches||event.target.closest('a,button,.entrada'))return -1;
    const rect=field.getBoundingClientRect(),x=event.clientX-rect.x,y=event.clientY-rect.y;
    if(x<W*.34)return -1;
    let dist=21,choice=-1;
    for(const {pts,key} of tracks){
      if(key<0)continue;
      for(let j=0;j<pts.length;j+=2){
        const d=Math.hypot(pts[j][0]-x,pts[j][1]-y);
        if(d<dist){dist=d;choice=key}
      }
    }
    return choice;
  }
  const area=scene.querySelector(".composicion");
  area.addEventListener("pointermove",e=>{
    if(e.pointerType==="touch")return;
    const match=links.indexOf(e.target.closest('a.caso')),idx=match>=0?match:branch(e);
    area.style.cursor=idx>=0?"pointer":"";
    select(idx);
  });
  area.addEventListener("pointerleave",()=>{select(links.indexOf(document.activeElement))});
  area.addEventListener("click",e=>{const idx=branch(e);if(idx>=0)links[idx].click()});
  links.forEach((a,i)=>{
    a.style.setProperty("--tono",spectrum[i]);
    a.addEventListener("focus",()=>select(i));
    a.addEventListener("blur",()=>{select(-1)});
  });
  const button=$("movimiento");
  button.onclick=()=>pause(!stopped);
  reduce.addEventListener("change",e=>pause(e.matches));
  narrow.addEventListener("change",()=>{select(-1);schedule()});
  const ro=new ResizeObserver(schedule);
  for(const node of [area,...links,field])ro.observe(node);
  const visibility=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;play()});
  visibility.observe(scene);
  document.addEventListener("visibilitychange",play);
  function route(){
    const view=document.querySelector("main section:not([hidden])").dataset.vista;
    document.title=(view==="inicio"?t("Casos","Cases"):titulos[view])+" · Inference Lab";
    if(view==="inicio"){
      select(-1);
      schedule();play();
    }
  }
  window.addEventListener("hashchange",route);
  window.addEventListener("pageshow",schedule);
  pause(stopped);route();
}
