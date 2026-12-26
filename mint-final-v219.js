/* v219 final */
(function(){
function male(){return document.documentElement.classList.contains('gender-male')||window.TRAINEE_GENDER==='male';}
function run(){
 if(!male())return;
 var page=(location.pathname.split('/').pop()||'');
 if(page==='plan4.html'&&!document.querySelector('.mint-day-chips')){
  var days=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
  var today=(new Date().getDay()+1)%7;
  var wrap=document.querySelector('.tg-wrap');var head=document.querySelector('.mint-src-head')||document.querySelector('.tg-header');
  var chips=document.createElement('div');chips.className='mint-day-chips';
  days.forEach(function(d,i){var s=document.createElement('span');s.textContent=d;if(i===today)s.className='on';chips.appendChild(s);});
  if(head&&head.parentNode)head.parentNode.insertBefore(chips,head.nextSibling);else if(wrap)wrap.insertBefore(chips,wrap.firstChild);
 }
 if(page==='progress4.html'){
  var cards=document.querySelectorAll('.mint-frontback>* , .tg-photo-card, [class*="frontback"]>*');
  var labels=['أمام','خلف'];
  cards.forEach(function(c,i){
   if(i>1||c.querySelector('.mint-photo-label'))return;
   var l=document.createElement('span');l.className='mint-photo-label';l.textContent=labels[i];
   var a=document.createElement('a');a.className='mint-upload-btn';a.href='checkin.html';a.textContent='ارفع الصورة';
   c.appendChild(l);c.appendChild(a);
  });
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var n=0,iv=setInterval(function(){n++;if(male())run();if(n>30)clearInterval(iv);},600);
})();
