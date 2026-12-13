(function(){
  var F='assets/female/';
  function female(){ return (window.TRAINEE_GENDER||'male')==='female'; }
  function apply(){
    if(!female()) return;
    document.querySelectorAll('img[src*="logo-face"],.tg-brand img,.tg-avatar img,.tg-side img').forEach(function(im){
      if(im.getAttribute('data-fem')==='1') return;
      im.setAttribute('data-fem','1');
      im.src=F+'avatar-female.png';
      im.classList.add('is-female-avatar');
    });
    document.querySelectorAll('.tg-day').forEach(function(tile){
      var numEl=tile.querySelector('.tg-day-num');
      var n=parseInt((numEl&&numEl.textContent)||'0',10);
      if(!n) return;
      var im=tile.querySelector('.tg-muscle-ico');
      if(!im) return;
      var idx=n>6?6:n;
      var want=F+'day'+idx+'.png';
      if(im.getAttribute('data-fem')===want) return;
      im.setAttribute('data-fem',want);
      im.src=want;
      im.classList.add('is-female-pose');
    });
  }
  var tries=0;
  var t=setInterval(function(){ apply(); if(++tries>60) clearInterval(t); },300);
  if(document.readyState!=='loading') apply(); else document.addEventListener('DOMContentLoaded',apply);
  window.FEMALE_UI={apply:apply};
})();
