/* ex900.js — رسومات التمارين 900x506 (webp) + بديل محايد */
(function(){
  if(window.__ex900) return; window.__ex900=1;
  window.EX900=window.EX900||{};
  window.EX900_PH='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 101"><rect width="180" height="101" fill="#EEF1F6"/><g fill="none" stroke="#B4BCC8" stroke-width="6" stroke-linecap="round"><path d="M42 50.5h96"/><rect x="30" y="33" width="13" height="35" rx="5"/><rect x="137" y="33" width="13" height="35" rx="5"/></g></svg>');
  window.EX900_SLUG=function(src){
    return String(src||'').split('/').pop().replace(/\.(png|jpe?g|webp)$/i,'').replace(/-(start|end)$/i,'');
  };
  window.EX900_URL=function(src){
    var s=window.EX900_SLUG(src);
    return (s&&window.EX900&&window.EX900[s])||'';
  };
  window.EX900_THUMB=function(src){
    var s=window.EX900_SLUG(src);
    return (s&&window.EX900T&&window.EX900T[s])||'';
  };
  window.EX900_START=function(src){
    var s=window.EX900_SLUG(src);
    return (s&&window.EX900S&&window.EX900S[s])||'';
  };

  /* ---- lazy loading: only the drawing files the visible days actually need ---- */
  window.EX900_IDX={"bayesian-cable-curl":1,"bulgarian-split-squat":1,"cable-crunch":1,"cable-glute-kickback":1,"cable-rope-hammer-curl":1,"cable-triceps-kickback":1,"overhead-cable-triceps-extension":10,"pec-deck":10,"preacher-curl":10,"reverse-crunch":10,"reverse-pec-deck":11,"roman-chair-leg-raise":11,"rope-pushdown":11,"seated-cable-row":11,"seated-db-french-press":11,"seated-leg-curl":12,"seated-machine-shoulder-press":12,"single-arm-cable-lateral-raise":12,"single-arm-db-row":12,"smith-machine-squat":13,"snatch-grip-rdl":13,"standing-calf-raise":13,"straight-arm-pulldown":13,"straight-bar-lat-prayer":13,"treadmill-running":14,"triceps-pressdown-bar":14,"warmup-high-knees":14,"warmup-jumping-jacks":14,"wide-grip-lat-pulldown":14,"chest-supported-machine-row":2,"cross-body-lat-pull-around":2,"cuffed-behind-back-lateral-raise":2,"db-hammer-curl":2,"ez-bar-skull-crusher":2,"flat-barbell-bench-press":2,"flat-db-press":3,"flat-machine-chest-press":3,"hammer-preacher-curl":3,"hiit-bear-hold":3,"hiit-bird-dog":4,"hiit-burpee-stepback":4,"hiit-carioca":4,"hiit-cat-stretch":4,"hiit-child-pose":4,"hiit-dead-bug":4,"hiit-glute-bridge":5,"hiit-glute-kickback":5,"hiit-hip-flexor-stretch":5,"hiit-hip-hinge":5,"hiit-incline-pushup":5,"hiit-knee-raise":5,"hiit-mountain-climber":5,"hiit-plank":6,"hiit-pushup-side-plank":6,"hiit-side-plank":6,"hiit-side-step":6,"hiit-split-squat":6,"hiit-squat":6,"hiit-superman":6,"hip-thrust":7,"incline-bench-press-machine":7,"incline-db-curl":7,"leg-extension":7,"leg-press":8,"leg-press-calf-press":8,"low-incline-smith-press":8,"low-to-high-cable-crossover":8,"lying-leg-curl":9,"lying-paused-rope-face-pull":9,"machine-crunch":9,"machine-hip-abduction":9,"machine-triceps-dip":9};
  window.EX900_LOADED={};
  window.EX900_LOAD=function(slugs){
    var need={},i,s,n;
    var arr=String(slugs||'').split(',');
    for(i=0;i<arr.length;i++){s=window.EX900_SLUG(arr[i]);n=s&&window.EX900_IDX[s];if(n)need[n]=1}
    var list=Object.keys(need).filter(function(k){return !window.EX900_LOADED[k]});
    if(!list.length){window.EX900_FILL();return}
    var left=list.length;
    function done(){left--;window.EX900_FILL();}
    list.forEach(function(k){
      window.EX900_LOADED[k]=1;
      var sc=document.createElement('script');
      sc.src='ex900-'+k+'.js?v=2';
      sc.onload=done;sc.onerror=done;
      document.head.appendChild(sc);
    });
  };
  window.EX900_FILL=function(){
    var l=document.querySelectorAll('img[data-ex900]');
    for(var i=0;i<l.length;i++){
      var a=l[i].getAttribute('data-ex900');
      var u=window.EX900_THUMB(a)||window.EX900_URL(a);
      if(u){ l[i].src=u; l[i].removeAttribute('data-ph'); l[i].removeAttribute('data-ex900'); }
    }
  };
  if(window.MutationObserver){
    var t=0;
    new MutationObserver(function(){
      if(t) return;
      t=setTimeout(function(){t=0;window.EX900_FILL();},60);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }
  /* the data files (ex900-1..14) arrive after this one; their load is not a DOM mutation,
     so the observer never sees it. Fill again once everything is in. */
  window.addEventListener('load',function(){window.EX900_FILL();setTimeout(window.EX900_FILL,400);setTimeout(window.EX900_FILL,1500);});
  if(document.readyState!=='loading') setTimeout(window.EX900_FILL,0);
  else document.addEventListener('DOMContentLoaded',window.EX900_FILL);
})();
