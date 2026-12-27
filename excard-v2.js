/* excard-v1: exercise-card treatment. Puts the muscle figure on the theme's own
   ground instead of the baked navy panel, shows it whole instead of cropped,
   and labels it in Arabic. Illustrations themselves are untouched. */
(function(){
  var AR={
    'pectoralis-major':'صدر','pectoralis-minor':'صدر سفلي','latissimus-dorsi':'ظهر',
    'trapezius':'ترابس','rhomboids':'رومبويد','erector-spinae':'أسفل الظهر',
    'serratus-anterior':'سيراتس','deltoideus-anterior':'كتف أمامي',
    'deltoideus-lateralis':'كتف جانبي','deltoideus-posterior':'كتف خلفي',
    'biceps-brachii':'باي','triceps-brachii':'تراي','brachioradialis':'ساعد',
    'rectus-abdominis':'بطن','obliquus-externus':'جانبية','transversus-abdominis':'بطن عميق',
    'quadriceps-femoris':'فخذ أمامي','biceps-femoris':'فخذ خلفي','hamstrings':'خلفية الفخذ',
    'gluteus-maximus':'جلوتس','gluteus-medius':'جلوتس جانبي',
    'gastrocnemius':'سمانة','soleus':'سمانة','adductor':'ضم الرجل','abductor':'فتح الرجل',
    'chest':'صدر','back':'ظهر','legs':'رجلين','shoulders':'كتف','arms':'دراع','core':'بطن'
  };
  var cache={};
  function strip(svg){
    return svg
      .replace(/<rect[^>]*fill="#0a1628"[^>]*\/?>/gi,'')
      .replace(/<rect[^>]*fill="#0A1628"[^>]*\/?>/g,'');
  }
  function toData(svg){
    try{ return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg); }catch(e){ return null; }
  }
  function fix(img){
    if(!img || img.dataset.excard==='1') return;
    var m = img.dataset.m || (img.getAttribute('src')||'').split('/').pop().replace('.svg','').split('?')[0];
    if(!m) return;
    img.dataset.excard='1';
    if(img.dataset.excardSrc){
      if(img.getAttribute('src')!==img.dataset.excardSrc) img.setAttribute('src',img.dataset.excardSrc);
      return;
    }
    // inline overrides from the old mint/char scripts fought the figure; drop them
    img.style.mixBlendMode='normal';
    img.style.filter='none';
    img.style.background='transparent';
    img.style.objectFit='contain';
    img.style.width='100%';
    img.style.height='auto';
    img.style.maxHeight='112px';
    var src=img.getAttribute('src')||'';
    if(src.indexOf('data:')!==0){
      if(cache[src]){ img.src=cache[src]; }
      else{
        fetch(src,{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(t){
          var d=toData(strip(t));
          if(d){ cache[src]=d; img.dataset.excardSrc=d; img.setAttribute('src',d); }
        }).catch(function(){});
      }
    }
    var box=img.closest('.tg-day-top')||img.parentElement;
    if(box && !box.querySelector('.excard-ar')){
      var cap=document.createElement('span');
      cap.className='excard-ar';
      cap.textContent=AR[m]||'';
      box.appendChild(cap);
    }
  }
  function sweep(){ document.querySelectorAll('img[data-m],img.tg-muscle-ico').forEach(fix); }
  function boot(){
    sweep();
    setTimeout(sweep,600); setTimeout(sweep,1500); setTimeout(sweep,3000); setTimeout(sweep,6000);
    var n=0; var iv=setInterval(function(){ sweep(); if(++n>18) clearInterval(iv); },1200);
    try{
      new MutationObserver(function(){ sweep(); }).observe(document.body,{childList:true,subtree:true});
    }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
