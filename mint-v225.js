(function(){function male(){return document.documentElement.classList.contains('gender-male')}
function sweep(){if(!male())return;
 document.querySelectorAll('body *').forEach(function(el){var s=getComputedStyle(el);
  if((s.position==='fixed'||s.position==='sticky')&&el.children.length<6){var r=el.getBoundingClientRect();
   if(r.width>30&&r.width<220&&r.height>24&&r.height<90&&r.bottom>innerHeight-220){
    var m=s.backgroundColor.match(/\d+/g);if(m&&(+m[0]+ +m[1]+ +m[2])<180&&!el.closest('.tg-tabbar,nav,[class*="tab"]')){
     el.style.setProperty('background','#ffffff','important');el.style.setProperty('color','#17352a','important');
     el.style.setProperty('border','1px solid #9adcc3','important');el.style.setProperty('box-shadow','0 6px 16px rgba(90,160,130,.25)','important');}}}}
  if(el.matches&&el.matches('.tg-muscle-ico,.tg-day-hero-img')){el.style.setProperty('mix-blend-mode','multiply','important');el.style.setProperty('filter','brightness(1.55) contrast(.92)','important');el.style.setProperty('background','#dff7ec','important');}
 });}
 sweep();new MutationObserver(function(){sweep()}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 setInterval(sweep,2500);})();
