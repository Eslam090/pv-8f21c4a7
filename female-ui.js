(function(){
  var F='assets/female/', EX=F+'ex/', IMGVER='?v=esraa1'; /* cache-bust: real Esraa start images */
  var OFF={1:0,2:7};                 /* global exercise numbering offset per day */
  var HAVE={};for(var i=1;i<=18;i++)HAVE[i]=1;
  /* plan slug -> female start/end pair (assets/female/ex/exN_start|end.png).
     Same exercise only: a wrong-exercise image is worse than the generic
     day pose, so unmapped slugs stay on a generic sports pose. */
  var SLUGMAP={
    'hiit-side-step':'ex1','hiit-squat':'ex2','hiit-glute-bridge':'ex3',
    'hiit-incline-pushup':'ex4','hiit-superman':'ex5','hiit-glute-kickback':'ex7',
    'hiit-split-squat':'ex8','hiit-dead-bug':'ex9','warmup-high-knees':'ex10',
    'hiit-knee-raise':'ex10','hiit-side-plank':'ex12','hiit-bird-dog':'ex13',
    'hiit-cat-stretch':'ex14','hiit-bear-hold':'ex15','hiit-child-pose':'ex16',
    'hiit-mountain-climber':'ex17','hiit-hip-flexor-stretch':'ex18'
  };
  /* gender from per-account cache (config.js writes drfit-gender) so the
     female swap happens on first paint, not after the profile fetch */
  try{
    var _sess=null;
    for(var _k=0;_k<localStorage.length;_k++){var _key=localStorage.key(_k);
      if(_key&&/^sb-.*-auth-token$/.test(_key)){try{_sess=JSON.parse(localStorage.getItem(_key))}catch(e){}break}}
    var _uid=(new URLSearchParams(location.search).get('client'))||(_sess&&_sess.user&&_sess.user.id);
    var _c=JSON.parse(localStorage.getItem('drfit-gender')||'null');
    if(_uid&&_c&&_c.id===_uid&&_c.g)window.TRAINEE_GENDER=_c.g;
  }catch(e){}
  function female(){ return (window.TRAINEE_GENDER||'male')==='female'; }
  var _hide=null;
  if(female()){
    /* never flash the male logo/avatar/anatomy before the swap below */
    _hide=document.createElement('style');
    _hide.textContent='img[src*="logo-face"],.tg-muscle-ico,.tg-nav-char{visibility:hidden!important}';
    document.head.appendChild(_hide);
  }
  function srcFor(n){
    /* sports poses only, same female character: rotate the existing
       day poses for every day card */
    var pose={1:'day1',2:'day2',3:'day1',4:'day2',5:'day6',6:'day6'};
    return F+(pose[n]||'day6')+'.png';
  }
  function dayNo(){
    var q=new URLSearchParams(location.search).get('day');
    var n=parseInt((q||'').replace(/\D/g,''),10);
    if(n>0) return Math.min(n,6);
    var m=((document.querySelector('.tg-name')||{}).textContent||'').match(/يوم\s*(\d+)/);
    if(m) return Math.min(parseInt(m[1],10)||1,6);
    return 1;
  }
  function setFig(fg,key){
    var im=fg.querySelector('img'),b=fg.querySelector('b');
    if(im){im.src=EX+key+'_start.png'+IMGVER;im.classList.add('is-female-pose');im.classList.remove('tg-ex-photo');}
    if(b)b.textContent='بداية';
  }
  function apply(){
    if(!female()) return;
    document.querySelectorAll('img[src*="logo-face"],.tg-brand img,.tg-avatar img,.tg-side img').forEach(function(im){
      if(im.getAttribute('data-fem')==='1') return;
      im.setAttribute('data-fem','1');
      im.src=F+'avatar-female.png';
      im.classList.add('is-female-avatar');
    });
    var dn=dayNo(),off=OFF[dn];
    document.querySelectorAll('.tg-day').forEach(function(tile){
      var numEl=tile.querySelector('.tg-day-num');
      var n=parseInt((numEl&&numEl.textContent)||'0',10);
      if(!n) return;
      var im=tile.querySelector('.tg-muscle-ico');
      if(!im) return;
      var want=srcFor(n);
      if(im.getAttribute('data-fem')===want) return;
      im.setAttribute('data-fem',want);
      im.src=want;
      im.classList.add('is-female-pose');
    });
    document.querySelectorAll('.tg-muscle-chip img,.tg-muscle-tag img').forEach(function(im){
      var want=srcFor(dn);
      if(im.getAttribute('data-fem')===want) return;
      im.setAttribute('data-fem',want);
      im.src=want;
      im.classList.add('is-female-pose');
    });
    document.querySelectorAll('.tg-ex').forEach(function(card,idx){
      var fg=card.querySelector('.tg-ex-fig');if(!fg)return;
      var key=fg.getAttribute('data-femex')||SLUGMAP[fg.getAttribute('data-ek')]||'';
      var num=parseInt(String(key).replace(/\D/g,''),10);
      if(!num||!HAVE[num])return;
      if(fg.getAttribute('data-femex')===key&&fg.getAttribute('data-ready')==='1')return;
      fg.setAttribute('data-femex',key);
      fg.setAttribute('data-ready','1');
      fg.removeAttribute('data-ek');
      fg.setAttribute('data-v','start');
      fg.setAttribute('aria-label','تبديل صورة بداية ونهاية التمرين');
      setFig(fg,key);
    });
    document.querySelectorAll('.tg-ex-fig').forEach(function(fg){
      if(fg.getAttribute('data-femex'))return;
      var im=fg.querySelector('img');if(!im)return;
      var want=srcFor(dn);
      if(im.getAttribute('data-fem')===want)return;
      im.setAttribute('data-fem',want);
      im.src=want;
      im.classList.add('is-female-pose');
      fg.removeAttribute('data-ek');
      fg.setAttribute('aria-label','شخصية التمرين');
    });
    unhide();
  }
  function unhide(){ if(_hide){_hide.remove();_hide=null;} }
  document.addEventListener('click',function(e){
    var fg=e.target&&e.target.closest?e.target.closest('.tg-ex-fig'):null;
    if(!fg)return;
    var key=fg.getAttribute('data-femex');if(!key)return;
    e.preventDefault();e.stopPropagation();
    var next=fg.getAttribute('data-v')==='start'?'end':'start';
    fg.setAttribute('data-v',next);
    var im=fg.querySelector('img'),b=fg.querySelector('b');
    if(im)im.src=EX+key+'_'+next+'.png'+IMGVER;
    if(b)b.textContent=next==='start'?'بداية':'نهاية';
  },true);
  var tries=0;
  var _iv=female()?setInterval(function(){ apply(); if(++tries>40) clearInterval(_iv); },300):null;
  if(document.readyState!=='loading') apply(); else document.addEventListener('DOMContentLoaded',apply);
  window.FEMEX_SHEET_OPEN=function(head){
    if(!head)return;
    var fg=head.querySelector('.tg-ex-fig');if(!fg)return;
    var key=fg.getAttribute('data-femex');if(!key)return;
    if(fg.querySelector('.tg-pair'))return;
    var im=fg.querySelector('img'),b=fg.querySelector('b');
    var wrap=document.createElement('span');wrap.className='tg-pair';
    wrap.innerHTML='<span class="tg-pair-h"><img alt="" src="'+EX+key+'_start.png'+IMGVER+'"><i>بداية</i></span>'
                  +'<span class="tg-pair-h"><img alt="" src="'+EX+key+'_end.png'+IMGVER+'"><i>نهاية</i></span>';
    if(im)im.style.display='none';
    if(b)b.style.display='none';
    fg.appendChild(wrap);
    fg.classList.add('is-pair');
    head.classList.add('has-pair');
  };
  window.FEMEX_SHEET_CLOSE=function(){
    document.querySelectorAll('.tg-ex-fig.is-pair').forEach(function(fg){
      var w=fg.querySelector('.tg-pair');if(w)w.remove();
      var im=fg.querySelector('img');if(im)im.style.display='';
      var b=fg.querySelector('b');if(b)b.style.display='';
      fg.classList.remove('is-pair');
      var h=fg.closest?fg.closest('.tg-ex-head'):null;if(h)h.classList.remove('has-pair');
    });
  };
  window.FEMALE_UI={apply:apply,srcFor:srcFor};
})();
