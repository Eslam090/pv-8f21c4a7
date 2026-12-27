/* prog-v278: the bell's aria-label was being painted under the icon; keep the icon only */
(function(){
  function once(){
    if(document.getElementById("prog-fix-style"))return;
    var s=document.createElement("style");
    s.id="prog-fix-style";
    s.textContent=".tg-bell::after,.tg-bell::before{content:none!important;display:none!important}";
    document.head.appendChild(s);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",once);else once();
})();
