/* eximg-loader.js - loads only the exercise images the current page needs */
(function(){
  var INDEX={"bayesian-cable-curl":"ex/bayesian-cable-curl.js","bulgarian-split-squat":"ex/bulgarian-split-squat.js","cable-crunch":"ex/cable-crunch.js","cable-external-rotation":"ex/cable-external-rotation.js","cable-glute-kickback":"ex/cable-glute-kickback.js","cable-rope-hammer-curl":"ex/cable-rope-hammer-curl.js","cable-triceps-kickback":"ex/cable-triceps-kickback.js","chest-supported-machine-row":"ex/chest-supported-machine-row.js","cross-body-lat-pull-around":"ex/cross-body-lat-pull-around.js","cuffed-behind-back-lateral-raise":"ex/cuffed-behind-back-lateral-raise.js","db-hammer-curl":"ex/db-hammer-curl.js","ez-bar-skull-crusher":"ex/ez-bar-skull-crusher.js","flat-barbell-bench-press":"ex/flat-barbell-bench-press.js","flat-db-press":"ex/flat-db-press.js","flat-machine-chest-press":"ex/flat-machine-chest-press.js","hammer-preacher-curl":"ex/hammer-preacher-curl.js","hiit-bear-hold":"ex/hiit-bear-hold.js","hiit-bird-dog":"ex/hiit-bird-dog.js","hiit-burpee-stepback":"ex/hiit-burpee-stepback.js","hiit-carioca":"ex/hiit-carioca.js","hiit-cat-stretch":"ex/hiit-cat-stretch.js","hiit-child-pose":"ex/hiit-child-pose.js","hiit-dead-bug":"ex/hiit-dead-bug.js","hiit-glute-bridge":"ex/hiit-glute-bridge.js","hiit-glute-kickback":"ex/hiit-glute-kickback.js","hiit-hip-flexor-stretch":"ex/hiit-hip-flexor-stretch.js","hiit-hip-hinge":"ex/hiit-hip-hinge.js","hiit-incline-pushup":"ex/hiit-incline-pushup.js","hiit-knee-raise":"ex/hiit-knee-raise.js","hiit-mountain-climber":"ex/hiit-mountain-climber.js","hiit-plank":"ex/hiit-plank.js","hiit-pushup-side-plank":"ex/hiit-pushup-side-plank.js","hiit-side-plank":"ex/hiit-side-plank.js","hiit-side-step":"ex/hiit-side-step.js","hiit-split-squat":"ex/hiit-split-squat.js","hiit-squat":"ex/hiit-squat.js","hiit-superman":"ex/hiit-superman.js","hip-thrust":"ex/hip-thrust.js","incline-bench-press-machine":"ex/incline-bench-press-machine.js","incline-db-curl":"ex/incline-db-curl.js","leg-extension":"ex/leg-extension.js","leg-press":"ex/leg-press.js","leg-press-calf-press":"ex/leg-press-calf-press.js","low-incline-smith-press":"ex/low-incline-smith-press.js","low-to-high-cable-crossover":"ex/low-to-high-cable-crossover.js","lying-leg-curl":"ex/lying-leg-curl.js","lying-paused-rope-face-pull":"ex/lying-paused-rope-face-pull.js","machine-crunch":"ex/machine-crunch.js","machine-hip-abduction":"ex/machine-hip-abduction.js","machine-triceps-dip":"ex/machine-triceps-dip.js","overhead-cable-triceps-extension":"ex/overhead-cable-triceps-extension.js","pec-deck":"ex/pec-deck.js","preacher-curl":"ex/preacher-curl.js","reverse-crunch":"ex/reverse-crunch.js","reverse-pec-deck":"ex/reverse-pec-deck.js","roman-chair-leg-raise":"ex/roman-chair-leg-raise.js","rope-pushdown":"ex/rope-pushdown.js","seated-cable-row":"ex/seated-cable-row.js","seated-db-french-press":"ex/seated-db-french-press.js","seated-leg-curl":"ex/seated-leg-curl.js","seated-machine-shoulder-press":"ex/seated-machine-shoulder-press.js","serratus-wall-slide":"ex/serratus-wall-slide.js","single-arm-cable-lateral-raise":"ex/single-arm-cable-lateral-raise.js","single-arm-db-row":"ex/single-arm-db-row.js","smith-machine-squat":"ex/smith-machine-squat.js","snatch-grip-rdl":"ex/snatch-grip-rdl.js","standing-calf-raise":"ex/standing-calf-raise.js","straight-arm-pulldown":"ex/straight-arm-pulldown.js","straight-bar-lat-prayer":"ex/straight-bar-lat-prayer.js","treadmill-running":"ex/treadmill-running.js","triceps-pressdown-bar":"ex/triceps-pressdown-bar.js","warmup-high-knees":"ex/warmup-high-knees.js","warmup-jumping-jacks":"ex/warmup-jumping-jacks.js","wide-grip-lat-pulldown":"ex/wide-grip-lat-pulldown.js"};
  var mine={}, old={}, cache=null;
  window.EXIMG=mine;
  function merged(){ if(!cache){ cache={}; for(var a in old) cache[a]=old[a]; for(var b in mine) cache[b]=mine[b]; } return cache; }
  try{
    Object.defineProperty(window,'EX900',{
      configurable:true,
      get:function(){ return merged(); },
      set:function(v){ if(v && typeof v==='object'){ for(var k in v){ if(!Object.prototype.hasOwnProperty.call(mine,k)){ old[k]=v[k]; cache=null; } } } }
    });
  }catch(e){}
  function pick(s){ return s?(mine[s]||merged()[s]||''):''; }
  window.EX900_THUMB=function(ip){ var s=window.EX900_SLUG?window.EX900_SLUG(ip):''; return pick(s); };
  window.EXIMG_HAS=function(ip){ var s=window.EX900_SLUG?window.EX900_SLUG(ip):''; return !!(s&&(INDEX[s]||pick(s))); };
  var loaded={};
  function fill(){
    var n=document.querySelectorAll('img[data-ph]');
    for(var i=0;i<n.length;i++){
      var im=n[i], s=window.EX900_SLUG?window.EX900_SLUG(im.getAttribute('data-ex900')||''):'', u=pick(s);
      if(u){ im.src=u; im.removeAttribute('data-ph'); }
    }
  }
  window.EXIMG_NEED=function(list){
    var files={}, any=false;
    (list||[]).forEach(function(ip){ var s=window.EX900_SLUG?window.EX900_SLUG(ip):''; var f=s&&INDEX[s]; if(f&&!loaded[f]){ files[f]=1; any=true; } });
    if(!any){ fill(); return; }
    Object.keys(files).forEach(function(f){
      loaded[f]=1;
      var sc=document.createElement('script'); sc.src=f+'?v=1'; sc.async=true;
      sc.onload=fill;
      sc.onerror=function(){ delete loaded[f]; };
      document.head.appendChild(sc);
    });
    setTimeout(fill,3000);
  };
})();
