(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var cl=function(v,a,b){return Math.max(a,Math.min(b,v))};
var ss=function(t){t=cl(t,0,1);return t*t*(3-2*t)};

/* nav */
var nav=$('#nav'),bar=$('#bar'),bg=$('#burger'),lk=$('#links');
if(bg)bg.onclick=function(){bg.classList.toggle('x');lk.classList.toggle('open')};
$$('#links a').forEach(function(a){a.addEventListener('click',function(){bg.classList.remove('x');lk.classList.remove('open')})});

/* statement words */
$$('.stm p').forEach(function(p){
  var h='';p.textContent.trim().split(/\s+/).forEach(function(w){h+='<span class="w">'+w+'</span>'});p.innerHTML=h;
});

/* scrub elements */
var items=$$('[data-s]'),words=$$('.stm'),stories=$$('.story'),sp=$('#sp');
var spm=$('#spm'),spf=$('#spf'),spl=$('#spl');
var vh=innerHeight,vw=innerWidth,mob=vw<760,tick=0,t0=performance.now();
function onResize(){vh=innerHeight;vw=innerWidth;mob=vw<760;req()}
function req(){if(!tick){tick=1;requestAnimationFrame(frame)}}

function frame(){
  tick=0;
  var y=scrollY,dh=document.documentElement.scrollHeight,max=Math.max(1,dh-vh),prog=cl(y/max,0,1);
  var atEnd=y+vh>=dh-6;
  if(bar)bar.style.width=(prog*100)+'%';
  if(nav)nav.classList.toggle('stuck',y>30);
  if(sp&&spm){
    var H=sp.clientHeight-34,py=prog*H;
    spm.style.transform='translateY('+py+'px)';
    spf.style.height=(py+17)+'px';
    spl.textContent=Math.round(prog*100)+'%';
    spl.style.top=(py+9)+'px';
  }
  /* read */
  var rects=items.map(function(e){return e.getBoundingClientRect()});
  items.forEach(function(e,i){
    var r=rects[i],d=parseFloat(e.dataset.d||0)*0.035*vh;
    var enter=ss((vh*1.0-r.top-d)/(vh*0.34));
    var exit=ss(r.bottom/(vh*0.26));
    if(atEnd&&r.top<vh)enter=1;
    if(e.closest('.hero')){var el=performance.now()-t0-(parseFloat(e.dataset.d||0)*130);enter=ss(el/800);if(el<1500)req();}
    if(r.height>vh*0.9){exit=ss((r.bottom)/(vh*0.35))}
    var o=enter*exit,t=e.dataset.s,dist=mob?50:110,tx=0,ty=0,sc=1;
    var inv=1-enter,outv=1-exit;
    if(t==='up'){ty=inv*dist-outv*50}
    else if(t==='left'){if(mob)ty=inv*dist;else tx=-inv*dist*1.4;ty=-outv*40}
    else if(t==='right'){if(mob)ty=inv*dist;else tx=inv*dist*1.4;ty=-outv*40}
    else if(t==='zoom'){sc=.82+.18*enter-outv*.08;ty=inv*60-outv*40}
    e.style.opacity=o.toFixed(3);
    e.style.translate=tx.toFixed(1)+'px '+ty.toFixed(1)+'px';
    if(t==='zoom')e.style.scale=sc.toFixed(3);
  });
  /* statement words */
  words.forEach(function(s){
    var r=s.getBoundingClientRect(),p=cl((vh*0.85-r.top)/(vh*0.85*0.9+r.height*0.2),0,1);
    var ws=$$('.w',s),n=ws.length;
    ws.forEach(function(w,i){
      var k=cl(p*(n+4)-i,0,1);
      w.style.opacity=(.14+.86*ss(k)).toFixed(3);
      w.style.color=k>.98?'':'';
    });
    s.style.opacity=ss(r.bottom/(vh*0.3));
  });
  /* giant footer wordmark colour fill */
  var gi=$('.giant');
  if(gi){var rem=Math.max(0,dh-(y+vh));var pp=cl(1-rem/750,0,1);gi.style.setProperty('--p',(pp*128-10).toFixed(1))}
  /* stories */
  stories.forEach(function(s){
    if(vw<=960)return;
    var r=s.getBoundingClientRect(),total=r.height-vh,p=cl(-r.top/total,0,1);
    var steps=$$('.st',s),n=steps.length,f=p*n,idx=cl(Math.floor(f),0,n-1);
    if(p>=0.999)idx=n-1;
    steps.forEach(function(st,i){st.classList.toggle('on',i===idx);st.classList.toggle('done',i<idx)});
    var imgs=$$('.stack .ph',s);
    imgs.forEach(function(im,i){
      if(i===0)return;
      im.style.opacity=ss(cl((f-(i-0.22))/0.22,0,1)).toFixed(3);
      im.style.scale=(0.96+0.04*ss(cl((f-(i-0.22))/0.22,0,1))).toFixed(3);
    });
    /* fill line goes to the centre of the active step, in order */
    var fill=$('.fill',s),tr=$('.track',s);
    if(fill&&tr){
      var tops=steps.map(function(st){return st.offsetTop+26});
      var a=cl(Math.floor(f),0,n-1),b=Math.min(a+1,n-1),local=cl(f-a,0,1);
      var h=tops[a]+(tops[b]-tops[a])*ss(local*1.15);
      if(p>=0.999)h=tops[n-1];
      fill.style.height=(h-8)+'px';
    }
  });
}

/* mobile steps line (no sticky) */
$$('.story').forEach(function(s){
  if(innerWidth>960)return;
  var fill=$('.fill',s);
  function m(){var r=s.getBoundingClientRect();var p=cl((vh*0.6-r.top)/r.height,0,1);fill.style.height=(p*100)+'%';
    $$('.st',s).forEach(function(st){var q=st.getBoundingClientRect();st.classList.toggle('done',q.top<vh*0.6)})}
  addEventListener('scroll',m,{passive:true});m();
});

/* faq */
$$('.q button').forEach(function(b){b.addEventListener('click',function(){
  var q=b.parentNode,a=$('.a',q),open=q.classList.contains('open');
  $$('.q.open',q.parentNode).forEach(function(o){o.classList.remove('open');$('.a',o).style.maxHeight=0});
  if(!open){q.classList.add('open');a.style.maxHeight=a.scrollHeight+'px'}
})});

/* legal toc */
var toc=$$('.toc a');
if(toc.length){
  var secs=toc.map(function(a){return $(a.getAttribute('href'))});
  addEventListener('scroll',function(){
    var cur=0;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<160)cur=i});
    toc.forEach(function(a,i){a.classList.toggle('on',i===cur)});
  },{passive:true});
}

/* contact form -> mailto */
var fm=$('form.fm');
if(fm)fm.addEventListener('submit',function(e){
  e.preventDefault();
  var d=new FormData(fm),s=encodeURIComponent('['+d.get('type')+'] SplitLedger message from '+d.get('name'));
  var b=encodeURIComponent(d.get('msg')+'\n\n'+d.get('name')+' ('+d.get('email')+')');
  location.href='mailto:splitledger.app@gmail.com?subject='+s+'&body='+b;
});

addEventListener('scroll',req,{passive:true});addEventListener('resize',onResize);
addEventListener('load',req);req();setTimeout(req,300);
})();
