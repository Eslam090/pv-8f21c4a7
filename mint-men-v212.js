/* mint-men-v212: male-only nav/logo/progress, approved 2026-12-26 */
(function(){
  function male(){return document.documentElement.classList.contains('gender-male')||window.TRAINEE_GENDER==='male';}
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
