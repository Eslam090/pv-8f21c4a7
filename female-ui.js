(function(){
  var F='assets/female/', EX=F+'ex/', IMGVER='?v=esraa2'; /* cache-bust: real Esraa start images */
  /* no day-offset guessing: slug map is the only authority (days >2 included) */
  var GENERIC={'hiit-pushup-side-plank':1,'hiit-plank':1,'plank':1,'hiit-hip-hinge':1,'hip-hinge':1,'hiit-burpee-stepback':1,'burpee-stepback':1,'hiit-carioca':1,'carioca':1};
  /* ex6/ex11 exist on disk but their exercise is unconfirmed: never map a
     slug to them by position; unmapped slugs stay honest-generic below. */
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
  /* real photographs (preview): one slug at a time, everything else keeps the
     character pair. Same start/end contract as the exN pairs. */
  var PHOTOS={
    'hiit-mountain-climber':{s:'assets/female/photo/mc_start.png?v=mc2',e:'assets/female/photo/mc_end.png?v=mc2'}
  };
  /* transparent PNG set: assets/exercises/<slug>-start|end.png — exactly the
     paths plan_exercises.image_start / image_end carry. Probed at runtime, so a
     missing file keeps the old character pair instead of showing a broken img. */
  var PNGVER='?v=png1', PNG_CACHE={};
  /* female trainees use the female shoot in assets/exercises/female/, everyone
     else the gold set in assets/exercises/; the second dir is the fallback so a
     partially uploaded set never leaves a card blank */
  function pngDirs(){ return female() ? ['assets/exercises/female/','assets/exercises/'] : ['assets/exercises/']; }
  function pngUrl(dir,slug,v,ext){ return dir+slug+'-'+v+'.'+ext+PNGVER; }
  function probePng(url){
    return new Promise(function(res){
      if(PNG_CACHE[url]!==undefined)return res(PNG_CACHE[url]);
      var i=new Image();
      i.onload=function(){PNG_CACHE[url]=true;res(true)};
      i.onerror=function(){PNG_CACHE[url]=false;res(false)};
      i.src=url;
    });
  }
  function setPng(fg,slug,v,hasEnd,kind,dir){
    var b=fg.querySelector('b'),im=fg.querySelector('img'),pic=fg.querySelector('picture');
    var webp=pngUrl(dir,slug,v,'webp'),png=pngUrl(dir,slug,v,'png');
    if(kind==='webp'){
      if(!pic){
        pic=document.createElement('picture');
        var so=document.createElement('source');
        so.type='image/webp';so.setAttribute('srcset',webp);
        pic.appendChild(so);
        if(im&&im.parentNode===fg)fg.replaceChild(pic,im);else fg.insertBefore(pic,b||null);
        if(im)pic.appendChild(im);
        im=pic.querySelector('img');
      }else{
        var s0=pic.querySelector('source');if(s0)s0.setAttribute('srcset',webp);
      }
      if(im)im.src=png;
    }else{
      if(pic){var s1=pic.querySelector('source');if(s1)s1.remove();}
      if(im)im.src=png;
    }
    if(im){im.classList.remove('is-female-pose');im.classList.remove('tg-ex-photo');im.classList.add('tg-ex-png');}
    if(b){b.textContent=(v==='end'?'نهاية':'بداية');b.style.display=hasEnd?'':'none';}
    fg.setAttribute('data-png','1');fg.setAttribute('data-slug',slug);
    fg.setAttribute('data-kind',kind);fg.setAttribute('data-dir',dir);fg.setAttribute('data-v',v);
    fg.setAttribute('aria-label',hasEnd?'تبديل صورة بداية ونهاية التمرين':'صورة التمرين');
  }
  function tryPng(fg,slug){
    if(!slug||fg.getAttribute('data-pngchk'))return;
    fg.setAttribute('data-pngchk','1');
    function done(kind,hasEnd,dir){
      var hd=fg.closest?fg.closest('.tg-ex-head'):null;
      if(hd){hd.classList.add('has-png');hd.classList.remove('has-photo');}
      fg.removeAttribute('data-photo');
      setPng(fg,slug,'start',hasEnd,kind,dir);
    }
    var dirs=pngDirs();
    function step(i){
      if(i>=dirs.length)return;
      var d=dirs[i];
      return probePng(pngUrl(d,slug,'start','webp')).then(function(hasWebp){
        if(hasWebp)return probePng(pngUrl(d,slug,'end','webp')).then(function(e){done('webp',e,d)});
        return probePng(pngUrl(d,slug,'start','png')).then(function(ok){
          if(!ok)return step(i+1);
          return probePng(pngUrl(d,slug,'end','png')).then(function(e){done('png',e,d)});
        });
      });
    }
    step(0);
  }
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
  function female(){ return window.TRAINEE_GENDER==='female'; }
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
    return F+'day'+(n>=1&&n<=6?n:6)+'.png';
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
  function setPhoto(fg,ph,v){
    var im=fg.querySelector('img'),b=fg.querySelector('b');
    if(im){im.src=(v==='end'?ph.e:ph.s);im.classList.add('tg-ex-photo');im.classList.remove('is-female-pose');}
    if(b)b.textContent=(v==='end'?'نهاية':'بداية');
  }
  function apply(){
    if(window.TRAINEE_GENDER){document.documentElement.classList.remove('gender-pending');
      document.documentElement.classList.add('gender-'+window.TRAINEE_GENDER);}
    if(female()){var lc=document.querySelector('.charwrap img');
      if(lc&&lc.getAttribute('data-fem')!=='1'){lc.setAttribute('data-fem','1');lc.src=F+'avatar-female.png?v=fem2';}}
    /* pc-art (goldui male poses): hide until gender known, swap for female */
    document.querySelectorAll('.pc-art').forEach(function(art){
      var im=art.querySelector('img');if(!im)return;
      if(!window.TRAINEE_GENDER){art.setAttribute('data-gender-pending','1');return;}
      art.removeAttribute('data-gender-pending');
      if(female()&&im.getAttribute('data-fem')!=='pc'){
        im.setAttribute('data-fem','pc');im.src=srcFor(dayNo());
        im.classList.add('is-female-pose');
      }
    });
    if(window.TRAINEE_GENDER==='male'){
      document.querySelectorAll('img[src*="logo-face"]').forEach(function(im){
        if(im.getAttribute('data-male')==='1')return;
        im.setAttribute('data-male','1');im.src='icon-face-male-512.png?v=face4';
      });
      unhide();return;
    }
    if(!female()) return;
    document.querySelectorAll('img[src*="logo-face"],img[src*="icon-face-male"],.tg-brand img,.tg-avatar img,.tg-side img').forEach(function(im){
      if(im.getAttribute('data-fem')==='1') return;
      im.setAttribute('data-fem','1');
      im.src=F+'avatar-female.png?v=fem2';
      im.classList.add('is-female-avatar');
    });
    var dn=dayNo();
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
      if(fg.getAttribute('data-exlib')==='1'||fg.getAttribute('data-exlib-unmapped')==='1')return;
      var phSlug=fg.getAttribute('data-ek')||'';
      if(PHOTOS[phSlug]){
        fg.setAttribute('data-slug',phSlug);
        fg.setAttribute('data-photo','1');
        var _hd=fg.closest?fg.closest('.tg-ex-head'):null;
        if(_hd)_hd.classList.add('has-photo');
        if(fg.getAttribute('data-ready')!=='p'){
          fg.setAttribute('data-ready','p');
          fg.setAttribute('data-v','start');
          fg.setAttribute('aria-label','تبديل صورة بداية ونهاية التمرين');
          setPhoto(fg,PHOTOS[phSlug],'start');
        }
        return;
      }
      tryPng(fg,fg.getAttribute('data-ek')||'');
      if(fg.getAttribute('data-png')==='1')return;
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
      if(fg.getAttribute('data-exlib')==='1'||fg.getAttribute('data-exlib-unmapped')==='1')return;
      if(fg.getAttribute('data-femex'))return;
      if(fg.getAttribute('data-photo')==='1')return;
      if(fg.getAttribute('data-png')==='1')return;
      var im=fg.querySelector('img');if(!im)return;
      var want=srcFor(dn);
      if(im.getAttribute('data-fem')===want)return;
      im.setAttribute('data-fem',want);
      im.src=want;
      im.classList.add('is-female-pose');
      fg.removeAttribute('data-ek');
      fg.setAttribute('aria-label',GENERIC[fg.getAttribute('data-ek')]?'شخصية عامة — صورة هذا التمرين غير متوفرة بعد':'شخصية التمرين');
    });
    unhide();
  }
  function unhide(){ if(_hide){_hide.remove();_hide=null;} }
  document.addEventListener('click',function(e){
    var fg=e.target&&e.target.closest?e.target.closest('.tg-ex-fig'):null;
    if(!fg)return;
    if(fg.getAttribute('data-exlib')==='1'||fg.getAttribute('data-exlib-unmapped')==='1')return;
    if(fg.getAttribute('data-png')==='1'){
      var pslug=fg.getAttribute('data-slug');if(!pslug)return;
      var pb=fg.querySelector('b');
      if(pb&&pb.style.display==='none')return;
      e.preventDefault();e.stopPropagation();
      var pv=fg.getAttribute('data-v')==='start'?'end':'start';
      setPng(fg,pslug,pv,true,fg.getAttribute('data-kind')||'png',fg.getAttribute('data-dir')||'assets/exercises/');return;
    }
    if(fg.getAttribute('data-photo')==='1'){
      var ph=PHOTOS[fg.getAttribute('data-slug')];if(!ph)return;
      e.preventDefault();e.stopPropagation();
      var nv=fg.getAttribute('data-v')==='start'?'end':'start';
      fg.setAttribute('data-v',nv);setPhoto(fg,ph,nv);return;
    }
    var key=fg.getAttribute('data-femex');if(!key)return;
    e.preventDefault();e.stopPropagation();
    var next=fg.getAttribute('data-v')==='start'?'end':'start';
    fg.setAttribute('data-v',next);
    var im=fg.querySelector('img'),b=fg.querySelector('b');
    if(im)im.src=EX+key+'_'+next+'.png'+IMGVER;
    if(b)b.textContent=next==='start'?'بداية':'نهاية';
  },true);
  var tries=0;
  var _iv=setInterval(function(){ apply(); if((window.TRAINEE_GENDER&&++tries>6)||tries>50) clearInterval(_iv); },600);
  /* PWA name/icon per gender: girls get the female Dr Fit manifest, never the male one */
  function swapManifest(){try{var l=document.querySelector('link[rel="manifest"]');if(!l)return;
    var want=window.TRAINEE_GENDER==='female'?'manifest-trainee-female.json?v=drfit3':'manifest-trainee.json?v=drfit3';
    if(l.getAttribute('href')!==want)l.setAttribute('href',want);}catch(e){}}
  swapManifest();var _mv=setInterval(function(){swapManifest();if(window.TRAINEE_GENDER)clearInterval(_mv);},600);
  setTimeout(function(){clearInterval(_mv)},30000);
  if(!window.TRAINEE_GENDER&&window.SB){
    try{
      var _s=null;
      for(var _k2=0;_k2<localStorage.length;_k2++){var _key2=localStorage.key(_k2);
        if(_key2&&/^sb-.*-auth-token$/.test(_key2)){try{_s=JSON.parse(localStorage.getItem(_key2))}catch(e){}break}}
      var _uid2=(window.TG_CLIENT_OK===false?null:new URLSearchParams(location.search).get('client'))||(_s&&_s.user&&_s.user.id);
      if(_uid2&&_s&&_s.access_token){
        fetch(window.SB.url+'/rest/v1/profiles?select=gender&id=eq.'+encodeURIComponent(_uid2),
          {headers:{'apikey':window.SB.key,'Authorization':'Bearer '+_s.access_token}})
          .then(function(r){return r.ok?r.json():null})
          .then(function(j){var g=j&&j[0]&&j[0].gender;if(!g)return;
            window.TRAINEE_GENDER=g;
            try{localStorage.setItem('drfit-gender',JSON.stringify({id:_uid2,g:g,ts:Date.now()}))}catch(e){}
            apply();})
          .catch(function(){});
      }
    }catch(e){}
  }
  if(document.readyState!=='loading') apply(); else document.addEventListener('DOMContentLoaded',apply);
  window.FEMEX_SHEET_OPEN=function(head){
    if(!head)return;
    var fg=head.querySelector('.tg-ex-fig');if(!fg)return;
    if(fg.getAttribute('data-exlib')==='1'||fg.getAttribute('data-exlib-unmapped')==='1')return;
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
