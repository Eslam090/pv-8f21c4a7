/* rose-v270: one accent for female accounts on any page (mint -> rose), shared map */
(function(){
  var MAP={
    "rgb(29, 107, 77)":"#8E3A55",
    "rgb(23, 53, 42)":"#2A2124",
    "rgb(35, 64, 52)":"#2A2124",
    "rgb(154, 220, 195)":"#F0B9C9",
    "rgb(205, 234, 221)":"#F3D3DC",
    "rgb(216, 246, 233)":"#F9CBD8",
    "rgb(185, 236, 214)":"#F0A9C0"
  };
  var MISS=window.__mintMiss=window.__mintMiss||{};
  function norm(s){return (s||"").replace(/\s+/g," ");}
  function mintish(v){
    var m=norm(v).match(/rgba?\((\d+), (\d+), (\d+)/);
    if(!m)return false;
    var r=+m[1],g=+m[2],b=+m[3];
    return (g>r+18&&g>b+8&&g>90);
  }
  function recolor(){
    if(!document.documentElement.classList.contains("gender-female"))return;
    var nodes=document.querySelectorAll("body *");
    for(var i=0;i<nodes.length;i++){
      var e=nodes[i], cs=getComputedStyle(e);
      ["color","backgroundColor","borderTopColor","borderLeftColor","borderRightColor","borderBottomColor","fill","stroke","outlineColor"].forEach(function(p){
        var v=norm(cs[p]);
        if(MAP[v]){e.style.setProperty(p,MAP[v],"important");return;}
        if(mintish(v)){MISS[v]=(MISS[v]||0)+1;}
      });
      var bg=cs.backgroundImage;
      if(bg&&bg.indexOf("gradient")>=0){
        var o=bg;
        Object.keys(MAP).forEach(function(k){o=o.split(k).join(MAP[k]);});
        if(o!==bg)e.style.setProperty("background-image",o,"important");
        else{var stops=bg.match(/rgba?\(\d+, \d+, \d+[^)]*\)/g)||[];stops.forEach(function(s){if(mintish(s))MISS["grad "+norm(s)]=(MISS["grad "+norm(s)]||0)+1;});}
      }
    }
  }
  function boot(){
    recolor();
    setInterval(recolor,900);
    [300,900,1800,3000].forEach(function(t){setTimeout(recolor,t);});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
