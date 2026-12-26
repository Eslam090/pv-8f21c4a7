/* زرار «ثبّت التطبيق» جوا حساب المتدرب */
(function(){
let dp=null;
const std=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js?v=239').catch(()=>{}));
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e});
addEventListener('appinstalled',()=>{dp=null;document.querySelectorAll('#pwaBtn').forEach(b=>b.remove())});
const ICON='<svg viewBox="0 0 40 40"><rect x="9" y="4" width="22" height="32" rx="5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 12v13m-5-5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 31h8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
function add(sh){
  if(std()||sh.querySelector('#pwaBtn'))return;
  const h=sh.querySelector('h3');if(!h||h.textContent.trim()!=='المزيد')return;
  const b=document.createElement('button');b.type='button';b.id='pwaBtn';b.className='li';b.innerHTML=ICON+'ثبّت التطبيق على موبايلك';
  b.addEventListener('click',async()=>{
    if(dp){const p=dp;dp=null;p.prompt();try{await p.userChoice}catch(_){}return}
    const t=ios?'<div class="bno" style="line-height:1.9">على الآيفون: افتح الموقع من سفاري، دوس على زرار المشاركة، وبعدين اختار «إضافة إلى الشاشة الرئيسية».</div>':'<div class="bno" style="line-height:1.9">من قايمة المتصفح (⋮) اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</div>';
    sh.remove();if(typeof window.sheet==='function')window.sheet('ثبّت التطبيق',t);
  });
  h.insertAdjacentElement('afterend',b);
}
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList.contains('sh'))add(n)})}).observe(document.body,{childList:true});
})();
