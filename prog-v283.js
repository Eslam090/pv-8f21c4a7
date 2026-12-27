/* prog-v283: on a female account the header character is hers, not the gold male one */
(function(){
  function her(){
    if(window.TRAINEE_GENDER!=="female")return;
    document.querySelectorAll(".v243-dr").forEach(function(w){
      var im=w.querySelector("img");
      if(im&&im.getAttribute("data-her")!=="1"){
        im.setAttribute("data-her","1");
        im.src="assets/female/avatar-female.png?v=her1";
        im.classList.add("is-female-pose");
      }
    });
    document.querySelectorAll("img.mint-src-logo").forEach(function(i){i.style.setProperty("display","none","important")});
  }
  her();
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",her);
  [300,900,1800,3000].forEach(function(t){setTimeout(her,t);});
})();
