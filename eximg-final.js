/* eximg-final.js — keeps the 71 new exercise images authoritative over the old ex900 chunks */
(function(){
  var mine={}, old={}, cache=null, k;
  for(k in window.EX900){ if(Object.prototype.hasOwnProperty.call(window.EX900,k)) mine[k]=window.EX900[k]; }
  window.EXIMG=mine;
  function merged(){
    if(!cache){ cache={}; for(var a in old) cache[a]=old[a]; for(var b in mine) cache[b]=mine[b]; }
    return cache;
  }
  try{
    Object.defineProperty(window,'EX900',{
      configurable:true,
      get:function(){ return merged(); },
      set:function(v){
        if(v && typeof v==='object'){
          for(var kk in v){ if(!Object.prototype.hasOwnProperty.call(mine,kk)){ old[kk]=v[kk]; cache=null; } }
        }
      }
    });
  }catch(e){}
  window.EX900_THUMB=function(ip){
    var s=window.EX900_SLUG?window.EX900_SLUG(ip):'';
    return s?(mine[s]||merged()[s]||''):'';
  };
  window.EXIMG_HAS=function(ip){ var s=window.EX900_SLUG?window.EX900_SLUG(ip):''; return !!mine[s]; };
})();
