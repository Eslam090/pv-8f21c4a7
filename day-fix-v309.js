/* day-fix-v309: -webkit-text-fill-color was painting the primary button's label white on its fill */
(function(){
  function run(){
    var female=window.TRAINEE_GENDER==="female";
    var fg=female?"#4A1B2C":"#123A2C";
    document.querySelectorAll(".tg-btn-primary").forEach(function(b){
      b.style.setProperty("-webkit-text-fill-color",fg,"important");
      b.style.setProperty("color",fg,"important");
      b.querySelectorAll("*").forEach(function(c){
        c.style.setProperty("-webkit-text-fill-color",fg,"important");
        c.style.setProperty("color",fg,"important");
      });
    });
  }
  run();
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);
  [400,1200,2500,4000].forEach(function(t){setTimeout(run,t);});
})();
