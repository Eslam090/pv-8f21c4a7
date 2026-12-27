/* prog-v282: force chips grid with inline !important, re-applied after late scripts */
(function(){
  function once(){
    var tabs=document.querySelectorAll('.tg-tabs');
    tabs.forEach(function(t){
      t.style.setProperty('display','grid','important');
      t.style.setProperty('grid-template-columns','repeat(3,1fr)','important');
      t.style.setProperty('gap','8px','important');
      t.style.setProperty('width','100%','important');
    });
    document.querySelectorAll('.tg-tabs .tg-tab').forEach(function(b){
      b.style.setProperty('width','auto','important');
      b.style.setProperty('min-width','0','important');
      b.style.setProperty('max-width','none','important');
      b.style.setProperty('font-size','14px','important');
      b.style.setProperty('white-space','nowrap','important');
      b.style.setProperty('overflow-wrap','normal','important');
      b.style.setProperty('word-break','normal','important');
      b.style.setProperty('padding','10px 6px','important');
      b.style.setProperty('text-align','center','important');
      if(b.scrollWidth>b.clientWidth+1)b.style.setProperty('font-size','12.5px','important');
    });
  }
  [0,300,900,1800,3000].forEach(function(d){setTimeout(once,d);});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',once);else once();
})();
