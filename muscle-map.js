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
    ["back",/ظهر|سحب|لات|عقلة|back|row|lat|pull|ديدليفت|deadlift/i],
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
  window.MUSCLE_ICON=function(name,label){
    var t=String(name||"")+" "+String(label||"");
    /* day combos: anatomy character, yellow mask, target muscles red,
       front/back view chosen anatomically */
    if(/صدر|chest/i.test(t)&&/تراي|tricep/i.test(t))return "assets/anat/chest-triceps.svg";
    if(/ظهر|back/i.test(t)&&/باي|bicep/i.test(t))return "assets/anat/back-biceps.svg";
    if(/أكتاف|اكتاف|كتف|shoulder/i.test(t)&&/بطن|abs|كور|core/i.test(t))return "assets/anat/shoulders-abs.svg";
    if(/أرجل|ارجل|رجل|legs/i.test(t))return "assets/anat/legs.svg";
    if(/صدر|chest/i.test(t))return "assets/anat/chest-triceps.svg";
    if(/ظهر|back/i.test(t))return "assets/anat/back-biceps.svg";
    if(/أكتاف|اكتاف|كتف|shoulder|بطن|abs/i.test(t))return "assets/anat/shoulders-abs.svg";
    var m=window.MUSCLE_OF(name,label);
    return m?"assets/icons-muscle/"+m+".svg":"assets/day/muscle-hero.svg";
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
