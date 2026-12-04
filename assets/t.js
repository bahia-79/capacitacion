// Motor de tutoriales: pantallas reales + recuadro rojo + acercamiento automático
(function(){
const IW=1536,IH=784;
document.querySelectorAll('.rep').forEach(el=>{
 const P=JSON.parse(el.dataset.pasos),base=el.dataset.base||'';
 const imgs=[...new Set(P.map(p=>p[0]))];
 el.innerHTML='<div class="hd"><span>'+el.dataset.titulo+'</span><span>'+P.length+' pasos</span></div><div class="scr"><div class="lay">'+imgs.map(i=>'<img data-i="'+i+'" src="'+base+'img/'+i+'.jpg" alt="Pantalla de LobbyPMS">').join('')+'<div class="box"></div></div><div class="pl"><b>▶ Ver tutorial</b></div></div><div class="bar"><u></u></div><div class="cap"><i></i><span></span></div><div class="ctl"><button class="ant">◀ Anterior</button><button class="pp">⏸ Pausar</button><button class="sig">Siguiente ▶</button><button class="vel der">Más lento</button></div>';
 const scr=el.querySelector('.scr'),lay=el.querySelector('.lay'),box=el.querySelector('.box'),pl=el.querySelector('.pl'),ci=el.querySelector('.cap i'),cs=el.querySelector('.cap span'),bar=el.querySelector('.bar u'),pp=el.querySelector('.pp');
 const lista=document.querySelector('.lista[data-de="'+el.id+'"]');
 if(lista){lista.innerHTML=P.map((p,i)=>'<button data-i="'+i+'"><b>'+(i+1)+'</b><span>'+p[2]+'</span></button>').join('');lista.querySelectorAll('button').forEach(b=>b.onclick=()=>{ir(+b.dataset.i);play();el.scrollIntoView({behavior:'smooth',block:'center'})})}
 let k=0,run=false,tm=null,t2=null,lento=1,t0=0,dur=0,raf=0,ini=false;
 function geo(){ // la imagen se ajusta al ancho; si el marco es más alto (celular), se centra
  const W=scr.clientWidth,H=scr.clientHeight,s0=Math.min(W/IW,H/IH);return {W,H,s0,ox:(W-IW*s0)/2,oy:(H-IH*s0)/2}}
 function coloca(){const g=geo();lay.style.width=IW*g.s0+'px';lay.style.height=IH*g.s0+'px';lay.dataset.ox=g.ox;lay.dataset.oy=g.oy}
 function tr(s,x,y,d,ease){if(el.classList.contains('quieto'))d=0;lay.style.transition='transform '+d+'s '+(ease||'cubic-bezier(.3,.1,.2,1)');lay.style.transform='translate('+x+'px,'+y+'px) scale('+s+')'}
 function ir(i){k=(i+P.length)%P.length;const p=P[k],b=p[1],g=geo();clearTimeout(t2);
  lay.querySelectorAll('img').forEach(im=>im.classList.toggle('on',im.dataset.i===p[0]));
  ci.textContent=(k+1)+'/'+P.length;cs.textContent=p[2];
  if(lista)lista.querySelectorAll('button').forEach((x,j)=>x.classList.toggle('on',j===k));
  dur=(3200+p[2].length*48)*lento;
  if(!b){box.style.opacity=0;tr(1,g.ox,g.oy,.9)}
  else{const m=14,bw=b[2]+2*m,bh=b[3]+2*m;let s=Math.min(g.W*.92/(bw*g.s0),g.H*.8/(bh*g.s0),3.2);const smin=g.W<600?2.1:1.25;const pan=s<smin;s=Math.max(s,Math.min(smin,3.2),1);
   box.style.cssText='left:'+(b[0]/IW*100)+'%;top:'+(b[1]/IH*100)+'%;width:'+(b[2]/IW*100)+'%;height:'+(b[3]/IH*100)+'%;opacity:1;border-width:'+(3/s+1)+'px';
   const cy=(b[1]+b[3]/2)*g.s0*s,cx=(b[0]+b[2]/2)*g.s0*s;let y=g.H/2-cy;const maxY=0,minY=g.H-IH*g.s0*s;y=IH*g.s0*s<g.H?(g.H-IH*g.s0*s)/2:Math.min(maxY,Math.max(minY,y));
   const lim=x=>Math.min(0,Math.max(g.W-IW*g.s0*s,x));
   if(pan&&bw*g.s0*s>g.W){const x1=lim(-(b[0]-m)*g.s0*s+8),x2=lim(g.W-(b[0]+b[2]+m)*g.s0*s-8);tr(s,x1,y,.9);t2=setTimeout(()=>tr(s,x2,y,Math.max(1.2,dur/1000-1.6),'linear'),1000)}
   else tr(s,lim(g.W/2-cx),y,.9)}
  t0=performance.now();if(run)prog()}
 function prog(){clearTimeout(tm);tm=setTimeout(()=>{if(k===P.length-1){fin()}else ir(k+1)},dur)}
 function tick(){if(run){bar.style.width=Math.min(100,((k+Math.min(1,(performance.now()-t0)/dur))/P.length)*100)+'%'}raf=requestAnimationFrame(tick)}
 function play(){run=true;pl.style.display='none';pp.textContent='⏸ Pausar';t0=performance.now();prog()}
 function pausa(){run=false;clearTimeout(tm);pp.textContent='▶ Seguir'}
 function fin(){pausa();pl.style.display='grid';pl.firstChild.textContent='↻ Ver de nuevo';k=-1;try{localStorage.setItem('b79_visto_'+el.dataset.id,'1')}catch(e){}}
 scr.onclick=()=>{if(!ini){ini=true}if(run)pausa();else{if(k<0)ir(0);play()}};
 pp.onclick=()=>{if(run)pausa();else{if(k<0)ir(0);play()}};
 el.querySelector('.ant').onclick=()=>{ir(Math.max(0,k-1));if(run)prog()};
 el.querySelector('.sig').onclick=()=>{ir(Math.min(P.length-1,k+1));if(run)prog()};
 const vel=el.querySelector('.vel');vel.onclick=()=>{lento=lento===1?1.8:1;vel.classList.toggle('on',lento!==1);vel.textContent=lento===1?'Más lento':'Velocidad normal'};
 addEventListener('resize',()=>{coloca();ir(Math.max(0,k))});
 if(new URLSearchParams(location.search).get('quieto'))el.classList.add('quieto'); coloca();const q0=new URLSearchParams(location.search).get('paso');ir(q0?Math.min(P.length,+q0)-1:0);if(q0)pl.style.display='none';pp.textContent='▶ Empezar';tick();
});
// juego
const qz=document.getElementById('quiz');
if(qz&&window.QUIZ){const Q=window.QUIZ;let i=0,pts=0;
 const pinta=()=>{if(i>=Q.length){qz.innerHTML='<div class="fin"><div class="g">'+pts+' / '+Q.length+'</div><h3>'+(pts>=Q.length-1?'Muy bien. Ya sabes cómo se anota.':'Repasa la dinámica y vuelve a intentar.')+'</h3><button class="btn sec" style="margin-top:14px">Jugar de nuevo</button></div>';qz.querySelector('.btn').onclick=()=>{i=0;pts=0;pinta()};return}
  const x=Q[i];qz.innerHTML='<div class="qmeta"><span>Caso '+(i+1)+' de '+Q.length+'</span><span>Aciertos: '+pts+'</span></div><div class="qq">'+x.q+'</div>'+x.o.map((t,j)=>'<button class="op" data-k="'+j+'">'+t+'</button>').join('')+'<div class="exp"></div>';
  qz.querySelectorAll('.op').forEach(b=>b.onclick=()=>{const ok=+b.dataset.k===x.a;if(ok)pts++;qz.querySelectorAll('.op').forEach((o,n)=>{o.disabled=true;if(n===x.a)o.classList.add('bien')});if(!ok)b.classList.add('mal');const ex=qz.querySelector('.exp');ex.style.display='block';ex.innerHTML='<b>'+(ok?'Correcto. ':'No era esa. ')+'</b>'+x.e+'<br><button class="btn" style="margin-top:12px">'+(i===Q.length-1?'Ver resultado':'Siguiente')+'</button>';ex.querySelector('.btn').onclick=()=>{i++;pinta()}})};
 pinta()}
// marcas de "visto" en el portal
document.querySelectorAll('[data-visto]').forEach(a=>{try{if(localStorage.getItem('b79_visto_'+a.dataset.visto))a.classList.add('visto')}catch(e){}});
const av=document.querySelector('.avance i');if(av){const t=document.querySelectorAll('.ruta [data-visto]');av.style.width=(document.querySelectorAll('.ruta .visto').length/t.length*100)+'%'}
})();
