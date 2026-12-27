/* her-char-v305: on a female account every character in a header tile is hers.
   The gold male art ships in the male bundles under char-yellow*.svg / .v243-dr. */
(function(){
  var HER="assets/female/avatar-female.png?v=her2";
  function her(){
    if(window.TRAINEE_GENDER!=="female")return;
    document.querySelectorAll('img[src*="char-yellow"],img[src*="char-male"],.v243-dr img,.mint-src-char img').forEach(function(im){
      if(im.getAttribute("data-her")==="1")return;
      im.setAttribute("data-her","1");
      im.src=HER;
      im.classList.add("is-female-pose");
    });
    document.querySelectorAll("img.mint-src-logo").forEach(function(i){i.style.setProperty("display","none","important")});
  }
  her();
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",her);
  [200,600,1200,2000,3200,5000].forEach(function(t){setTimeout(her,t);});
  try{new MutationObserver(function(){her();}).observe(document.body,{childList:true,subtree:true});}catch(e){}
})();
