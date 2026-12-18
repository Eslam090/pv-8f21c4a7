/* muscle-map.js — exercise/day label -> character icon with the target
   muscle marked red (assets/icons-muscle/). Keyword mapping on the
   exercise name + section label; honest fallback = generic full figure (muscle-hero), never a wrong muscle. */
(function(){
  var RULES=[
    ["cardio",/كارديو|جري|مشي|دراجة|عجلة|cardio|run|treadmill|bike|إحماء|احماء|warm/i],
    ["calves",/سمانة|calf|calves/i],
    ["glutes",/جلوتس|مؤخرة|هيب ثرست|hip thrust|glute/i],
    ["abs",/بطن|كور|بلانك|abs|core|plank|crunch/i],
    ["triceps",/ترايسبس|تراي|tricep|ديبس|dips|بوش داون|pushdown/i],
    ["biceps",/بايسبس|باي|bicep|كيرل|curl|هامر|hammer/i],
    ["shoulders",/كتف|أكتاف|اكتاف|shoulder|ميلتري|military|رفرفة|لateral|أوفرهيد|overhead/i],
    ["back",/ظهر|سحب|لات|عقلة|back|row|\blat\b|pull|ديدليفت|deadlift/i],
    ["legs",/رجل|أرجل|ارجل|فخذ|سكوات|ليج|squat|leg|lunge|لانج|هامسترنج|hamstring/i],
    ["chest",/صدر|بنش|chest|bench|فلاي|fly|ضغط صدر|push.?up|بوش أب/i]
  ];
  window.MUSCLE_OF=function(name,label){
    /* exercise name wins; section label only as fallback */
    var n=String(name||""),l=String(label||"");
    for(var i=0;i<RULES.length;i++)if(RULES[i][1].test(n))return RULES[i][0];
    for(var j=0;j<RULES.length;j++)if(RULES[j][1].test(l))return RULES[j][0];
    return null;
  };
  window.MUSCLE_GENDER=function(){
    var c=document.documentElement.classList;
    if(c.contains("gender-female")||window.TRAINEE_GENDER==="female")return "female";
    if(c.contains("gender-male")||window.TRAINEE_GENDER==="male")return "male";
    return null;
  };
  window.MUSCLE_ZOOM=function(m){
    var g=window.MUSCLE_GENDER();
    if(!g||!m)return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 640'%3E%3C/svg%3E";
    return "assets/icons-muscle-zoom/"+g+"/"+m+".svg?v=194";
  };
  /* dance days (girls): character dancing, one distinct pose per
     dance day card, cycling 1..4 so no two neighbouring cards repeat */
  window.DANCE_IMG=function(n){
    return "assets/day-dance/female/dance-"+(((Number(n)||1)-1)%4+1)+".svg?v=196";
  };
  window.MUSCLE_ICON=function(name,label){
    return window.MUSCLE_ZOOM(window.MUSCLE_OF(name,label));
  };
  /* re-point every muscle image at the zoom for the now-known gender;
     renderers tag images with data-m="<muscle>", legacy ones are
     inferred from their zoom path or Arabic label. Never a full pose. */
  window.MUSCLE_REFRESH=function(){
    if(!window.MUSCLE_GENDER())return;
    var rev={};Object.keys(window.MUSCLE_NAME||{}).forEach(function(k){rev[window.MUSCLE_NAME[k]]=k});
    document.querySelectorAll("img[data-m],.tg-muscle-ico,.tg-muscle-chip img,.tg-muscle-tag img,.tg-day-hero-img").forEach(function(im){
      var dn=im.getAttribute("data-dance");
      if(dn&&window.MUSCLE_GENDER()==="female"){
        var dw=window.DANCE_IMG(dn);
        if(im.getAttribute("src")!==dw)im.src=dw;
        return;
      }
      var m=im.getAttribute("data-m");
      if(!m){var mm=String(im.getAttribute("src")||"").match(/icons-muscle-zoom\/(?:female|male)\/(\w+)\.svg/);if(mm)m=mm[1];}
      if(!m){var b=im.parentElement&&im.parentElement.querySelector("b");if(b)m=rev[String(b.textContent||"").trim()];}
      if(!m)return;
      im.setAttribute("data-m",m);
      var want=window.MUSCLE_ZOOM(m);
      if(im.getAttribute("src")!==want)im.src=want;
      im.classList.remove("is-female-pose");
    });
  };
  window.MUSCLE_NAME={chest:"الصدر",back:"الظهر",shoulders:"الأكتاف",
    biceps:"البايسبس",triceps:"الترايسبس",abs:"البطن",legs:"الأرجل",
    glutes:"الجلوتس",calves:"السمانة",cardio:"الكارديو"};
  /* all muscles of a day: every keyword in the day label (e.g.
     «صدر + ترايسبس») plus each exercise's own muscle, unique, in order */
  window.MUSCLES_OF=function(label,names){
    var out=[],seen={};
    function add(m){if(m&&!seen[m]){seen[m]=1;out.push(m)}}
    var l=String(label||"");
    RULES.map(function(r){var m=l.match(r[1]);return [r[0],m?m.index:-1]})
      .filter(function(p){return p[1]>=0})
      .sort(function(a,b){return a[1]-b[1]})
      .forEach(function(p){add(p[0])});
    (names||[]).forEach(function(n){add(window.MUSCLE_OF(n,""))});
    return out;
  };
})();
