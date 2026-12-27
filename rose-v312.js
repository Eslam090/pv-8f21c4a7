/* rose-v312: the mint script paints headings with an inline -webkit-text-fill-color
   and !important, so a stylesheet cannot win. This rewrites that same inline
   declaration to the theme's ink colour on female sessions only. */
(function(){
  var DARK={'rgb(23, 53, 42)':'#2A2124','rgb(35, 64, 52)':'#2A2124','rgb(5, 46, 22)':'#2A2124','rgb(18, 53, 42)':'#2A2124','#17352a':'#2A2124','#052e16':'#2A2124'};
  function isFemale(){ return document.documentElement.classList.contains('gender-female'); }
  function fix(el){
    if(!el || !el.style) return;
    var f=el.style.getPropertyValue('-webkit-text-fill-color');
    if(f){ var k=f.trim().toLowerCase().replace(/\s+/g,' '); if(DARK[k]) el.style.setProperty('-webkit-text-fill-color',DARK[k],'important'); }
    var c=el.style.getPropertyValue('color');
    if(c){ var k2=c.trim().toLowerCase().replace(/\s+/g,' '); if(DARK[k2]) el.style.setProperty('color',DARK[k2],'important'); }
  }
  function sweep(){
    if(!isFemale()) return;
    var all=document.querySelectorAll('[style]');
    for(var i=0;i<all.length;i++) fix(all[i]);
  }
  function boot(){
    sweep();
    [200,600,1500,3000,6000,10000].forEach(function(t){ setTimeout(sweep,t); });
    var n=0; var iv=setInterval(function(){ sweep(); if(++n>25) clearInterval(iv); },1000);
    try{ new MutationObserver(function(){ sweep(); }).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['style']}); }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
