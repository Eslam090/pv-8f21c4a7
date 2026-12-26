/* prog-v281: chips as a 3-up grid so long labels fit their pill */
(function(){
  var st=document.createElement('style');st.id='pg281';
  st.textContent='.tg-tabs{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important;width:100%!important}'+
  '.tg-tabs .tg-tab{width:auto!important;min-width:0!important;max-width:none!important;font-size:14px!important;white-space:nowrap!important;overflow-wrap:normal!important;word-break:normal!important;padding:10px 6px!important;text-align:center!important}';
  (document.head||document.documentElement).appendChild(st);
  function fit(){document.querySelectorAll('.tg-tabs .tg-tab').forEach(function(b){if(b.scrollWidth>b.clientWidth+1)b.style.fontSize='12.5px';});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fit);else fit();
  setTimeout(fit,800);setTimeout(fit,2000);
})();
