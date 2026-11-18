(function(){
  var h=document.getElementById('hero'),pct=document.getElementById('pct');
  if(!h)return;
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,boost=0,hold=false,cur=-1,raf=0;
  function set(p){p=Math.max(0,Math.min(1,p));if(Math.abs(p-cur)<.001)return;cur=p;h.style.setProperty('--p',p.toFixed(3));paint(p);}
  /* el mismo efecto de grano del fondo pasa de verde a amarillo: sus propios destellos crecen y luego el fondo los alcanza */
  var EMAX=.75,st=h.querySelector('.hero__stage'),o=null,Y={bg:'#e2aa33',surface:'#d39a2a',ink:'#0d1a17',accent:'#1d5c41'};
  function hx(c){c=c.replace('#','');return[0,2,4].map(function(i){return parseInt(c.substr(i,2),16)})}
  function mix(a,b,t){a=hx(a);b=hx(b);return'#'+a.map(function(v,i){return('0'+Math.round(v+(b[i]-v)*t).toString(16)).slice(-2)}).join('')}
  function paint(p){var g=Math.max(0,Math.min(1,(p-.06)/.5)),s=Math.sin(Math.PI*g),e=Math.max(0,Math.min(1,(g-.15)/.85));e=(e*e*(3-2*e))*EMAX;
    /* shortcut: en teléfonos el fondo es una imagen fija sin API; ahí entra un amarillo liso. Mejorar si el efecto llega a móvil */
    var a=st&&st.__fx;if(!a||!a.palette||!a.params){if(st)st.style.setProperty('--y',e.toFixed(3));return}
    st.style.setProperty('--y','0');
    if(!o)o={pal:{bg:a.palette.bg,surface:a.palette.surface,ink:a.palette.ink,accent:a.palette.accent},par:{tint:a.params.tint,softness:a.params.softness,calm:a.params.calm,contrast:a.params.contrast}};
    a.set({tint:o.par.tint+(1-o.par.tint)*s,softness:o.par.softness+(.95-o.par.softness)*s,calm:o.par.calm+(.15-o.par.calm)*g,contrast:o.par.contrast+(.45-o.par.contrast)*g});
    var P={};for(var k in Y)P[k]=mix(o.pal[k],Y[k],e);a.setPalette(P)}
  [400,1200,2500].forEach(function(t){setTimeout(function(){paint(Math.max(cur,0))},t)});
  function sp(){var r=h.getBoundingClientRect(),t=r.height-innerHeight;return t>0?-r.top/t:0}
  function tick(){var p=Math.max(sp(),boost);if(hold)boost=Math.min(1,boost+.012);else if(boost>sp())boost=Math.max(sp(),boost-.02);set(p);raf=(hold||boost>sp()+.001)?requestAnimationFrame(tick):0}
  function go(){if(!raf)raf=requestAnimationFrame(tick)}
  if(RM){set(0);return}
  addEventListener('scroll',go,{passive:true});addEventListener('resize',go);
  set(0);go();
})();
