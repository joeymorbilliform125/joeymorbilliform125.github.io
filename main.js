(function(){
 var ICON='<svg viewBox="0 0 24 24" fill="none" stroke="#10150a" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>';
 var nav=document.getElementById('nav'),bar=document.getElementById('bar'),line=document.getElementById('line'),steps=document.getElementById('steps');
 /* side progress */
 var sp=document.createElement('div');sp.id='sp';sp.innerHTML='<div id="spf"></div><div id="spm">'+ICON+'<span id="spl">0%</span></div>';document.body.appendChild(sp);
 var spf=document.getElementById('spf'),spm=document.getElementById('spm'),spl=document.getElementById('spl');
 var tgt={p:0,s:0},cur={p:0,s:0};
 var stepEls=steps?[].slice.call(steps.querySelectorAll('.step')):[];
 function calc(){
  var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  tgt.p=h>0?Math.min(y/h,1):0;
  if(steps){var r=steps.getBoundingClientRect();tgt.s=Math.min(Math.max((innerHeight*.62-r.top)/r.height,0),1)}
  bar.style.width=tgt.p*100+'%';
  nav.classList.toggle('stuck',y>30);
  var hero=document.querySelector('.hero .wrap');
  if(hero){var f=Math.min(y/(innerHeight*.7),1);hero.style.opacity=1-f*.85;hero.style.transform='translateY('+(y*.12)+'px) scale('+(1-f*.04)+')'}
  document.querySelectorAll('.blob').forEach(function(b,i){b.style.translate='0 '+(y*(i?-.06:.08))+'px'});
 }
 function loop(){
  cur.p+=(tgt.p-cur.p)*.14;cur.s+=(tgt.s-cur.s)*.12;
  var th=sp.clientHeight;
  spf.style.height=cur.p*th+'px';
  spm.style.transform='translateY('+cur.p*th+'px) rotate('+((tgt.p-cur.p)*220)+'deg)';
  spl.textContent=Math.round(cur.p*100)+'%';
  if(line){var sh=steps.clientHeight;line.style.height=cur.s*sh+'px';
   stepEls.forEach(function(s){var n=s.querySelector('.num'),c=n.offsetTop+n.offsetHeight/2;s.classList.toggle('act',c<=cur.s*sh+4)})}
  requestAnimationFrame(loop);
 }
 addEventListener('scroll',calc,{passive:true});addEventListener('resize',calc);calc();loop();
 /* reversible reveal */
 var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting)e.target.classList.add('in');
  else if(e.boundingClientRect.top>0)e.target.classList.remove('in');
 })},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
 document.querySelectorAll('.hero h1 span').forEach(function(s,i){s.style.animationDelay=(.15+i*.12)+'s'});
 function tilt(el,max){el.addEventListener('mousemove',function(e){var b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;el.style.transform='perspective(800px) rotateY('+x*max+'deg) rotateX('+(-y*max)+'deg) translateY(-6px)'});el.addEventListener('mouseleave',function(){el.style.transform=''})}
 document.querySelectorAll('.feat').forEach(function(f){tilt(f,10)});
 document.querySelectorAll('.box').forEach(function(f){tilt(f,6)});
 var ph=document.getElementById('phone');
 if(ph)ph.parentNode.addEventListener('mousemove',function(e){var b=ph.parentNode.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;ph.style.transform='rotateY('+(-12+x*18)+'deg) rotateX('+(4-y*14)+'deg)'});
 var l=document.getElementById('links');document.getElementById('burger').onclick=function(){l.classList.toggle('open')};
 l.addEventListener('click',function(){l.classList.remove('open')});
 document.querySelectorAll('.q button').forEach(function(b){b.onclick=function(){var q=b.parentNode,d=q.querySelector('div'),o=q.classList.toggle('open');d.style.maxHeight=o?d.scrollHeight+'px':0}});
})();
