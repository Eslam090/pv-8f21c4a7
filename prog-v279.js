/* prog-v279: chip labels keep whole words at 360 */
(function(){
  function once(){
    document.querySelectorAll('[class*="chip"],[class*="pill"],[class*="filter"] button,[class*="seg"] > *').forEach(function(e){
      e.style.setProperty('overflow-wrap','normal','important');
      e.style.setProperty('word-break','normal','important');
      e.style.setProperty('hyphens','none','important');
      e.style.setProperty('white-space','nowrap','important');
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",once);else once();
  setTimeout(once,900);setTimeout(once,2200);
})();
