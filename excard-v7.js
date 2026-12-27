/* excard-v4: the muscle figure gets a themed chip instead of floating on the
   baked-in navy panel, the figure is shown whole, and the muscle is named in
   Arabic. Presentation only; the illustrations themselves are untouched. */
(function(){
  var AR={'pectoralis-major':'صدر','pectoralis-minor':'صدر سفلي','latissimus-dorsi':'ظهر',
    'trapezius':'ترابس','rhomboids':'رومبويد','erector-spinae':'أسفل الظهر',
    'serratus-anterior':'سيراتس','deltoideus-anterior':'كتف أمامي',
    'deltoideus-lateralis':'كتف جانبي','deltoideus-posterior':'كتف خلفي',
    'biceps-brachii':'باي','triceps-brachii':'تراي','brachioradialis':'ساعد',
    'rectus-abdominis':'بطن','obliquus-externus':'جانبية','transversus-abdominis':'بطن عميق',
    'quadriceps-femoris':'فخذ أمامي','biceps-femoris':'فخذ خلفي','hamstrings':'خلفية الفخذ',
    'gluteus-maximus':'جلوتس','gluteus-medius':'جلوتس جانبي',
    'gastrocnemius':'سمانة','soleus':'سمانة','adductor':'ضم الرجل','abductor':'فتح الرجل'};
  function female(){ return document.documentElement.classList.contains('gender-female'); }
  function chip(el,w,h){
    if(!el||!el.style) return;
    el.style.setProperty('display','block','important');
    el.style.setProperty('width',w+'px','important');
    el.style.setProperty('height',h+'px','important');
    el.style.setProperty('object-fit','contain','important');
    el.style.setProperty('background',female()?'#fdeef2':'#f6efe2','important');
    el.style.setProperty('border','1px solid '+(female()?'#f3d3dd':'#e6dcc7'),'important');
    el.style.setProperty('border-radius','14px','important');
    el.style.setProperty('padding','4px','important');
    el.style.setProperty('box-sizing','border-box','important');
    el.style.setProperty('mix-blend-mode','normal','important');
    el.style.setProperty('filter','none','important');
    el.style.setProperty('margin','0 auto','important');
  }
  function caption(host,m,cls){
    if(!host||!m) return;
    var c=host.querySelector('.'+cls);
    if(!c){ c=document.createElement('span'); c.className=cls; host.appendChild(c); }
    c.textContent=AR[m]||'';
    c.style.setProperty('display','block','important');
    c.style.setProperty('font-family','Cairo,Tajawal,system-ui,sans-serif','important');
    c.style.setProperty('font-weight','700','important');
    c.style.setProperty('font-size',cls==='excard-hero-ar'?'12px':'13px','important');
    c.style.setProperty('line-height','1.3','important');
    c.style.setProperty('margin-top','2px','important');
    c.style.setProperty('text-align','center','important');
    c.style.setProperty('color',female()?'#8e3a55':'#3b3128','important');
    c.style.setProperty('-webkit-text-fill-color',female()?'#8e3a55':'#3b3128','important');
  }
  function sweep(){
    document.querySelectorAll('.tg-day-hero-img').forEach(function(img){
      chip(img,76,104);
      var m=img.dataset.m||((img.getAttribute('src')||'').split('/').pop()||'').replace('.svg','').split('?')[0];

    });
    document.querySelectorAll('.tg-day-top .tg-muscle-ico,img.tg-muscle-ico').forEach(function(img){
      chip(img, female()?60:86, female()?78:86);
      if(!female()){
        img.style.setProperty('border-radius','50%','important');
        img.style.setProperty('padding','0','important');
        img.style.setProperty('object-fit','cover','important');
        img.style.setProperty('border-width','2px','important');
        img.style.setProperty('box-shadow','0 2px 8px rgba(0,0,0,.10)','important');
      }
      var m=img.dataset.m||((img.getAttribute('src')||'').split('/').pop()||'').replace('.svg','').split('?')[0];
      caption(img.closest('.tg-day-top')||img.parentElement,m,'excard-ar');
    });
  }
  function boot(){
    sweep();
    [300,800,1800,3500,6000,9000].forEach(function(t){ setTimeout(sweep,t); });
    var n=0; var iv=setInterval(function(){ sweep(); if(++n>22) clearInterval(iv); },1200);
    try{ new MutationObserver(function(){ sweep(); }).observe(document.body,{childList:true,subtree:true}); }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
