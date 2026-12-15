/* v142 functional reference header: menu drawer + EN label toggle */
(function(){
 var header=document.querySelector('.top'); if(!header)return;
 var tools=document.createElement('div'); tools.className='ref-tools';
 tools.innerHTML='<button class="ref-menu" type="button" aria-label="القائمة" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><button class="ref-lang" type="button" aria-label="English">EN</button>';
 header.appendChild(tools);
 var drawer=document.createElement('nav'); drawer.className='ref-drawer'; drawer.setAttribute('aria-label','قائمة الموقع');
 drawer.innerHTML='<a href="index.html">الرئيسية</a><a href="plans.html">الباقات</a><a href="calculator.html">حاسبة السعرات</a><a href="faq.html">الأسئلة</a><a href="trainee.html">منطقة المتدربين</a>';
 document.body.appendChild(drawer);
 var menu=tools.querySelector('.ref-menu');
 menu.addEventListener('click',function(){var open=drawer.classList.toggle('open');menu.setAttribute('aria-expanded',open?'true':'false');});
 drawer.addEventListener('click',function(){drawer.classList.remove('open');menu.setAttribute('aria-expanded','false');});
 var dict={'د. إسلام راشد':'Dr Eslam Rashed','الرئيسية':'Home','الباقات':'Packages','الحاسبة':'Calculator','الأسئلة':'FAQ','حسابي':'Account','جسمك يستاهل خطة تفهمه':'Your body deserves a plan that understands it','ابدأ رحلتك الآن':'Start your journey','احسب سعراتك':'Calculate calories','احسب سعراتك الحرارية':'Calculate your calories','الباقات المتاحة':'Available packages','كيف تبدأ الرحلة؟':'How to start?','بوابة المتدربين':'Trainee portal','تسجيل الدخول':'Log in','إنشاء حساب':'Create account','اشترك الآن':'Subscribe now','احسب الآن':'Calculate now','ابعت النتيجة واتساب':'Send result on WhatsApp','كلمني واتساب':'WhatsApp me','تدريب مخصص':'Custom training','تغذية مخصصة':'Custom nutrition','متابعة مستمرة':'Continuous follow-up','نتائج حقيقية':'Real results','تمريني':'My workout','تغذيتي':'My nutrition','تقدمي':'My progress','اختر باقتك':'Choose your package','املأ البيانات':'Fill your details','تواصل معنا':'Contact us','استلم جدولك وابدأ المتابعة':'Get your plan and start'};
 var originals=[],english=false,lang=tools.querySelector('.ref-lang');
 function apply(){
  var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[];
  while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(function(n){var t=n.nodeValue.trim().replace(/\s+/g,' ');if(!english&&dict[t]){originals.push([n,n.nodeValue]);n.nodeValue=n.nodeValue.replace(t,dict[t]);}});
  if(english){originals.forEach(function(p){p[0].nodeValue=p[1];});originals=[];}
  english=!english;lang.textContent=english?'عربي':'EN';lang.setAttribute('aria-label',english?'العربية':'English');
  document.documentElement.lang=english?'en':'ar';
 }
 lang.addEventListener('click',apply);
})();
