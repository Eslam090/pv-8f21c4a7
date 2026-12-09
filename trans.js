/* Page transition: one giant torn-paper overlay sweeps right to left (GSAP), page swaps while covered, overlay exits left. */
(function(){
if(window.__trans)return;window.__trans=1;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches||matchMedia('(max-width:640px)').matches;
if(reduce)return;
var KEY='pt-go';
function jag(side){var p=[],n=26,i;for(i=0;i<=n;i++){p.push((side+ (Math.random()*5-2.5)).toFixed(1)+'% '+(i*100/n).toFixed(1)+'%')}return p}
var el=document.createElement('div');el.id='ripped-paper-transition';el.setAttribute('aria-hidden','true');
/* layered paper: lime under, orange, cream, black on top. Each layer has its own torn left edge */
var L=[['#FF5A1F',0],['#FF7A47',3],['#212426',6],['#111',9]];
el.innerHTML=L.map(function(l,i){var pts=['100% 0'].concat(jag(l[1]+4).map(function(s){return s}),['100% 100%']);
return '<i style="background:'+l[0]+';clip-path:polygon('+pts.join(',')+')"></i>'}).join('')+'<b class="ttxt">د. إسلام راشد</b>';
var css=document.createElement('style');
css.textContent='#ripped-paper-transition{position:fixed;top:0;bottom:0;left:0;width:130vw;z-index:99999;pointer-events:none;visibility:hidden;transform:translateX(100%);direction:ltr}#ripped-paper-transition i{position:absolute;inset:0}#ripped-paper-transition .ttxt{position:absolute;left:55%;top:50%;transform:translate(-50%,-50%) rotate(-4deg);font:400 clamp(2.4rem,7vw,6rem) Lalezar,Cairo,sans-serif;color:#C8FF2E;white-space:nowrap}';
document.head.appendChild(css);document.body.appendChild(el);
var busy=false;
function G(){return window.gsap}
function loadGsap(cb){if(G())return cb();var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';s.onload=cb;s.onerror=function(){cb()};document.head.appendChild(s)}
loadGsap(function(){});
function cover(done){var g=G();if(!g||reduce){done();return}
el.style.visibility='visible';g.set(el,{xPercent:100});
g.to(el,{xPercent:0,duration:.3,ease:'power2.inOut',onComplete:done})}
function reveal(){var g=G();if(!g){el.style.visibility='hidden';return}
g.set(el,{xPercent:0});el.style.visibility='visible';
g.to(el,{xPercent:-110,duration:.3,ease:'power2.inOut',onComplete:function(){g.set(el,{xPercent:100});el.style.visibility='hidden';busy=false}})}
/* arriving from another page: start covered, then reveal */
if(sessionStorage.getItem(KEY)){sessionStorage.removeItem(KEY);el.style.visibility='visible';el.style.transform='translateX(0)';
var t0=Date.now();(function w(){if(G()||Date.now()-t0>1500){reveal()}else setTimeout(w,40)})()}
window.addEventListener('pageshow',function(e){if(e.persisted){el.style.visibility='hidden';busy=false}});
document.addEventListener('click',function(e){
if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
var u;try{u=new URL(a.href,location.href)}catch(x){return}
if(u.origin!==location.origin)return;
var same=u.pathname===location.pathname;
if(same&&!u.hash)return;
if(busy)return;
if(!same&&!/\.html?$|\/$/.test(u.pathname))return;
e.preventDefault();busy=true;
if(same){var t=document.querySelector(u.hash);if(!t){busy=false;return}
cover(function(){var y=t.getBoundingClientRect().top+scrollY-0;document.documentElement.style.scrollBehavior='auto';scrollTo(0,y);history.replaceState(null,'',u.hash);document.documentElement.style.scrollBehavior='';reveal()})}
else{cover(function(){sessionStorage.setItem(KEY,'1');location.href=u.href})
setTimeout(function(){if(busy&&!sessionStorage.getItem(KEY)&&!G()){location.href=u.href}},50)}
});
})();
