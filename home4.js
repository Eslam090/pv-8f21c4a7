/* home4.js — الصفحة الرئيسية للمتدرب (بيانات حقيقية فقط) — تخطيط المرجع الأساسي */
(function(){
const $=id=>document.getElementById(id);
if(!window.supabase||!window.SB)return;
const sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const AN=n=>String(n);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r1=x=>Math.round((+x||0)*10)/10;
const DAY=86400000,T=new Date();
const iso=d=>new Date(d).toISOString().slice(0,10);
const WD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const MO=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const TODAY=iso(T.getTime()-T.getTimezoneOffset()*60000);
const WGOAL=3500;

let pts=[],target=null,name='',pkg='',meals=[],logs=[],logs7=[],water=0,coach='',exName='',exCount=0,exMin=0,exWeek=0;

function toast(t){let d=$('hToast');if(!d){d=document.createElement('div');d.id='hToast';d.style.cssText='position:fixed;bottom:88px;left:50%;transform:translateX(-50%);background:#171923;color:#fff;font:800 12px/1 inherit;padding:10px 16px;border-radius:999px;z-index:999;font-family:inherit;box-shadow:0 8px 22px rgba(0,0,0,.28)';document.body.appendChild(d)}d.textContent=t;d.style.opacity='1';clearTimeout(d._t);d._t=setTimeout(()=>{d.style.opacity='0';d.style.transition='opacity .3s'},1800)}

function share(){
 const data={title:'د. إسلام راشد',text:'متابعة تدريبي مع كابتن د. إسلام',url:location.origin+'/account.html'};
 if(navigator.share){navigator.share(data).catch(()=>{})}
 else if(navigator.clipboard){navigator.clipboard.writeText(data.url).then(()=>toast('تم نسخ اللينك'),()=>toast('مش متاح'))}
 else toast('مش متاح على المتصفح ده');
}

/* ===== نسب وأرقام ===== */
function ringPct(){
 if(!pts.length||target==null)return null;
 const cur=+pts[pts.length-1].weight,start=+pts[0].weight,span=Math.abs(start-target);
 if(!span)return cur===target?100:null;
 return Math.min(100,Math.max(0,Math.round(Math.abs(start-cur)/span*100)));
}
function curW(){return pts.length?+pts[pts.length-1].weight:null}
function delta(){if(pts.length<2)return null;const a=+pts[pts.length-1].weight,b=+pts[pts.length-2].weight;return Math.round((a-b)*10)/10}
function weekDelta(){const w=pts.filter(p=>+new Date(p.log_date)>=Date.now()-7*DAY);if(w.length<2)return null;return Math.round(((+w[w.length-1].weight)-(+w[0].weight))*10)/10}

function statRing(p){
 const C=2*Math.PI*26,off=p==null?C:C-(p/100)*C;
 return `<div class="hring"><svg viewBox="0 0 60 60" aria-hidden="true">
  <circle cx="30" cy="30" r="26" fill="none" stroke="#E8EBF1" stroke-width="6"/>
  <circle cx="30" cy="30" r="26" fill="none" stroke="#16A779" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${off}" transform="rotate(-90 30 30)"/></svg>
  <b>${p==null?'—':AN(p)+'%'}</b></div>`;
}

const ICO={
 weight:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="M9 9h6"/></svg>',
 goal:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/></svg>',
 flame:'<svg viewBox="0 0 24 24"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>',
 dumb:'<svg viewBox="0 0 24 24"><rect x="3" y="9" width="2.5" height="6" rx="1"/><rect x="5.5" y="6.5" width="3" height="11" rx="1"/><rect x="15.5" y="6.5" width="3" height="11" rx="1"/><rect x="18.5" y="9" width="2.5" height="6" rx="1"/><path d="M8.5 12h7"/></svg>',
 fork:'<svg viewBox="0 0 24 24"><path d="M6 3v8a3 3 0 0 0 6 0V3M9 11v10M17 3c-1.5 1.6-2 3.4-2 5.5 0 1.7 1 2.5 2 2.5s2-.8 2-2.5c0-2.1-.5-3.9-2-5.5zM17 11v10"/></svg>',
 drop:'<svg viewBox="0 0 24 24"><path d="M12 3s5 5.4 5 9.2A5 5 0 0 1 7 12.2C7 8.4 12 3 12 3z"/></svg>',
 bars:'<svg viewBox="0 0 24 24"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>',
 chat:'<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/></svg>'
};

/* ===== ٤ كروت إحصائية ===== */
function statsHtml(){
 const c=curW(),d=delta(),p=ringPct();
 return `<div class="hsc ring s1">${statRing(p)}<small>من هدفك</small></div>
 <div class="hsc s2"><span class="ic">${ICO.weight}</span>
  <b>${c==null?'—':AN(r1(c))+' كجم'}</b><small><i class="lg">الوزن الحالي</i><i class="sm">الحالي</i></small>
  ${d?`<span class="dl" dir="ltr" style="color:${d<0?'#16A779':'#F66B0E'}">${d<0?'↓':'↑'} ${AN(Math.abs(d))} كجم</span>`:''}</div>
 <div class="hsc s3"><span class="ic">${ICO.goal}</span>
  <b>${target==null?'—':AN(r1(target))+' كجم'}</b><small><i class="lg">الوزن المستهدف</i><i class="sm">المستهدف</i></small></div>
 <div class="hsc s4"><span class="ic">${ICO.flame}</span>
  <b>${kcal==null?'—':AN(kcal)}</b><small>سعرة حراري</small>${kcal==null?'':'<span class="dl" style="color:#6B7280">هدف اليوم</span>'}</div>`;
}

/* ===== تمرين اليوم / تغذية اليوم ===== */
function exHtml(){
 return `${exName?`<div class="hexn">${esc(exName)}</div>`:`<div class="hre2">لا يوجد تمرين مسجل</div>`}
 <div class="hmeta">${AN(exCount)} تمارين${exMin?' • '+AN(exMin)+' دقيقة':''}</div>
 <a class="hbtn pri" href="plan.html">ابدأ التمرين</a>`;
}
const SLOT=[['الفطار',0],['الغداء',1],['سناك',2],['العشاء',3]];
function pick4(){
 const out=[];
 SLOT.forEach(([n,i])=>{const m=meals.find(x=>String(x.name||'').indexOf(n)===0||String(x.name||'').includes(n));if(m)out.push({m,i})});
 if(out.length<4){meals.forEach(m=>{if(out.length<4&&!out.some(o=>o.m.id===m.id))out.push({m,i:out.length})})}
 return out.slice(0,4);
}
function foodHtml(){
 const four=pick4();
 if(!four.length)return `<div class="hre2">مفيش خطة وجبات متسجلة لسه</div>`;
 return `<div class="hfl">`+four.map(o=>{
  const done=logs.some(l=>l.meal_id===o.m.id&&l.done!==false);
  return `<div class="hflr"><span>${esc(String(o.m.name||'وجبة'))}</span><i class="${done?'ok':'no'}"><svg viewBox="0 0 24 24">${done?'<circle cx="12" cy="12" r="11" fill="#16A779"/><path d="M7 12.4l3.4 3.4L17 8.6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>':'<circle cx="12" cy="12" r="10" fill="#E8EBF1"/>'}</svg></i></div>`;
 }).join('')+`</div>`;
}

/* ===== المياه / ملخص الأسبوع ===== */
function waterHtml(){
 const l=water/1000,g=WGOAL/1000,pct=Math.min(100,Math.round(water/WGOAL*100));
 const C=2*Math.PI*22,off=C-(pct/100)*C,C2=2*Math.PI*24,off2=C2-(pct/100)*C2;
 const gl=(window.DFOOD&&window.DFOOD.water)||'';
 return `<div class="hwr">
  <div class="hwrv"><b><bdi>${AN(r1(l))} / ${AN(r1(g))}</bdi> <i>لتر</i></b></div>
  <div class="hwrr"><svg viewBox="0 0 52 52" aria-hidden="true">
   <circle cx="26" cy="26" r="24" fill="none" stroke="#E8EBF1" stroke-width="5"/>
   <circle cx="26" cy="26" r="24" fill="none" stroke="#3985E8" stroke-width="5" stroke-linecap="round" stroke-dasharray="${C2}" stroke-dashoffset="${off2}" transform="rotate(-90 26 26)"/></svg>
   ${gl?`<img class="hwg" src="${gl}" alt="">`:''}</div></div>
  <div class="hwbtns"><button type="button" data-ml="250">+250ml</button><button type="button" data-ml="500">+500ml</button><button type="button" data-ml="750">+750ml</button><button type="button" data-ml="1000">+1L</button></div>`;
}
function chart(){
 if(pts.length<2)return `<div class="hre2">محتاج قياسين على الأقل.</div>`;
 const v=pts.slice(-7).map(x=>+x.weight),mn=Math.min(...v),mx=Math.max(...v),sp=(mx-mn)||1;
 const W=200,H=54,st=W/(v.length-1);
 const d=v.map((y,i)=>`${i?'L':'M'}${(i*st).toFixed(1)} ${(H-((y-mn)/sp)*(H-12)-6).toFixed(1)}`).join(' ');
 const dots=v.map((y,i)=>`<circle cx="${(i*st).toFixed(1)}" cy="${(H-((y-mn)/sp)*(H-12)-6).toFixed(1)}" r="3" fill="#FF6B35"/>`).join('');
 return `<div class="hchart"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
  <path d="${d} L${W} ${H} L0 ${H} Z" fill="rgba(255,107,53,.10)" stroke="none"/>
  <path d="${d}" fill="none" stroke="#FF6B35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg></div>`;
}
function weekHtml(){
 const wd=weekDelta();
 const done=logs7.filter(l=>l.done!==false).length;
 const tot=Math.max(1,(meals.length||4))*7;
 const adh=Math.round(done/tot*100);
 return `<div class="hdch"><b>ملخص الأسبوع</b><span class="hi" style="color:#3985E8">${ICO.bars}</span></div>
  ${chart()}
  <div class="hwk">
   <div><span>التمارين</span><b>${AN(exWeek)}/7</b><em class="w1">${ICO.dumb}</em></div>
   <div><span>التزام التغذية</span><b>${done?AN(adh)+'%':'—'}</b><em class="w2"><svg viewBox="0 0 24 24"><path d="M12 4c3.6 0 6.5 2.6 6.5 6 0 3-2 4.6-3.2 6.2-.6.8-1 1.6-1.1 2.3H9.8c-.1-.7-.5-1.5-1.1-2.3C7.5 14.6 5.5 13 5.5 10c0-3.4 2.9-6 6.5-6z"/><path d="M9.8 21h4.4"/></svg></em></div>
   <div><span>تغيّر الوزن</span><b dir="ltr">${wd==null?'—':(wd<=0?'↓ ':'↑ ')+AN(Math.abs(wd))+' كجم'}</b><em class="w3"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="M9 9h6"/></svg></em></div>
  </div>
  <a class="hbtn" href="progress.html">عرض تقرير التقدم</a>`;
}

function coachHtml(){
 return `<div class="hcoav"><img src="data:image/png;base64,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tuSAKSOxkJkPw23cxsfHQ4CdwPJVy8P00oIxJuN5nrQJSRyaWwcPHizNiOOBgYGguroa8/m8WrNmjSqZFLespEZ4F7YHHnhArlq1qjadTo8lEonfllJ+1u49qMLkJ2Zmx3EcrfULtbW1j168eFHde++9N8Wz3irNRg7NE088sbpYLD6PiGuVUsF8gRWJRIRS6i/S6fSvLbU87e3WxLvthbq7u+n06dNYVVWFmzZtEqtWrTo+NTUlEbFJShkVQpD9EcaYU0S0N5/PX3VdF3K5HLz++ut8u73z8PAwV1dXizNnzkxu3LjxG0TUKqVsFEIQEZGUkmxOxl8YY35j06ZNVF9fz1u3bqXTp0/zu2n833USujRPQGsdra2thd7e3knf999LRD/NzE64irlYLH55YGBg0vM8GYvF9Pnz5537779f326Sa9++fRTa0alUSvu+fxcifgQAGpm51u5p+MLk5OT/isVikpmDdDpdgDvttmjkeZ4M973u6uoSXV1dZTfubGpqcm0BQvQ8T96OjiEigud5srm52enu7qZy79DW1hZrbm52wtVC78aGP0ZAR8/z5kyskhRYfje+a3Nzs3RdF9avX2/eyeY7t2v737U5ta/ve8YkAAAAAElFTkSuQmCC" alt=""></div>
  <div class="hcot"><b>رسالة من المدرب</b><span>${coach?esc(coach):'لا توجد رسالة من المدرب'}</span></div>
  <a class="hbtn" href="https://wa.me/201094042817" target="_blank" rel="noopener">تواصل مع المدرب</a>`;
}

let kcal=null;
function render(){
 const av=document.getElementById('av2');
 if(av&&!av.querySelector('img')){const lk=document.querySelector('link[rel="icon"]');
  if(lk){const im=document.createElement('img');im.src=lk.href;im.alt='د. إسلام راشد';av.innerHTML='';av.appendChild(im);}}
 $('hSt').innerHTML=statsHtml();
 $('hExIn').innerHTML=exHtml();
 $('hFoodIn').innerHTML=foodHtml();
 const fi=$('hFoodImg');if(fi)fi.src=(window.DFOOD&&(window.DFOOD.lunch||window.DFOOD.breakfast))||'';
 $('hWater').innerHTML=waterHtml();
 $('hCh').innerHTML=weekHtml();
 $('hCo').innerHTML=coachHtml();

 $('app').classList.remove('hide');$('hm').classList.remove('hide');
 bindWater();
}
function bindWater(){document.querySelectorAll('#hWater button').forEach(b=>b.onclick=async()=>{
 const add=+b.dataset.ml,nv=Math.max(0,(+water||0)+add);
 const {error}=await sb.from('diet_water').upsert({client_id:me,log_date:TODAY,ml:nv},{onConflict:'client_id,log_date'});
 if(error){toast('الحفظ ما تمش. حاول تاني.');return}
 water=nv;$('hWater').innerHTML=waterHtml();bindWater();toast('تم حفظ '+AN(add)+' مل');});}

const q=p=>Promise.resolve(p).catch(()=>({data:null}));
let me=null;
(async()=>{
 const {data}=await sb.auth.getSession();
 if(!data.session){$('need').classList.remove('hide');return}
 me=data.session.user.id;
 const cid=new URLSearchParams(location.search).get('client')||me;
 const W7=iso(T.getTime()-6*DAY-T.getTimezoneOffset()*60000);
 const P=await Promise.all([
  q(sb.from('profiles').select('*').eq('id',cid).maybeSingle()),
  q(sb.from('weight_logs').select('log_date,weight').eq('user_id',cid).order('log_date').limit(365)),
  q(sb.from('coach_targets').select('target').eq('client_id',cid).eq('metric','weight').limit(1)),
  q(sb.from('checkins').select('week_date,weight').eq('user_id',cid).order('week_date').limit(200)),
  q(sb.from('diet_plans').select('id').eq('client_id',cid).order('created_at',{ascending:false}).limit(1)),
  q(sb.from('diet_water').select('ml').eq('client_id',cid).eq('log_date',TODAY).limit(1)),
  q(sb.from('diet_logs').select('meal_id,log_date,done').eq('client_id',cid).gte('log_date',W7).limit(300)),
  q(sb.from('coach_notes').select('*').eq('client_id',cid).order('created_at',{ascending:false}).limit(10))
 ]);
 const p=P[0]&&P[0].data||{},WL=(P[1]&&P[1].data)||[],TG=(P[2]&&P[2].data)||[],CK=(P[3]&&P[3].data)||[],DP=(P[4]&&P[4].data)||[],DW=(P[5]&&P[5].data)||[];
 logs7=(P[6]&&P[6].data)||[];
 const CN=(P[7]&&P[7].data)||[];
 name=(p&&p.full_name)||'';pkg=(p&&(p.package_label||p.package||p.plan_name))||'';
 const M=new Map();
 CK.filter(x=>x.weight!=null&&x.week_date).forEach(x=>M.set(String(x.week_date).slice(0,10),+x.weight));
 WL.filter(x=>x.weight!=null&&x.log_date).forEach(x=>M.set(String(x.log_date).slice(0,10),+x.weight));
 pts=[...M.entries()].sort((a,b)=>a[0]<b[0]?-1:1).map(([d,w])=>({log_date:d,weight:w}));
 target=TG.length&&TG[0].target!=null?+TG[0].target:null;
 water=DW.length?(+DW[0].ml||0):0;
 coach='';
 CN.forEach(r=>{const t=String(r.note||r.body||r.text||'').trim();
  if(t&&t.indexOf('PAY|')!==0&&!coach)coach=t;});
 logs=logs7.filter(l=>String(l.log_date).slice(0,10)===TODAY);
 if(DP.length){
  try{meals=((await sb.from('diet_meals').select('*').eq('plan_id',DP[0].id).order('position')).data)||[]}catch(e){}
 }
 kcal=null;
 if(DP.length){
  try{const pl=await sb.from('diet_plans').select('kcal').eq('id',DP[0].id).maybeSingle();
   if(pl&&pl.data&&pl.data.kcal!=null)kcal=Math.round(+pl.data.kcal)}catch(e){}
 }
 try{const WP=await sb.from('workout_plans').select('*').eq('client_id',cid).order('created_at',{ascending:false}).limit(1);
  const w=WP&&WP.data&&WP.data[0];
  if(w){exName=w.title||w.name||'';exCount=Array.isArray(w.cardio)?w.cardio.length:(+(w.exercises_count||0)||0);exMin=+(w.duration_min||w.minutes||0)||0}}catch(e){}
 render();
})();

document.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('#hShr,#hShr2');if(b){share()}
 const bell=e.target.closest&&e.target.closest('#hBell');if(bell){const t=document.getElementById('tchb');if(t)t.click();else window.open('https://wa.me/201094042817','_blank','noopener')}
});

/* ---- home header + date bar + weight card (reference layout) ---- */
function hxBlocks(){
 try{
  var hm=document.getElementById('hm'), st=document.getElementById('hSt');
  if(!hm||!st) return; var old=document.getElementById('hxTop'); if(old&&old.parentNode) old.parentNode.removeChild(old);
  var w=curW(), d=delta(), p=ringPct();
  var dt=new Date();
  var ds=WD[dt.getDay()]+'، '+dt.getDate()+' '+['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'][dt.getMonth()];
  var el=document.createElement('div'); el.id='hxTop';
  el.innerHTML='<div class="hx-hdr"><span class="hx-av" style="width:44px;height:44px;border-radius:12px;background:#fff;border:1px solid #E9EDF4;display:flex;align-items:center;justify-content:center;flex:0 0 auto;overflow:hidden"><img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCABgAGADASIAAhEBAxEB/8QAGgABAAIDAQAAAAAAAAAAAAAAAAYHAQQIBf/EACkQAAIBBAEEAQQCAwAAAAAAAAABAgMEBREGBxIhMVETMkFhCBVCcZH/xAAWAQEBAQAAAAAAAAAAAAAAAAAAAgH/xAAYEQEBAQEBAAAAAAAAAAAAAAAAARIRMf/aAAwDAQACEQMRAD8A6uAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8jM8n47hqNStk81ZW0KSbnup3OKXyo7aA3sjkcfjo0ZZC+trSNerGhRdaqoKpUl6hHfuT+DaOVut/IamT5bkq9jmpZHEU447J49Qq99KGn2ScF/i9t7/O/ZP8AM9bZ3GQt3x+OJhaXkaDt/wCyqulXqTdw4VV2KXhOKfa37f8AwvFTpdJrYzIWGTtVd429t723cpQ+rQqKcO6L01teNplI4vrpWlj7uWfx9vSpf185Qq2cZOX1p1qtKknFvxHUPL97T/0Rj+PvIVgcpQWVzcrDB2eCrXlzTnUapOrUr6jLtX3T0lrSb8DF4ajp4Ed4jzjinLJThgM3bXdaC7p0PNOrFfPZJJ6/a2iREKAAAAAGSGZzp9j81Uuo319XjbXDl3UaEIxepe13Pfz8EyA6Odus3TC5xtKdfi+Jm8JaccnQquM1OoqkK/1E2vunJ73tL8P1okdXpjkuURwHKrDktxxy6ng7ShWp07TdRThHe99y7fa/e0XOtp7T0x79lbqcxTOX4Xm+I9NuaXWQ5FX5LXuMV9C2jK01OlHue/lv72/15f5Z4fTPpNc5TG5alyiyq2dhf4iwpWNaMo/VjOKVRyUXtxal4aklvbR0Em09ptMwNUzFO8J6DY/jnKbHOy5Nf3U7Gsq1GlChGj3NfiUk29fKWtrwXEAZbb62SQABjQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//2Q==" alt="د. إسلام راشد" style="width:28px;height:28px;object-fit:contain"></span>'
   +'<div class="hx-ha"><button class="hx-ib" id="hxBell" aria-label="الإشعارات"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/></svg></button>'
   +'<span class="hx-av" style="width:44px;height:44px;border-radius:12px;background:#fff;border:1px solid #E9EDF4;display:flex;align-items:center;justify-content:center;flex:0 0 auto;overflow:hidden"><img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCABgAGADASIAAhEBAxEB/8QAGgABAAIDAQAAAAAAAAAAAAAAAAYHAQQIBf/EACkQAAIBBAEEAQQCAwAAAAAAAAABAgMEBREGBxIhMVETMkFhCBVCcZH/xAAWAQEBAQAAAAAAAAAAAAAAAAAAAgH/xAAYEQEBAQEBAAAAAAAAAAAAAAAAARIRMf/aAAwDAQACEQMRAD8A6uAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8jM8n47hqNStk81ZW0KSbnup3OKXyo7aA3sjkcfjo0ZZC+trSNerGhRdaqoKpUl6hHfuT+DaOVut/IamT5bkq9jmpZHEU447J49Qq99KGn2ScF/i9t7/O/ZP8AM9bZ3GQt3x+OJhaXkaDt/wCyqulXqTdw4VV2KXhOKfa37f8AwvFTpdJrYzIWGTtVd429t723cpQ+rQqKcO6L01teNplI4vrpWlj7uWfx9vSpf185Qq2cZOX1p1qtKknFvxHUPL97T/0Rj+PvIVgcpQWVzcrDB2eCrXlzTnUapOrUr6jLtX3T0lrSb8DF4ajp4Ed4jzjinLJThgM3bXdaC7p0PNOrFfPZJJ6/a2iREKAAAAAGSGZzp9j81Uuo319XjbXDl3UaEIxepe13Pfz8EyA6Odus3TC5xtKdfi+Jm8JaccnQquM1OoqkK/1E2vunJ73tL8P1okdXpjkuURwHKrDktxxy6ng7ShWp07TdRThHe99y7fa/e0XOtp7T0x79lbqcxTOX4Xm+I9NuaXWQ5FX5LXuMV9C2jK01OlHue/lv72/15f5Z4fTPpNc5TG5alyiyq2dhf4iwpWNaMo/VjOKVRyUXtxal4aklvbR0Em09ptMwNUzFO8J6DY/jnKbHOy5Nf3U7Gsq1GlChGj3NfiUk29fKWtrwXEAZbb62SQABjQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//2Q==" alt="د. إسلام راشد" style="width:28px;height:28px;object-fit:contain"></span></div></div>'
   +'<div class="hx-bar"><span>'+ds+'</span><b>كابتن إسلام · متابعتك</b></div>'
   +'<div class="hx-w"><div><div class="l">الوزن الحالي</div><div><span class="n">'+(w==null?'—':AN(w))+'</span> <span class="u">كجم</span></div>'
   +'<div class="pills"><span>'+(p==null?'الهدف غير محدد':'تحقيق الهدف '+AN(p)+'%')+'</span><span>'+(d==null?'لا يوجد تغير':((d>0?'+':'')+AN(d)+' كجم'))+'</span></div></div>'
   +'<div class="hx-ring">'+(p==null?'—':AN(p)+'%')+'</div></div>';
  hm.insertBefore(el, st);
  var b=document.getElementById('hxBell'); if(b) b.addEventListener('click',function(){var t=document.getElementById('tchb'); if(t)t.click();});
 }catch(e){}
}
setTimeout(hxBlocks,400); setTimeout(hxBlocks,1600); setTimeout(hxBlocks,3200);
})();
