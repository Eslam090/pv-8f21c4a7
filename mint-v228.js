/* v228 */
(function(){function run(){if(!document.documentElement.classList.contains('gender-male'))return;
if(/diet/.test(location.pathname)&&!document.querySelector('.mint-food-head')){var h=document.createElement('h2');h.className='mint-food-head';h.textContent='الأكل';var w=document.querySelector('.tg-wrap,main');if(w)w.insertBefore(h,w.children[1]||null)}
document.querySelectorAll('.tg-kcal-ring').forEach(function(r){if(!r.textContent.trim())r.textContent='—'});
document.querySelectorAll('.tg-photo-grid>*').forEach(function(p,i){if(!p.querySelector('.mint-photo-label')){var s=document.createElement('span');s.className='mint-photo-label';s.textContent=i%2?'خلف':'أمام';p.prepend(s)}});
}
new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',run);run();})();
