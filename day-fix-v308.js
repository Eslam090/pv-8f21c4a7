/* day-fix-v308: the primary button's label must read dark on its fill */
(function(){
  function run(){
    var female=window.TRAINEE_GENDER==="female";
    var fg=female?"#4A1B2C":"#123A2C";
    document.querySelectorAll(".tg-btn-primary").forEach(function(b){
      b.style.setProperty("color",fg,"important");
      b.querySelectorAll("*").forEach(function(c){c.style.setProperty("color",fg,"important");c.style.setProperty("fill",fg,"important");});
    });
  }
  run();
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);
  [400,1200,2500,4000].forEach(function(t){setTimeout(run,t);});
})();
