/* v233 weight/water compact source cards */
(function(){
function male(){return document.documentElement.classList.contains('gender-male')||window.TRAINEE_GENDER==='male';}
var SCALE='<svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true"><defs><linearGradient id="v233sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9ccca"/><stop offset="1" stop-color="#9ea3a0"/></linearGradient></defs><rect x="6" y="8" width="60" height="56" rx="12" fill="url(#v233sc)"/><rect x="6" y="8" width="60" height="56" rx="12" fill="none" stroke="#8b918d" stroke-width="1.5"/><circle cx="36" cy="27" r="13" fill="#f4f5f4" stroke="#7d8380" stroke-width="2"/><path d="M36 27 L42 19" stroke="#333" stroke-width="2.4" stroke-linecap="round"/><circle cx="36" cy="27" r="2.2" fill="#333"/><path d="M27 20l2 2M36 15v3M45 20l-2 2" stroke="#7d8380" stroke-width="1.8" stroke-linecap="round"/></svg>';
var BOTTLE='<svg width="42" height="86" viewBox="0 0 42 86" aria-hidden="true"><defs><linearGradient id="v233bt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef2f1"/><stop offset=".45" stop-color="#cfd8d5"/><stop offset="1" stop-color="#e8edeb"/></linearGradient></defs><rect x="15" y="2" width="12" height="8" rx="2" fill="#2b2f2d"/><path d="M16 10h10v6c5 3 8 7 8 13v48a7 7 0 0 1-7 7H15a7 7 0 0 1-7-7V29c0-6 3-10 8-13z" fill="url(#v233bt)" stroke="#b9c2bf" stroke-width="1.5"/><path d="M14 34v42" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></svg>';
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
  water.innerHTML='<div class="v233-txt"><span class="v233-title">الميه</span><span class="v233-big" id="v233WaterBig">0/8</span><span class="v233-drops" id="v233Drops">'+('<i></i>'.repeat(8))+'</span></div><span class="v233-ico">'+BOTTLE+'</span>';
  water.appendChild(keep);
  if(btns){btns.classList.add('v233-btns');pair.appendChild(btns);}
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
 var drops=document.querySelectorAll('#v233Drops i');
 drops.forEach(function(d,i){d.classList.toggle('on',i<filled);});
}
document.addEventListener('DOMContentLoaded',build);build();
var n=0,iv=setInterval(function(){build();if(++n>120)clearInterval(iv);},500);
})();
