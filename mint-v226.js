(function(){function hq(){if(!document.documentElement.classList.contains('gender-male'))return;
 document.querySelectorAll('img').forEach(function(i){i.decoding='async';i.loading=i.loading||'lazy';
  var s=i.getAttribute('src')||'';if(s&&!i.dataset.hq){i.dataset.hq=1;
   if(s.indexOf('w=')>-1)i.src=s.replace(/w=\d+/,'w=800');}});}
 hq();new MutationObserver(hq).observe(document.documentElement,{childList:true,subtree:true});})();
