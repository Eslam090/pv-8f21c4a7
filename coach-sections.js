/* Coach section tabs: many sections in coordinated buttons, one open at a time.
   Presentation only: moves nothing, deletes nothing, data/logic untouched. */
(function(){
  function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn);else fn();}
  ready(function(){
    if(document.querySelector('.sec-btn'))return; /* home already has section buttons */
    var main=document.querySelector('main');if(!main)return;
    var scope=document.getElementById('app')||main;
    var sel='.u-card,.card,.panel,.box,.c,section';
    var all=[].slice.call(scope.querySelectorAll(sel));
    var panels=all.filter(function(el){
      if(el.id==='need')return false;
      if(el.closest('.cch-nav,.cch-bn,#lgate'))return false;
      var h=el.querySelector(':scope > h2,:scope > h3,:scope > .u-between h2,:scope > div > h2');
      if(!h)return false;
      /* topmost candidate only */
      return !all.some(function(o){return o!==el&&o.contains(el);});
    });
    if(panels.length<2)return;
    var bar=document.createElement('div');
    bar.className='coach-tabs';bar.setAttribute('role','tablist');bar.setAttribute('aria-label','أقسام الصفحة');
    var btns=panels.map(function(el,i){
      var h=el.querySelector('h2,h3');
      var label=(h?h.textContent:'قسم '+(i+1)).replace(/\s+/g,' ').trim();
      var b=document.createElement('button');
      b.type='button';b.className='coach-tab';b.textContent=label;
      b.setAttribute('role','tab');
      b.addEventListener('click',function(){activate(i,true);});
      bar.appendChild(b);return b;
    });
    function activate(i,scroll){
      panels.forEach(function(el,j){el.classList.toggle('coach-panel-off',j!==i);});
      btns.forEach(function(b,j){b.classList.toggle('on',j===i);b.setAttribute('aria-selected',j===i?'true':'false');});
      if(scroll)bar.scrollIntoView({block:'start',behavior:'smooth'});
    }
    var first=panels[0];
    first.parentNode.insertBefore(bar,first);
    activate(0,false);
    /* Editor pages: when the editor is opened, show its first section tab. */
    var ed=document.getElementById('ed');
    if(ed&&window.MutationObserver){
      new MutationObserver(function(){
        if(!ed.classList.contains('hide')){
          var idx=panels.findIndex(function(el){return ed.contains(el);});
          if(idx>=0)activate(idx,false);
        }
      }).observe(ed,{attributes:true,attributeFilter:['class']});
    }
  });
})();
