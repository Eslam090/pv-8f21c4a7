/* Feature flags + lightweight first-party visitors beacon.
   Flags hide unfinished pages WITHOUT deleting them: flip a flag to true to re-enable. */
window.FEATURES={visitors:true};
(function(){
 "use strict";
 /* 1) hide links to flagged-off pages */
 function hide(){
  var F=window.FEATURES,map={};
  var as=document.querySelectorAll('a[href]');
  for(var i=0;i<as.length;i++){var h=as[i].getAttribute('href')||'';
   for(var k in map){if(h.indexOf(k)>-1&&F[map[k]]===false){as[i].style.display='none'}}}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hide);else hide();
 var n=0,iv=setInterval(function(){hide();if(++n>25)clearInterval(iv)},400); // nav builders that clone links later get caught too

 /* 2) visitors beacon: anonymous, no personal data. vid = random id in localStorage, path + referrer host only. */
 function beacon(){
  try{
   if(!window.FEATURES.visitors||!window.SB||!SB.url)return;
   if(/coach/.test(location.pathname))return; // coach's own browsing is not a visitor stat
   var vid=null;
   try{vid=localStorage.getItem('pv_vid');if(!vid){vid=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('pv_vid',vid)}}catch(e){vid='na-'+Math.random().toString(36).slice(2)}
   var ref='';try{ref=document.referrer?new URL(document.referrer).hostname:''}catch(e){}
   fetch(SB.url+'/rest/v1/page_views',{method:'POST',keepalive:true,
    headers:{'apikey':SB.key,'Authorization':'Bearer '+SB.key,'Content-Type':'application/json','Prefer':'return=minimal'},
    body:JSON.stringify({vid:vid,path:location.pathname,referrer:ref||null})}).catch(function(){});
  }catch(e){}
 }
 /* 3) coach gold theme: trainee pages render in the coach black/gold theme only for the coach's own session */
 function applyCT(){
  var de=document.documentElement;if(de.classList.contains('ct'))return;de.classList.add('ct');
  /* coach-theme.css (الثيم الذهبي القديم) اتشال - بقى ورق المرجع */
  var bs=document.querySelectorAll('[style*="--btn-color"]');for(var i=0;i<bs.length;i++)bs[i].style.removeProperty('--btn-color');
  var xs=document.querySelectorAll('.po,.c,.mg,.qk,.wk,.pot,.tbp,.ac,.mb,.ckc,.mcd,.mc,.np,.box,.card,.plan,.cz-card,.kpi>div');
  for(var j=0;j<xs.length;j++){xs[j].style.removeProperty('background');xs[j].style.removeProperty('color');xs[j].style.removeProperty('border-bottom-color')}
 }
 function coachTheme(){
  try{
   if(!window.SB||!SB.url)return;
   if(/(\/|index\.html|coach\.html|coach-diet\.html)$/.test(location.pathname))return;
   var k=Object.keys(localStorage).filter(function(x){return /sb-.*-auth-token/.test(x)})[0];
   if(!k)return;
   var sess=JSON.parse(localStorage.getItem(k));
   if(!sess||!sess.access_token||!sess.user)return;
   fetch(SB.url+'/rest/v1/profiles?select=role&id=eq.'+sess.user.id,{headers:{'apikey':SB.key,'Authorization':'Bearer '+sess.access_token}})
    .then(function(r){return r.json()}).then(function(rows){if(rows&&rows[0]&&rows[0].role==='coach')applyCT()}).catch(function(){});
  }catch(e){}
 }
 function afterSB(){beacon();coachTheme()}
 if(window.SB)afterSB();
 else{var s=document.createElement('script');s.src='config.js';s.onload=afterSB;document.head.appendChild(s)}
})();
