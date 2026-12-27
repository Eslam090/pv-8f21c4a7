/* pair-v362 — one shared value/target pair for the whole app (RTL-safe) */
(function(){
  if(window.drPairSet) return;
  var css='.pair{direction:ltr;unicode-bidi:isolate;white-space:nowrap;display:inline-flex;align-items:baseline;gap:3px;font-variant-numeric:tabular-nums}'
    +'.pair b{font-weight:800}.pair i{font-style:normal;opacity:.55}.pair u{text-decoration:none;font-size:.92em}';
  function inject(){ if(document.getElementById('pair-v362'))return; var s=document.createElement('style'); s.id='pair-v362'; s.textContent=css; (document.head||document.documentElement).appendChild(s); }
  if(document.head) inject(); else document.addEventListener('DOMContentLoaded',inject);
  window.drPairHTML=function(v,t,u){
    var h='<b>'+v+'</b>';
    if(t!==null&&t!==undefined&&t!=='') h+='<i>/</i><span>'+t+'</span>'+(u?'<u>'+u+'</u>':'');
    else if(u) h+='<u>'+u+'</u>';
    return h;
  };
  window.drPairSet=function(el,v,t,u){ if(!el)return; el.classList.add('pair'); el.innerHTML=window.drPairHTML(v,t,u); };
})();
