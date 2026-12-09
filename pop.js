(function(){
var F={
avocado:'<svg viewBox="0 0 100 110"><path d="M50 4C72 4 86 34 86 66c0 28-16 42-36 42S14 94 14 66C14 34 28 4 50 4Z" fill="#3f7d20" stroke="#000" stroke-width="4"/><path d="M50 14C66 14 77 38 77 66c0 22-12 34-27 34S23 88 23 66C23 38 34 14 50 14Z" fill="#d6ea72"/><circle cx="50" cy="72" r="15" fill="#8a4b1f" stroke="#000" stroke-width="3"/><circle cx="45" cy="67" r="4" fill="#c98a52"/></svg>',
banana:'<svg viewBox="0 0 120 100"><path d="M10 30C30 80 80 95 112 58c-4-6-10-8-14-6C74 74 40 66 22 24Z" fill="#ffd52e" stroke="#000" stroke-width="4" stroke-linejoin="round"/><path d="M10 30l8-10 6 6" fill="#6b4a1a" stroke="#000" stroke-width="4" stroke-linejoin="round"/></svg>',
eggs:'<svg viewBox="0 0 120 90"><ellipse cx="38" cy="50" rx="26" ry="32" fill="#fff4e0" stroke="#000" stroke-width="4"/><ellipse cx="82" cy="54" rx="26" ry="32" fill="#fff" stroke="#000" stroke-width="4" transform="rotate(12 82 54)"/><path d="M28 36c4-8 10-10 14-10" stroke="#000" stroke-width="3" fill="none" stroke-linecap="round" opacity=".3"/></svg>',
broccoli:'<svg viewBox="0 0 100 100"><rect x="42" y="56" width="16" height="40" rx="6" fill="#9bd14a" stroke="#000" stroke-width="4"/><circle cx="30" cy="46" r="20" fill="#2f9e3a" stroke="#000" stroke-width="4"/><circle cx="70" cy="46" r="20" fill="#2f9e3a" stroke="#000" stroke-width="4"/><circle cx="50" cy="28" r="22" fill="#38b24a" stroke="#000" stroke-width="4"/></svg>',
salmon:'<svg viewBox="0 0 140 80"><path d="M6 40C30 6 90 6 128 28c8 6 8 18 0 24C90 74 30 74 6 40Z" fill="#ff7a59" stroke="#000" stroke-width="4"/><path d="M30 30c20-8 50-8 80 0M26 42c26-6 62-6 90 2M32 54c20 4 48 4 72-2" stroke="#ffe3d6" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
nuts:'<svg viewBox="0 0 120 90"><path d="M20 50c0-24 24-34 34-28 8 6 4 30-10 40-10 6-24 2-24-12Z" fill="#c68642" stroke="#000" stroke-width="4"/><path d="M60 30c0-20 22-26 30-20 8 8 2 28-10 36-10 6-20 2-20-16Z" fill="#a8672a" stroke="#000" stroke-width="4"/><path d="M62 70c0-14 14-22 24-18 10 6 8 22-4 28-10 4-20 0-20-10Z" fill="#d79a52" stroke="#000" stroke-width="4"/></svg>'};
if(window.__IMG)for(var k in window.__IMG)F[k]='<img alt="" width="512" height="512" src="'+window.__IMG[k]+'">';
var P=[['avocado',2,52,9,-12,.5],['banana',33,6,10,18,.8],['eggs',48,58,10,8,1],['broccoli',44,30,7,-8,.6],['salmon',3,5,11,-10,.9],['nuts',33,70,8,14,.7]];
var fd=document.querySelector('.hero2 .foods');
if(fd)fd.innerHTML=P.map(function(p,i){return '<span class="fd" style="left:'+p[1]+'%;top:'+p[2]+'%;width:'+p[3]+'vw;--r:'+p[4]+'deg;--d:'+p[5]+';animation-delay:'+(i*.35)+'s">'+F[p[0]]+'</span>'}).join('')
+'<svg class="arr a1" viewBox="0 0 160 90"><path d="M6 12C40 4 90 20 100 52c4 12 0 22-6 28M94 80l-14-10M94 80l12-16" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="arr a2" viewBox="0 0 120 120"><path d="M10 100C20 40 70 20 104 26M104 26l-16-8M104 26l-8 16" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="stk s1">CPT</span><span class="stk s2" data-ar="الأزهر" data-en="Al-Azhar">الأزهر</span>';
/* step icons */
var IC=['<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>','<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 10a4 4 0 0 1 8 0M12 10l2-2"/>','<path d="M12 7c-2-2-6-1-6 4 0 4 3 9 6 8 3 1 6-4 6-8 0-5-4-6-6-4z"/><path d="M12 7c0-2 1-3 3-3"/>','<circle cx="12" cy="13" r="8"/><path d="M12 13l3-3M9 3h6"/>'];
document.querySelectorAll('#how .step').forEach(function(e,i){var s=document.createElement('span');s.className='sic';s.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC[i%4]+'</svg>';e.appendChild(s)});
/* polaroid photo placeholders */

/* whatsapp banner + footer tagline */
var f=document.querySelector('footer');
if(f){var b=document.createElement('section');b.className='wab';b.innerHTML='<div class="wrap"><div><h2 data-ar="خلينا نبدأ <em>النهاردة</em>" data-en="Let us start <em>today</em>">خلينا نبدأ <em>النهاردة</em></h2><p data-ar="ابعتلي على واتساب وهنظبط خطتك." data-en="Message me on WhatsApp and we will set up your plan.">ابعتلي على واتساب وهنظبط خطتك.</p></div><a class="btn wa" href="https://wa.me/201094042817" target="_blank" rel="noopener" data-ar="تواصل معي الآن" data-en="Message me now"><svg class="wa-ic" viewBox="0 0 24 24"><use href="#wa"/></svg><span>تواصل معي الآن</span></a></div>';f.parentNode.insertBefore(b,f);
var g=document.createElement('div');g.className='bigtag';g.innerHTML='<span data-ar="خطتك العلمية " data-en="Your science-based plan ">خطتك العلمية </span><em data-ar="لتحويل جسمك" data-en="to transform your body">لتحويل جسمك</em>';f.insertBefore(g,f.firstChild)}
/* mouse parallax on foods */
var h=document.querySelector('.hero2');
if(h&&matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){h.addEventListener('mousemove',function(e){var r=h.getBoundingClientRect();h.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));h.style.setProperty('--py2',((e.clientY-r.top)/r.height-.5).toFixed(3))})}
})();
(function(){var s=document.querySelectorAll('#how,#nutrition,#calc,#results,#plans,#app,#faq,#book');if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08});
s.forEach(function(el){Array.prototype.forEach.call(el.children,function(c){c.classList.add('rv');io.observe(c)})});})();

/* ===== pop2: reference look, dividers, food layers, plan interactions, intro signature ===== */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function ld(src){var s=document.createElement('script');s.src=src;s.defer=true;document.body.appendChild(s)}
if(!$('script[src*="trans.js"]'))ld('trans.js');
var lk=document.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?family=Cairo:wght@900&family=Reem+Kufi:wght@700&family=Katibeh&family=Rubik:wght@900&display=swap';document.head.appendChild(lk);
var IMG=window.__IMG||{};
var SV={apple:'<svg viewBox="0 0 100 110"><path d="M50 30C30 14 8 30 14 62c5 26 24 44 36 38 12 6 31-12 36-38 6-32-16-48-36-32Z" fill="#7ed321" stroke="#000" stroke-width="4"/><path d="M50 30c0-12 6-20 14-24" stroke="#000" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 48c0-8 6-12 10-12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/></svg>',
pepper:'<svg viewBox="0 0 100 120"><path d="M40 20c26-4 50 20 40 52-8 26-30 40-46 44 10-30-6-52-14-62 4-12 10-30 20-34Z" fill="#e8281c" stroke="#000" stroke-width="4"/><path d="M40 20c0-8 8-14 14-12" stroke="#000" stroke-width="5" fill="#2f9e3a" stroke-linecap="round"/></svg>',
steak:'<svg viewBox="0 0 140 100"><path d="M10 50C8 22 44 8 80 12c36 4 58 22 52 48-6 28-44 34-76 30C26 86 12 76 10 50Z" fill="#c8453a" stroke="#000" stroke-width="4"/><ellipse cx="86" cy="48" rx="18" ry="13" fill="#fbe2d0" stroke="#000" stroke-width="3"/></svg>',
bottle:'<svg viewBox="0 0 70 130"><rect x="22" y="4" width="26" height="16" rx="4" fill="#111"/><path d="M18 22h34c8 10 10 20 10 34v60c0 8-6 12-12 12H20c-6 0-12-4-12-12V56c0-14 2-24 10-34Z" fill="#35e0ff" stroke="#000" stroke-width="4"/><rect x="14" y="60" width="42" height="30" fill="#fff" opacity=".55"/></svg>'};
function food(k){if(IMG[k])return '<img alt="" width="256" height="256" src="'+IMG[k]+'">';
var sv=SV[k];if(sv)return sv;return ''}
window.__popFood=food;
/* nuts svg from original set */
SV.nuts='<svg viewBox="0 0 120 90"><path d="M20 50c0-24 24-34 34-28 8 6 4 30-10 40-10 6-24 2-24-12Z" fill="#c68642" stroke="#000" stroke-width="4"/><path d="M60 30c0-20 22-26 30-20 8 8 2 28-10 36-10 6-20 2-20-16Z" fill="#a8672a" stroke="#000" stroke-width="4"/></svg>';
function stk(k,tilt){var d=document.createElement('span');d.className='popart-food-sticker';d.style.setProperty('--t',(tilt||12)+'deg');d.innerHTML=food(k);return d}
window.__popStk=stk;

/* ---- Cairo Black headings ---- */
document.body.classList.add('pop2');

/* ---- nav: extra pages ---- */
var ul=$('header .nav ul');


/* ---- hero: edge foods, halftone, marker arrows, CTA text ---- */
var h=$('.hero2');
if(h){
 var eL=document.createElement('span');eL.className='edge e-l';eL.innerHTML=food('broccoli');
 var eR=document.createElement('span');eR.className='edge e-r';eR.innerHTML=food('banana');
 h.appendChild(eL);h.appendChild(eR);
 var hc=$('.hcol',h);
 var cta=$('.ctas .btn.wa span',h);if(cta){cta.setAttribute('data-ar','احجز جلستك الآن');cta.setAttribute('data-en','Book your session now');cta.textContent=(document.documentElement.getAttribute('lang')==='en')?'Book your session now':'احجز جلستك الآن'}
 var ar=document.createElement('div');ar.className='marker-arrows';ar.setAttribute('aria-hidden','true');
 ar.innerHTML='<svg class="ma1" viewBox="0 0 200 120"><path d="M8 20C50 6 120 14 150 62c6 10 8 22 6 34M156 96l-18-14M156 96l16-18" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="ma2" viewBox="0 0 200 120"><path d="M190 100C150 112 80 100 56 54 50 44 48 32 50 22M50 22L34 38M50 22L68 34" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="mk">هنا!</span>';
 var ctas=$('.ctas',h);if(ctas){ctas.style.position='relative';ctas.appendChild(ar)}
}

/* ---- tilted badge strip bridging hero into next section ---- */
var trust=$('.strip.trust')||$('#how');
if(trust){
 var bs=document.createElement('div');bs.className='bstrip';bs.setAttribute('aria-hidden','true');
 var t1=['برامج مبنية على أسس علمية','★','معيد بجامعة الأزهر','★','اللجنة العلمية بكيان شباب الرياضين','★','محاضر في كورس CPT','★'];
 var t2=['تمرين بخطة = نتيجة بدليل','✦','تدريب + تغذية','✦','علوم الرياضة','✦','CPT','✦'];
 function row(c,a){var s=a.map(function(x){return '<span>'+x+'</span>'}).join('');return '<div class="band '+c+'"><div class="mq">'+s+s+s+s+'</div></div>'}
 bs.innerHTML=row('bd1',t1)+row('bd2',t2);
 var ft=document.querySelector('footer');if(ft&&ft.parentNode){ft.parentNode.insertBefore(bs,ft.nextSibling);bs.style.cssText='margin:26px 0 -20px;overflow:hidden'}else trust.parentNode.insertBefore(bs,trust);
}

/* ---- torn-paper dividers between sections (no border line) ---- */
function rnd(a,b){return a+Math.random()*(b-a)}
function tornPath(off,seed){var pts=[],n=44,w=1000,i,y;for(i=0;i<=n;i++){y=off+14+Math.sin(i*1.7+seed)*5+rnd(-9,9);pts.push((i*w/n).toFixed(1)+','+y.toFixed(1))}
return 'M0,'+pts[0].split(',')[1]+' L'+pts.join(' L')+' L1000,60 L0,60Z'}
var targets=$$('main>section, .strip.trust, .wab, footer');
targets.forEach(function(t,i){
 if(!t.previousElementSibling)return;
 var cs=getComputedStyle(t),c=cs.backgroundColor;if(!c||c==='rgba(0, 0, 0, 0)'||c==='transparent')c='#FFF4E0';
 var d=document.createElement('div');d.className='tdiv';d.setAttribute('aria-hidden','true');
 var seed=i*3.1;
 d.innerHTML='<svg viewBox="0 0 1000 60" preserveAspectRatio="none"><path class="tk" d="'+tornPath(-8,seed)+'" fill="#111"/><path class="tc" d="'+tornPath(3,seed+1)+'" fill="'+c+'"/></svg>';
 t.parentNode.insertBefore(d,t);
});

/* ---- sticky notes: tape on step cards + clips and doodles in the gaps ---- */
$$('#how .step').forEach(function(s,i){var t=document.createElement('i');t.className='tape tp';s.appendChild(t);s.classList.add('sticky','sk'+(i%4))});
var steps=$('#how .steps');
if(steps){
 var clip='<svg viewBox="0 0 40 90"><path d="M12 80V24C12 6 32 6 32 24v50c0 10-14 10-14 0V30" fill="none" stroke="#8c939b" stroke-width="5" stroke-linecap="round"/><path d="M12 80V24C12 6 32 6 32 24v50c0 10-14 10-14 0V30" fill="none" stroke="#e8edf2" stroke-width="2" stroke-linecap="round"/></svg>';
 var dumb='<svg viewBox="0 0 120 50"><path d="M30 25h60" stroke="#111" stroke-width="6" stroke-linecap="round"/><rect x="12" y="8" width="14" height="34" rx="4" fill="#C8FF2E" stroke="#111" stroke-width="4"/><rect x="94" y="8" width="14" height="34" rx="4" fill="#C8FF2E" stroke="#111" stroke-width="4"/><rect x="2" y="16" width="8" height="18" rx="3" fill="#fff" stroke="#111" stroke-width="4"/><rect x="110" y="16" width="8" height="18" rx="3" fill="#fff" stroke="#111" stroke-width="4"/></svg>';
 var bite='<svg viewBox="0 0 100 110"><path d="M50 30C30 14 8 30 14 62c5 26 24 44 36 38 12 6 31-12 36-38 2-10 0-18-4-24-6 2-12-2-12-8-6-2-12-4-20 0Z" fill="#fff" stroke="#111" stroke-width="4"/><path d="M50 30c0-12 6-20 14-24" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
 var D=[['clipx c1',clip],['clipx c2',clip],['clipx c3',clip],['dood d1',dumb],['dood d2',bite]];
 D.forEach(function(x){var e=document.createElement('span');e.className=x[0];e.setAttribute('aria-hidden','true');e.innerHTML=x[1];steps.appendChild(e)});
}

/* ---- per-section floating food collage layer (behind content, parallax on scroll) ---- */
var LAY={how:[['avocado',10,4,-14,.5,'110px'],['eggs',80,58,8,.9,'120px']],nutrition:[['broccoli',3,45,-25,.6,'90px'],['salmon',84,12,-10,.9,'130px'],['nuts',50,82,14,.4,'110px']],calc:[['banana',90,70,40,.7,'120px'],['apple',4,18,-12,.5,'90px']],results:[['avocado',92,12,15,.6,'110px'],['broccoli',2,60,-25,.8,'90px']],plans:[['nuts',3,8,10,.6,'100px'],['salmon',90,76,-8,.8,'130px'],['broccoli',44,2,6,.4,'80px']],faq:[['banana',92,60,40,.7,'120px'],['pepper',3,20,-14,.5,'80px']],book:[['avocado',3,10,15,.5,'100px'],['eggs',90,60,-10,.8,'110px']]};
var floaters=[];
Object.keys(LAY).forEach(function(id){var sec=document.getElementById(id);if(!sec)return;
 var L=document.createElement('div');L.className='bg-food-collage-layer';L.setAttribute('aria-hidden','true');
 LAY[id].forEach(function(f,i){var s=stk(f[0],f[3]);s.classList.add('fl-'+f[0]);s.style.cssText+=';position:absolute;left:'+f[1]+'%;top:'+f[2]+'%;width:'+f[5]+';--sp:'+f[4];L.appendChild(s);floaters.push(s)});
 sec.insertBefore(L,sec.firstChild)});
$$('.hero2 .fd').forEach(function(f){f.dataset.sp=f.style.getPropertyValue('--d')||.6;floaters.push(f)});
if(!reduce){var tk=0,tkp=null;function upd(){tk=0;var vh=innerHeight,i,f,r,w=[],tw=[];
 if(/[?&]perf=0/.test(location.search)){floaters.forEach(function(f){var r=f.getBoundingClientRect();if(r.bottom<-300||r.top>vh+300)return;var sp=parseFloat(f.style.getPropertyValue('--sp')||f.dataset.sp||.5);f.style.setProperty('--par',((r.top+r.height/2-vh/2)*sp*-.35).toFixed(1)+'px')});$$('.tdiv .tk').forEach(function(p){var r=p.getBoundingClientRect();p.style.transform='translateX('+(((r.top/vh)-.5)*26).toFixed(1)+'px)'});return}
 /* perf: read all positions first, then write (no layout thrash); skip offscreen dividers. revert: ?perf=0 */
 for(i=0;i<floaters.length;i++){f=floaters[i];r=f.getBoundingClientRect();if(r.bottom<-300||r.top>vh+300)continue;var sp=parseFloat(f.style.getPropertyValue('--sp')||f.dataset.sp||.5);w.push([f,((r.top+r.height/2-vh/2)*sp*-.35).toFixed(1)+'px'])}
 if(!tkp)tkp=$$('.tdiv .tk');
 for(i=0;i<tkp.length;i++){r=tkp[i].getBoundingClientRect();if(r.bottom<-120||r.top>vh+120)continue;tw.push([tkp[i],'translateX('+(((r.top/vh)-.5)*26).toFixed(1)+'px)'])}
 for(i=0;i<w.length;i++)w[i][0].style.setProperty('--par',w[i][1]);
 for(i=0;i<tw.length;i++)tw[i][0].style.transform=tw[i][1]}
 addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(upd)}},{passive:true});upd()}

/* ---- plans: neon tape pins, food falls into card on hover ---- */
$$('#plans .plan').forEach(function(p,i){
 var a=document.createElement('i');a.className='ntape nt-t';var b=document.createElement('i');b.className='ntape nt-b';p.appendChild(a);p.appendChild(b);
 var keys=i===1?['broccoli','nuts','eggs']:i===0?['nuts','broccoli']:['salmon','nuts','broccoli'];
 var box=document.createElement('div');box.className='fall';box.setAttribute('aria-hidden','true');
 keys.forEach(function(k,j){var s=stk(k,[-14,10,-6][j]);s.style.setProperty('--j',j);box.appendChild(s)});
 p.appendChild(box);
});

/* ---- results: polaroid captions and wide neon bar behind ---- */

var trios=$$('#results .trio');var rt=trios[trios.length-1];
if(rt){rt.style.position='relative';var bar=document.createElement('a');bar.className='cbar behind';bar.href='https://wa.me/201094042817';bar.target='_blank';bar.rel='noopener';bar.textContent='تواصل معي الآن';rt.insertBefore(bar,rt.firstChild)}
var faq=$('#faq');
if(faq){var bar2=document.createElement('a');bar2.className='cbar front';bar2.href='https://wa.me/201094042817';bar2.target='_blank';bar2.rel='noopener';bar2.innerHTML='<span>تواصل معي الآن</span><span>تواصل معي الآن</span><span>تواصل معي الآن</span>';faq.appendChild(bar2)}

/* ---- anatomy: orange neon lines from muscles to round sticker badges ---- */
function anatLines(){var fig0=$('.anat .fig');if(!fig0)return;var fig=fig0.parentElement;fig.style.position='relative';if($('.nl',fig))return;
 var hs=$$('.hs',fig0);if(!hs.length)return;
 var fr=fig.getBoundingClientRect();if(!fr.width)return;
 var B=[['chest','تطوير العضلة = باقة 3 شهور','#plans'],['abs','احسب سعراتك','#calc'],['quads','شوف الباقات','#plans'],['biceps','احجز جلسة','#book']];
 var ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('class','nl');svg.setAttribute('viewBox','0 0 '+fr.width+' '+fr.height);
 var out='';
 B.forEach(function(b,i){var h0=hs.filter(function(x){return x.dataset.k===b[0]})[0];if(!h0)return;var r=h0.getBoundingClientRect();var x=r.left-fr.left+r.width/2,y=r.top-fr.top+r.height/2;
  var left=(i%2===0);var f0=fig0.getBoundingClientRect();var ft=f0.top-fr.top,fl=f0.left-fr.left,fR=fl+f0.width;var bx=left?fl-10:fR+10;var by=left?y+(i<2?-10:30):ft+30+(i>>1)*100;
  var ln=document.createElementNS(ns,'path');ln.setAttribute('d','M'+x+','+y+' L'+(left?x-40:x+40)+','+by+' L'+bx+','+by);ln.setAttribute('class','nline');svg.appendChild(ln);
  var a=document.createElement('a');a.href=b[2];a.className='nbadge';a.style.left=bx+'px';a.style.top=by+'px';a.textContent=b[1];fig.appendChild(a)});
 fig.appendChild(svg)}
setTimeout(anatLines,600);addEventListener('load',function(){setTimeout(anatLines,400)});

/* ---- calculator: foods grow with inputs ---- */
var calc=$('#calc .calc');
if(calc){var gl=$('#goal'),cg=document.createElement('div');cg.className='calcfoods';cg.setAttribute('aria-hidden','true');
 var cs1=stk('steak',-8),cs2=stk('eggs',10),cs3=stk('salmon',-4);cs1.classList.add('cf-steak');cs2.classList.add('cf-eggs');cs3.classList.add('cf-salmon');cg.appendChild(cs1);cg.appendChild(cs2);cg.appendChild(cs3);calc.appendChild(cg);
 function sz(){var g=gl?gl.value:'keep',w=+($('#w')||{value:80}).value;var k=g==='bulk'?1.5:g==='cut'?.8:1;cg.style.setProperty('--gk',k);cg.style.setProperty('--wk',(.8+w/160).toFixed(2))}
 ['goal','w','h','age'].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener('input',sz)});sz()}

/* ---- intro opener: portrait replaced by handwritten signature (placeholder text until the real signature file arrives) ---- */
function sig(){$$('#intro .ip').forEach(function(e){e.style.backgroundImage='none';e.style.filter='none';e.innerHTML='<span class="sigtxt">د. إسلام راشد</span>'})}
if($('#intro'))sig();else setTimeout(sig,0);
document.addEventListener('DOMContentLoaded',sig);
})();

/* ===== pop3: home mockup match ===== */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function setT(el,ar,en){if(!el)return;el.setAttribute('data-ar',ar);el.setAttribute('data-en',en);el.textContent=document.documentElement.getAttribute('lang')==='en'?en:ar}
/* nav */
var ul=$('header .nav ul');
if(ul){ul.innerHTML=[['#top','الرئيسية','Home'],['#nutrition','التغذية','Nutrition'],['#calc','حاسبة السعرات','Calorie calculator'],['#results','النتائج','Results'],['#plans','الباقات','Packages'],['#faq','الأسئلة الشائعة','FAQ'],['account.html','حسابي','My account'],['track.html','تتبّعي','Tracking']].map(function(x){return '<li><a href="'+x[0]+'" data-ar="'+x[1]+'" data-en="'+x[2]+'">'+x[1]+'</a></li>'}).join('');if(document.documentElement.getAttribute('lang')==='en'){ul.querySelectorAll('[data-en]').forEach(function(e){e.innerHTML=e.dataset.en})}}
setT($('header .nav .tools .btn.wa span'),'احجز جلسة','Book a session');
/* headline */
var h=$('.hero2 h1');if(h){setT($('span',h),'جسمك يستاهل','Your body deserves it');var em=$('em',h);if(em){em.setAttribute('data-ar','خطة تفهمه');em.setAttribute('data-en','a plan that gets it');em.textContent=document.documentElement.getAttribute('lang')==='en'?'a plan that gets it':'خطة تفهمه'}}
/* halftone over coach */
var img=$('#hero'),pp=$('.hero2 .paper');
if(img&&pp){var d=document.createElement('div');d.className='ht';var u='url("'+img.getAttribute('src')+'")';d.style.webkitMaskImage=u;d.style.maskImage=u;pp.appendChild(d)}
/* second banana */
var fds=$$('.hero2 .fd');if(fds[1]){var c=fds[1].cloneNode(true);c.classList.add('x2');fds[1].parentNode.appendChild(c)}
/* seal */
var hero=$('.hero2');
if(hero){var s=document.createElement('div');s.className='seal';s.innerHTML='<svg viewBox="0 0 48 48"><path d="M24 2l4 4 6-1 2 6 6 2-1 6 4 4-4 4 1 6-6 2-2 6-6-1-4 4-4-4-6 1-2-6-6-2 1-6-4-4 4-4-1-6 6-2 2-6 6 1z" fill="#C8FF2E" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="22" r="8" fill="#fff" stroke="#111" stroke-width="2.5"/><path d="M18 30l-3 14 9-5 9 5-3-14" fill="#FF5A1F" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/></svg><span>10+ سنوات خبرة</span>';hero.appendChild(s)}
/* calculator illustration */
var calc=$('#calc .calc');
if(calc){var ci=document.createElement('div');ci.className='calc-ill';ci.setAttribute('aria-hidden','true');ci.innerHTML='<svg viewBox="0 0 100 130"><rect x="6" y="6" width="88" height="118" rx="10" fill="#FFF4E0" stroke="#111" stroke-width="5"/><rect x="16" y="16" width="68" height="26" rx="4" fill="#C8FF2E" stroke="#111" stroke-width="4"/><g fill="#111"><rect x="16" y="54" width="16" height="14" rx="3"/><rect x="42" y="54" width="16" height="14" rx="3"/><rect x="68" y="54" width="16" height="14" rx="3"/><rect x="16" y="76" width="16" height="14" rx="3"/><rect x="42" y="76" width="16" height="14" rx="3"/><rect x="68" y="76" width="16" height="14" rx="3" fill="#FF5A1F"/><rect x="16" y="98" width="16" height="14" rx="3"/><rect x="42" y="98" width="16" height="14" rx="3"/></g></svg>';calc.appendChild(ci)}
/* before / after captions on the first two polaroids (placeholders stay) */
var caps=$$('#results .rc .cap');
if(caps[0])setT(caps[0],'قبل','Before');if(caps[1])setT(caps[1],'بعد','After');
/* WA bar text */
var wh=$('.wab h2');if(wh){wh.setAttribute('data-ar','تواصل معنا الآن عبر واتساب');wh.setAttribute('data-en','Contact us now on WhatsApp');wh.textContent='تواصل معنا الآن عبر واتساب'}
})();
(function(){
function redo(){var fig0=document.querySelector('.anat .fig');if(!fig0)return;var fig=fig0.parentElement;
 fig.querySelectorAll('.nl,.nbadge').forEach(function(e){e.remove()});
 var hs=[].slice.call(fig0.querySelectorAll('.hs'));var fr=fig.getBoundingClientRect();if(!fr.width)return;
 var f0=fig0.getBoundingClientRect(),fl=f0.left-fr.left,fR=fl+f0.width,cx=fl+f0.width/2;
 var B={chest:['تطوير العضلة = باقة 3 شهور','#plans'],abs:['احسب سعراتك','#calc'],quads:['شوف الباقات','#plans'],biceps:['احجز جلسة','#book']};
 var items=[],seen={};hs.forEach(function(h){var b=B[h.dataset.k];if(!b)return;var r=h.getBoundingClientRect();var o={b:b,x:r.left-fr.left+r.width/2,y:r.top-fr.top+r.height/2};var p=seen[h.dataset.k];if(p){if(o.x>p.x){items[items.indexOf(p)]=o;seen[h.dataset.k]=o}}else{seen[h.dataset.k]=o;items.push(o)}});
 var ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('class','nl');svg.setAttribute('viewBox','0 0 '+fr.width+' '+fr.height);
 [true,false].forEach(function(left){var side=items.filter(function(i){return !left?true:false}).sort(function(a,b){return a.y-b.y});var last=-99;
  side.forEach(function(it){var by=Math.max(it.y,last+54);last=by;var bx=left?fl+8:fR-8;
   var ln=document.createElementNS(ns,'path');ln.setAttribute('d','M'+it.x+','+it.y+' L'+bx+','+by);ln.setAttribute('class','nline');svg.appendChild(ln);
   var a=document.createElement('a');a.href=it.b[1];a.className='nbadge';a.style.left=bx+'px';a.style.top=by+'px';a.textContent=it.b[0];fig.appendChild(a)})});
 fig.appendChild(svg)}
addEventListener('load',function(){setTimeout(redo,1200)});
})();;
(function(){
function go(){var m=document.getElementById('top');if(!m)return;
 var ids=['nutrition','calc','results','plans','how','app','book','faq'];var first=document.getElementById('how');if(!first)return;
 var ref=first.previousElementSibling;var frag=ids.map(function(i){return document.getElementById(i)}).filter(Boolean);
 var anchor=document.createComment('x');m.insertBefore(anchor,first);frag.forEach(function(e){m.insertBefore(e,anchor)});anchor.remove();
 var wab=document.querySelector('.wab');var hw=document.getElementById('how');if(wab&&hw&&hw.parentNode===m)hw.before(wab);
 var nav=document.querySelector('header ul');
 if(nav){var as=[].slice.call(nav.querySelectorAll('a[href]'));var ord=['#top','#how','#calc','#nutrition','#results','store','blog','dashboard','#book','#faq','terms','#plans'];
  function rk(a){var h=a.getAttribute('href')||'';for(var i=0;i<ord.length;i++)if(h.indexOf(ord[i])>-1)return i;return 99}
  var lis=[].slice.call(nav.children);lis.map(function(l,i){var a=l.querySelector('a');return[l,i,a?rk(a):99]}).sort(function(x,y){return x[2]-y[2]||x[1]-y[1]}).forEach(function(p){nav.appendChild(p[0])})}
}
if(document.readyState!='loading')go();else document.addEventListener('DOMContentLoaded',go)})();

/* ===== pop12: theme toggle (home) ===== */
;(function(){
function cur(){return document.documentElement.dataset.theme==='dark'?'dark':'light'}
var MOON='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';var SUN='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>';
function paint(b){b.innerHTML=cur()==='dark'?SUN:MOON}
function add(){
 return; var t=document.querySelector('header .tools');if(!t||t.querySelector('.thbtn'))return;
 var b=document.createElement('button');b.className='thbtn lang';b.type='button';b.setAttribute('aria-label','Theme');paint(b);
 b.onclick=function(){var v=cur()==='dark'?'light':'dark';document.documentElement.dataset.theme=v;try{localStorage.setItem('theme',v)}catch(e){}paint(b)};
 t.insertBefore(b,t.firstChild)}
if(document.readyState!=='loading')add();else document.addEventListener('DOMContentLoaded',add);
})();

;(function(){var go=document.getElementById('calc-go'),res=document.getElementById('calc-res'),bk=document.getElementById('calc-back'),f=document.getElementById('cf');
go.addEventListener('click',function(){calc();res.hidden=false;res.style.animation='none';void res.offsetWidth;res.style.animation='';setTimeout(function(){res.scrollIntoView({behavior:'smooth',block:'start'})},60)});
bk.addEventListener('click',function(){f.scrollIntoView({behavior:'smooth',block:'start'})});
})();

(function(){function f(){document.querySelectorAll('.hero2 .ctas a.btn.wa span,.hm2 .ctas a.btn.wa span,.hm2 a.hm2-b1 span').forEach(function(s){s.setAttribute('data-ar','ابدأ رحلتك الآن');s.setAttribute('data-en','Start your journey');s.textContent=document.documentElement.lang==='en'?'Start your journey':'ابدأ رحلتك الآن'})}f();setTimeout(f,900);setTimeout(f,2500)})();

/* ---- hero: collage continues behind the text side ---- */
(function(){var h=document.querySelector('.hero2');if(!h||h.querySelector('.hcl'))return;
var IM=window.__IMG||{};
var T1='polygon(2% 8%,12% 0,26% 6%,42% 1%,58% 7%,74% 0,90% 5%,100% 12%,97% 34%,100% 56%,96% 80%,100% 100%,80% 96%,60% 100%,40% 95%,22% 100%,6% 96%,0 74%,3% 50%,0 28%)';
var T2='polygon(0 6%,18% 0,40% 8%,66% 0,100% 7%,96% 30%,100% 60%,95% 100%,70% 94%,44% 100%,18% 93%,0 100%,4% 62%,0 34%)';
function d(c,s,cl){return '<div class="'+c+'" style="'+s+(cl?';clip-path:'+cl:'')+'"></div>'}
function im(k,s){return IM[k]?'<img alt="" src="'+IM[k]+'" style="'+s+'">':''}
function arrow(s,rot){return '<svg viewBox="0 0 90 60" style="'+s+';transform:rotate('+rot+'deg)"><path d="M6 46C26 8 58 6 78 30" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/><path d="M60 30l20 2-8-18" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
function star(s,c,rot){return '<svg viewBox="0 0 40 40" style="'+s+';transform:rotate('+rot+'deg)"><path d="M20 2l5 13 14 1-11 9 4 14-12-8-12 8 4-14L1 16l14-1z" fill="'+c+'" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/></svg>'}
function burst(s,c,rot){var p=[],i,a,r;for(i=0;i<20;i++){a=i*Math.PI/10;r=i%2?30:46;p.push((50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1))}return '<svg viewBox="0 0 100 100" style="'+s+';transform:rotate('+rot+'deg)"><polygon points="'+p.join(' ')+'" fill="'+c+'" stroke="#111" stroke-width="3" stroke-linejoin="round"/></svg>'}
function dots(s){return '<div style="'+s+';background:radial-gradient(#111 2.2px,transparent 2.8px) 0 0/13px 13px"></div>'}
var o='';
/* paper blocks that continue the left collage past the image edge */
o+=d('lm','left:50%;top:5%;width:20%;height:34%;transform:rotate(-2deg)',T1);
o+=d('or','left:56%;top:44%;width:14%;height:40%;transform:rotate(3deg)',T2);
o+=d('or','left:77%;top:3%;width:21%;height:24%;transform:rotate(2deg)',T2);
o+=d('lm','left:56%;top:76%;width:22%;height:22%;transform:rotate(-2deg)',T1);
o+=d('lm','left:85.5%;top:81.5%;width:11%;height:14.5%;transform:rotate(4deg)',T1);
/* calm cream torn patch behind the text */
o+=d('bk','left:59.2%;top:34.8%;width:38%;height:49.5%;transform:rotate(-.6deg)',T1);
o+=d('cr','left:58.4%;top:33.6%;width:38%;height:49.5%;transform:rotate(-.6deg)',T1);
o+=dots('left:60%;top:7%;width:12%;height:14%;opacity:.55');
o+=dots('left:88%;top:36%;width:9%;height:10%;opacity:.5');
/* food icons */
o+=im('avocado','left:61%;top:9%;width:7.5%;transform:rotate(-14deg)');
o+=im('banana','left:79%;top:6%;width:8.5%;transform:rotate(16deg)');
o+=im('broccoli','left:90.5%;top:8%;width:7%;transform:rotate(10deg)');
o+=im('eggs','left:60%;top:80%;width:8%;transform:rotate(-8deg)');
o+=im('salmon','left:69%;top:79%;width:9%;transform:rotate(8deg)');
o+=im('broccoli','left:94%;top:50%;width:5.5%;transform:rotate(-16deg)');
/* arrows, stars, bursts */
o+=arrow('left:69.5%;top:11%;width:6%','10');
o+=arrow('left:57%;top:62%;width:5%','-120');
o+=arrow('left:91%;top:70%;width:6%','200');
o+=star('left:73%;top:24%;width:3.4%','#FF5A1F','12');
o+=star('left:89%;top:23%;width:3%','#C8FF2E','-10');
o+=star('left:57.5%;top:30%;width:2.6%','#FFF4E0','20');
o+=star('left:95.5%;top:90%;width:2.6%','#FFF4E0','8');
o+=burst('left:94%;top:24%;width:5%','#FFF4E0','8');
o+=burst('left:77.5%;top:70%;width:4%','#FF5A1F','-12');
var el=document.createElement('div');el.className='hcl';el.setAttribute('aria-hidden','true');el.innerHTML=o;h.insertBefore(el,h.firstChild);
})();

/* ===== page-wide shared collage system ===== */
(function(){var IM=window.__IMG||{};if(window.__pgl)return;window.__pgl=1;
var T1='polygon(2% 10%,12% 0,26% 8%,42% 2%,58% 9%,74% 0,90% 6%,100% 14%,97% 36%,100% 58%,96% 82%,100% 100%,80% 94%,60% 100%,40% 94%,22% 100%,6% 95%,0 72%,3% 50%,0 28%)';
var T2='polygon(0 6%,18% 0,40% 8%,66% 0,100% 7%,96% 30%,100% 60%,95% 100%,70% 94%,44% 100%,18% 93%,0 100%,4% 62%,0 34%)';
var T3='polygon(0 20%,8% 4%,20% 14%,36% 0,52% 12%,70% 2%,88% 10%,100% 0,96% 40%,100% 70%,92% 100%,74% 86%,52% 100%,30% 88%,12% 100%,2% 78%,5% 50%)';
var keys=['avocado','banana','broccoli','eggs','salmon'];
function im(k,s){return IM[k]?'<img alt="" src="'+IM[k]+'" style="'+s+'">':''}
function star(s,c,r){return '<svg viewBox="0 0 40 40" style="'+s+';transform:rotate('+r+'deg)"><path d="M20 2l5 13 14 1-11 9 4 14-12-8-12 8 4-14L1 16l14-1z" fill="'+c+'" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/></svg>'}
function arrow(s,r){return '<svg viewBox="0 0 90 60" style="'+s+';transform:rotate('+r+'deg)"><path d="M6 46C26 8 58 6 78 30" fill="none" stroke="#FFF4E0" stroke-width="5" stroke-linecap="round"/><path d="M60 30l20 2-8-18" fill="none" stroke="#FFF4E0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
function mk(cls,z){var e=document.getElementById(cls);if(!e){e=document.createElement('div');e.id=cls;e.setAttribute('aria-hidden','true');document.body.insertBefore(e,document.body.firstChild)}return e}
function build(){var W=document.documentElement.clientWidth,mob=W<700,H=document.documentElement.scrollHeight;
var bl=[].slice.call(document.querySelectorAll('main>section,main>.wab,body>.wab,footer'));
var f=mk('pgf'),b=mk('pgb');f.style.height=b.style.height=H+'px';
var of='',ob='',k=0,sc=mob?.62:1;var sd=[].slice.call(document.querySelectorAll('img.sdiv')).map(function(q){var r=q.getBoundingClientRect();return [r.top+scrollY,r.bottom+scrollY]});
bl.forEach(function(s,i){var r=s.getBoundingClientRect(),top=r.top+scrollY,h=r.height;if(i===0)return;
var side=i%2?0:1,col=['#C8FF2E','#FF5A1F','#FFF4E0','#C8FF2E','#FF5A1F'][i%5];
var near=sd.some(function(q){return top>=q[0]-70&&top<=q[1]+70});
var TT=[T1,T2,T3][i%3],fw=[.2,.15,.26,.18,.23][i%5],hh=[34,28,40,30,36][i%5],rot=[-2,3,-4,2,-1][i%5];
var w=Math.round(W*(mob?fw+.14:fw)),x=side?W-w-W*.015:W*.015,y=top-6*sc;
if(!near){
of+='<div class="pk" style="left:'+(x+5)+'px;top:'+(y+5)+'px;width:'+w+'px;height:'+(hh*sc)+'px;background:#111;clip-path:'+TT+';transform:rotate('+rot+'deg)"></div>';
of+='<div class="pk" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+(hh*sc)+'px;background:'+col+';clip-path:'+TT+';transform:rotate('+rot+'deg)"></div>'}
var k1=keys[k++%5],ox=side?W*.03:W-W*.03-70*sc;
of+=im(k1,'left:'+(side?ox:W-ox-62*sc)+'px;top:'+(top-34*sc)+'px;width:'+(62*sc)+'px;transform:rotate('+(side?-12:14)+'deg)');
if(!mob)of+=star('left:'+(side?W*.24:W*.72)+'px;top:'+(top-18)+'px;width:30px','#FFF4E0',side?14:-12);
/* mid-block edge doodles */
if(h>500&&!mob){var k2=keys[k++%5];of+=im(k2,'left:'+(side?W-54:-8)+'px;top:'+(top+h*.5)+'px;width:62px;transform:rotate('+(side?-18:16)+'deg)');
of+=arrow('left:'+(side?W-110:48)+'px;top:'+(top+h*.5+54)+'px;width:60px',side?160:20)}
if(h>500){ob+='<div class="pd" style="left:'+(side?'auto':'0')+';right:'+(side?'0':'auto')+';top:'+(top+h*.22)+'px;width:'+(mob?'24':'12')+'vw;height:'+(mob?160:260)+'px"></div>'}
});
f.innerHTML=of;b.innerHTML=ob}
var t;function go(){clearTimeout(t);t=setTimeout(build,250)}
function init(){build();setTimeout(build,2500);setTimeout(build,7500);addEventListener('resize',go);if(window.ResizeObserver){var lh=0;new ResizeObserver(function(){var h=document.documentElement.scrollHeight;if(Math.abs(h-lh)>4){lh=h;go()}}).observe(document.body)}}
if(document.readyState==='complete')init();else addEventListener('load',init)})();

/* plate preview loader */
/* plate.js now loads from index head */

/* nav preview loader */
/* nav.js loads from plate.js */

/* account icon (logged-in only) */
(function(){try{var k=null;for(var i=0;i<localStorage.length;i++){var n=localStorage.key(i);if(/^sb-.*-auth-token$/.test(n)){k=n;break}}
if(!k)return;var s=JSON.parse(localStorage.getItem(k)||'null');if(!s||!(s.access_token||(s.currentSession&&s.currentSession.access_token)))return;
var coach=localStorage.getItem('pvrole')==='coach',t=0;
(function put(){var tl=document.querySelector('.pvt .tools');if(!tl){if(t++<60)setTimeout(put,250);return}
if(tl.querySelector('.pvacc'))return;var a=document.createElement('a');a.className='lang pvacc';a.href=coach?'coach-home.html':'account.html';a.setAttribute('aria-label',coach?'لوحة الكوتش':'حسابي');a.title=coach?'لوحة الكوتش':'حسابي';
a.style.cssText='display:inline-flex;align-items:center;justify-content:center;text-decoration:none';
if(coach)a.style.cssText+=';background:linear-gradient(135deg,#FFE27A,#D4A017 55%,#9A6B00)!important;color:#111!important;border-color:#000!important';a.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"></path></svg>';tl.insertBefore(a,tl.firstChild)})()}catch(e){}})();
