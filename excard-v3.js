/* excard-v3: muscle figure on the theme's ground, whole, labelled in Arabic.
   Patches MUSCLE_ZOOM so every render (the app re-renders the carousel) gets the
   stripped figure, and keeps an Arabic caption on each tile. */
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
    'gastrocnemius':'سمانة','soleus':'سمانة','adductor':'ضم الرجل','abductor':'فتح الرجل'
  };
  var cache={};
  function strip(svg){
    return svg.replace(/<rect[^>]*fill="#0a1628"[^>]*\/?>/gi,'').replace(/<rect[^>]*fill="#0A1628"[^>]*\/?>/g,'');
  }
  function themed(url){
    if(!url||url.indexOf('data:')===0) return url;
    if(cache[url]) return cache[url];
    try{
      var x=new XMLHttpRequest();
      x.open('GET',url,false);
      x.send(null);
      if(x.status===200||x.status===0){
        var t=strip(x.responseText);
        var d='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(t);
        cache[url]=d; return d;
      }
    }catch(e){}
    return url;
  }
  function patch(){
    if(!window.MUSCLE_ZOOM || window.MUSCLE_ZOOM.__excard) return;
    var orig=window.MUSCLE_ZOOM;
    var wrapped=function(m){ return themed(orig(m)); };
    wrapped.__excard=true;
    window.MUSCLE_ZOOM=wrapped;
  }
  function sweep(){
    patch();
    document.querySelectorAll('img[data-m],img.tg-muscle-ico').forEach(function(img){
      var s=img.getAttribute('src')||'';
      if(s && s.indexOf('data:')!==0){
        var d=themed(s);
        if(d&&d!==s) img.setAttribute('src',d);
      }
      img.style.mixBlendMode='normal'; img.style.filter='none'; img.style.background='transparent';
      var m=img.dataset.m||'';
      var box=img.closest('.tg-day-top')||img.parentElement;
      if(box&&m&&!box.querySelector('.excard-ar')){
        var cap=document.createElement('span');
        cap.className='excard-ar'; cap.textContent=AR[m]||'';
        box.appendChild(cap);
      }
    });
  }
  function boot(){
    sweep();
    [300,900,2000,4000,7000].forEach(function(t){ setTimeout(sweep,t); });
    try{ new MutationObserver(sweep).observe(document.body,{childList:true,subtree:true}); }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
