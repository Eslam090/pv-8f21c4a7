/* coach-goals.js — projects, books and income sources for the dashboard.
   Source of truth: Notion «مركز إدارة الأهداف» + «الأهداف والمهام الحالية» (آخر تحديث 2026-12-17).
   نسبة الإنجاز بتتحسب من بيانات مسجلة بس؛ أي رقم مش مسجل بيظهر «لسه». */
(function(){
 var $=function(i){return document.getElementById(i)};
 function n(v){return Number(v||0).toLocaleString('en')}
 var IC={
  site:'<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M9 20h6M12 16.5V20"/>',
  cpt:'<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M10 8.5l5 3-5 3z"/><path d="M9 20h6"/>',
  books:'<path d="M4 5.5A1.5 1.5 0 015.5 4H11v16H5.5A1.5 1.5 0 014 18.5zM20 5.5A1.5 1.5 0 0018.5 4H13v16h5.5A1.5 1.5 0 0020 18.5z"/>',
  masters:'<path d="M3 9l9-4 9 4-9 4z"/><path d="M7 11.5V16c0 1.7 2.2 3 5 3s5-1.3 5-3v-4.5"/>',
  coach:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>'
 };
 var PROJ=[
  {id:'site',ic:'site',c:'#4C7DFF',name:'موقع Dr Fit',pct:null,
   note:'لايف على dr-eslam.de5.net · الباقي: تأكيد بصري من حساب متدرب وكوتش'},
  {id:'admin',ic:'cpt',c:'#33C7C7',name:'الإدارة الرياضية',pct:null,
   note:'١٠٠ ساعة · الباقي: مراجعة المحتوى والتصميم قبل النشر'},
  {id:'books',ic:'books',c:'#9B7BFF',name:'كتب أمازون',pct:25,
   note:'١ من ٤ جاهز · الباقي: قرار منصة النشر'},
  {id:'masters',ic:'masters',c:'#FF7FB0',name:'رسالة الماجستير',pct:null,
   note:'الخطوة الجاية: سؤال الكلية آخر ديسمبر ٢٠٢٦ عن موعد المناقشة'},
  {id:'coach',ic:'coach',c:'#12B76A',name:'كوتشنج أونلاين',pct:null,
   note:'هدف ١٠,٠٠٠/شهر · لسه مفيش مدفوعات مسجلة الشهر ده'}
 ];
 function projRow(p){
  var pct=(p.pct==null||isNaN(p.pct))?null:Math.max(0,Math.min(100,Math.round(p.pct)));
  var bar='<span class="p-bar"><i style="width:'+(pct==null?0:pct)+'%"></i></span>';
  var val=pct==null?'<div class="p-pct none">لسه</div>':'<div class="p-pct">'+pct+'%</div>';
  return '<div class="proj" style="--c:'+p.c+'"><div class="p-head"><b>'+p.name+'</b><span class="p-ic"><svg viewBox="0 0 24 24">'+IC[p.ic]+'</svg></span></div>'+val+bar+'<small class="p-note">'+p.note+'</small></div>';
 }
 var ADD='<a class="proj add" href="https://app.notion.com/p/420df1aedafa81fa9d7be6dfea5c1930" target="_blank" rel="noopener"><b>+</b>مشروع جديد<div style="font-size:7.5px;font-weight:500">يفتح مركز الأهداف في نوشن</div></a>';
 function render(rv,TG){
  var list=PROJ.map(function(p){
   if(p.id==='coach'&&rv&&TG){
    var q={};[].forEach.call((window.PAY||[]),function(x){var d=String(x.date||'').slice(0,7);if(d===new Date().toISOString().slice(0,7))q[x.cid]=1});
    var payers=Object.keys(q).length;
    return {id:p.id,ic:p.ic,c:p.c,name:p.name,pct:Math.round(rv/TG*100),
     note:'وصلت '+n(rv)+' من '+n(TG)+'/شهر · ناقص '+n(Math.max(0,TG-rv))};
   }
   return p;
  });
  if($('ovProjects'))$('ovProjects').innerHTML=list.map(projRow).join('')+ADD;
  if($('ovProj'))$('ovProj').textContent=n(list.length);
  if($('ovProjSub'))$('ovProjSub').textContent='من مركز الأهداف';
  if($('ovIncome')){
   var c=rv&&TG?Math.min(100,Math.round(rv/TG*100)):0;
   var rows=[
    {c:'#4C7DFF',t:'كوتشنج أونلاين',v:rv?n(rv)+' / '+n(TG):'لسه',w:rv?c:0},
    {c:'#33C7C7',t:'محاضرات وأكاديمية',v:'لسه',w:0},
    {c:'#9B7BFF',t:'كتب أمازون',v:'لسه',w:0}
   ];
   $('ovIncome').innerHTML=rows.map(function(r){
    return '<div class="inc" style="--c:'+r.c+'"><div class="inc-top"><span>'+r.t+'</span><em>'+r.v+'</em></div>'+
     '<span class="p-bar'+(r.w?'':' empty')+'"><i style="width:'+r.w+'%"></i></span></div>';
   }).join('');
  }
 }
 window.renderGoals=render;
 render(null,null);
 function boot(){ if(window.__goals){render(window.__goals.rv,window.__goals.TG);return true} return false }
 if(!boot()){var t=0,iv=setInterval(function(){t++;if(boot()||t>20)clearInterval(iv)},400)}
 document.addEventListener('DOMContentLoaded',boot);
})();
