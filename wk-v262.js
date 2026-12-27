
/* wk-v262: no mid-word breaks in headings, rest-timer blues mapped to the page accent */
(function(){
  function tint(a,p){return 'color-mix(in srgb, '+a+' '+p+'%, #fff)';}
  function once(){
    var female=document.documentElement.classList.contains('gender-female');
    var tagEl=document.querySelector('.tg-day-tag')||document.querySelector('.tg-pill')||document.querySelector('.mint-head-fixed');
    var accent=tagEl?getComputedStyle(tagEl).color:(female?'#c2506e':'#0d8a6a');
    if(!accent||accent==='rgb(0, 0, 0)')accent=female?'#c2506e':'#0d8a6a';
    document.querySelectorAll('.mint-head-fixed,.tg-row-title,.tg-row-sub,h1,h2,h3,.tg-card-head,.card-title,.sec-title').forEach(function(e){
      e.style.setProperty('overflow-wrap','normal','important');
      e.style.setProperty('word-break','normal','important');
      e.style.setProperty('hyphens','none','important');
    });
    document.querySelectorAll('*').forEach(function(e){
      if(e.dataset&&e.dataset.accMapped)return;
      var cs=getComputedStyle(e);
      var s=(cs.backgroundColor||'')+' '+(cs.backgroundImage||'');
      var mm=s.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/g);
      if(!mm)return;
      var hit=false;
      mm.forEach(function(m){var p=m.match(/\d+/g).map(Number);if(p[2]>p[0]+25&&p[2]>p[1]+10&&p[2]>110)hit=true;});
      if(!hit)return;
      var bb=e.getBoundingClientRect();
      if(bb.width<40||bb.height<20)return;
      e.dataset.accMapped='1';
      if(cs.backgroundColor&&cs.backgroundColor!=='rgba(0, 0, 0, 0)')e.style.setProperty('background-color',tint(accent,14),'important');
      if(cs.backgroundImage&&cs.backgroundImage!=='none')e.style.setProperty('background-image','none','important');
      if(cs.borderTopWidth!=='0px')e.style.setProperty('border-color',tint(accent,30),'important');
      var col=getComputedStyle(e).color;
      var cp=col.match(/\d+/g);
      if(cp&&cp[2]>cp[0]+25)e.style.setProperty('color',accent,'important');
      e.querySelectorAll('svg,path').forEach(function(s2){s2.style.setProperty('stroke',accent,'important');s2.style.setProperty('fill','none','important');});
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',once);
  once();setTimeout(once,1000);setTimeout(once,2400);
})();
