/* privacy.js v4 — amounts revealed by default; eye button masks amounts only.
   Auto-injects the eye button on coach pages that lack one. Masking targets
   currency-marked text inside [data-pv-scan], explicit [data-pv] elements,
   and package price inputs — counters and dates stay readable. */
(function(){
 var EYE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.9"/></svg>';
 var EYEOFF='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5c1.7 0 3.2.5 4.5 1.2M22 12s-3.6 6.5-10 6.5c-1.7 0-3.2-.5-4.5-1.2"/><path d="M4 4l16 16"/></svg>';
 function paint(){var on=document.body.classList.contains('pv-show');
  document.querySelectorAll('.pv-eye').forEach(function(b){b.innerHTML=(on?EYEOFF:EYE)+'<span>المبالغ</span>';b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');b.title=on?'إخفاء المبالغ':'إظهار المبالغ';b.setAttribute('aria-label',b.title)})}
 function toggle(e){if(e){e.preventDefault();e.stopPropagation()}document.body.classList.toggle('pv-show');paint()}
 function isAmount(t){
  if(!/\d/.test(t))return false;
  if(/^\s*\d{4}-\d{2}-\d{2}/.test(t))return false;
  return /\d[\d,]*\s*(ج|جنيه|EGP)(\s|$|[.,،])/.test(t);
 }
 function scan(root){
  if(!root)return 0;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,out=[];
  while((n=w.nextNode())){
   var p=n.parentNode;if(!p||p.closest('script,style,.pv-eye,.pv-blur,button'))continue;
   if(isAmount(n.nodeValue||''))out.push(n);
  }
  out.forEach(function(n){var s=document.createElement('span');s.className='pv-blur';s.textContent=n.nodeValue;var par=n.parentNode;if(par)par.replaceChild(s,n)});
  return out.length;
 }
 function inject(){
  if(document.querySelector('.pv-eye,[data-pv-eye]'))return;
  var host=document.querySelector('.dt-head,.team-head,.fin-head,.cch-top')||
           (document.querySelector('main h1')||{}).parentElement||
           document.querySelector('main');
  if(!host)return;
  var b=document.createElement('button');
  b.type='button';b.className='pv-eye';b.setAttribute('data-pv-eye','1');
  host.appendChild(b);
 }
 function run(){
  if(!document.body)return;
  if(!document.body.dataset.pvInit){
   document.body.dataset.pvInit='1';
   document.body.classList.add('pv-show');
   document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-pv-eye]');if(b)toggle(e)});
  }
  inject();
  document.querySelectorAll('[data-pv]').forEach(function(el){el.classList.add('pv-blur')});
  document.querySelectorAll('[data-pv-scan]').forEach(function(el){scan(el)});
  document.querySelectorAll('[data-pv-scan] bdi,[data-pv-scan] .tgt b').forEach(function(el){if(/\d/.test(el.textContent))el.classList.add('pv-blur')});
  document.querySelectorAll('#kpi .kpi>b').forEach(function(el){if(/ج|\d[\d,]{2,}/.test(el.textContent)&&!/اشتراك|متدرب/.test(el.textContent))el.classList.add('pv-blur')});
  document.querySelectorAll('#pks .fin').forEach(function(el){el.classList.add('pv-blur')});
  document.querySelectorAll('#pks input[type="number"],#pks input[inputmode="numeric"],#pks input[inputmode="decimal"]').forEach(function(el){el.classList.add('pv-input')});
  paint();
 }
 window.PV=run;
 if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
 var tries=0,iv=setInterval(function(){run();if(++tries>20)clearInterval(iv)},700);
})();
