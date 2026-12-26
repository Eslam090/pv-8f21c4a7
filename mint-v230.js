/* v230: force listed headings dark/visible, dedupe الأكل */
(function(){
var HEADS=['تمرين اليوم','مياه النهاردة','ملخص اليوم','أيام البرنامج','تأهيل','قواعد الأمان','تغذيتك النهاردة','وجبات اليوم','شرب المياه','تقرير الأسبوع','ملاحظات الخطة'];
function male(){return document.documentElement.classList.contains('gender-male')||window.TRAINEE_GENDER==='male';}
function fix(e){e.classList.add('mint-head-fixed');
 [['color','#17352a'],['-webkit-text-fill-color','#17352a'],['opacity','1'],['visibility','visible'],['background','none'],['text-shadow','none']]
 .forEach(function(p){try{e.style.setProperty(p[0],p[1],'important')}catch(_){}});
 if(getComputedStyle(e).display==='none')e.style.setProperty('display','block','important');
 var par=e.closest('.tg-card-head');if(par){par.style.setProperty('display','flex','important');par.style.setProperty('visibility','visible','important');par.style.setProperty('opacity','1','important');}}
function run(){if(!male())return;
 document.querySelectorAll('.mint-food-head').forEach(function(e){e.remove()});
 document.querySelectorAll('h1,h2,h3,h4,.tg-card-head,.dxwh').forEach(fix);
 document.querySelectorAll('div,span,b,strong,p,section,header').forEach(function(e){
   if(e.children.length===0&&HEADS.indexOf((e.textContent||'').trim())>-1)fix(e);});
 if(/plan4/.test(location.pathname)&&!document.querySelector('.mint-day-chips')){
   var days=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
   var today=(new Date().getDay()+1)%7, chips=document.createElement('div');chips.className='mint-day-chips';
   days.forEach(function(d,i){var s=document.createElement('span');s.textContent=d;if(i===today)s.className='on';chips.appendChild(s);});
   var head=document.querySelector('.mint-src-head')||document.querySelector('.tg-header');
   if(head&&head.parentNode)head.parentNode.insertBefore(chips,head.nextSibling);}
 /* duplicate الأكل heading: keep first visible */
 var seen=0;document.querySelectorAll('h1,h2,h3').forEach(function(e){
   if((e.textContent||'').trim()==='الأكل'){seen++;if(seen>1)e.remove();}});
}
new MutationObserver(function(){run()}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',run);run();
var n=0,iv=setInterval(function(){run();if(++n>40)clearInterval(iv)},500);
})();
