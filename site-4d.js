(function(){
  var boy=document.getElementById('charBoy'),girl=document.getElementById('charGirl');
  if(boy){var bv=boy.dataset.pose||'POSE_COACH';if(window[bv])boy.src=window[bv];}
  if(girl){var gv=girl.dataset.pose||'POSE_F_COACH';if(window[gv])girl.src=window[gv];}
  document.querySelectorAll('img[data-pose]').forEach(function(img){var v=img.dataset.pose;if(window[v])img.src=window[v];});
  var goalOut=document.getElementById('goalOut'),chosenGoal='';
  document.querySelectorAll('.goal').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('.goal').forEach(function(x){x.setAttribute('aria-pressed','false')});
      b.setAttribute('aria-pressed','true');chosenGoal=b.dataset.goal;
      goalOut.textContent='هدفك: '+chosenGoal+'. الخطوة الجاية: احسب سعراتك تحت وابعت النتيجة واتساب.';
      var g=document.getElementById('goal');
      if(g){g.value=chosenGoal==='خسارة دهون'?'-500':chosenGoal==='بناء عضلات'?'300':'0';}
    });
  });
  var form=document.getElementById('calcForm');
  if(form)form.addEventListener('submit',function(e){
    e.preventDefault();
    var sex=document.getElementById('sex').value,
        age=+document.getElementById('age').value,
        weight=+document.getElementById('weight').value,
        height=+document.getElementById('height').value,
        activity=+document.getElementById('activity').value,
        goal=+document.getElementById('goal').value,
        err=document.getElementById('calcErr');
    if(!(age>=10&&age<=100&&weight>=30&&weight<=300&&height>=120&&height<=230)){
      err.textContent='راجع العمر والوزن والطول، فيه رقم ناقص أو مش منطقي.';return;
    }
    err.textContent='';
    var bmr=10*weight+6.25*height-5*age+(sex==='male'?5:-161);
    var cal=Math.round(bmr*activity+goal);
    var protein=Math.round(weight*1.8);
    var fat=Math.round(cal*0.25/9);
    var carb=Math.max(0,Math.round((cal-protein*4-fat*9)/4));
    document.getElementById('outCal').textContent=cal;
    document.getElementById('outPro').textContent=protein;
    document.getElementById('outCarb').textContent=carb;
    document.getElementById('outFat').textContent=fat;
    document.getElementById('calcOut').hidden=false;
    var goalText=document.getElementById('goal').selectedOptions[0].textContent;
    var msg='أهلًا دكتور إسلام، حسبت سعراتي من الموقع:\n'+
      'النوع: '+(sex==='male'?'ذكر':'أنثى')+'\nالعمر: '+age+'\nالوزن: '+weight+' كجم\nالطول: '+height+' سم\n'+
      'الهدف: '+goalText+(chosenGoal?' ('+chosenGoal+')':'')+'\n'+
      'السعرات: '+cal+' سعرة/يوم\nبروتين: '+protein+' جم\nكارب: '+carb+' جم\nدهون: '+fat+' جم\nعايز أبدأ كوتشينج أونلاين.';
    var wa=document.getElementById('waSend');
    wa.href='https://wa.me/201094042817?text='+encodeURIComponent(msg);
    wa.removeAttribute('aria-disabled');
    wa.textContent='ابعت النتيجة لدكتور إسلام واتساب';
  });
})();
