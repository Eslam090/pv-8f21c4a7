/* exlib.js — Dr Fit exercise library (Notion, 2026-12-16).
   One compressed 800x450 WebP poster per exercise/gender, stored as a
   text JS file and loaded only when its card approaches the viewport.
   No library image is fetched for the wrong gender or before gender is known. */
(function(){
  "use strict";
  if(window.__exlib)return;window.__exlib=1;
  var VERSION="lib11";
  var AVAILABLE={"male":{"diaphragmatic-breathing":1,"ankle-pumps":1,"heel-slides":1,"quad-set":1,"pelvic-tilts":1,"hamstring-stretch":1,"calf-stretch":1,"adductor-slide":1,"scapular-setting":1,"chest-stretch":1,"forearm-stretch":1,"neck-side-stretch":1,"alternating-superman":1,"bar-triceps-pushdown":1,"barbell-curl":1,"bayesian-cable-curl":1,"bear-crawl-in-place":1,"bear-hold":1,"bird-dog":1,"bodyweight-squat":1,"brisk-walking":1,"bulgarian-split-squat":1,"burpee":1,"butt-kicks":1,"cable-crunch":1,"cable-external-rotation":1,"cable-glute-kickback":1,"cable-rope-hammer-curl":1,"cable-triceps-kickback":1,"carioca":1,"cat-cow":1,"chair-sit-to-stand":1,"chair-step-up":1,"chest-supported-machine-row":1,"child-s-pose":1,"cross-body-lat-pull-around":1,"cuffed-behind-the-back-cable-lateral-raise":1,"curtsy-lunge-pulse":1,"dance-cardio-step":1,"dead-bug":1,"donkey-kick-cardio":1,"dumbbell-hammer-curl":1,"ez-bar-skull-crusher":1,"fast-feet":1,"flat-barbell-bench-press":1,"flat-dumbbell-press":1,"flat-machine-chest-press":1,"forward-backward-hop":1,"front-kick-alternating":1,"glute-bridge":1,"hammer-preacher-curl":1,"heel-tap":1,"high-knees":1,"hip-flexor-stretch":1,"hip-hinge-drill":1,"hip-thrust":1,"incline-dumbbell-curl":1,"incline-machine-chest-press":1,"incline-push-up":1,"invisible-jump-rope":1,"jumping-jack":1,"knee-drive-punch":1,"lateral-shuffle":1,"leg-extension":1,"leg-press":1,"low-impact-step-jack":1,"low-incline-smith-machine-press":1,"low-to-high-cable-crossover":1,"lunge-jump":1,"lying-leg-curl":1,"lying-paused-rope-face-pull":1,"machine-crunch":1,"machine-hip-abduction":1,"machine-triceps-dip":1,"march-and-punch":1,"march-in-place":1,"mountain-climber":1,"overhead-cable-triceps-extension":1,"pec-deck-fly":1,"plank":1,"plank-jack":1,"plank-shoulder-tap":1,"preacher-curl":1,"punch-and-kick-combo":1,"quadruped-glute-kickback":1,"reverse-crunch":1,"reverse-lunge":1,"reverse-lunge-knee-drive":1,"reverse-pec-deck":1,"roman-chair-leg-raise":1,"rope-triceps-pushdown":1,"running-in-place":1,"seated-cable-row-neutral-grip":1,"seated-calf-raise":1,"seated-dumbbell-french-press":1,"seated-leg-curl":1,"seated-machine-shoulder-press":1,"serratus-wall-slide":1,"shadow-boxing":1,"side-kick-alternating":1,"side-plank":1,"side-step":1,"side-to-side-hop":1,"single-arm-cable-lateral-raise":1,"single-arm-dumbbell-row":1,"skater-jump":1,"smith-machine-squat":1,"snatch-grip-romanian-deadlift":1,"split-squat":1,"squat-jump":1,"squat-pulse":1,"squat-to-calf-raise":1,"standing-bicycle-crunch":1,"standing-calf-raise":1,"standing-cross-crunch":1,"standing-knee-raise":1,"standing-mountain-climber":1,"standing-oblique-crunch":1,"step-touch":1,"straight-arm-cable-pulldown":1,"straight-bar-lat-prayer":1,"sumo-squat-pulse":1,"superman-hold":1,"toe-tap":1,"treadmill-walking-running":1,"wall-sit-march":1,"wide-grip-lat-pulldown":1},"female":{"alternating-superman":1,"bar-triceps-pushdown":1,"barbell-curl":1,"bayesian-cable-curl":1,"bear-crawl-in-place":1,"bear-hold":1,"bird-dog":1,"bodyweight-squat":1,"brisk-walking":1,"bulgarian-split-squat":1,"burpee":1,"butt-kicks":1,"cable-crunch":1,"cable-glute-kickback":1,"cable-pull-through":1,"cable-rope-hammer-curl":1,"cable-triceps-kickback":1,"carioca":1,"cat-cow":1,"chair-sit-to-stand":1,"chair-step-up":1,"chest-supported-machine-row":1,"child-s-pose":1,"concentration-curl":1,"cross-body-lat-pull-around":1,"cuffed-behind-the-back-cable-lateral-raise":1,"curtsy-lunge-pulse":1,"dance-cardio-step":1,"dead-bug":1,"donkey-kick-cardio":1,"dumbbell-hammer-curl":1,"ez-bar-skull-crusher":1,"fast-feet":1,"flat-barbell-bench-press":1,"flat-dumbbell-press":1,"flat-machine-chest-press":1,"forward-backward-hop":1,"front-kick-alternating":1,"glute-bridge":1,"goblet-squat":1,"heel-tap":1,"high-knees":1,"hip-flexor-stretch":1,"hip-hinge-drill":1,"incline-dumbbell-curl":1,"incline-dumbbell-press":1,"incline-push-up":1,"invisible-jump-rope":1,"jumping-jack":1,"knee-drive-punch":1,"lateral-shuffle":1,"leg-extension":1,"leg-press":1,"low-impact-step-jack":1,"low-incline-dumbbell-fly":1,"low-to-high-cable-crossover":1,"lunge-jump":1,"lying-leg-curl":1,"lying-paused-rope-face-pull":1,"machine-crunch":1,"machine-hip-abduction":1,"machine-triceps-dip":1,"march-and-punch":1,"march-in-place":1,"mountain-climber":1,"overhead-cable-triceps-extension":1,"pec-deck-fly":1,"plank":1,"plank-jack":1,"plank-shoulder-tap":1,"preacher-curl":1,"punch-and-kick-combo":1,"quadruped-glute-kickback":1,"reverse-crunch":1,"reverse-lunge":1,"reverse-lunge-knee-drive":1,"reverse-pec-deck":1,"roman-chair-leg-raise":1,"rope-triceps-pushdown":1,"running-in-place":1,"seated-cable-row-neutral-grip":1,"seated-calf-raise":1,"seated-dumbbell-french-press":1,"seated-leg-curl":1,"seated-machine-shoulder-press":1,"shadow-boxing":1,"side-kick-alternating":1,"side-plank":1,"side-step":1,"side-to-side-hop":1,"single-arm-cable-lateral-raise":1,"single-arm-dumbbell-row":1,"skater-jump":1,"snatch-grip-romanian-deadlift":1,"split-squat":1,"squat-jump":1,"squat-pulse":1,"squat-to-calf-raise":1,"standing-bicycle-crunch":1,"standing-calf-raise":1,"standing-cross-crunch":1,"standing-knee-raise":1,"standing-mountain-climber":1,"standing-oblique-crunch":1,"step-touch":1,"straight-arm-cable-pulldown":1,"straight-bar-lat-prayer":1,"sumo-squat-pulse":1,"superman-hold":1,"toe-tap":1,"treadmill-walking-running":1,"wall-sit-march":1,"wide-grip-lat-pulldown":1}};
  var SLUG_ALIAS={
    "pec-deck":"pec-deck-fly","db-hammer-curl":"dumbbell-hammer-curl",
    "flat-db-press":"flat-dumbbell-press",
    "incline-bench-press-machine":"incline-machine-chest-press",
    "cuffed-behind-back-lateral-raise":"cuffed-behind-the-back-cable-lateral-raise",
    "seated-db-french-press":"seated-dumbbell-french-press",
    "single-arm-db-row":"single-arm-dumbbell-row",
    "snatch-grip-rdl":"snatch-grip-romanian-deadlift",
    "warmup-high-knees":"high-knees","warmup-jumping-jacks":"jumping-jack",
    "hiit-squat":"bodyweight-squat","hiit-glute-bridge":"glute-bridge",
    "hiit-incline-pushup":"incline-push-up","hiit-dead-bug":"dead-bug",
    "hiit-side-plank":"side-plank","hiit-bear-hold":"bear-hold",
    "hiit-bird-dog":"bird-dog","hiit-superman":"superman-hold",
    "hiit-mountain-climber":"mountain-climber","hiit-side-step":"side-step",
    "hiit-split-squat":"split-squat","hiit-glute-kickback":"quadruped-glute-kickback",
    "hiit-cat-stretch":"cat-cow","hiit-child-pose":"child-s-pose",
    "hiit-hip-flexor-stretch":"hip-flexor-stretch","hiit-hip-hinge":"hip-hinge-drill",
    "hiit-knee-raise":"standing-knee-raise","hiit-carioca":"carioca",
    "ex1":"side-step","ex2":"bodyweight-squat","ex3":"glute-bridge",
    "ex4":"incline-push-up","ex5":"superman-hold","ex7":"quadruped-glute-kickback",
    "ex8":"split-squat","ex9":"dead-bug","ex10":"high-knees","ex12":"side-plank",
    "ex13":"bird-dog","ex14":"cat-cow","ex15":"bear-hold","ex16":"child-s-pose",
    "ex17":"mountain-climber","ex18":"hip-flexor-stretch"
  };
  /* Exact exercise only. A replacement exercise is never shown for a
     different planned exercise; unmapped cards keep the muscle icon. */
  var NAME_RULES=[
    /* Male plan name variants (2026-12-28): same movement, shorter or
       reordered name in the plan than in the library. Male only, so the
       female library mapping is untouched. */
    [/^(flat )?barbell bench press|barbell bench press flat/,"flat-barbell-bench-press","male"],
    [/shoulder press machine|machine shoulder press/,"seated-machine-shoulder-press","male"],
    [/rope pushdown|triceps rope pushdown/,"rope-triceps-pushdown","male"],
    [/triceps pressdown|triceps pushdown \(بار\)/,"bar-triceps-pushdown","male"],
    [/incline (chest press machine|machine press|machine chest press)/,"incline-machine-chest-press","male"],
    [/^pec deck(?! fly)/,"pec-deck-fly","male"],
    [/^hammer curl/,"dumbbell-hammer-curl","male"],
    [/^(single arm )?cable lateral raise/,"single-arm-cable-lateral-raise","male"],
    [/lat pulldown.*قبضه واسعه|قبضه واسعه.*lat pulldown/,"wide-grip-lat-pulldown","male"],
    [/overhead triceps extension/,"overhead-cable-triceps-extension","male"],
    [/straight arm pulldown/,"straight-arm-cable-pulldown","male"],
    [/^(paused )?rope face pull|^face pull|فيس بول/,"lying-paused-rope-face-pull","male"],
    [/^romanian deadlift/,"snatch-grip-romanian-deadlift","male"],
    [/^abduction$/,"machine-hip-abduction","male"],
    [/دفع بضهرك علي الحيطه|بوش اب علي حيطه/,"incline-push-up","male"],
    [/سحب دامبل دراع واحده/,"single-arm-dumbbell-row","male"],
    [/diaphragmatic breathing|تنفس حجابي/,"diaphragmatic-breathing"],
    [/ankle pumps|تحريك الكاحل/,"ankle-pumps"],
    [/heel slides?|تحريك الكعب/,"heel-slides"],
    [/quad set|عصر عضله الفخذ/,"quad-set"],
    [/pelvic tilts?|اماله الحوض/,"pelvic-tilts"],
    [/hamstring stretch|استريتش خلفيه الفخذ/,"hamstring-stretch"],
    [/calf stretch|استريتش السمانه/,"calf-stretch"],
    [/adductor slide|فتح الرجل/,"adductor-slide"],
    [/scapular setting|تثبيت لوح الكتف/,"scapular-setting"],
    [/chest stretch|استريتش الصدر/,"chest-stretch"],
    [/forearm stretch|استريتش الرسغ|استريتش الساعد/,"forearm-stretch"],
    [/neck side stretch|استريتش الرقبه/,"neck-side-stretch"],
    [/cable external rotation/,"cable-external-rotation"],
    [/serratus wall slide/,"serratus-wall-slide"],
    [/cable rope hammer/,"cable-rope-hammer-curl"],
    [/incline dumbbell curl|incline db curl/,"incline-dumbbell-curl"],
    [/leg press calf|سمانه.*ليج|سمانة.*ليج/,null],
    [/seated calf|سمانه قاعد|سمانة قاعد/,"seated-calf-raise"],
    [/standing calf|رفع سمانه واقف|سمانه واقف/,"standing-calf-raise"],
    [/machine hip abduction|hip abduction|فتح ارجل|ابداكشن/,"machine-hip-abduction"],
    [/bayesian|باي.*مايل|باي دامبل مايل/,"bayesian-cable-curl"],
    [/bulgarian|بلغاري/,"bulgarian-split-squat"],
    [/cable glute kickback|فرد الورك للخلف/,"cable-glute-kickback"],
    [/quadruped|رفس الم[ؤو]خره|رفسه الم[ؤو]خره/,"quadruped-glute-kickback"],
    [/cable rope hammer|هامر.*حبل|باي هامر حبل/,"cable-rope-hammer-curl"],
    [/chest.?supported|رو ماشين بمسند|سحب.*مسند صدر/,"chest-supported-machine-row"],
    [/cable crunch|crunch cable|cranch cable|كرانش كابل|بطن كرانش كابل/,"cable-crunch"],
    [/cross.?body lat|سحب لات عرضي/,"cross-body-lat-pull-around"],
    [/cuffed|behind the back lateral|رفرفه جانبيه من ورا|رفع جانبي كابل خلف/,"cuffed-behind-the-back-cable-lateral-raise"],
    [/dumbbell hammer|db hammer|هامر كيرل دمبل/,"dumbbell-hammer-curl"],
    [/skull crusher|سكال كراشر|سكول كراشر/,"ez-bar-skull-crusher"],
    [/flat barbell bench|بنش.*بار مستوي/,"flat-barbell-bench-press"],
    [/flat dumbbell press|flat db press/,"flat-dumbbell-press"],
    [/pec deck fly|fly machine|بيك ديك(?! عكسي)/,"pec-deck-fly"],
    [/reverse pec deck|بيك ديك عكسي|ريفرس بيك ديك/,"reverse-pec-deck"],
    [/glute bridge|جسر الم[ؤو]خره/,"glute-bridge"],
    [/hammer preacher|هامر بريتشر|بريتشر هامر/,"hammer-preacher-curl"],
    [/concentration curl/,"concentration-curl"],
    [/cable pull.?through/,"cable-pull-through"],
    [/hip thrust|هيب ثراست/,"hip-thrust"],
    [/incline machine chest|incline bench press|بنش.*ماشين مائل|بنش صدر مايل اله/,"incline-machine-chest-press"],
    [/incline dumbbell press/,"incline-dumbbell-press"],
    [/low.?incline dumbbell fly/,"low-incline-dumbbell-fly"],
    [/incline dumbbell curl|incline db curl/,"incline-dumbbell-curl"],
    [/low.?incline smith|incline smith|سميث بريس مائل/,"low-incline-smith-machine-press"],
    [/wide.?grip lat|lat pulldown.*wide|سحب علوي واسع/,"wide-grip-lat-pulldown"],
    [/seated leg curl|leg curls|كيرل ارجل جالس|ليج كيرل قاعد/,"seated-leg-curl"],
    [/lying leg curl|كيرل ارجل نائم/,"lying-leg-curl"],
    [/leg extension|ليج اكستنشن/,"leg-extension"],
    [/leg press|ليج بر[ي]?س/,"leg-press"],
    [/low.?to.?high cable crossover|كابل كروس من اسفل/,"low-to-high-cable-crossover"],
    [/lying paused rope face pull|فيس بول على البنش/,"lying-paused-rope-face-pull"],
    [/flat machine chest|machine chest press.*flat|بنش.*ماشين مستوي|ضغط صدر اله/,"flat-machine-chest-press"],
    [/machine crunch|كرانش ماشين|بطن اله كرانش/,"machine-crunch"],
    [/machine triceps dip|تراي ديبس اله|ديبس ترايسبس ماشين/,"machine-triceps-dip"],
    [/overhead cable triceps|ترايسبس كابل فوق/,"overhead-cable-triceps-extension"],
    [/preacher curl|بريتشر كيرل/,"preacher-curl"],
    [/reverse crunch|بطن عكسي|ريفيرس كرانش/,"reverse-crunch"],
    [/roman chair|رفع رجل رومان/,"roman-chair-leg-raise"],
    [/rope triceps pushdown|تراي بوش داون حبل|ترايسبس بوش داون حبل/,"rope-triceps-pushdown"],
    [/bar triceps pushdown|triceps push down|traiceps push down|تراي بوش داون بار/,"bar-triceps-pushdown"],
    [/seated cable row|سحب كابل جالس|سحب ارضي كابل|سحب ارضي واسع/,"seated-cable-row-neutral-grip"],
    [/seated.*french press/,"seated-dumbbell-french-press"],
    [/seated machine shoulder|ضغط كتف اله|كتف ماشين جالس/,"seated-machine-shoulder-press"],
    [/single.?arm cable lateral|رفرفه جانبيه دراع|رفع جانبي كابل ذراع/,"single-arm-cable-lateral-raise"],
    [/single.?arm dumbbell row|single.?arm db row|سحب د[ام]بل دراع|سحب دمبل ذراع/,"single-arm-dumbbell-row"],
    [/smith machine squat|سكوات سميث/,"smith-machine-squat"],
    [/goblet squat/,"goblet-squat"],
    [/snatch.?grip|روماني.*واسع/,"snatch-grip-romanian-deadlift"],
    [/straight bar lat prayer|لات براير/,"straight-bar-lat-prayer"],
    [/straight.?arm cable pulldown|سحب كابل دراع مستقيمه|سحب مستقيم الذراعين/,"straight-arm-cable-pulldown"],
    [/triceps kickback/,"cable-triceps-kickback"],
    [/bodyweight squat|سكوات بوزن الجسم/,"bodyweight-squat"],
    [/split squat|سكوات مشقوق|سكوات منقسمه/,"split-squat"],
    [/reverse lunge|خطوه للخلف/,"reverse-lunge"],
    [/incline push|بوش اب على حيطة|بوش اب على حيطه|دفع صدر بميل|ضغط مايل بوزن/,"incline-push-up"],
    [/dead bug|ديد ب[ا]?ج/,"dead-bug"],
    [/plank shoulder tap|بلانك مع لمس الكتف/,"plank-shoulder-tap"],
    [/side plank|بلانك جانبي|سايد بلانك/,"side-plank"],
    [/plank|بلانك/,"plank"],
    [/bear hold|بير هولد|تحمل الدب/,"bear-hold"],
    [/bird dog|بيرد دوج|طائر الكلب/,"bird-dog"],
    [/alternating superman|سوبرمان بالتبادل/,"alternating-superman"],
    [/superman|سوبرمان/,"superman-hold"],
    [/mountain climber|ماونتن كلايمر|مونتن كلايمر/,"mountain-climber"],
    [/jumping jack|جامبينج جاك|جاك خفيف/,"jumping-jack"],
    [/high knees|رفع ركب/,"high-knees"],
    [/running in place|جري في المكان/,"running-in-place"],
    [/carioca|جري جانبي متقاطع/,"carioca"],
    [/side step|خطوه جانبيه|خطوات جانبيه|خطوات عرضيه/,"side-step"],
    [/standing knee raise|رفع ركبه واقف|رفع ركبه مع لف/,"standing-knee-raise"],
    [/cat.?cow|قط وفار|قطه.*بقره|تمدد القطه|اطاله قطه/,"cat-cow"],
    [/hip flexor|مثنيات الحوض|مثنويه الورك|شد مقدمه الورك/,"hip-flexor-stretch"],
    [/child'?s pose|child pose|وضعيه الطفل/,"child-s-pose"],
    [/hip hinge|ميل الحوض/,"hip-hinge-drill"],
    [/chair sit|قوم واقعد.*كرسي/,"chair-sit-to-stand"],
    [/squat pulse|نصف سكوات سريع/,"squat-pulse"],
    [/brisk walking|مشي سريع|مشي 20 دقيقه|مشي ٢٠ دقيقه/,"brisk-walking"],
    [/treadmill/,"treadmill-walking-running"],
    [/barbell curl/,"barbell-curl"],
    [/march in place/,"march-in-place"],[/butt kicks/,"butt-kicks"],
    [/step touch/,"step-touch"],[/standing oblique crunch/,"standing-oblique-crunch"],
    [/burpee/,"burpee"],[/squat jump/,"squat-jump"],[/lunge jump/,"lunge-jump"],
    [/skater jump/,"skater-jump"],[/shadow boxing/,"shadow-boxing"],
    [/fast feet/,"fast-feet"],[/heel tap/,"heel-tap"],[/toe tap/,"toe-tap"],
    [/chair step.?up/,"chair-step-up"],[/wall sit march/,"wall-sit-march"],
    [/dance cardio/,"dance-cardio-step"],[/standing cross crunch/,"standing-cross-crunch"],
    [/lateral shuffle/,"lateral-shuffle"],[/forward.?backward hop/,"forward-backward-hop"],
    [/invisible jump rope/,"invisible-jump-rope"],[/punch and kick/,"punch-and-kick-combo"],
    [/standing bicycle/,"standing-bicycle-crunch"],[/sumo squat pulse/,"sumo-squat-pulse"],
    [/reverse lunge knee/,"reverse-lunge-knee-drive"],[/bear crawl/,"bear-crawl-in-place"],
    [/low.?impact step jack/,"low-impact-step-jack"],[/knee drive punch/,"knee-drive-punch"],
    [/side.?to.?side hop/,"side-to-side-hop"],[/standing mountain/,"standing-mountain-climber"],
    [/curtsy lunge/,"curtsy-lunge-pulse"],[/front kick/,"front-kick-alternating"],
    [/side kick/,"side-kick-alternating"],[/squat to calf/,"squat-to-calf-raise"],
    [/plank jack/,"plank-jack"],[/donkey kick/,"donkey-kick-cardio"],
    [/march and punch/,"march-and-punch"]
  ];
  function norm(s){
    return String(s||"").toLowerCase()
      .replace(/[\u064b-\u0652\u0640]/g,"")
      .replace(/[إأآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي")
      .replace(/[_-]+/g," ").replace(/\s+/g," ").trim();
  }
  function slugify(s){return norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
  function imageSlug(src){
    return String(src||"").split("/").pop().replace(/\.(png|jpe?g|webp)$/i,"")
      .replace(/-(start|end)$/i,"").toLowerCase();
  }
  function gender(){return window.TRAINEE_GENDER==="female"?"female":
    (window.TRAINEE_GENDER==="male"?"male":"")}
  function available(g,s){return !!(g&&s&&AVAILABLE[g]&&AVAILABLE[g][s])}
  function slugFor(name,imageStart){
    var g=gender();if(!g)return null;
    var raw=imageSlug(imageStart),s=SLUG_ALIAS[raw]||raw;
    if(available(g,s))return s;
    if(raw&&s&&AVAILABLE.male[s]!==AVAILABLE.female[s])return null;
    var direct=slugify(name);
    if(available(g,direct))return direct;
    var n=norm(name);
    for(var i=0;i<NAME_RULES.length;i++){
      if(NAME_RULES[i][2]&&NAME_RULES[i][2]!==g)continue;
      if(NAME_RULES[i][0].test(n)){
        var hit=NAME_RULES[i][1];
        return available(g,hit)?hit:null;
      }
    }
    return null;
  }
  window.EXLIB_DATA=window.EXLIB_DATA||{male:{},female:{}};
  var pending={},queue=[],active=0,MAX=3;
  function pump(){
    while(active<MAX&&queue.length){
      var job=queue.shift();active++;
      var sc=document.createElement("script");
      sc.async=true;sc.src=job.url;
      sc.onload=function(){active--;job.done(true);pump()};
      sc.onerror=function(){active--;job.done(false);pump()};
      document.head.appendChild(sc);
    }
  }
  function dataFor(g,s){
    window.EXLIB_DATA.male=window.EXLIB_DATA.male||{};
    window.EXLIB_DATA.female=window.EXLIB_DATA.female||{};
    if(window.EXLIB_DATA[g][s])return window.EXLIB_DATA[g][s];
    if(typeof window.EXLIB_DATA[s]==="string"){
      window.EXLIB_DATA[g][s]=window.EXLIB_DATA[s];
      return window.EXLIB_DATA[g][s];
    }
    return null;
  }
  function load(g,s){
    var key=g+"/"+s;
    if(dataFor(g,s))return Promise.resolve(dataFor(g,s));
    if(pending[key])return pending[key];
    pending[key]=new Promise(function(resolve){
      queue.push({url:"exlib/"+g+"/"+encodeURIComponent(s)+".js?v="+VERSION,
        done:function(ok){resolve(ok?dataFor(g,s):null)}});
      pump();
    });
    return pending[key];
  }
  function paint(fig,url,name){
    var im=fig.querySelector("img");if(!im)return;
    im.width=800;im.height=450;im.loading="lazy";im.decoding="async";
    try{im.fetchPriority=fig.getAttribute("data-exlib-first")?"high":"low"}catch(e){}
    im.alt=name?("بداية ونهاية تمرين "+name):"بداية ونهاية التمرين";
    im.classList.add("tg-exlib-img");im.classList.remove("tg-ex-photo","is-female-pose","tg-ex-png");
    im.style.cssText="";
    if(im.getAttribute("src")!==url)im.src=url;
    var pic=fig.querySelector("picture");
    if(pic&&im.parentNode===pic)fig.insertBefore(im,pic),pic.remove();
    var b=fig.querySelector("b");if(b){b.textContent="بداية / نهاية";b.style.display=""}
    fig.removeAttribute("data-v");fig.setAttribute("data-exlib-ready","1");
    fig.setAttribute("aria-label","صورة بداية ونهاية التمرين");
  }
  var observer=("IntersectionObserver" in window)?new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting)return;
      observer.unobserve(en.target);request(en.target);
    });
  },{rootMargin:"120px 0px"}):null;
  function request(fig){
    var g=fig.getAttribute("data-exlib-gender"),s=fig.getAttribute("data-exlib-slug");
    if(!g||!s||fig.getAttribute("data-exlib-loading"))return;
    fig.setAttribute("data-exlib-loading","1");
    load(g,s).then(function(url){
      if(url&&gender()===g)paint(fig,url,fig.getAttribute("data-ex-name")||"");
      else fig.removeAttribute("data-exlib-loading");
    });
  }
  function prepare(fig){
    var g=gender();if(!g)return;
    var name=fig.getAttribute("data-ex-name")||"",
        image=fig.getAttribute("data-ex-image")||fig.getAttribute("data-ek")||"",
        s=slugFor(name,image);
    var head=fig.closest?fig.closest(".tg-ex-head"):null;
    if(!s){
      fig.setAttribute("data-exlib-unmapped","1");
      if(head)head.classList.remove("has-exlib");
      return;
    }
    fig.removeAttribute("data-exlib-unmapped");
    fig.setAttribute("data-exlib","1");
    fig.setAttribute("data-exlib-gender",g);
    fig.setAttribute("data-exlib-slug",s);
    if(head){head.classList.add("has-exlib");head.classList.remove("has-png","has-photo","has-pair")}
    var b=fig.querySelector("b");if(b)b.textContent="بداية / نهاية";
    fig.removeAttribute("data-v");
    if(dataFor(g,s))paint(fig,dataFor(g,s),name);
    else if(observer)observer.observe(fig);
    else request(fig);
  }
  function apply(){
    if(!gender())return;
    var figs=document.querySelectorAll(".tg-ex-fig");
    if(figs[0])figs[0].setAttribute("data-exlib-first","1");
    figs.forEach(prepare);
  }
  var timer=0;
  function schedule(){if(timer)return;timer=setTimeout(function(){timer=0;apply()},40)}
  if(window.MutationObserver){
    new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
  }
  var tries=0,iv=setInterval(function(){
    apply();if(gender()||++tries>80)clearInterval(iv);
  },350);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply);
  else apply();
  window.EXLIB={apply:apply,slugFor:slugFor,load:load,version:VERSION,available:AVAILABLE};
})();

/* lib1 deploy retry 2026-12-16 */
/* lib1 deploy retry 2 */
