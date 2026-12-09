/* cthm.js — تبديل الوضع الفاتح/الدارك في صفحات الكوتش.
   الاختيار بيتحفظ في localStorage('cchTheme')، والسكربت اللي في الهيد بيحط data-theme
   قبل أول رسم عشان مفيش وميض. الوضع الدارك هو الافتراضي (من غير data-theme). */
(function(){
  var K='cchTheme',R=document.documentElement;
  var SUN='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
  var MOON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.2 8.2 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>';
  function cur(){return R.getAttribute('data-theme')==='light'?'light':'dark'}
  function paint(){
    var t=cur(),m=document.querySelector('meta[name="theme-color"]');
    if(m)m.setAttribute('content',t==='light'?'#F4F6F9':'#1C2229');
    document.querySelectorAll('[data-thm]').forEach(function(b){
      var txt=b.getAttribute('data-thm-text');
      b.innerHTML=(t==='light'?MOON:SUN)+(txt?'<span>'+(t==='light'?'الوضع الدارك':'الوضع الفاتح')+'</span>':'');
      b.setAttribute('aria-pressed',t==='light'?'true':'false');
      var l=t==='light'?'الوضع الدارك':'الوضع الفاتح';
      b.setAttribute('aria-label',l);b.setAttribute('title',l);
    });
  }
  function set(t){
    if(t==='light')R.setAttribute('data-theme','light');else R.removeAttribute('data-theme');
    try{localStorage.setItem(K,t)}catch(e){}
    paint();
  }
  window.cchTheme=function(){set(cur()==='light'?'dark':'light')};
  function bind(){
    document.querySelectorAll('[data-thm]').forEach(function(b){
      if(b.getAttribute('data-thm-bound'))return;b.setAttribute('data-thm-bound','1');
      b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();window.cchTheme()});
    });
    paint();
  }
  window.cchThemePaint=paint;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind();
})();
