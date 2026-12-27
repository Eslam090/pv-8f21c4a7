/* rose-v270: one accent for female accounts on any page (mint -> rose), shared map */
(function(){
  var MAP={
    "rgb(29, 107, 77)":"#8E3A55",
    "rgb(23, 53, 42)":"#2A2124",
    "rgb(35, 64, 52)":"#2A2124",
    "rgb(154, 220, 195)":"#F0B9C9",
    "rgb(205, 234, 221)":"#F3D3DC",
    "rgb(216, 246, 233)":"#F9CBD8",
    "rgb(185, 236, 214)":"#F0A9C0",
    "rgb(127, 216, 166)":"#D98BA6",
    "rgb(110, 231, 183)":"#DB9CB4",
    "rgb(194, 242, 223)":"#F5D2DE",
    "rgb(169, 232, 210)":"#EFB6C8",
    "rgb(220, 243, 230)":"#F9DCE6",
    "rgb(214, 231, 224)":"#EBD3DA",
    "rgb(205, 234, 221)":"#F3D3DC",
    "rgb(173, 227, 204)":"#F2BFCE",
    "rgb(163, 222, 196)":"#EFB3C6",
    "rgb(238, 247, 242)":"#FDF1F5",
    "rgb(240, 249, 244)":"#FDF1F5",
    "rgb(232, 244, 238)":"#FBEDF2"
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
      ["color","background-color","border-top-color","border-left-color","border-right-color","border-bottom-color","fill","stroke","outline-color"].forEach(function(p){
        var v=norm(cs[p]);
        if(MAP[v]){e.style.setProperty(p,MAP[v],"important");return;}
        var bare=v.replace(/rgba\((\d+), (\d+), (\d+)[^)]*\)/,"rgb($1, $2, $3)");
        if(bare!==v&&MAP[bare]){e.style.setProperty(p,MAP[bare],"important");return;}
        var pp=bare.match(/rgb\((\d+), (\d+), (\d+)\)/);
        if(pp){
          var r=+pp[1],g=+pp[2],b=+pp[3];
          if(g>r+4&&g>b+1&&r>195&&(p==="background-color"||p==="color")){
            e.style.setProperty(p,"rgb(253, 241, 245)","important");return;
          }
        }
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

/* rose-v273: a female account carries both gender classes - keep only hers; and the grocery card gets its empty state */
(function(){
  function fixGender(){
    var h=document.documentElement;
    if(h.classList.contains("gender-female")&&h.classList.contains("gender-male")){
      h.classList.remove("gender-male");
    }
    if(h.classList.contains("gender-female")&&window.TRAINEE_GENDER==="male")window.TRAINEE_GENDER="female";
  }
  function watch(){
    try{
      var h=document.documentElement;
      new MutationObserver(function(){fixGender();}).observe(h,{attributes:true,attributeFilter:["class"]});
    }catch(e){}
  }
  function fixGrocery(){
    var box=document.getElementById("groceryRows");
    if(!box)return;
    if((box.textContent||"").indexOf("جاري التحميل")<0)return;
    if(document.documentElement.classList.contains("gender-female")===false)return;
    box.innerHTML='<p class="tg-note">لسه مفيش أصناف في خطتك.</p>';
  }
  function boot(){
    fixGender();watch();
    [400,1200,2600,4000].forEach(function(t){setTimeout(function(){fixGender();fixGrocery();},t);});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
