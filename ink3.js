(function(){const colors=['#D9391F','#8FBF4A','#17120D'];function paint(){
 if(document.documentElement.classList.contains('ct')||document.documentElement.dataset.pft==='dark')return;
 let st=document.getElementById('ink3css');if(!st){st=document.createElement('style');st.id='ink3css';document.head.appendChild(st)}st.textContent=`
 body .btn:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body .cta:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body .hm2-ctas a:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body .tb:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body .tb.on:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body .b:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body button:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body a.b:not(#mbl *):not(#tch *):not(#dsk *):not(header *){background:linear-gradient(180deg,#FFFDF6,#F5EAD0)!important;color:#17120D!important;-webkit-text-fill-color:#17120D!important;border:3px solid #17120D!important;border-radius:12px!important;box-shadow:0 5px 0 #17120D,inset 0 2px 0 #ffffffcc!important;text-shadow:none!important}
 body .btn:active:not(#dsk *),body button:active:not(#dsk *){transform:translateY(4px)!important;box-shadow:0 1px 0 #17120D!important}
 body .tb.on:not(#dsk *){background:linear-gradient(180deg,#E8503A,#C42F1B)!important;color:#FFF7E6!important;-webkit-text-fill-color:#FFF7E6!important}
 body .pot h2,body .bub{background:#D9391F!important;color:#FFF7E6!important;-webkit-text-fill-color:#FFF7E6!important;border:3px solid #17120D!important;box-shadow:4px 5px 0 #17120D!important}
 body button:disabled{opacity:1;color:#17120D!important;-webkit-text-fill-color:#17120D!important;filter:saturate(.5)}
 `;
 const boxes=[...document.querySelectorAll('.po,.c,.mg,.qk,.wk,.pot,.tbp,.ac,.mb,.ckc,.mcd,.mc,.np,.box,.card,.plan,.cz-card,.kpi>div')].filter(e=>e.getBoundingClientRect().width>20&&!(e.closest&&e.closest('#mbl,#tch,#dsk,header'))&&!(e.closest&&e.closest('a.sig,.pvi')));
 boxes.forEach((e)=>{if(!e.style.getPropertyValue('background'))return;e.style.setProperty('background','#FFFDF6','important');e.style.setProperty('color','#17120D','important')});
}let timer;const ob=new MutationObserver(ms=>{if(ms.some(m=>m.target.nodeName!=='STYLE'&&m.target.id!=='ink3css')){clearTimeout(timer);timer=setTimeout(paint,100)}});ob.observe(document.body,{childList:true,subtree:true});paint()
 /* --- readable-ink pass: text always contrasts with the surface it sits on --- */
 const INK='#17120D', PAPER='#FFF8E8';
 function _p(c){const m=(c||'').match(/[\d.]+/g);return m&&m.length>=3?m.slice(0,3).map(Number):null}
 function _lum(c){const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])}
 function _bg(el){let e=el;while(e&&e!==document.documentElement){const cs=getComputedStyle(e);
   const p=(cs.backgroundColor||'').match(/[\d.]+/g);
   if(p&&p.length>=3&&(p.length<4||parseFloat(p[3])>.6))return {c:p.slice(0,3).map(Number),stop:e};
   e=e.parentElement}
   const p=((getComputedStyle(document.body).backgroundColor)||'').match(/[\d.]+/g);
   return {c:p&&p.length>=3?p.slice(0,3).map(Number):[255,255,255],stop:document.body};}
 function _ratio(a,b){const L1=_lum(a),L2=_lum(b);return (Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05)}
 function _imgBehind(e,stop){
   const r=e.getBoundingClientRect(); if(r.width<2||r.height<2)return false;
   let a=e.parentElement,d=0;
   while(a&&a!==stop&&d<4){
     for(const im of a.querySelectorAll('img,picture,video,canvas')){
       const q=im.getBoundingClientRect(); if(q.width<40)continue;
       const ix=Math.max(0,Math.min(r.right,q.right)-Math.max(r.left,q.left));
       const iy=Math.max(0,Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top));
       if(ix*iy>0.4*r.width*r.height)return true;
     }
     a=a.parentElement;d++;
   }
   return false;
 }
 function tokens(){
   if(document.getElementById('rd4tokens')||document.documentElement.dataset.pft==='dark')return;
   const st=document.createElement('style');st.id='rd4tokens';
   st.textContent='';
   document.head.appendChild(st);
   document.querySelectorAll('.psub,#pfn4 h2.t,.pfx2 .sub,#plans .plan.hot h3,#plans .plan.hot li,#plans .plan.hot .pfm,#plans .plan.vip .pfm,section#calc #calc-res .cph span,section#calc #calc-res .mg.mgf,section#calc #calc-res .mg.mgf *').forEach(function(e){e.setAttribute('data-ink4','1');e.style.setProperty('color','#17120D','important');e.style.setProperty('-webkit-text-fill-color','#17120D','important');e.style.setProperty('text-shadow','none','important')});
 }
 function ink(){
   tokens();
   document.querySelectorAll('a.sig').forEach(a=>{a.style.setProperty('background','transparent','important');a.style.setProperty('box-shadow','none','important')});
   const els=document.querySelectorAll('body *');
   for(const e of els){
     if(e.closest('#mbl,#tch,#dsk,a.sig,.pvi,.pvh,[data-ink4]'))continue;
     let own=false;for(const n of e.childNodes){if(n.nodeType===3&&n.textContent.trim()){own=true;break}}
     if(!own)continue;
     const cs=getComputedStyle(e);
     if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)<.25)continue;
     const bg=_bg(e);if(!bg)continue;
     const b=bg.c;
     if(_imgBehind(e,bg.stop))continue;
     const cur=_p(cs.color);if(!cur)continue;
     if(_ratio(cur,b)>=4.2)continue;
     const want=_lum(b)>(document.documentElement.dataset.pft==='dark'?.2:.42)?INK:PAPER;
     e.style.setProperty('color',want,'important');
     e.style.setProperty('-webkit-text-fill-color',want,'important');
   }
 }
 let _t;const _run=()=>{clearTimeout(_t);_t=setTimeout(ink,240)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',_run);else _run();
 new MutationObserver(ms=>{if(ms.some(m=>m.target.nodeName!=='STYLE'))_run()}).observe(document.documentElement,{childList:true,subtree:true});
 addEventListener('load',_run);setTimeout(_run,1200);setTimeout(_run,3000);
})();
