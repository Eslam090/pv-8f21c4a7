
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

/* wk-v263: blue text/numbers mapped to the accent, and the timer + summary cards stack full width */
(function(){
  function once(){
    var female=document.documentElement.classList.contains('gender-female');
    var tagEl=document.querySelector('.tg-day-tag')||document.querySelector('.tg-pill')||document.querySelector('.mint-head-fixed');
    var accent=tagEl?getComputedStyle(tagEl).color:(female?'#c2506e':'#0d8a6a');
    if(!accent||accent==='rgb(0, 0, 0)')accent=female?'#c2506e':'#0d8a6a';
    document.querySelectorAll('*').forEach(function(e){
      if(e.children.length>0)return;
      var cs=getComputedStyle(e);
      var p=(cs.color||'').match(/\d+/g);
      if(!p)return;
      var r=+p[0],g=+p[1],b=+p[2];
      if(b>r+25&&b>g+10&&b>110&&(e.textContent||'').trim()){e.style.setProperty('color',accent,'important');}
    });
    ['مؤقت الراحة','ملخص الجلسة'].forEach(function(txt){
      var h=null;
      document.querySelectorAll('h1,h2,h3,.tg-card-head,.card-title').forEach(function(x){if(!h&&(x.textContent||'').trim().indexOf(txt)===0)h=x;});
      if(!h)return;
      var card=h,guard=0;
      while(card&&guard++<6){
        var cls=(card.className||'').toString();
        if(/card|tg-/.test(cls)&&card.parentElement&&card.parentElement.children.length>1)break;
        card=card.parentElement;
      }
      if(!card||!card.parentElement)return;
      var par=card.parentElement;
      par.style.setProperty('grid-template-columns','1fr','important');
      par.style.setProperty('flex-direction','column','important');
      [].forEach.call(par.children,function(ch){ch.style.setProperty('width','100%','important');ch.style.setProperty('max-width','100%','important');ch.style.setProperty('grid-column','auto','important');});
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',once);
  once();setTimeout(once,1100);setTimeout(once,2500);
})();

/* wk-v264: the .tg-pair grid is pinned at 144px+144px, so the timer and summary cards stack full width */
(function(){
  function once(){
    document.querySelectorAll('.tg-pair').forEach(function(p){
      p.style.setProperty('grid-template-columns','1fr','important');
      p.style.setProperty('display','grid','important');
      [].forEach.call(p.children,function(ch){
        ch.style.setProperty('width','100%','important');
        ch.style.setProperty('max-width','100%','important');
        ch.style.setProperty('min-width','0','important');
      });
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',once);
  once();setTimeout(once,1100);setTimeout(once,2500);
})();

/* wk-v265: words never break inside; the summary card's three tiles go two-up instead of three-up at 360 */
(function(){
  function once(){
    document.querySelectorAll('*').forEach(function(e){
      if(e.children.length>0)return;
      if(!(e.textContent||'').trim())return;
      var cs=getComputedStyle(e);
      if(cs.overflowWrap==='anywhere'||cs.wordBreak==='break-all'){
        e.style.setProperty('overflow-wrap','break-word','important');
        e.style.setProperty('word-break','normal','important');
        e.style.setProperty('hyphens','none','important');
      }
    });
    var h=null;
    document.querySelectorAll('h1,h2,h3,.tg-card-head,.card-title').forEach(function(x){if(!h&&(x.textContent||'').trim().indexOf('ملخص الجلسة')===0)h=x;});
    if(!h)return;
    var card=h,guard=0;
    while(card&&guard++<6){var toks=(card.className||'').toString().split(/\s+/);if(toks.indexOf('tg-card')>=0||toks.indexOf('card')>=0)break;card=card.parentElement;}
    if(!card)return;
    card.querySelectorAll('div,section,ul').forEach(function(g){
      var cs=getComputedStyle(g);
      if(cs.display.indexOf('grid')<0&&cs.display.indexOf('flex')<0)return;
      if(g.children.length<3)return;
      var ncols=(cs.gridTemplateColumns||'').trim().split(/\s+/).length;
      if(cs.display.indexOf('grid')>=0&&ncols<2)return;
      if(cs.display.indexOf('grid')>=0){
        g.style.setProperty('grid-template-columns','repeat(2,minmax(0,1fr))','important');
      }else{
        g.style.setProperty('flex-wrap','wrap','important');
        [].forEach.call(g.children,function(ch){ch.style.setProperty('flex','1 1 45%','important');ch.style.setProperty('min-width','0','important');});
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',once);
  once();setTimeout(once,1100);setTimeout(once,2500);
})();
