/* hero background parallax - desktop only */
(function(){
  if(window.innerWidth<=768)return;
  var cards=[].slice.call(document.querySelectorAll('.vw-panel,.vw-45,.vw-steps,.vw-60,.vw-subs'));
  if(!cards.length)return;
  var raf=false;
  function par(){var y=(window.pageYOffset||0)*0.15;
    for(var i=0;i<cards.length;i++){cards[i].style.transform='translate3d(0,'+(-y).toFixed(2)+'px,0)'}}
  addEventListener('scroll',function(){if(raf)return;raf=true;requestAnimationFrame(function(){par();raf=false})},{passive:true});
  par();
})();

/* brand guard: no lime (#C8FF2E) anywhere on the homepage, including late-injected decorations */
(function(){
  var LIME=/200,\s*255,\s*46/;
  function sweep(){
    var els=document.body.querySelectorAll('*');
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.nodeType!==1)continue;
      if(el.tagName==='IMG'&&/C8FF2E/i.test(el.src||'')){el.style.setProperty('display','none','important');continue}
      var cs=window.getComputedStyle(el);
      if(LIME.test(cs.backgroundColor)){
        el.style.setProperty('background-color','#FF5A1F','important');
        el.style.setProperty('background-image','none','important');
      }
      if(LIME.test(cs.fill))el.style.setProperty('fill','#FF5A1F','important');
      if(LIME.test(cs.stroke))el.style.setProperty('stroke','#FF5A1F','important');
      if(LIME.test(cs.color))el.style.setProperty('color','#FF5A1F','important');
    }
  }
  function boot(){
    sweep();
    var n=0,t=setInterval(function(){sweep();if(++n>14)clearInterval(t)},800);
    if(window.MutationObserver){
      var mo=new MutationObserver(function(){clearTimeout(mo._t);mo._t=setTimeout(sweep,120)});
      mo.observe(document.body,{childList:true,subtree:true});
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* results: label the two comparison cards and order them before/after */
(function(){
  var root=document.getElementById('ba-root'); if(!root) return;
  function build(){
    var stage=root.querySelector('.ba-stage'); if(!stage){setTimeout(build,400);return}
    [['ba-b','قبل'],['ba-a','بعد']].forEach(function(p){
      var img=stage.querySelector('.'+p[0]);
      if(!img||!img.parentElement||img.parentElement.tagName==='FIGURE')return;
      var fig=document.createElement('figure'); fig.className='ba-fig '+p[0]+'-fig';
      var cap=document.createElement('figcaption'); cap.textContent=p[1];
      img.parentNode.insertBefore(fig,img); fig.appendChild(cap); fig.appendChild(img);
    });
    var tags=stage.querySelectorAll('.ba-tag');
    for(var i=0;i<tags.length;i++)tags[i].style.setProperty('display','none','important');
  }
  setTimeout(build,500); setTimeout(build,1500);
})();
