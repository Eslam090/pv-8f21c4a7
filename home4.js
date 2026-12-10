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
 return `<div class="hsc ring">${statRing(p)}<small>من هدفك</small></div>
 <div class="hsc"><span class="ic" style="background:#E4F0FC;color:#3985E8">${ICO.weight}</span>
  <b>${c==null?'—':AN(r1(c))+' كجم'}</b><small><i class="lg">الوزن الحالي</i><i class="sm">الحالي</i></small>
  ${d?`<span class="dl" dir="ltr" style="color:${d<0?'#16A779':'#F66B0E'}">${d<0?'↓':'↑'} ${AN(Math.abs(d))} كجم</span>`:''}</div>
 <div class="hsc"><span class="ic" style="background:#FCE9DB;color:#F66B0E">${ICO.goal}</span>
  <b>${target==null?'—':AN(r1(target))+' كجم'}</b><small><i class="lg">الوزن المستهدف</i><i class="sm">المستهدف</i></small></div>
 <div class="hsc"><span class="ic" style="background:#FCE9DB;color:#F66B0E">${ICO.flame}</span>
  <b>${kcal==null?'—':AN(kcal)}</b><small>سعرة حراري</small>${kcal==null?'':'<span class="dl" style="color:#6B7280">هدف اليوم</span>'}</div>`;
}

/* ===== تمرين اليوم / تغذية اليوم ===== */
function exHtml(){
 return `${exName?`<div class="hexn">${esc(exName)}</div>`:`<div class="hre2">لا يوجد تمرين مسجل</div>`}
 <div class="hmeta">${AN(exCount)} تمارين${exMin?' • '+AN(exMin)+' دقيقة':''}</div>
 <a class="hbtn" href="plan.html">ابدأ التمرين</a>`;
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
 if(!four.length)return `<div class="hre2">مفيش خطة وجبات متسجلة لسه</div><a class="hbtn" href="diet.html">عرض خطة التغذية</a>`;
 return `<div class="hfl">`+four.map(o=>{
  const done=logs.some(l=>l.meal_id===o.m.id&&l.done!==false);
  return `<div class="hflr"><span>${esc(String(o.m.name||'وجبة'))}</span><i class="${done?'ok':'no'}"><svg viewBox="0 0 24 24">${done?'<path d="M5 12l5 5 9-10"/>':'<circle cx="12" cy="12" r="7"/>'}</svg></i></div>`;
 }).join('')+`</div><a class="hbtn" href="diet.html">عرض خطة التغذية</a>`;
}

/* ===== المياه / ملخص الأسبوع ===== */
function waterHtml(){
 const l=water/1000,g=WGOAL/1000,pct=Math.min(100,Math.round(water/WGOAL*100));
 const C=2*Math.PI*22,off=C-(pct/100)*C;
 const gl=(window.DFOOD&&window.DFOOD.water)||'';
 return `<div class="hwr">${gl?`<img class="hwg" src="${gl}" alt="">`:''}<div class="hwrr"><svg viewBox="0 0 52 52" aria-hidden="true">
   <circle cx="26" cy="26" r="22" fill="none" stroke="#E8EBF1" stroke-width="5"/>
   <circle cx="26" cy="26" r="22" fill="none" stroke="#3985E8" stroke-width="5" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${off}" transform="rotate(-90 26 26)"/></svg>
   <b>${AN(pct)}%</b></div>
  <div class="hwrv"><b>${AN(r1(l))} <i>/ ${AN(r1(g))}</i></b><span>لتر</span></div></div>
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
   <div><span>التمارين</span><b>${AN(exWeek)}/7</b></div>
   <div><span>التزام التغذية</span><b>${done?AN(adh)+'%':'—'}</b></div>
   <div><span>تغيّر الوزن</span><b dir="ltr">${wd==null?'—':(wd<=0?'↓ ':'↑ ')+AN(Math.abs(wd))+' كجم'}</b></div>
  </div>
  <a class="hbtn" href="progress.html">عرض تقرير التقدم</a>`;
}

function coachHtml(){
 return `<div class="hcoav"><span>د</span></div>
  <div class="hcot"><b>رسالة من المدرب</b><span>${coach?esc(coach):'لا توجد رسالة من المدرب'}</span></div>
  <a class="hbtn" href="https://wa.me/201094042817" target="_blank" rel="noopener">تواصل مع المدرب</a>`;
}

let kcal=null;
function render(){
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
})();
