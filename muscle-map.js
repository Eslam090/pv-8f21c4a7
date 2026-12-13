/* muscle-map.js — exercise/day label -> character icon with the target
   muscle marked red (assets/icons-muscle/). Keyword mapping on the
   exercise name + section label; honest fallback = chest/full figure. */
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
    var m=window.MUSCLE_OF(name,label);
    return "assets/icons-muscle/"+(m||"chest")+".svg";
  };
  window.MUSCLE_NAME={chest:"الصدر",back:"الظهر",shoulders:"الأكتاف",
    biceps:"البايسبس",triceps:"الترايسبس",abs:"البطن",legs:"الأرجل",
    glutes:"الجلوتس",calves:"السمانة",cardio:"الكارديو"};
})();
