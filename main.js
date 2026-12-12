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
var pxs=$$('.hph .ph,.split .vis .ph,.fan .ph').filter(function(e){return!e.closest('.story')}),lastY=0,sv=0,mqa=null;
var vh=innerHeight,vw=innerWidth,mob=vw<760,tick=0,t0=performance.now();
function onResize(){vh=innerHeight;vw=innerWidth;mob=vw<760;req()}
function req(){if(!tick){tick=1;requestAnimationFrame(frame)}}

function frame(){
  tick=0;
  if(vw<=960){var y0=scrollY,dh0=document.documentElement.scrollHeight;if(bar)bar.style.width=(cl(y0/Math.max(1,dh0-vh),0,1)*100)+'%';if(nav)nav.classList.toggle('stuck',y0>30);return}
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
  /* phone parallax / tilt */
  pxs.forEach(function(e){
    var r=e.getBoundingClientRect();if(r.bottom<-100||r.top>vh+100)return;
    var c=((r.top+r.height/2)-vh/2)/vh;
    e.style.transform='translateY('+(c*-34).toFixed(1)+'px) rotate('+(c*2.2).toFixed(2)+'deg)';
  });
  /* marquee speeds up with scroll velocity */
  var vel=Math.abs(y-lastY);lastY=y;sv+=(Math.min(vel,60)/12-sv)*.15;
  if(mqa){mqa.playbackRate=1+sv*1.6}
  if(Math.abs(sv)>.02)req();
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


/* masked headline reveals (expo-out) */
(function(){
  if(innerWidth<=960)return;
  var hs=$$('h1,h2').filter(function(h){return!h.closest('.stm')&&!h.children.length&&h.textContent.trim().length>0});
  hs.forEach(function(h){
    var i=0,out='';h.textContent.trim().split(/\s+/).forEach(function(w){out+='<span class="mw" style="--i:'+(i++)+'"><span>'+w+'</span></span> '});
    h.innerHTML=out;h.classList.add('mwh');h.setAttribute('aria-label',h.textContent);
  });
  if(!('IntersectionObserver' in window)){hs.forEach(function(h){h.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px',threshold:.01});
  hs.forEach(function(h){io.observe(h)});
})();

/* count-up numbers */
(function(){
  var ns=$$('.stats b').filter(function(b){return/^\d+[%+x]?$/.test(b.textContent.trim())});
  ns.forEach(function(b){
    var m=b.textContent.trim().match(/^(\d+)(.*)$/),to=+m[1],sf=m[2];if(to<2)return;
    var io=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;io.disconnect();
      var t0=performance.now();(function s(t){var k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,4);b.textContent=Math.round(to*e)+sf;if(k<1)requestAnimationFrame(s)})(t0)},{threshold:.6});
    io.observe(b);
  });
})();

/* marquee playback handle */
(function(){var m=$('.mq div');if(m&&m.getAnimations){var a=m.getAnimations();if(a[0])mqa=a[0]}})();

/* contact form -> email to the owner (FormSubmit, no account needed) */
var fm=$('form.fm');
if(fm)fm.addEventListener('submit',function(e){
  e.preventDefault();
  var d=new FormData(fm),btn=$('button',fm),old=btn.innerHTML;
  var old2=$$('.ok,.er',fm);old2.forEach(function(n){n.remove()});
  btn.disabled=true;btn.textContent='Sending...';
  var body={};d.forEach(function(v,k){body[k]=v});body.page=location.href;
  var subj=fm.getAttribute('data-subject')||d.get('type');
  body._subject='[SplitLedger] '+subj+' from '+d.get('name');body._replyto=d.get('email');body._template='table';body._captcha='false';body._honey='';
  fetch('https://formsubmit.co/ajax/splitledger.app@gmail.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(body)})
  .then(function(r){return r.json()}).then(function(r){
    if(r.success==='true'||r.success===true){fm.reset();btn.disabled=false;btn.innerHTML=old;var o=document.createElement('div');o.className='ok';o.textContent='Thank you, '+body.name+'! Your request reached us. We will reply to '+body.email+' soon.';fm.appendChild(o)}
    else throw 0;
  }).catch(function(){
    btn.disabled=false;btn.innerHTML=old;var o=document.createElement('div');o.className='er';
    o.innerHTML='Could not send right now. Please email us directly at <a class="tl" href="mailto:splitledger.app@gmail.com">splitledger.app@gmail.com</a>.';fm.appendChild(o);
  });
});


/* launch countdown */
(function(){var b=document.querySelectorAll('.cdb');if(!b.length)return;
function t(){b.forEach(function(el){var T=new Date(el.getAttribute('data-target')).getTime(),n=Math.max(0,T-Date.now()),
v={d:Math.floor(n/864e5),h:Math.floor(n%864e5/36e5),m:Math.floor(n%36e5/6e4),s:Math.floor(n%6e4/1e3)};
for(var k in v){var e=el.querySelector('[data-u='+k+']');if(e)e.textContent=String(v[k]).padStart(2,'0')}
if(n===0){var h=el.parentNode.querySelector('h2');if(h)h.textContent='SplitLedger is launching on Google Play very soon'}})}
t();setInterval(t,1000)})();
addEventListener('scroll',req,{passive:true});addEventListener('resize',onResize);
addEventListener('load',req);req();setTimeout(req,300);
})();
