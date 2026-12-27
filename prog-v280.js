/* prog-v280: .tg-tab chips keep whole words at 360 */
(function(){
  var st=document.createElement('style');st.id='pg280';
  st.textContent='.tg-tabs .tg-tab{overflow-wrap:normal!important;word-break:normal!important;hyphens:none!important;white-space:nowrap!important;font-size:14.5px!important;padding-left:4px!important;padding-right:4px!important;letter-spacing:0!important}';
  (document.head||document.documentElement).appendChild(st);
  function fit(){
    document.querySelectorAll('.tg-tabs .tg-tab').forEach(function(b){
      if(b.scrollWidth>b.clientWidth+1){ b.style.fontSize='13px'; }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fit);else fit();
  setTimeout(fit,800);setTimeout(fit,2000);
})();
