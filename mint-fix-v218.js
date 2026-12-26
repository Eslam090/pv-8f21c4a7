/* v218 source-exact fixes */
(function(){
function male(){return document.documentElement.classList.contains('gender-male')||window.TRAINEE_GENDER==='male';}
function run(){
 if(!male())return;
 var page=(location.pathname.split('/').pop()||'gold-home.html');
 if(page==='gold-home.html'){
  var wo=document.getElementById('workoutCard');
  if(wo&&!wo.querySelector('.mint-start-pill')){
   var im=wo.querySelector('.mint-wo-img');
   if(!im){im=document.createElement('img');im.className='mint-wo-img';im.src='assets/icons-char/char-flex.svg';im.alt='';wo.insertBefore(im,wo.firstChild);}
   im.style.display='block';
   var a=document.createElement('a');a.className='mint-start-pill';a.href='plan4.html';a.innerHTML='ابدأ التمرين <span aria-hidden="true">▶</span>';
   wo.appendChild(a);
  }
  var water=document.getElementById('waterCard');
  if(water&&!water.querySelector('.mint-drops')){
   var h=document.createElement('p');h.className='mint-water-title';h.textContent='الميه';
   water.insertBefore(h,water.firstChild);
   var drops=document.createElement('div');drops.className='mint-drops';drops.setAttribute('aria-hidden','true');
   for(var i=0;i<8;i++){var d=document.createElement('i');drops.appendChild(d);}
   var info=water.querySelector('.tg-water-info');
   if(info)info.parentNode.insertBefore(drops,info.nextSibling);else water.appendChild(drops);
   function sync(){var p=document.getElementById('wPct');var n=p?parseFloat(p.textContent):NaN;var on=isNaN(n)?0:Math.round(Math.min(100,n)/100*8);
    drops.querySelectorAll('i').forEach(function(el,idx){el.classList.toggle('on',idx<on);});}
   sync();setInterval(sync,800);
  }
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var n=0,iv=setInterval(function(){n++;if(male())run();if(n>30)clearInterval(iv);},600);
})();
