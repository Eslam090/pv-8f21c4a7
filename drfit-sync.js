/* drfit-sync v3: any real change in one page shows in the others.
   Marks localStorage only after a successful Supabase write; pages
   reload fresh data when returning (bfcache/pageshow/focus/visible)
   if a write happened after they loaded. */
(function(){
  var loaded=Date.now(), reloading=false;
  function mark(){loaded=Date.now();try{localStorage.setItem('drfit-sync',String(loaded))}catch(e){}}
  window.__drfitMark=mark;
  function maybeReload(){
    if(reloading||document.hidden)return;
    var t=0;try{t=+localStorage.getItem('drfit-sync')||0}catch(e){}
    if(t>loaded+500){reloading=true;location.reload();}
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
  window.addEventListener('pageshow',function(e){if(e.persisted){maybeReload();if(!reloading&&performance&&performance.navigation&&performance.navigation.type===2)location.reload();}else maybeReload();});
  window.addEventListener('focus',maybeReload);
  document.addEventListener('visibilitychange',maybeReload);
  window.addEventListener('storage',function(e){if(e.key==='drfit-sync')maybeReload();});
  setInterval(maybeReload,3000);
})();
