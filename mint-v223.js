/* v223: transparent character cutouts for male accounts, all pages */
(function(){function male(){try{var c=JSON.parse(localStorage.getItem('drfit-gender')||'null');if(c&&c.g==='male')document.documentElement.classList.add('gender-male')}catch(e){}return document.documentElement.classList.contains('gender-male')||window.TRAINEE_GENDER==='male'}
function fix(){if(!male())return;document.documentElement.classList.add('gender-male');
document.querySelectorAll('img[src*="assets/icons-char/"]').forEach(function(im){var s=im.getAttribute('src')||'';if(s.indexOf('-cut.svg')<0)im.setAttribute('src',s.replace(/\.svg(\?.*)?$/,'-cut.svg?v=223'));});
document.querySelectorAll('.mint-wo-img').forEach(function(im){var s=im.getAttribute('src')||'';if(s.indexOf('-cut')<0)im.setAttribute('src','assets/icons-char/char-flex-cut.svg?v=223');});}
function boot(){fix();new MutationObserver(function(){clearTimeout(window.__m223);window.__m223=setTimeout(fix,200)}).observe(document.documentElement,{childList:true,subtree:true});setInterval(fix,1200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()})();
