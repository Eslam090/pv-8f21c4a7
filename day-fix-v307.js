/* day-fix-v307: undo the over-broad accent paint from v306, give the primary
   button a real fill, and keep the kicker chip on the account's palette */
(function(){
  var ROSE={bg:"#E8A8BE",fg:"#5A2337",chip:"#F9CBD8",chipBorder:"#E7A9BE",chipFg:"#8E3A55"};
  var MINT={bg:"#B9E8D6",fg:"#1B4A38",chip:"#D8F6E9",chipBorder:"#A9E8D2",chipFg:"#234034"};
  function pal(){return window.TRAINEE_GENDER==="female"?ROSE:MINT;}
  function run(){
    var p=pal(), female=window.TRAINEE_GENDER==="female";
    /* 1. clear the blanket paint v306 put on accent cards and chips */
    document.querySelectorAll(".tg-acc-orange,.tg-acc-cream,.tg-acc-gold").forEach(function(e){
      e.style.removeProperty("background");e.style.removeProperty("border-color");e.style.removeProperty("color");
    });
    /* 2. the kicker chip follows the account palette */
    document.querySelectorAll(".tg-plan-kicker,.tg-day-chip,.tg-daytag").forEach(function(e){
      e.style.setProperty("background",p.chip,"important");
      e.style.setProperty("border-color",p.chipBorder,"important");
      e.style.setProperty("color",p.chipFg,"important");
    });
    /* 3. the primary button is visible: it was white on white */
    document.querySelectorAll(".tg-btn-primary").forEach(function(b){
      b.style.setProperty("background",p.bg,"important");
      b.style.setProperty("border-color",p.chipBorder,"important");
      b.style.setProperty("color",p.fg,"important");
      b.style.setProperty("font-weight","700","important");
    });
    /* 4. a button with no visible label and no icon is dead - hide it */
    document.querySelectorAll(".tg-btn-row a,.tg-btn-row button").forEach(function(b){
      if(b.getAttribute("data-dead")==="1")return;
      var t=(b.textContent||"").trim();
      var cs=getComputedStyle(b);
      if(!t&&!(b.querySelector("svg,img"))){b.setAttribute("data-dead","1");b.style.setProperty("display","none","important");}
    });
  }
  run();
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);
  [400,1200,2500,4000].forEach(function(t){setTimeout(run,t);});
})();
