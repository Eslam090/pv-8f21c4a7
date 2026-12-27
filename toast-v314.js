/* toast-v314: the app leaves an empty .tg-toast fixed over the bottom card, which
   reads as a blank white pill sitting on top of the content. Hide it while it has
   nothing to say, and let it show again the moment it does. */
(function(){
  function sweep(){
    document.querySelectorAll('.tg-toast').forEach(function(t){
      var has=(t.textContent||'').trim().length>0;
      if(has){ t.style.removeProperty('display'); }
      else { t.style.setProperty('display','none','important'); }
    });
  }
  function boot(){
    sweep();
    [200,600,1500,3000,6000].forEach(function(t){ setTimeout(sweep,t); });
    var n=0; var iv=setInterval(function(){ sweep(); if(++n>20) clearInterval(iv); },1000);
    try{ new MutationObserver(sweep).observe(document.body,{childList:true,subtree:true,characterData:true}); }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
