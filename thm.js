/* thm.js — تبديل الوضع الفاتح/الدارك في صفحات المتدرب.
   الاختيار بيتحفظ في localStorage('tvtheme')، وأول مرة بيتاخد من تفضيل الجهاز
   (السكربت اللي في الهيد بيحط data-theme قبل أول رسم عشان مفيش وميض). */
(function(){
  var K='tvtheme',R=document.documentElement;
  function cur(){return R.getAttribute('data-theme')==='light'?'light':'dark'}
  function paint(){
    var t=cur(),m=document.querySelector('meta[name="theme-color"]'),b=document.getElementById('bSet');
    if(m)m.setAttribute('content',t==='light'?'#F4F6F9':'#1C2229');
    if(b){b.setAttribute('aria-pressed',t==='light'?'true':'false');
      b.setAttribute('aria-label',t==='light'?'الوضع الدارك':'الوضع الفاتح');
      b.setAttribute('title',t==='light'?'الوضع الدارك':'الوضع الفاتح')}
  }
  function set(t){
    if(t==='light')R.setAttribute('data-theme','light');else R.removeAttribute('data-theme');
    try{localStorage.setItem(K,t)}catch(e){}
    paint();
  }
  window.tvThemeSet=set;
  window.tvTheme=function(){set(cur()==='light'?'dark':'light')};
  function bind(){
    var b=document.getElementById('bSet');
    if(b&&!b.getAttribute('data-thm')){b.setAttribute('data-thm','1');
      b.addEventListener('click',function(e){e.preventDefault();window.tvTheme()})}
    paint();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind();
})();
