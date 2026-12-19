/* muscle-map.js — every exercise gets the Dr Fit character card with
   ONLY its target muscle marked red and the Latin muscle name
   (assets/muscle-targets/{male,female}/, approved 2026-12-19).
   Precise exercise rules first, section label only as fallback;
   honest fallback = no muscle, never a wrong muscle. Gender comes
   from the account profile: no image before gender is known, and
   never the other gender's character. */
(function(){
  var EX=[
    ["transversus-abdominis",/diaphragmatic breathing|pelvic tilts|تنفس حجابي|إمالة الحوض/i],
    ["tibialis-anterior",/ankle pumps|تحريك الكاحل/i],
    ["quadriceps-femoris",/heel slides|quad set|تحريك الكعب|عصر عضلة الفخذ/i],
    ["biceps-femoris",/hamstring stretch|استريتش خلفية الفخذ/i],
    ["gastrocnemius",/calf stretch|استريتش السمانة/i],
    ["musculi-adductores",/adductor slide/i],
    ["rhomboids",/scapular setting|تثبيت لوح الكتف/i],
    ["pectoralis-major",/chest stretch|استريتش الصدر/i],
    ["brachioradialis",/forearm stretch|استريتش الرسغ|استريتش الساعد/i],
    ["trapezius",/neck side stretch|استريتش الرقبة/i],
    ["serratus-anterior",/serratus|سيراتس/i],
    ["deltoideus-posterior",/face pull|reverse pec|rear delt|external rotation|بيك ديك عكسي|كتف خلفي|رفرفة خلفية/i],
    ["deltoideus-lateralis",/lateral raise|رفرفة جانبية|رفع جانبي|كتف جانبي/i],
    ["deltoideus-anterior",/front raise|shoulder press|overhead press|military|رفرفة أمامية|ضغط كتف|كتف أمامي/i],
    ["trapezius",/chest.?supported.*row|shrug|ترابس|رو ماشين بمسند|سحب.*مسند صدر/i],
    ["latissimus-dorsi",/child.?s pose|lat pull|lat prayer|pull.?around|straight.?arm|pulldown(?!.*tricep)|pull.?up|chin.?up|عقلة|سحب لات|لاتس|مجنص/i],
    ["rhomboids",/\brow\b|rowing|روينج|سحب أرضي|سحب جالس|وسط الظهر/i],
    ["erector-spinae",/back extension|superman|bird.?dog|cat.?cow|أسفل الظهر|قطنية|فرط تمديد الظهر/i],
    ["pectoralis-minor",/pectoralis minor|صدر صغير/i],
    ["pectoralis-major",/bench|chest press|pec deck|fly|crossover|push.?up|incline.*press|flat.*press|dumbbell press|بنش|صدر|فلاي|بوش أب/i],
    ["brachioradialis",/hammer|هامر/i],
    ["biceps-femoris",/leg curl|hamstring|romanian|rdl|هامسترنج|خلفية الفخذ|ثني الرجل/i],
    ["biceps-brachii",/curl|بايسبس|كيرل/i],
    ["gluteus-maximus",/hip hinge|hip thrust|glute bridge|glute kickback|pull.?through|هيب ثرست|جسر المؤخرة|رفس المؤخرة|جلوتس/i],
    ["gluteus-medius",/hip abduction|abductor|فتح أرجل|ابداكشن|جلوتس جانبي/i],
    ["musculi-adductores",/hip adduction|adductor|sumo|ضم أرجل|أداكشن|سومو/i],
    ["triceps-brachii",/tricep|pushdown|skull crusher|french press|\bdip\b|ترايسبس|بوش داون|ديبس/i],
    ["soleus",/seated calf|سمانة قاعد|سوليس/i],
    ["tibialis-anterior",/tibialis|toe tap|toe raise|تيبياليس/i],
    ["gastrocnemius",/calf|calves|سمانة/i],
    ["obliquus-externus",/oblique|side plank|russian twist|cross crunch|bicycle crunch|خواصر|بلانك جانبي/i],
    ["transversus-abdominis",/plank|dead bug|bear hold|بلانك|كور عميق/i],
    ["rectus-abdominis",/crunch|leg raise|knee raise|بطن|كرانش/i],
    ["quadriceps-femoris",/squat|lunge|leg press|leg extension|step.?up|sit.?to.?stand|wall sit|hip flexor|سكوات|لانج|ليج بريس|فخذ أمامي|كواد/i],
    ["cardio",/cardio|walking|running|treadmill|bike|jumping|march|high knees|dance|burpee|mountain climber|hop|shuffle|skater|butt kick|step touch|shadow|punch|bear crawl|carioca|fast feet|heel tap|donkey|front kick|side kick|jump rope|step jack|side step|كارديو|مشي|جري|دراجة|عجلة|رقص|إحماء|احماء|warm/i]
  ];
  var LABEL=[
    ["pectoralis-major",/صدر|chest/i],
    ["latissimus-dorsi",/ظهر|back/i],
    ["deltoideus-lateralis",/كتف|أكتاف|اكتاف|shoulder/i],
    ["biceps-brachii",/بايسبس|bicep/i],
    ["triceps-brachii",/ترايسبس|tricep/i],
    ["rectus-abdominis",/بطن|كور|abs|core/i],
    ["quadriceps-femoris",/رجل|أرجل|ارجل|فخذ|legs?/i],
    ["gluteus-maximus",/جلوتس|مؤخرة|glute/i],
    ["gastrocnemius",/سمانة|calf|calves/i],
    ["cardio",/كارديو|cardio|رقص|dance/i]
  ];
  var LEGACY={chest:"pectoralis-major",back:"latissimus-dorsi",
    shoulders:"deltoideus-lateralis",biceps:"biceps-brachii",
    triceps:"triceps-brachii",abs:"rectus-abdominis",
    legs:"quadriceps-femoris",glutes:"gluteus-maximus",
    calves:"gastrocnemius"};
  window.MUSCLE_OF=function(name,label){
    var n=String(name||""),l=String(label||"");
    for(var i=0;i<EX.length;i++)if(EX[i][1].test(n))return EX[i][0];
    for(var j=0;j<LABEL.length;j++)if(LABEL[j][1].test(l))return LABEL[j][0];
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
    if(!g||!m)return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 640'%3E%3C/svg%3E";
    m=LEGACY[m]||m;
    if(m==="cardio")return "assets/icons-muscle-zoom/"+g+"/cardio.svg?v=194";
    return "assets/muscle-targets/"+g+"/"+m+".svg?v=206";
  };
  /* dance days (girls): character dancing, one distinct pose per
     dance day card, cycling 1..4 so no two neighbouring cards repeat */
  window.DANCE_IMG=function(n){
    return "assets/day-dance/female/dance-"+(((Number(n)||1)-1)%4+1)+".svg?v=197";
  };
  window.MUSCLE_ICON=function(name,label){
    return window.MUSCLE_ZOOM(window.MUSCLE_OF(name,label));
  };
  window.MUSCLE_NAME={
    "pectoralis-major":"Pectoralis Major","pectoralis-minor":"Pectoralis Minor",
    "deltoideus-anterior":"Deltoideus Anterior","deltoideus-lateralis":"Deltoideus Lateralis",
    "deltoideus-posterior":"Deltoideus Posterior","biceps-brachii":"Biceps Brachii",
    "triceps-brachii":"Triceps Brachii","brachioradialis":"Brachioradialis",
    "latissimus-dorsi":"Latissimus Dorsi","trapezius":"Trapezius","rhomboids":"Rhomboids",
    "erector-spinae":"Erector Spinae","serratus-anterior":"Serratus Anterior",
    "rectus-abdominis":"Rectus Abdominis","transversus-abdominis":"Transversus Abdominis",
    "obliquus-externus":"Obliquus Externus","quadriceps-femoris":"Quadriceps Femoris",
    "biceps-femoris":"Biceps Femoris","gluteus-maximus":"Gluteus Maximus",
    "gluteus-medius":"Gluteus Medius","musculi-adductores":"Musculi Adductores",
    "gastrocnemius":"Gastrocnemius","soleus":"Soleus","tibialis-anterior":"Tibialis Anterior",
    cardio:"Cardio",
    chest:"Pectoralis Major",back:"Latissimus Dorsi",shoulders:"Deltoideus Lateralis",
    biceps:"Biceps Brachii",triceps:"Triceps Brachii",abs:"Rectus Abdominis",
    legs:"Quadriceps Femoris",glutes:"Gluteus Maximus",calves:"Gastrocnemius"};
  /* re-point every muscle image at the card for the now-known gender;
     renderers tag images with data-m="<muscle>", legacy ones are
     inferred from their image path or old Arabic label. The visible
     label beside the image becomes the Latin muscle name. */
  window.MUSCLE_REFRESH=function(){
    if(!window.MUSCLE_GENDER())return;
    var rev={};Object.keys(window.MUSCLE_NAME).forEach(function(k){rev[window.MUSCLE_NAME[k]]=k});
    var oldAr={"الصدر":"pectoralis-major","الظهر":"latissimus-dorsi","الأكتاف":"deltoideus-lateralis",
      "البايسبس":"biceps-brachii","الترايسبس":"triceps-brachii","البطن":"rectus-abdominis",
      "الأرجل":"quadriceps-femoris","الجلوتس":"gluteus-maximus","السمانة":"gastrocnemius","الكارديو":"cardio"};
    document.querySelectorAll("img[data-m],.tg-muscle-ico,.tg-muscle-chip img,.tg-muscle-tag img,.tg-day-hero-img").forEach(function(im){
      var dn=im.getAttribute("data-dance");
      if(dn&&window.MUSCLE_GENDER()==="female"){
        var dw=window.DANCE_IMG(dn);
        if(im.getAttribute("src")!==dw)im.src=dw;
        return;
      }
      var m=im.getAttribute("data-m");
      if(!m){var mm=String(im.getAttribute("src")||"").match(/(?:icons-muscle-zoom|muscle-targets)\/(?:female|male)\/([\w-]+)\.svg/);if(mm)m=mm[1];}
      var b=im.parentElement&&im.parentElement.querySelector("b");
      if(!m&&b){var t=String(b.textContent||"").trim();m=rev[t]||oldAr[t];}
      if(!m)return;
      m=LEGACY[m]||m;
      im.setAttribute("data-m",m);
      var want=window.MUSCLE_ZOOM(m);
      if(im.getAttribute("src")!==want)im.src=want;
      if(b&&window.MUSCLE_NAME[m])b.textContent=window.MUSCLE_NAME[m];
      im.classList.remove("is-female-pose");
    });
  };
  /* all muscles of a day: the day label's muscles first (in label
     order), then each exercise's own target muscle, unique, so a
     back day shows Latissimus, Rhomboids, Trapezius… not one
     repeated generic back image */
  window.MUSCLES_OF=function(label,names){
    var out=[],seen={};
    function add(m){if(m&&!seen[m]){seen[m]=1;out.push(m)}}
    var l=String(label||"");
    LABEL.map(function(r){var m=l.match(r[1]);return [r[0],m?m.index:-1]})
      .filter(function(p){return p[1]>=0})
      .sort(function(a,b){return a[1]-b[1]})
      .forEach(function(p){add(p[0])});
    (names||[]).forEach(function(n){add(window.MUSCLE_OF(n,""))});
    return out;
  };
})();
