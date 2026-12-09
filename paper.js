(function(){
const SEL=window.PAPER_SEL||'.mn .bx:not(.pp):not(.c-wk), .mn .wc, .pl .c';
let n=0,obs=null;
const pend=new Set();let raf=0;
function paper(c){
 if(!c||c.nodeType!==1||c.classList.contains('pshed'))return;
 const cs=getComputedStyle(c);
 if(cs.clipPath&&cs.clipPath!=='none')return;
 if(cs.position==='static')c.style.position='relative';
 const f=document.createElement('i'),b=document.createElement('i');
 f.className='psf';b.className='psb';
 f.style.backgroundColor=cs.backgroundColor;
 f.style.backgroundImage=cs.backgroundImage;
 f.style.backgroundSize=cs.backgroundSize;
 f.style.border=cs.border||('3px solid '+cs.color);
 f.style.borderRadius=cs.borderRadius;
 f.style.boxShadow=cs.boxShadow;
 b.style.transform='rotate('+((n++%2)?-1.1:1.1)+'deg)';
 if(c.classList.contains('wc'))b.style.background='#FFFDF6';
 if(c.classList.contains('k'))b.style.background='#EFE3C2';
 c.prepend(b);c.prepend(f);
 c.classList.add('pshed');
}
function queue(r){
 if(!r||r.nodeType!==1)return;
 if(r.matches&&r.matches(SEL))pend.add(r);
 if(r.querySelectorAll)r.querySelectorAll(SEL).forEach(x=>pend.add(x));
 if(!raf)raf=requestAnimationFrame(flush);
}
function flush(){
 raf=0;if(!pend.size)return;
 const list=[...pend];pend.clear();
 if(obs)obs.disconnect();
 try{for(const c of list){if(c.isConnected)paper(c)}}finally{
  if(obs)obs.observe(document.body,{childList:true,subtree:true});
 }
}
function boot(){
 queue(document.documentElement);
 obs=new MutationObserver(ms=>{for(const m of ms)for(const a of m.addedNodes)queue(a)});
 obs.observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
