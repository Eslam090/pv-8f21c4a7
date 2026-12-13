(function(){
  var F='assets/female/';
  function female(){ return (window.TRAINEE_GENDER||'male')==='female'; }
  function srcFor(n){
    if(n>=3&&n<=5) return F+'dance.png';
    return F+'day'+(n>6?6:n)+'.png';
  }
  function dayNo(){
    var q=new URLSearchParams(location.search).get('day');
    var n=parseInt((q||'').replace(/\D/g,''),10);
    if(n>0) return Math.min(n,6);
    var m=((document.querySelector('.tg-name')||{}).textContent||'').match(/يوم\s*(\d+)/);
    if(m) return Math.min(parseInt(m[1],10)||1,6);
    return 1;
  }
  function apply(){
    if(!female()) return;
    document.querySelectorAll('img[src*="logo-face"],.tg-brand img,.tg-avatar img,.tg-side img').forEach(function(im){
      if(im.getAttribute('data-fem')==='1') return;
      im.setAttribute('data-fem','1');
      im.src=F+'avatar-female.png';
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
    document.querySelectorAll('.tg-muscle-chip img').forEach(function(im){
      var want=srcFor(dn);
      if(im.getAttribute('data-fem')===want) return;
      im.setAttribute('data-fem',want);
      im.src=want;
      im.classList.add('is-female-pose');
    });
    document.querySelectorAll('.tg-ex-fig').forEach(function(fg){
      var im=fg.querySelector('img');
      if(!im) return;
      var want=srcFor(dn);
      if(im.getAttribute('data-fem')===want) return;
      im.setAttribute('data-fem',want);
      im.src=want;
      im.classList.add('is-female-pose');
      fg.removeAttribute('data-ek');
      fg.setAttribute('aria-label','شخصية التمرين');
    });
  }
  var tries=0;
  setInterval(function(){ apply(); if(++tries>80) return; },300);
  if(document.readyState!=='loading') apply(); else document.addEventListener('DOMContentLoaded',apply);
  window.FEMALE_UI={apply:apply,srcFor:srcFor};
})();
