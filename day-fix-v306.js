/* day-fix-v306: no dead buttons, and on a female account the day chip and the
   orange/gold accents are rose, never cream-yellow */
(function(){
  function rose(){
    if(window.TRAINEE_GENDER!=="female")return;
    var st=document.getElementById("day306");if(st)return;
    st=document.createElement("style");st.id="day306";
    st.textContent=
      '.tg-acc-orange,.tg-acc-cream,.tg-acc-gold{background:#F9CBD8!important;border-color:#E7A9BE!important;color:#8E3A55!important}'+
      '.tg-acc-orange *, .tg-acc-cream *{color:#8E3A55!important;fill:#8E3A55!important}'+
      '.tg-day-chip,.tg-daytag,.tg-day-pill{background:#F9CBD8!important;border-color:#E7A9BE!important;color:#8E3A55!important}';
    document.head.appendChild(st);
    document.querySelectorAll(".tg-acc-orange,.tg-acc-cream,.tg-day-chip,.tg-daytag,.tg-day-pill").forEach(function(e){
      e.style.setProperty("background","#F9CBD8","important");
      e.style.setProperty("border-color","#E7A9BE","important");
      e.style.setProperty("color","#8E3A55","important");
    });
  }
  function noDead(){
    document.querySelectorAll("button,a.tg-btn,.tg-daybar a,.tg-daybar button").forEach(function(b){
      if(b.getAttribute("data-nolabel")==="1")return;
      var t=(b.textContent||"").trim();
      var hasIcon=b.querySelector("svg,img")||b.getAttribute("aria-label");
      if(!t&&!hasIcon){b.setAttribute("data-nolabel","1");b.style.setProperty("display","none","important");}
    });
  }
  function run(){noDead();rose();}
  run();
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);
  [400,1200,2500,4000].forEach(function(t){setTimeout(run,t);});
})();
