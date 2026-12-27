/* drfit-sync: any change in one page shows in the others.
   Marks localStorage on every Supabase write; other pages reload fresh
   data when they become visible / return, and same-tab via storage event. */
(function(){
  var loaded=Date.now(), reloading=false;
  function mark(){loaded=Date.now();try{localStorage.setItem('drfit-sync',String(loaded))}catch(e){}}
  function maybeReload(){
    if(reloading||document.hidden)return;
    var t=0;try{t=+localStorage.getItem('drfit-sync')||0}catch(e){}
    if(t>loaded+800){reloading=true;location.reload();}
  }
  var of=window.fetch;
  if(of&&!window.__drfitSyncFetch){
    window.__drfitSyncFetch=true;
    window.fetch=function(input,init){
      var url=(typeof input==='string')?input:(input&&input.url)||'';
      var method=((init&&init.method)||(input&&input.method)||'GET').toUpperCase();
      var p=of.apply(this,arguments);
      if(/supabase\.co\/rest\/v1\//.test(url)&&method!=='GET'){
        p.then(function(r){if(r&&r.ok)mark();}).catch(function(){});
      }
      return p;
    };
  }
  document.addEventListener('click',function(e){
    var el=e.target&&e.target.closest&&e.target.closest('button,[role="button"],input[type="checkbox"],.chk,.check,.water-btn,.set-save');
    if(el)setTimeout(mark,1200);
  },true);
  window.addEventListener('pageshow',maybeReload);
  window.addEventListener('focus',maybeReload);
  document.addEventListener('visibilitychange',maybeReload);
  window.addEventListener('storage',function(e){if(e.key==='drfit-sync')maybeReload();});
  setInterval(maybeReload,4000);
})();
