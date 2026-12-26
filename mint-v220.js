(function(){function male(){return document.documentElement.classList.contains('gender-male')||window.TRAINEE_GENDER==='male';}
function run(){if(!male())return;var page=location.pathname.split('/').pop();
 if(page==='plan4.html'&&!document.querySelector('.mint-day-chips')){var days=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];var today=(new Date().getDay()+1)%7;var wrap=document.querySelector('.tg-wrap');var chips=document.createElement('div');chips.className='mint-day-chips';days.forEach(function(d,i){var s=document.createElement('span');s.textContent=d;if(i===today)s.className='on';chips.appendChild(s);});if(wrap)wrap.insertBefore(chips,wrap.children[1]||wrap.firstChild);}
 if(page==='progress4.html'){document.querySelectorAll('.tg-tabpanel').forEach(function(p){p.style.display='block';p.removeAttribute('hidden');});}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var n=0,iv=setInterval(function(){n++;run();if(n>40)clearInterval(iv);},500);})();
