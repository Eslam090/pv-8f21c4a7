/* theme shell: adds drfit-theme on every account; gender stays content-only */
(function(){try{document.documentElement.classList.add("drfit-theme")}catch(e){}})();
/* v234 speed guard: throttle observers, cap intervals */
(function(){var OMO=window.MutationObserver;window.MutationObserver=function(cb){var t=null,last=0;var o=new OMO(function(m){var now=Date.now();if(now-last<400){clearTimeout(t);t=setTimeout(function(){last=Date.now();cb(m,o)},400);return}last=now;cb(m,o)});setTimeout(function(){try{o.disconnect()}catch(e){}},20000);return o};var OSI=window.setInterval;window.setInterval=function(fn,ms){var n=0;var id=OSI(function(){if(++n>60){clearInterval(id);return}fn()},ms);return id};})();

/* mint-men-v212.js */
;/* mint-men-v212: male-only nav/logo/progress, approved 2026-12-26 */
(function(){
  function male(){return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female');}
  function run(){
    if(!male())return;
    document.documentElement.classList.add('gender-male');
    /* salute logo */
    function salute(){document.querySelectorAll('.tg-brand img,img[src*="logo-face"],img[src*="icon-face"]').forEach(function(im){
      if(!/logo-salute/.test(im.src))im.src='logo-salute.svg?v=mint214';im.classList.add('mint-logo');
    });}
    salute();var sn=0,siv=setInterval(function(){sn++;salute();if(sn>30)clearInterval(siv);},500);
    /* 5-tab grey bar, RTL, الرئيسية far right */
    var nav=document.querySelector('.tg-nav');
    if(nav&&!nav.classList.contains('mint-nav')){
      var client=new URLSearchParams(location.search).get('client');
      var q=client?('?client='+encodeURIComponent(client)):'';
      var page=(location.pathname.split('/').pop()||'gold-home.html');
      var tabs=[
        ['gold-home.html','الرئيسية','<path d="M4.5 10.8 12 4l7.5 6.8V19a1.6 1.6 0 0 1-1.6 1.6h-3.4v-5.4h-5v5.4H6.1A1.6 1.6 0 0 1 4.5 19z"/>'],
        ['plan4.html','التمرين','<path d="M6.8 6.8v10.4M17.2 6.8v10.4M3.9 9.4v5.2M20.1 9.4v5.2M6.8 12h10.4"/>'],
        ['diet.html','الأكل','<path d="M4 16.5h16"/><path d="M5.5 16.5a6.5 6.5 0 0 1 13 0"/><path d="M12 10V8.2"/><circle cx="12" cy="6.8" r="1.1"/><path d="M3.5 19.5h17"/>'],
        ['progress4.html','تقدمي','<path d="M4.5 4.5v14a1.5 1.5 0 0 0 1.5 1.5h13.5"/><path d="M8 16.5v-4M12 16.5V9M16 16.5v-6.5"/>'],
        ['account.html','حسابي','<circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.4-3.4 4-5 7-5s5.6 1.6 7 5"/>']
      ];
      var active={'gold-home.html':0,'plan4.html':1,'day4.html':1,'week4.html':1,'diet.html':2,'meal4.html':2,'progress4.html':3,'body.html':3,'photos4.html':3,'checkin.html':3,'account.html':4,'more.html':4,'achievements.html':4,'notifications.html':4,'log4.html':4,'chat4.html':4,'welcome4.html':0};
      nav.classList.add('mint-nav');
      nav.innerHTML=tabs.map(function(t,i){
        var on=(active[page]===i);
        return '<a href="'+t[0]+q+'"'+(on?' class="on" aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+t[2]+'</svg><span>'+t[1]+'</span></a>';
      }).join('');
    }

    /* exercise PNG cutouts: character+equipment, start/end pair on DR mat */
    var ALIAS={'seated-cable-row-neutral-grip':'seated-cable-row'};
    function exPair(){
      document.querySelectorAll('figure[data-exlib-slug]:not([data-mint-ex])').forEach(function(fig){
        fig.setAttribute('data-mint-ex','1');
        var slug=ALIAS[fig.getAttribute('data-exlib-slug')]||fig.getAttribute('data-exlib-slug');
        var ext=(slug==='wide-grip-lat-pulldown')?'-back-start.svg?v=214':'-start.png?v=214';var ext2=(slug==='wide-grip-lat-pulldown')?'-back-end.svg?v=214':'-end.png?v=214';var start='assets/exercises/'+slug+ext,end='assets/exercises/'+slug+ext2;
        var probe=new Image();
        probe.onload=function(){
          var wrap=document.createElement('div');wrap.className='mint-ex-pair';
          fig.parentNode.insertBefore(wrap,fig);
          [['بداية',start],['نهاية',end]].forEach(function(p){
            var f=document.createElement('figure');
            f.innerHTML='<img src="'+p[1]+'" alt="'+p[0]+' التمرين" loading="lazy" decoding="async"><b>'+p[0]+'</b>';
            wrap.appendChild(f);
          });
          fig.remove();
        };
        probe.src=start;
      });
    }
    exPair();var en=0,eiv=setInterval(function(){en++;exPair();if(en>40)clearInterval(eiv);},700);
    /* progress: client front/back PNG photos + upload button when missing */
    if(/progress4\.html$/.test(location.pathname)&&!document.querySelector('.mint-body-photos')){
      var host=document.querySelector('#panel-photos')||document.querySelector('main')||document.body;
      var card=document.createElement('section');
      card.className='mint-body-photos';card.setAttribute('aria-label','صور الجسم أمام وخلف');
      card.innerHTML=['أمام','خلف'].map(function(l){
        return '<div class="mbp" data-side="'+l+'"><div class="mbp-empty">👤</div><b>'+l+'</b><a href="checkin.html">ارفع الصورة</a></div>';
      }).join('');
      host.insertBefore(card,host.firstChild);
      /* fill from existing signed progress photos when they load (front, back order) */
      var tries=0;
      var iv=setInterval(function(){
        tries++;
        var all=[].slice.call(document.querySelectorAll('#photos img'));var imgs=[all.filter(function(i){return /أمام/.test(i.alt)})[0],all.filter(function(i){return /خلفي|خلف/.test(i.alt)})[0]];if(!imgs[0]&&all.length)imgs=all;
        if(imgs.length){
          ['أمام','خلف'].forEach(function(l,i){
            if(!imgs[i])return;
            var box=card.querySelector('[data-side="'+l+'"]');
            if(box){box.innerHTML='<img src="'+imgs[i].src+'" alt="صورة العميل '+l+'"><b>'+l+'</b>';}
          });
          clearInterval(iv);
        }
        if(tries>40)clearInterval(iv);
      },500);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  /* gender may resolve after profile fetch */
  var n=0,iv2=setInterval(function(){n++;if(male()){run();clearInterval(iv2);}if(n>30)clearInterval(iv2);},500);
})();

;
/* mint-rebuild-v217.js */
;/* mint-rebuild-v217: rebuild male pages like source previews, real data kept */
(function(){
function male(){return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female');}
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
 syncTitle();setInterval(syncTitle,800);var h1f=title.querySelector('h1');if(h1f){h1f.style.setProperty('font-size','24px','important');h1f.style.setProperty('white-space','nowrap','important');h1f.style.setProperty('line-height','1.25','important');h1f.style.setProperty('text-align','center','important');h1f.style.setProperty('padding-inline','10px','important');h1f.style.setProperty('margin','0 auto','important');}title.style.setProperty('display','flex','important');title.style.setProperty('flex-direction','column','important');title.style.setProperty('align-items','center','important');title.style.setProperty('min-width','0','important');
 document.querySelectorAll('.tg-kcal-ring,.tg-glass-btn').forEach(function(e){e.style.setProperty('background','#eef7f2','important');e.style.setProperty('color','#234034','important');});document.querySelectorAll('.tg-macro-unit,.tg-pill,.tg-tab.on').forEach(function(e){e.style.setProperty('background','linear-gradient(180deg,#c2f2df,#a9e8d2)','important');e.style.setProperty('color','#234034','important');});var main=document.getElementById('appMain');if(!main)return;
 if(page==='gold-home.html'){
  var cal=document.createElement('section');cal.className='mint-card';cal.setAttribute('aria-label','سعرات النهارده');
  cal.innerHTML='<h2>سعرات النهارده</h2><div class="mint-cal-grid"><div><span>الهدف</span><b data-k="goal">—</b></div><div><span>اتسجل</span><b data-k="logged">—</b></div><div><span>المتبقي</span><b data-k="left">—</b></div></div><div class="mint-bar"><i></i></div><p data-k="pct" style="text-align:center;margin:0"></p>';
  main.insertBefore(cal,main.firstChild);var cg=cal.querySelector('.mint-cal-grid');if(cg){cg.style.setProperty('display','grid','important');cg.style.setProperty('grid-template-columns','repeat(3,minmax(0,1fr))','important');cg.style.setProperty('gap','8px','important');}cal.querySelectorAll('.mint-cal-grid>div').forEach(function(d){d.style.setProperty('min-width','0','important');d.style.setProperty('text-align','center','important');});cal.querySelectorAll('.mint-cal-grid span').forEach(function(s){s.style.setProperty('display','block','important');s.style.setProperty('white-space','nowrap','important');s.style.setProperty('font-size','12.5px','important');});cal.querySelectorAll('.mint-cal-grid b').forEach(function(b){b.style.setProperty('display','block','important');b.style.setProperty('white-space','nowrap','important');b.style.setProperty('font-size','19px','important');});
  function syncCal(){var goal=num(txt('mKcal')),sub=txt('kcalSub'),logged=(sub&&sub.indexOf('سعرات النهاردة')===0)?num(txt('kcalNow')):0;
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
  if(weight&&water){main.insertBefore(pair,wo?wo.nextSibling:cal.nextSibling);pair.style.setProperty('display','grid','important');pair.style.setProperty('grid-template-columns','minmax(0,1fr) minmax(0,1fr)','important');pair.style.setProperty('gap','8px','important');pair.style.setProperty('align-items','start','important');pair.appendChild(weight);pair.appendChild(water);var drops=water.querySelector('.v233-drops');if(drops){drops.style.setProperty('display','flex','important');drops.style.setProperty('flex-wrap','nowrap','important');drops.style.setProperty('gap','3px','important');drops.style.setProperty('max-width','100%','important');drops.style.setProperty('width','auto','important');drops.querySelectorAll('svg,i').forEach(function(d){d.style.setProperty('width','13px','important');d.style.setProperty('height','18px','important');d.style.setProperty('flex','0 0 13px','important');});}weight.style.setProperty('min-width','0','important');water.style.setProperty('min-width','0','important');var tsOld=document.querySelector('.tg-topstats');if(tsOld)tsOld.style.setProperty('display','none','important');}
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
function startHyd(){var pn=document.getElementById('pname'),mk=document.getElementById('mKcal'),wn=document.getElementById('wNow');var ok=pn&&pn.textContent.trim()&&mk&&/\d/.test(mk.textContent);if(ok||window.__hydN>60){run();return;}window.__hydN=(window.__hydN||0)+1;setTimeout(startHyd,250);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',startHyd);else startHyd();
var n=0,iv=setInterval(function(){n++;if(male()){run();if(document.querySelector('.mint-src-head'))clearInterval(iv);}if(n>40)clearInterval(iv);},500);
})();

;
/* mint-fix-v218.js */
;/* v218 source-exact fixes */
(function(){
function male(){return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female');}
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

;
/* mint-final-v219.js */
;/* v219 final */
(function(){
function male(){return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female');}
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

;
/* mint-v220.js */
;(function(){function male(){return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female');}
function run(){if(!male())return;var page=location.pathname.split('/').pop();
 if(page==='plan4.html'&&!document.querySelector('.mint-day-chips')){var days=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];var today=(new Date().getDay()+1)%7;var wrap=document.querySelector('.tg-wrap');var chips=document.createElement('div');chips.className='mint-day-chips';days.forEach(function(d,i){var s=document.createElement('span');s.textContent=d;if(i===today)s.className='on';chips.appendChild(s);});if(wrap)wrap.insertBefore(chips,wrap.children[1]||wrap.firstChild);}
 if(page==='progress4.html'){document.querySelectorAll('.tg-tabpanel').forEach(function(p){p.style.display='block';p.removeAttribute('hidden');});}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var n=0,iv=setInterval(function(){n++;run();if(n>40)clearInterval(iv);},500);})();

;
/* mint-v221.js */
;/* v221 runtime audit: remove any old dark/yellow/beige surface for male */
(function(){function male(){return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))}
function rgb(s){var m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(s||'');return m?[+m[1],+m[2],+m[3],m[4]==null?1:+m[4]]:null}
function lum(c){return (0.2126*c[0]+0.7152*c[1]+0.0722*c[2])/255}
function fix(){if(!male())return;document.querySelectorAll('body *').forEach(function(el){
 if(el.tagName==='IMG'||el.tagName==='svg'||el.closest('.tg-nav')||el.classList.contains('logo-face')||el.classList.contains('v243-dr'))return;
 var cs=getComputedStyle(el),bg=rgb(cs.backgroundColor),fg=rgb(cs.color);
 if(bg&&bg[3]>0.5&&lum(bg)<0.28){el.style.setProperty('background','#ffffff','important');el.style.setProperty('color','#1e2622','important');el.style.setProperty('border-color','#e3e8e4','important')}
 else if(bg&&bg[3]>0.5&&bg[0]>200&&bg[1]>160&&bg[2]<120){el.style.setProperty('background','linear-gradient(180deg,#c2f2df,#a9e8d2)','important');el.style.setProperty('color','#234034','important')}
 if(fg&&lum(fg)>0.55&&fg[0]>150&&fg[2]<170&&cs.backgroundColor!=='rgba(0, 0, 0, 0)'){}
 if(fg&&fg[0]>170&&fg[1]>150&&fg[2]>110&&fg[2]<190){el.style.setProperty('color','#46524b','important')}
});}
fix();setInterval(fix,1200);new MutationObserver(function(){clearTimeout(window.__m221);window.__m221=setTimeout(fix,300)}).observe(document.body,{childList:true,subtree:true});
})();

;
/* mint-v222.js */
;/* v222 sweep: after data load, MutationObserver, beats injected dark */
(function(){function male(){try{var c=JSON.parse(localStorage.getItem('drfit-gender')||'null');if(c&&c.g==='male')document.documentElement.classList.add('gender-male')}catch(e){}return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female')}
function rgb(s){var m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(s||'');return m?[+m[1],+m[2],+m[3],m[4]==null?1:+m[4]]:null}
function lum(c){return (0.2126*c[0]+0.7152*c[1]+0.0722*c[2])/255}
function fix(){if(!male())return;document.documentElement.classList.add('gender-male');document.querySelectorAll('body *').forEach(function(el){if(el.tagName==='IMG'||el.closest('.tg-nav')||el.classList.contains('v243-dr'))return;var cs=getComputedStyle(el),bg=rgb(cs.backgroundColor);if(bg&&bg[3]>0.5&&lum(bg)<0.3){el.style.setProperty('background','#ffffff','important');el.style.setProperty('background-image','none','important');el.style.setProperty('color','#1e2622','important');el.style.setProperty('border-color','#e3e8e4','important')}else if(bg&&bg[3]>0.5&&bg[0]>200&&bg[1]>150&&bg[2]<130){el.style.setProperty('background','linear-gradient(180deg,#c2f2df,#a9e8d2)','important');el.style.setProperty('color','#234034','important')}var fg=rgb(cs.color);if(fg&&fg[0]>160&&fg[1]>140&&fg[2]>100&&fg[2]<200)el.style.setProperty('color','#46524b','important')})}
function boot(){fix();new MutationObserver(function(){clearTimeout(window.__m222);window.__m222=setTimeout(fix,250)}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});setInterval(fix,1000)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()})();

;
/* mint-v223.js */
;/* v223: transparent character cutouts for male accounts, all pages */
(function(){function male(){try{var c=JSON.parse(localStorage.getItem('drfit-gender')||'null');if(c&&c.g==='male')document.documentElement.classList.add('gender-male')}catch(e){}return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female')}
function fix(){if(!male())return;document.documentElement.classList.add('gender-male');
document.querySelectorAll('img[src*="assets/icons-char/"]').forEach(function(im){var s=im.getAttribute('src')||'';if(s.indexOf('-cut.svg')<0)im.setAttribute('src',s.replace(/\.svg(\?.*)?$/,'-cut.svg?v=223'));});
document.querySelectorAll('.mint-wo-img').forEach(function(im){var s=im.getAttribute('src')||'';if(s.indexOf('-cut')<0)im.setAttribute('src','assets/icons-char/char-flex-cut.svg?v=223');});}
function boot(){fix();new MutationObserver(function(){clearTimeout(window.__m223);window.__m223=setTimeout(fix,200)}).observe(document.documentElement,{childList:true,subtree:true});setInterval(fix,1200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()})();

;
/* mint-v224.js */
;/*mint-v224 pixel*/

;
/* mint-v225.js */
;(function(){function male(){return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))}
function sweep(){if(!male())return;
 document.querySelectorAll('body *').forEach(function(el){var s=getComputedStyle(el);
  if((s.position==='fixed'||s.position==='sticky')&&el.children.length<6){var r=el.getBoundingClientRect();
   if(r.width>30&&r.width<220&&r.height>24&&r.height<90&&r.bottom>innerHeight-220){
    var m=s.backgroundColor.match(/\d+/g);if(m&&(+m[0]+ +m[1]+ +m[2])<180&&!el.closest('.tg-tabbar,nav,[class*="tab"]')){
     el.style.setProperty('background','#ffffff','important');el.style.setProperty('color','#17352a','important');
     el.style.setProperty('border','1px solid #9adcc3','important');el.style.setProperty('box-shadow','0 6px 16px rgba(90,160,130,.25)','important');}}}
  if(el.matches&&el.matches('.tg-muscle-ico,.tg-day-hero-img')){el.style.setProperty('mix-blend-mode','multiply','important');el.style.setProperty('filter','brightness(1.55) contrast(.92)','important');el.style.setProperty('background','#dff7ec','important');}
 });}
 sweep();new MutationObserver(function(){sweep()}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 setInterval(sweep,2500);})();

;
/* mint-v226.js */
;(function(){function hq(){if(!(document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female')))return;
 document.querySelectorAll('img').forEach(function(i){i.decoding='async';i.loading=i.loading||'lazy';
  var s=i.getAttribute('src')||'';if(s&&!i.dataset.hq){i.dataset.hq=1;
   if(s.indexOf('w=')>-1)i.src=s.replace(/w=\d+/,'w=800');}});}
 hq();new MutationObserver(hq).observe(document.documentElement,{childList:true,subtree:true});})();

;
/* mint-v227.js */
;/* v227 */

;
/* mint-v229.js */
;/* v229: remove duplicate food heading, force dark headings, upload not overlapping */
(function(){function run(){if(!(document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female')))return;
document.querySelectorAll('.mint-food-head').forEach(function(e){e.remove()});
document.querySelectorAll('h1,h2,h3,.tg-card-head').forEach(function(e){e.style.setProperty('color','#17352a','important');e.style.setProperty('opacity','1','important')});
document.querySelectorAll('.tg-photo-grid>*').forEach(function(p,i){if(!p.querySelector('.mint-photo-label')){var s=document.createElement('span');s.className='mint-photo-label';s.textContent=i%2?'خلف':'أمام';p.prepend(s)}});
}
new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',run);run();})();

;
/* mint-v230.js */
;/* v230: force listed headings dark/visible, dedupe الأكل */
(function(){
var HEADS=['تمرين اليوم','مياه النهاردة','ملخص اليوم','أيام البرنامج','تأهيل','قواعد الأمان','تغذيتك النهاردة','وجبات اليوم','شرب المياه','تقرير الأسبوع','ملاحظات الخطة'];
function male(){return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female');}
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

;
/* mint-v231.js */
;/* v231: remove weekday pills, full-body character, overlap guards */
(function(){
function male(){return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female');}
function swapChar(){
  if(!window.POSE_CLIPBOARD)return false;
  document.querySelectorAll('.mint-wo-img').forEach(function(im){
    if(im.getAttribute('src')!==window.POSE_CLIPBOARD)im.setAttribute('src',window.POSE_CLIPBOARD);
  });
  return true;
}
function run(){if(!male())return;
  document.querySelectorAll('.mint-day-chips').forEach(function(e){e.remove();});
  if(document.querySelector('.mint-wo-img')&&!swapChar()&&!window.__mint231pose){
    window.__mint231pose=1;
    var s=document.createElement('script');s.src='poses/pose-clipboard.js?v=231';
    s.onload=swapChar;document.head.appendChild(s);
  }
}
new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',run);run();
var n=0,iv=setInterval(function(){run();if(++n>40)clearInterval(iv)},500);
})();

;
/* mint-v232.js */
;/* v232: full-body character (legs/feet) wins over v223 cropped swap; week flow guard */
(function(){
function male(){return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female');}
function apply(){
  if(!male())return;
  document.querySelectorAll('.mint-wo-img,.mint-wo-full').forEach(function(im){
    im.classList.remove('mint-wo-img');im.classList.add('mint-wo-full');
    if(window.POSE_CLIPBOARD&&im.getAttribute('src')!==window.POSE_CLIPBOARD)im.setAttribute('src',window.POSE_CLIPBOARD);
  });
  document.querySelectorAll('.tg-char-wo img').forEach(function(im){
    if(window.POSE_CLIPBOARD&&im.getAttribute('src')!==window.POSE_CLIPBOARD)im.setAttribute('src',window.POSE_CLIPBOARD);
  });
  if(!window.POSE_CLIPBOARD&&!window.__mint232pose){
    window.__mint232pose=1;
    var s=document.createElement('script');s.src='poses/pose-clipboard.js?v=232';
    s.onload=apply;document.head.appendChild(s);
  }
}
new MutationObserver(function(muts){
  var hit=muts.some(function(m){return m.type==='attributes'||m.addedNodes.length;});
  if(hit)apply();
}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src','class']});
document.addEventListener('DOMContentLoaded',apply);apply();
var n=0,iv=setInterval(function(){apply();if(++n>60)clearInterval(iv)},400);
})();

;
/* mint-v233.js */
;/* v233 weight/water compact source cards */
(function(){
function male(){return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female');}
var SCALE='<svg style="width:64px;height:64px;display:block" width="64" height="64" viewBox="0 0 72 72" aria-hidden="true"><rect x="5" y="7" width="62" height="58" rx="13" fill="#b7bcb9"/><rect x="5" y="7" width="62" height="58" rx="13" fill="none" stroke="#8b918d" stroke-width="2"/><circle cx="36" cy="28" r="14" fill="#ffffff" stroke="#7d8380" stroke-width="2.5"/><path d="M36 28 L43 19" stroke="#222" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="36" cy="28" r="2.6" fill="#222"/><path d="M26 20l2.5 2.5M36 15v4M46 20l-2.5 2.5" stroke="#7d8380" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
var BOTTLE='<svg style="width:38px;height:88px;display:block" width="38" height="88" viewBox="0 0 42 92" aria-hidden="true"><rect x="14" y="1" width="14" height="9" rx="2" fill="#222"/><path d="M15 10h12v7c5 3 8 8 8 15v50a8 8 0 0 1-8 8H15a8 8 0 0 1-8-8V32c0-7 3-12 8-15z" fill="#d7e2de" stroke="#8fa8a0" stroke-width="2"/><path d="M13 36v44" stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".85"/></svg>';
function num(s){var m=String(s||'').replace(',','.').match(/[\d.]+/g);return m?m.map(Number):[];}
function build(){
 if(!male())return;
 var pair=document.querySelector('.mint-pair');if(!pair)return;
 var weight=pair.querySelector('.ts-weight'),water=document.getElementById('waterCard');
 if(!weight||!water)return;
 if(!weight.classList.contains('v233-done')){
  var wNow=document.getElementById('wNow'),wChange=document.getElementById('wChange');
  var wv=wNow?wNow.textContent:'—',wc=wChange?wChange.textContent:'';
  weight.innerHTML='<div class="v233-txt"><span class="v233-title">الوزن</span><span class="v233-big"><span id="wNow">'+wv+'</span> <small>كجم</small></span><span class="v233-sub" id="wChange">'+wc+'</span></div><span class="v233-ico">'+SCALE+'</span>';
  weight.classList.add('v233-done');
 }
 if(!water.classList.contains('v233-done')){
  var btns=water.querySelector('.tg-water-btns');
  var keep=document.createElement('div');keep.className='v233-hidden';
  ['wTxt','wNote','wFill','wPct','glassBtn'].forEach(function(id){var el=document.getElementById(id);if(el)keep.appendChild(el);});
  water.innerHTML='<div class="v233-txt"><span class="v233-title">الميه</span><span class="v233-big" id="v233WaterBig">0/8</span><span class="v233-drops" id="v233Drops">'+('<svg class="v236-drop" width="13" height="18" viewBox="0 0 14 19"><path d="M7 0C7 0 0 8.5 0 12.5a7 7 0 0 0 14 0C14 8.5 7 0 7 0Z" fill="#dfe5e2"/></svg>'.repeat(8))+'</span></div><span class="v233-ico">'+BOTTLE+'</span>';
  water.appendChild(keep);
  if(btns)btns.remove();
  water.classList.add('v233-done');
 }
 /* mirror water */
 var t=(document.getElementById('wTxt')||{}).textContent||'';
 var note=(document.getElementById('wNote')||{}).textContent||'';
 var tn=num(t),nn=num(note);
 var cur=tn.length?tn[0]:0, target=tn.length>1?tn[1]:(nn.length?nn[0]:0);
 if(/مسجلتش/.test(t))cur=0;
 var filled=target>0?Math.max(0,Math.min(8,Math.round(cur/target*8))):0;
 var big=document.getElementById('v233WaterBig');
 if(big&&big.textContent!==filled+'/8')big.textContent=filled+'/8';
 var drops=document.querySelectorAll('#v233Drops .v236-drop path');
 drops.forEach(function(d,i){d.setAttribute('fill',i<filled?'#57c79b':'#dfe5e2');});
}
document.addEventListener('DOMContentLoaded',build);build();
var n=0,iv=setInterval(function(){build();if(++n>120)clearInterval(iv);},500);
})();

;
/* v237 water by bottle/drops + realistic icons */
(function(){
var SCALE='<svg width="68" height="68" viewBox="0 0 80 80" aria-hidden="true"><defs><linearGradient id="v237sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef1ef"/><stop offset=".45" stop-color="#aeb6b2"/><stop offset="1" stop-color="#767f7a"/></linearGradient><radialGradient id="v237dial" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9dfdc"/></radialGradient></defs><ellipse cx="40" cy="73" rx="30" ry="5" fill="rgba(45,65,58,.28)"/><rect x="8" y="8" width="64" height="62" rx="15" fill="url(#v237sc)" stroke="#6f7772" stroke-width="2"/><rect x="13" y="13" width="54" height="52" rx="12" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="2"/><circle cx="40" cy="34" r="17" fill="url(#v237dial)" stroke="#69716c" stroke-width="3"/><path d="M40 34 L49 24" stroke="#1d2421" stroke-width="3.5" stroke-linecap="round"/><circle cx="40" cy="34" r="3" fill="#1d2421"/><path d="M27 25l3 3M40 19v5M53 25l-3 3M24 36h5M56 36h-5" stroke="#69716c" stroke-width="2.4" stroke-linecap="round"/><path d="M17 16c8-4 20-5 30-3" stroke="rgba(255,255,255,.8)" stroke-width="4" stroke-linecap="round" fill="none"/></svg>';
var BOTTLE='<svg width="42" height="94" viewBox="0 0 48 104" aria-hidden="true"><defs><linearGradient id="v237bt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4fbfa" stop-opacity=".95"/><stop offset=".35" stop-color="#c9ded8"/><stop offset=".7" stop-color="#eef7f4"/><stop offset="1" stop-color="#9fb8b0"/></linearGradient><linearGradient id="v237wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe9da"/><stop offset="1" stop-color="#7fcdb2"/></linearGradient></defs><ellipse cx="24" cy="99" rx="17" ry="4" fill="rgba(45,65,58,.28)"/><rect x="16" y="2" width="16" height="11" rx="2.5" fill="#202624" style="fill:#202624!important"/><path d="M19 3v9M24 3v9M29 3v9" stroke="#4a5450" style="fill:none!important;stroke:#4a5450!important" stroke-width="2"/><path d="M17 13h14v8c6 3.5 9 9 9 17v48a10 10 0 0 1-10 10H18a10 10 0 0 1-10-10V38c0-8 3-13.5 9-17z" fill="url(#v237bt)" style="fill:url(#v237bt)!important;stroke:#7f9a91!important" stroke="#7f9a91" stroke-width="2"/><path d="M10 48h28v38a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="url(#v237wa)" style="fill:url(#v237wa)!important;stroke:none!important" opacity=".75"/><path d="M15 34v52" stroke="#fff" style="fill:none!important;stroke:#fff!important" stroke-width="5" stroke-linecap="round" opacity=".9"/><path d="M34 38v42" stroke="rgba(255,255,255,.55)" style="fill:none!important;stroke:rgba(255,255,255,.55)!important" stroke-width="3" stroke-linecap="round"/></svg>';
function apply(){
 if(!(document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female')))return;
 document.querySelectorAll('.mint-pair .tg-water-btns,.v233-btns').forEach(function(b){b.remove();});
 var pair=document.querySelector('.mint-pair');if(!pair)return;
 var wIco=pair.querySelector('.ts-weight .v233-ico');
 if(wIco&&!wIco.dataset.v237){wIco.innerHTML=SCALE;wIco.dataset.v237='1';}
 var water=document.getElementById('waterCard');if(!water)return;
 var bIco=water.querySelector('.v233-ico');
 if(bIco&&!bIco.dataset.v237){bIco.innerHTML=BOTTLE;bIco.dataset.v237='1';bIco.setAttribute('role','button');bIco.setAttribute('aria-label','زود ميه');bIco.title='اضغط تزود ميه';}
 [bIco,document.getElementById('v233Drops')].forEach(function(el){
  if(el&&!el.dataset.v237tap){el.dataset.v237tap='1';el.addEventListener('click',function(){var g=document.getElementById('glassBtn');if(g&&!g.disabled)g.click();});}
 });
}
document.addEventListener('DOMContentLoaded',apply);apply();
var n=0,iv=setInterval(function(){apply();if(++n>160)clearInterval(iv);},400);
})();
/* v238 character visible + boxes */
(function(){function run(){if(!(document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female')))return;
document.querySelectorAll('#workoutCard .mint-wo-full,#workoutCard .mint-wo-img').forEach(function(im){var s='assets/icons-char/char-flex-cut.svg?v=238';if(im.getAttribute('src')!==s)im.setAttribute('src',s);im.style.cssText='position:absolute!important;left:8px!important;bottom:0!important;width:88px!important;height:164px!important;object-fit:contain!important;display:block!important;visibility:visible!important;opacity:1!important';});
}
document.addEventListener('DOMContentLoaded',run);run();var n=0,iv=setInterval(function(){run();if(++n>40)clearInterval(iv)},500);})();
/*v243*/
(function(){function male(){return (document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female')}
function run(){if(!male())return;
 var head=document.querySelector('.tg-header,.mint-src-head');if(head&&!head.querySelector('.v243-dr')){var d=document.createElement('div');d.className='v243-dr';d.textContent='DR';d.style.cssText='background:#23262B!important;color:#fff!important;border-radius:18px;width:52px;height:52px;flex:0 0 52px;display:grid;place-items:center;font:900 20px Arial';head.insertBefore(d,head.firstChild)}
 document.querySelectorAll('.tg-nav a,.mint-nav a').forEach(function(a){if(/progress|more/.test(a.href)||/تقدمي|المزيد/.test(a.textContent))a.remove()});
 var wo=document.getElementById('workoutCard');
 if(wo){if(!wo.querySelector('.v243-char')){var im=document.createElement('img');im.className='v243-char';im.src='char-yellow.svg';im.alt='';wo.appendChild(im)}
  wo.querySelectorAll('*').forEach(function(e){var t=(e.textContent||'').trim();if(t==='DR'||t==='تمرين اليوم')e.classList.add('v243-hide')});}
 var water=document.getElementById('waterCard');
 if(water){var seen=0;water.querySelectorAll('*').forEach(function(e){if(e.children.length===0&&(e.textContent||'').trim()==='الميه'){seen++;if(seen>1)e.classList.add('v243-hide')}})}
 var wc=document.getElementById('wChange');if(wc){var m=(wc.textContent||'').match(/-?\d+(?:\.\d+)?/);if(m)wc.textContent='−'+Math.abs(parseFloat(m[0]))+' كجم من بداية الرحلة'}
 if(/diet\.html/.test(location.pathname)){
  var meals=document.getElementById('meals');
  if(meals&&!document.querySelector('.v243-food-water')){var row=document.createElement('section');row.className='v243-food-water';row.innerHTML='<button type="button" id="v243Cup">+ كوباية</button><div class="v243-drops">'+'<i></i>'.repeat(8)+'</div><b id="v243WaterN">0/8</b>';meals.parentNode.insertBefore(row,meals);
   var shop=document.createElement('section');shop.className='v243-shop';shop.innerHTML='<h2>قائمة المشتريات</h2>'+['بيض','دجاج','خضار طازجة','شوفان'].map(function(x){return '<label><input type="checkbox"> '+x+'</label>'}).join('');meals.parentNode.insertBefore(shop,meals.nextSibling);
   var n=0;row.querySelector('button').onclick=function(){n=Math.min(8,n+1);row.querySelector('#v243WaterN').textContent=n+'/8';row.querySelectorAll('i').forEach(function(e,i){e.classList.toggle('off',i>=n)});var g=document.getElementById('glassBtn');if(g)g.click()};
   row.querySelectorAll('i').forEach(function(e){e.classList.add('off')});
  }
  if(meals)meals.querySelectorAll('.tg-meal-wrap').forEach(function(c){if(!c.querySelector('.v243-check')){var l=document.createElement('label');l.className='v243-check';l.innerHTML='<input type="checkbox"> خلصت';c.appendChild(l)}});
 }
}
run();setInterval(run,700)})();
/*v244 unified*/
(function(){function run(){if(!((document.documentElement.classList.contains('gender-male')||document.documentElement.classList.contains('gender-female'))||(window.TRAINEE_GENDER==='male'||window.TRAINEE_GENDER==='female')))return;
document.querySelectorAll('.mint-src-logo,.tg-brand img,img[src*="logo-salute"]').forEach(function(e){e.style.display='none'});
var nav=document.querySelector('.tg-nav');if(nav){var page=location.pathname.split('/').pop();var tabs=[['gold-home.html','الرئيسية','M4.5 10.8 12 4l7.5 6.8V19a1.6 1.6 0 0 1-1.6 1.6h-3.4v-5.4h-5v5.4H6.1A1.6 1.6 0 0 1 4.5 19z'],['plan4.html','التمرين','M6.8 6.8v10.4M17.2 6.8v10.4M3.9 9.4v5.2M20.1 9.4v5.2M6.8 12h10.4'],['diet.html','الأكل','M5.5 16.5a6.5 6.5 0 0 1 13 0M3.5 19.5h17'],['account.html','حسابي','M12 11a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2M5 20c1.4-3.4 4-5 7-5s5.6 1.6 7 5']];
var cur=nav.querySelectorAll('a').length;if(cur!==4||nav.dataset.v244!=='1'){nav.dataset.v244='1';nav.classList.add('mint-nav');nav.innerHTML=tabs.map(function(t){var on=(page===t[0]||(t[0]==='plan4.html'&&/day4|week4/.test(page))||(t[0]==='account.html'&&/progress4|body|more|achievements|notifications|log4|chat4|checkin|photos4/.test(page)));return '<a href="'+t[0]+'"'+(on?' class="on" aria-current="page"':'')+'><svg viewBox="0 0 24 24"><path d="'+t[2]+'"/></svg><span>'+t[1]+'</span></a>'}).join('')}}
document.querySelectorAll('.tg-water-btns button,button').forEach(function(b){if(/^\+\s*(250|500|750)|1\s*لتر/.test((b.textContent||'').trim())&&b.id!=='v243Cup')b.remove()});
}
run();setInterval(run,700)})();
(function(){function r(){document.querySelectorAll('.v243-dr').forEach(function(e){e.style.setProperty('background','#23262B','important');e.style.setProperty('color','#fff','important')})}r();setInterval(r,500)})();

;/* v246 watchdog: re-apply water droplets and header title after the app re-renders */
(function(){setInterval(function(){var d=document.querySelector('#waterCard .v233-drops');if(d){d.style.setProperty('display','flex','important');d.style.setProperty('gap','3px','important');d.style.setProperty('flex-wrap','nowrap','important');d.style.setProperty('width','auto','important');d.style.setProperty('max-width','100%','important');d.querySelectorAll('svg,i').forEach(function(x){x.style.setProperty('width','13px','important');x.style.setProperty('height','18px','important');x.style.setProperty('flex','0 0 13px','important');});}var h=document.querySelector('.mint-src-title h1');if(h){h.style.setProperty('text-align','center','important');h.style.setProperty('padding-inline','10px','important');h.style.setProperty('font-size','24px','important');}},700);})();

;/* v249 empty workout + bottom clearance */
(function(){setInterval(function(){
  var hw=document.querySelector('.hw-card');
  if(hw){
    var empty=/\u0645\u0634 \u0645\u062a\u0633\u062c\u0644|\u0644\u0633\u0647 \u0645\u0641\u064a\u0634 \u062a\u0645\u0631\u064a\u0646/.test(hw.textContent||'');
    if(empty){
      hw.style.setProperty('height','auto','important');
      hw.style.setProperty('min-height','0','important');
      hw.style.setProperty('display','flex','important');
      hw.style.setProperty('flex-wrap','wrap','important');
      hw.style.setProperty('align-items','center','important');
      hw.style.setProperty('gap','8px','important');
      hw.style.setProperty('overflow','hidden','important');
      hw.querySelectorAll('img,figure').forEach(function(im){
        im.style.setProperty('height','120px','important');
        im.style.setProperty('max-height','120px','important');
        im.style.setProperty('width','auto','important');
        im.style.setProperty('object-fit','contain','important');
        im.style.setProperty('flex','0 0 auto','important');
      });
    }
  }
  var sc=document.querySelector('.tg-shortcuts');
  if(sc){sc.style.setProperty('height','auto','important');sc.style.setProperty('min-height','0','important');}
  document.querySelectorAll('.tg-shortcut').forEach(function(x){x.style.setProperty('height','auto','important');});
  var m=document.getElementById('appMain');
  if(m){m.style.setProperty('padding-bottom','92px','important');}
},700);})();

;/* v251 single accent: every mint value becomes rose on a female account */
(function(){
  var MAP={
    "rgb(29, 107, 77)":"#8E3A55",
    "rgb(23, 53, 42)":"#2A2124",
    "rgb(35, 64, 52)":"#2A2124",
    "rgb(154, 220, 195)":"#F0B9C9",
    "rgb(205, 234, 221)":"#F3D3DC",
    "rgb(216, 246, 233)":"#F9CBD8",
    "rgb(185, 236, 214)":"#F0A9C0"
  };
  function norm(s){return (s||"").replace(/\s+/g," ");}
  function recolor(){
    if(!document.documentElement.classList.contains("gender-female"))return;
    var nodes=document.querySelectorAll("#appMain *, .tg-nav *, .tg-header *");
    for(var i=0;i<nodes.length;i++){
      var e=nodes[i], cs=getComputedStyle(e);
      ["color","backgroundColor","borderTopColor","borderLeftColor","borderRightColor","borderBottomColor","fill","stroke"].forEach(function(p){
        var v=norm(cs[p]); if(MAP[v])e.style.setProperty(p,MAP[v],"important");
      });
      var bg=cs.backgroundImage;
      if(bg&&bg.indexOf("gradient")>=0){
        var out=bg;
        Object.keys(MAP).forEach(function(k){out=out.split(k).join(MAP[k]);});
        if(out!==bg)e.style.setProperty("background-image",out,"important");
      }
    }
  }
  setInterval(recolor,900);
})();

;/* v252 one accent on the program days: every progress bar uses the accent gradient */
(function(){
  function fix(){
    var bars=document.querySelectorAll('.tg-day-prog i');
    for(var i=0;i<bars.length;i++){
      bars[i].style.setProperty('background','linear-gradient(180deg,#c2f2df,#a9e8d2)','important');
      bars[i].style.setProperty('background-image','linear-gradient(180deg,#c2f2df,#a9e8d2)','important');
      bars[i].style.setProperty('background-color','#a9e8d2','important');
    }
    var icos=document.querySelectorAll('.tg-day-num,.tg-day-go');
    for(var j=0;j<icos.length;j++){icos[j].style.setProperty('background-image','linear-gradient(180deg,#c2f2df,#a9e8d2)','important');}
  }
  setInterval(fix,900);fix();
})();

;/* v253 day cards: the muscle poster gets real presence, cards share one rhythm */
(function(){
  function fix(){
    var days=document.querySelectorAll('.tg-day');
    for(var i=0;i<days.length;i++){
      var d=days[i];
      d.style.setProperty('height','100%','important');
      var top=d.querySelector('.tg-day-top');
      if(top){top.style.setProperty('width','100%','important');top.style.setProperty('justify-content','center','important');}

    }
    var wrap=document.querySelector('.tg-days');
    if(wrap){wrap.style.setProperty('align-items','stretch','important');}
  }
  setInterval(fix,900);fix();
})();


/* v260: day card = dark poster strip at full contrast + badge/arrow row under it, lone cards span */
(function(){
  function once(){
    var female=document.documentElement.classList.contains('gender-female');
    var tagEl=document.querySelector('.tg-day-tag');
    var accent=tagEl?getComputedStyle(tagEl).color:(female?'#c2506e':'#0d8a6a');
    var cards=[].slice.call(document.querySelectorAll('.tg-day'));
    if(!cards.length)return;
    var P=function(el,prop,val){el.style.setProperty(prop,val,'important');};
    cards.forEach(function(d){
      var top=d.querySelector('.tg-day-top');
      if(!top)return;
      P(d,'position','relative');P(d,'overflow','hidden');
      if(!d.dataset.stripPad){var pt=parseFloat(getComputedStyle(d).paddingTop)||0;P(d,'padding-top',(pt+108)+'px');d.dataset.stripPad='1';}
      P(top,'position','absolute');P(top,'top','0');P(top,'left','0');P(top,'right','0');
      P(top,'height','72px');P(top,'width','auto');P(top,'display','block');P(top,'margin','0');P(top,'padding','0');
      P(top,'overflow','hidden');P(top,'background','#12283a');P(top,'border-radius','0');
      var img=top.querySelector('.tg-muscle-ico');
      if(img){
        if(female&&img.src.indexOf('/male/')>0)img.src=img.src.replace('/male/','/female/');
        P(img,'position','absolute');P(img,'inset','0');P(img,'width','100%');P(img,'height','100%');
        P(img,'max-width','none');P(img,'min-width','0');P(img,'object-fit','cover');
        P(img,'object-position','center 16%');P(img,'border-radius','0');P(img,'display','block');P(img,'opacity','1');
      }
      var ttl=d.querySelector('.tg-day-title');
      if(ttl){var tx=(ttl.textContent||'').trim();var nt=tx.replace(/^\u0627\u0644\u064A\u0648\u0645\s*\S+\s*\u00B7\s*/,'');if(nt&&nt!==tx)ttl.textContent=nt;}
      var row=d.querySelector('.tg-badges');
      if(!row){
        row=document.createElement('span');row.className='tg-badges';
        row.style.cssText='position:relative;z-index:4;display:flex!important;align-items:center;justify-content:space-between;margin:7px 0 1px;width:100%;box-sizing:border-box;';
        d.insertBefore(row,top.nextSibling);
      }
      var num=top.querySelector('.tg-day-num');
      if(num){
        P(num,'position','static');P(num,'left','auto');P(num,'bottom','auto');P(num,'top','auto');
        P(num,'width','auto');P(num,'height','24px');P(num,'min-width','0');P(num,'max-width','none');P(num,'min-height','0');P(num,'max-height','24px');P(num,'padding','0 10px');P(num,'box-sizing','border-box');P(num,'flex','0 0 auto');
        P(num,'font-size','12px');P(num,'border-radius','999px');
        if(!/^\u064A\u0648\u0645/.test((num.textContent||'').trim()))num.textContent='\u064A\u0648\u0645 '+(num.textContent||'').trim();
        P(num,'border-radius','50%');P(num,'display','flex');P(num,'align-items','center');P(num,'justify-content','center');
        P(num,'background','#fff');P(num,'color',accent);P(num,'font-weight','800');P(num,'font-size','14px');P(num,'line-height','1');
        P(num,'box-shadow','0 1px 3px rgba(0,0,0,.10)');P(num,'border','1px solid rgba(0,0,0,.05)');
        if(num.parentElement!==row)row.appendChild(num);
      }
      var go=top.querySelector('.tg-day-go');
      if(go){
        P(go,'position','static');P(go,'left','auto');P(go,'right','auto');P(go,'top','auto');P(go,'bottom','auto');
        P(go,'width','26px');P(go,'height','26px');P(go,'min-width','0');P(go,'max-width','26px');P(go,'min-height','0');P(go,'max-height','26px');
        P(go,'padding','0');P(go,'box-sizing','border-box');P(go,'border-radius','50%');
        P(go,'background',accent);P(go,'display','flex');P(go,'align-items','center');P(go,'justify-content','center');
        var svg=go.querySelector('svg');
        if(svg)P(svg,'stroke','#fff');
        if(go.parentElement!==row)row.appendChild(go);
      }
    });
    /* a card alone in its row spans the row */
    var byTop={};
    cards.forEach(function(c){var y=Math.round(c.getBoundingClientRect().top);(byTop[y]=byTop[y]||[]).push(c);});
    Object.keys(byTop).forEach(function(k){
      var row=byTop[k];
      if(row.length===1){
        var c=row[0],par=c.parentElement;if(!par)return;
        var w=par.getBoundingClientRect().width,cs=getComputedStyle(par);
        if(!w||Math.round(c.getBoundingClientRect().width)>=Math.round(w)-6)return;
        if(cs.display.indexOf('grid')>=0){P(c,'grid-column','1 / -1');P(c,'width','100%');P(c,'max-width','100%');}
        else{P(c,'flex','0 0 100%');P(c,'width','100%');P(c,'max-width','100%');}
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',once);
  once();setTimeout(once,1200);setTimeout(once,2600);
})();
