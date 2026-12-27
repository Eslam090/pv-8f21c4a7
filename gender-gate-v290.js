/* gender-gate-v290: one gender per account. Derived from the per-account cache /
   TRAINEE_GENDER, never from a leftover class. Removes the opposite class whenever
   a bundle re-adds it. Female accounts never carry gender-male; male accounts never
   carry gender-female. Base styling is unaffected: the mint bundle accepts either class. */
(function(){
  function truth(){
    var g=window.TRAINEE_GENDER;
    if(g!=="male"&&g!=="female"){
      try{
        var s=null;
        for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);
          if(k&&/^sb-.*-auth-token$/.test(k)){try{s=JSON.parse(localStorage.getItem(k))}catch(e){}break}}
        var uid=(new URLSearchParams(location.search).get("client"))||(s&&s.user&&s.user.id);
        var c=JSON.parse(localStorage.getItem("drfit-gender")||"null");
        if(uid&&c&&c.id===uid&&c.g)g=c.g;
      }catch(e){}
    }
    return (g==="male"||g==="female")?g:null;
  }
  function enforce(){
    var g=truth(); if(!g)return;
    var h=document.documentElement, other=g==="female"?"gender-male":"gender-female";
    if(h.classList.contains(other))h.classList.remove(other);
    if(!h.classList.contains("gender-"+g))h.classList.add("gender-"+g);
    if(h.classList.contains("gender-pending"))h.classList.remove("gender-pending");
    window.TRAINEE_GENDER=g;
  }
  enforce();
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",enforce);
  try{new MutationObserver(function(){enforce();}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});}catch(e){}
  [200,600,1200,2000,3200,5000].forEach(function(t){setTimeout(enforce,t);});
  var _n=0,_iv=setInterval(function(){enforce();if(++_n>20)clearInterval(_iv);},1500);
})();
