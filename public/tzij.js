/* Tzij · relieve real (Copernicus DEM GLO-30): defs, lente del hero, perfil de elevación */
(function(){
  const D=window.TZIJ_D; // si falta relief-data.js, solo se omiten los dibujos de relieve
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L=D?D.lines.map(s=>({m:s[0]==='1',d:s.slice(1)})):[];
  const grp=(id,f)=>`<g id="${id}">`+L.map((l,i)=>f(i)?`<path d="${l.d}" stroke-width="${l.m?2:1.2}" vector-effect="non-scaling-stroke"/>`:'').join('')+'</g>';
  const sp=document.getElementById('defs');
  sp.innerHTML='<defs>'+grp('R',()=>1)+grp('R0',i=>i%3===0)+grp('R1',i=>i%3===1)+grp('R2',i=>i%3===2)+'</defs>';

  /* hero: revelado desde el sitio + lente que sigue al ratón (solo ratón; en reposo se detiene) */
  const rev=document.getElementById('aRev'),spot=document.getElementById('aSpotC'),box=document.getElementById('aRelief');
  if(rev&&spot&&box){
    const svg=box.querySelector('svg'),SX=308.6,SY=324.8;
    if(RM){rev.setAttribute('r',900);}
    else{
      let t0=null,mx=SX,my=SY,tx=SX,ty=SY,running=false;
      const go=()=>{if(!running){running=true;requestAnimationFrame(f)}};
      box.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=svg.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*618;ty=(e.clientY-r.top)/r.height*648;go();});
      box.addEventListener('pointerleave',()=>{tx=SX;ty=SY;go();});
      function f(ts){if(!t0)t0=ts;const t=(ts-t0)/1000,e=Math.min(1,t/2.4),ease=1-Math.pow(1-e,3);
        rev.setAttribute('r',(ease*880).toFixed(1));
        mx+=(tx-mx)*.1;my+=(ty-my)*.1;spot.setAttribute('cx',mx.toFixed(1));spot.setAttribute('cy',my.toFixed(1));
        if(e<1||Math.abs(tx-mx)>.3||Math.abs(ty-my)>.3)requestAnimationFrame(f);else running=false;}
      go();
    }
  }

  /* hero: la frase se escribe una vez */
  const ty=document.getElementById('typed');
  if(ty&&!RM){const t=ty.dataset.text;ty.textContent='';let i=0;const step=()=>{ty.textContent=t.slice(0,++i);if(i<t.length)setTimeout(step,55)};setTimeout(step,500)}

  /* perfil de elevación */
  const host=document.getElementById('aProf');
  if(host&&D){
    const PTS=D.ridge.slice(1).split(' L').map(p=>p.split(' ').map(Number));
    const py=x=>{for(let i=1;i<PTS.length;i++){const[a,b]=PTS[i-1],[c,d]=PTS[i];if(x>=a&&x<=c)return c===a?b:b+(d-b)*(x-a)/(c-a)}return PTS[PTS.length-1][1]};
    const bottom=296,XS=[14,360,720,1080];
    let h=`<path class="area" d="${D.ridge} L1440 ${bottom} L0 ${bottom}Z"/><path class="line" pathLength="1" d="${D.ridge}"/>`;
    XS.forEach((x,i)=>{const y=py(x);h+=`<g class="pin${i===0?' cur':''}"><line x1="${x}" y1="${y}" x2="${x}" y2="${bottom}"/>${i===0?`<circle class="r" cx="${x}" cy="${y}" r="13"/>`:''}<circle class="d" cx="${x}" cy="${y}" r="6.5"/></g>`});
    host.innerHTML=h;
    const lis=[...document.querySelectorAll('#aStages li')],pins=[...host.querySelectorAll('.pin')];
    lis.forEach((li,i)=>{['mouseenter','focusin'].forEach(ev=>li.addEventListener(ev,()=>i&&pins[i].classList.add('on')));['mouseleave','focusout'].forEach(ev=>li.addEventListener(ev,()=>pins[i].classList.remove('on')));});
  }
})();

/* relieve que se ilumina bajo el puntero (solo ratón) */
(function(){
  if(matchMedia('(hover: none)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.querySelectorAll('[data-lit]').forEach(function(box){
    var svg=box.querySelector('svg.rl,svg.hero__relief');if(!svg)return;
    var layer=document.createElement('div');layer.className='lit';layer.setAttribute('aria-hidden','true');
    var c=svg.cloneNode(true);layer.appendChild(c);svg.after(layer);
    var x=0,y=0,tx=0,ty=0,r=0,tr=0,raf=0,R=box.classList.contains('hero__stage')?260:200;
    function loop(){x+=(tx-x)*.2;y+=(ty-y)*.2;r+=(tr-r)*.14;
      layer.style.setProperty('--mx',x.toFixed(1)+'px');layer.style.setProperty('--my',y.toFixed(1)+'px');layer.style.setProperty('--lr',r.toFixed(1)+'px');
      raf=(Math.abs(tx-x)>.4||Math.abs(ty-y)>.4||Math.abs(tr-r)>.5)?requestAnimationFrame(loop):0}
    function go(){if(!raf)raf=requestAnimationFrame(loop)}
    box.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var b=box.getBoundingClientRect();
      if(tr===0){x=e.clientX-b.left;y=e.clientY-b.top}tx=e.clientX-b.left;ty=e.clientY-b.top;tr=R;go()});
    box.addEventListener('pointerleave',function(){tr=0;go()});
  });
})();

/* riel: sección activa y progreso */
(function(){
  var rail=document.getElementById('rail');if(!rail)return;
  var links=[].slice.call(rail.querySelectorAll('a')),secs=links.map(function(a){return document.getElementById(a.dataset.s)}),hero=document.getElementById('hero'),ticking=false;
  function upd(){ticking=false;var vh=innerHeight,line=vh*.45,act=-1;
    var hb=hero?hero.getBoundingClientRect().bottom:0;rail.classList.toggle('rail--on',hb<vh*.6);
    secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=line)act=i});
    links.forEach(function(a,i){
      if(i===act){a.setAttribute('aria-current','true');var r=secs[i].getBoundingClientRect();a.style.setProperty('--rp',Math.max(0,Math.min(1,(line-r.top)/Math.max(r.height-vh*.1,1))).toFixed(3))}
      else{a.removeAttribute('aria-current');a.style.setProperty('--rp',i<act?1:0)}})}
  function req(){if(!ticking){ticking=true;requestAnimationFrame(upd)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();
})();

/* logo: del centro del hero a su sitio a la izquierda al desplazarse (solo con riel) */
(function(){
  var logo=document.querySelector('.nav--split .nav__logo');if(!logo)return;
  var mq=matchMedia('(min-width: 1280px)'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches,dx=0,ticking=false;
  function measure(){logo.style.transform='none';var r=logo.getBoundingClientRect();dx=innerWidth/2-r.width/2-r.left;upd()}
  function upd(){ticking=false;if(!mq.matches||RM){logo.style.transform='';return}
    var p=Math.max(0,Math.min(1,scrollY/(innerHeight*.9))),e=1-Math.pow(1-p,3);
    logo.style.transform='translateX('+(dx*(1-e)).toFixed(1)+'px)'}
  function req(){if(!ticking){ticking=true;requestAnimationFrame(upd)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',measure);
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(measure);measure();
})();

/* idiomas: el nombre del idioma cambia con una transición de pixeleado */
(function(){
  const L=['Kʼicheʼ','Achiʼ','Akateko','Awakateko','Chʼortiʼ','Chuj','Itzaʼ','Ixil','Poptiʼ','Kaqchikel','Mam','Mopan','Poqomam','Poqomchiʼ','Qʼanjobʼal','Qʼeqchiʼ','Sakapulteco','Sipakapense','Tektiteko','Tzʼutujil','Uspanteko','Chalchiteko','Tseltal','Tsotsil','Chʼol','Huasteco','Tojolabʼal','Chontal de Tabasco','Lacandón','Qatoʼk','Maayatʼaan'];
  const els=[...document.querySelectorAll('[data-lang]')];
  if(!els.length) return;
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i=0,busy=false;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  function pix(el,next,done){
    const cs=getComputedStyle(el),old=el.textContent;
    const m=document.createElement('canvas').getContext('2d');m.font=cs.font;
    const w=Math.ceil(Math.max(m.measureText(old).width,m.measureText(next).width))+2;
    const h=Math.ceil(el.getBoundingClientRect().height)||24;
    const off=document.createElement('canvas');off.width=w*dpr;off.height=h*dpr;
    const o=off.getContext('2d');o.scale(dpr,dpr);o.font=cs.font;o.fillStyle=cs.color;o.textBaseline='middle';
    const cv=document.createElement('canvas');cv.width=w*dpr;cv.height=h*dpr;cv.setAttribute('aria-hidden','true');
    cv.style.cssText='position:absolute;left:0;top:0;width:'+w+'px;height:'+h+'px;image-rendering:pixelated;pointer-events:none';
    const c=cv.getContext('2d');c.imageSmoothingEnabled=false;
    const sm=document.createElement('canvas'),s=sm.getContext('2d');
    el.style.position='relative';el.style.display='inline-block';el.style.minWidth=w+'px';
    const keep=el.style.color;el.style.color='transparent';el.appendChild(cv);
    const seq=[2,3,5,8,12,16,12,8,5,3,2,1];let k=0;
    function frame(){
      const b=seq[k];
      o.clearRect(0,0,w,h);o.fillText(k<6?old:next,0,h/2+1);
      sm.width=Math.max(1,Math.ceil(w/b));sm.height=Math.max(1,Math.ceil(h/b));
      s.imageSmoothingEnabled=true;s.drawImage(off,0,0,sm.width,sm.height);
      c.clearRect(0,0,cv.width,cv.height);c.drawImage(sm,0,0,cv.width,cv.height);
      k++;
      if(k<seq.length) setTimeout(frame,42);
      else{cv.remove();el.textContent=next;el.style.color=keep;el.style.minWidth='';el.style.display='';el.style.position='';done()}
    }
    frame();
  }
  function step(){
    if(busy||document.hidden) return;
    busy=true;i=(i+1)%L.length;const next=L[i];let n=els.length;
    const fin=()=>{if(--n===0)busy=false};
    els.forEach(e=>pix(e,next,fin));
  }
  if(!RM) setInterval(step,3400); // con movimiento reducido se queda el primer idioma
})();
