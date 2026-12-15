/* v149 QA: EN direction + drawer keyboard/outside close */
(function(){var lang=document.querySelector('.ref-lang'),menu=document.querySelector('.ref-menu'),drawer=document.querySelector('.ref-drawer');
if(lang){lang.addEventListener('click',function(){var en=document.documentElement.lang==='en';document.documentElement.dir=en?'ltr':'rtl';});}
function close(){if(drawer&&drawer.classList.contains('open')){drawer.classList.remove('open');if(menu){menu.setAttribute('aria-expanded','false');menu.focus();}}}
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
document.addEventListener('click',function(e){if(drawer&&drawer.classList.contains('open')&&!drawer.contains(e.target)&&!(menu&&menu.contains(e.target)))close();});
var page=location.pathname.split('/').pop()||'index.html';document.querySelectorAll('.bottom-link').forEach(function(a){if((a.getAttribute('href')||'').split('?')[0]===page)a.setAttribute('aria-current','page');});
})();
