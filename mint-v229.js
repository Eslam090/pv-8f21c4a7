/* v229: remove duplicate food heading, force dark headings, upload not overlapping */
(function(){function run(){if(!document.documentElement.classList.contains('gender-male'))return;
document.querySelectorAll('.mint-food-head').forEach(function(e){e.remove()});
document.querySelectorAll('h1,h2,h3,.tg-card-head').forEach(function(e){e.style.setProperty('color','#17352a','important');e.style.setProperty('opacity','1','important')});
document.querySelectorAll('.tg-photo-grid>*').forEach(function(p,i){if(!p.querySelector('.mint-photo-label')){var s=document.createElement('span');s.className='mint-photo-label';s.textContent=i%2?'خلف':'أمام';p.prepend(s)}});
}
new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',run);run();})();
