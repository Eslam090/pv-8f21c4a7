/* day-fix-v310: primary button = deep accent fill with white label, readable either way */
(function(){
  function run(){
    var female=window.TRAINEE_GENDER==="female";
    var bg=female?"#B85F80":"#2E7D5B";
    var bd=female?"#A44F70":"#256A4C";
    document.querySelectorAll(".tg-btn-primary").forEach(function(b){
      b.style.setProperty("background",bg,"important");
      b.style.setProperty("border-color",bd,"important");
      b.style.setProperty("color","#FFFFFF","important");
      b.style.setProperty("-webkit-text-fill-color","#FFFFFF","important");
      b.querySelectorAll("*").forEach(function(c){
        c.style.setProperty("color","#FFFFFF","important");
        c.style.setProperty("-webkit-text-fill-color","#FFFFFF","important");
      });
    });
  }
  run();
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);
  [400,1200,2500,4000].forEach(function(t){setTimeout(run,t);});
})();
