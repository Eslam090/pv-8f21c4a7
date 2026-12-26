/* mint-rebuild-v217: rebuild male pages like source previews, real data kept */
(function(){
function male(){return document.documentElement.classList.contains('gender-male')||window.TRAINEE_GENDER==='male';}
var TITLES={'gold-home.html':['','مستمر .. وأنت قدها'],'plan4.html':['التمرين','جاهز تتمرن اليوم؟ .. مستمر وأنت قدها'],'diet.html':['الأكل',''],'progress4.html':['تقدمي','تابع تطورك شهر بشهر'],'account.html':['حسابي','بياناتك .. وإعداداتك في مكان واحد']};
function txt(id){var e=document.getElementById(id);return e?e.textContent.trim():'';}
function num(s){var n=parseFloat(String(s||'').replace(/[^0-9.]/g,''));return isNaN(n)?null:n;}
function run(){
 if(!male()||document.querySelector('.mint-src-head'))return;
 var page=(location.pathname.split('/').pop()||'gold-home.html');
 var head=document.querySelector('.tg-header');if(!head)return;
 head.classList.add('mint-src-head');head.style.cssText+='display:flex!important;flex-direction:row!important;align-items:flex-start!important;justify-content:space-between!important';var br=document.querySelector('.tg-brand');if(br)br.style.setProperty('display','none','important');
 var logo=document.createElement('img');logo.className='mint-src-logo';logo.src='logo-salute.svg?v=mint214';logo.alt='Dr Fit';
 var title=document.createElement('div');title.className='mint-src-title';title.style.cssText='flex:1 1 auto;text-align:center;min-width:0';
 var t=(TITLES[page]||['','']);
 title.innerHTML='<h1></h1><p></p>';
 title.querySelector('p').textContent=t[1];
 head.insertBefore(logo,head.firstChild);head.insertBefore(title,head.children[1]);
 var pname0=txt('pname');var old=head.querySelector('.tg-header-text');if(old){old.style.setProperty('display','none','important');}
 function syncTitle(){title.querySelector('h1').textContent=(page==='gold-home.html'?((document.getElementById('pname')?document.getElementById('pname').textContent.trim():'')||pname0||'إزيك'):t[0]);}
 syncTitle();setInterval(syncTitle,800);
 document.querySelectorAll('.tg-kcal-ring,.tg-glass-btn').forEach(function(e){e.style.setProperty('background','#eef7f2','important');e.style.setProperty('color','#234034','important');});document.querySelectorAll('.tg-macro-unit,.tg-pill,.tg-tab.on').forEach(function(e){e.style.setProperty('background','linear-gradient(180deg,#c2f2df,#a9e8d2)','important');e.style.setProperty('color','#234034','important');});var main=document.getElementById('appMain');if(!main)return;
 if(page==='gold-home.html'){
  var cal=document.createElement('section');cal.className='mint-card';cal.setAttribute('aria-label','سعرات النهارده');
  cal.innerHTML='<h2>سعرات النهارده</h2><div class="mint-cal-grid"><div><span>الهدف</span><b data-k="goal">—</b></div><div><span>اتسجل</span><b data-k="logged">—</b></div><div><span>المتبقي</span><b data-k="left">—</b></div></div><div class="mint-bar"><i></i></div><p data-k="pct" style="text-align:center;margin:0"></p>';
  main.insertBefore(cal,main.firstChild);
  function syncCal(){var goal=num(txt('mKcal')),logged=num(txt('kcalNow'));
   cal.querySelector('[data-k=goal]').textContent=goal==null?'—':goal.toLocaleString('en-US');
   cal.querySelector('[data-k=logged]').textContent=logged==null?'—':logged.toLocaleString('en-US');
   cal.querySelector('[data-k=left]').textContent=(goal==null||logged==null)?'—':Math.max(0,goal-logged).toLocaleString('en-US');
   var pct=(goal&&logged!=null)?Math.min(100,Math.round(logged/goal*100)):0;
   cal.querySelector('.mint-bar i').style.width=pct+'%';
   cal.querySelector('[data-k=pct]').textContent=pct?('%'+pct+' من هدفك'):'';
  }
  syncCal();setInterval(syncCal,800);
  var wo=document.getElementById('workoutCard');
  if(wo){main.insertBefore(wo,cal.nextSibling);
   if(!wo.querySelector('.mint-wo-img')){var im=document.createElement('img');im.className='mint-wo-img';im.src='assets/icons-char/char-flex.svg';im.alt='';im.style.cssText='width:118px;height:170px;object-fit:contain;float:left';wo.insertBefore(im,wo.firstChild);}
  }
  var pair=document.createElement('div');pair.className='mint-pair';
  var weight=document.querySelector('.ts-weight'),water=document.getElementById('waterCard');
  if(weight&&water){main.insertBefore(pair,wo?wo.nextSibling:cal.nextSibling);pair.appendChild(weight);pair.appendChild(water);}
  var meals=document.querySelector('.tg-ref-nutrition');
  if(meals)main.insertBefore(meals,pair.nextSibling);
 }
 if(page==='plan4.html'){
  var days=document.querySelector('.tg-days-card'),hero=document.getElementById('planHero');
  if(days&&hero)main.insertBefore(days,hero);
 }
 if(page==='progress4.html'){
  var photos=document.querySelector('.mint-body-photos');
  var hero2=document.getElementById('heroCard');
  if(photos&&hero2&&hero2.parentNode)hero2.parentNode.insertBefore(photos,hero2.nextSibling);
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var n=0,iv=setInterval(function(){n++;if(male()){run();if(document.querySelector('.mint-src-head'))clearInterval(iv);}if(n>40)clearInterval(iv);},500);
})();
