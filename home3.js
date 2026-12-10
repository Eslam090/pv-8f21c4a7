/* home3.js v1 — الصفحة الرئيسية للمتدرب (بيانات حقيقية فقط) */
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

let pts=[],target=null,name='',pkg='',meals=[],logs=[],water=0,waterRow=false;

function toast(t){let d=$('hToast');if(!d){d=document.createElement('div');d.id='hToast';d.style.cssText='position:fixed;bottom:88px;left:50%;transform:translateX(-50%);background:#171923;color:#fff;font:800 12px/1 inherit;padding:10px 16px;border-radius:999px;z-index:999;font-family:inherit;box-shadow:0 8px 22px rgba(0,0,0,.28)';document.body.appendChild(d)}d.textContent=t;d.style.opacity='1';clearTimeout(d._t);d._t=setTimeout(()=>{d.style.opacity='0';d.style.transition='opacity .3s'},1800)}

function share(){
 const data={title:'د. إسلام راشد',text:'متابعة تدريبي مع كابتن د. إسلام',url:location.origin+'/account.html'};
 if(navigator.share){navigator.share(data).catch(()=>{})}
 else if(navigator.clipboard){navigator.clipboard.writeText(data.url).then(()=>toast('تم نسخ اللينك'),()=>toast('مش متاح'))}
 else toast('مش متاح على المتصفح ده');
}

function ringPct(){if(!pts.length||target==null)return null;
 const cur=+pts[pts.length-1].weight,start=+pts[0].weight,span=Math.abs(start-target);
 if(!span)return cur===target?100:null;
 return Math.min(100,Math.max(0,Math.round(Math.abs(start-cur)/span*100)));}

function ring(p){
 const C=2*Math.PI*34,off=p==null?C:C-(p/100)*C;
 return `<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="7"/>
 <circle cx="40" cy="40" r="34" fill="none" stroke="#3ED8DC" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${off}"/></svg>
 <b>${p==null?'—':AN(p)+'%'}</b><span>من هدفك</span>`;
}

function chart(){
 if(pts.length<2)return `<div class="hre">محتاج قياسين على الأقل لرسم التطور.</div>`;
 const v=pts.slice(-7).map(x=>+x.weight),mn=Math.min(...v),mx=Math.max(...v),sp=(mx-mn)||1;
 const W=200,H=56,st=W/(v.length-1);
 const d=v.map((y,i)=>`${i?'L':'M'}${(i*st).toFixed(1)} ${(H-((y-mn)/sp)*(H-12)-6).toFixed(1)}`).join(' ');
 const dots=v.map((y,i)=>`<circle cx="${(i*st).toFixed(1)}" cy="${(H-((y-mn)/sp)*(H-12)-6).toFixed(1)}" r="3" fill="#FF6B35"/>`).join('');
 const chg=(()=>{const a=v[0],b=v[v.length-1];return a?Math.round(((b-a)/a)*1000)/10:null})();
 return `<div class="hchart"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
  <path d="${d} L${W} ${H} L0 ${H} Z" fill="rgba(255,107,53,.10)" stroke="none"/>
  <path d="${d}" fill="none" stroke="#FF6B35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg>
  ${chg!=null?`<span class="hbub" dir="ltr">${AN(chg)}%</span>`:''}</div>`;
}

const SLOT=[['الفطار',0],['الغداء',1],['سناك',2],['العشاء',3]];
const IMG={'الفطار':'breakfast','الغداء':'lunch','سناك':'snack','العشاء':'dinner'};
function pick4(){
 const out=[];
 SLOT.forEach(([n,i])=>{const m=meals.find(x=>String(x.name||'').indexOf(n)===0||String(x.name||'').includes(n));if(m)out.push({m,i})});
 if(out.length<4){meals.forEach(m=>{if(out.length<4&&!out.some(o=>o.m.id===m.id))out.push({m,i:out.length})})}
 return out.slice(0,4);
}
function tmHour(t){
 const s=String(t||'');const g=s.match(/(\d{1,2})\s*[:.]\s*(\d{2})/);if(!g)return null;
 let h=+g[1],mn=+g[2];
 if(/م|مساء|PM/i.test(s)&&h<12)h+=12;
 if(/ص|صباح|AM/i.test(s)&&h===12)h=0;
 return h+mn/60;
}
function slotIdx(n){const s=String(n||'');
 if(/فطار/.test(s))return 0;
 if(/غدا|غداء/.test(s))return 1;
 if(/سناك|سناكس|وجبة خفيفة/.test(s))return 2;
 if(/عشا|عشاء/.test(s))return 3;
 if(/قبل التمرين/.test(s))return 4;
 return -1;
}
const PHOTO=['breakfast','lunch','snack','dinner','snack','snack'];
function mealsHtml(){
 const four=pick4();
 if(!four.length)return `<div class="hre">مفيش خطة وجبات متسجلة لسه. <a href="diet.html" style="color:#F66B0E;font-weight:900;text-decoration:none">افتح صفحة التغذية</a></div>`;
 return four.map((o,pos)=>{
  const m=o.m,si=slotIdx(m.name)>=0?slotIdx(m.name):pos;
  const done=logs.some(l=>l.meal_id===m.id&&l.done!==false);
  const hr=tmHour(m.time_label),now=T.getHours()+T.getMinutes()/60;
  const st=done?'ok':(hr!=null&&hr>now?'next':'no');
  const txt=done?'مكتملة':(st==='next'?'قادم':'لم تسجل');
  const ic=done?'<path d="M5 12l5 5 9-10"/>':(st==='next'?'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>':'<path d="M6 6l12 12M18 6L6 18"/>');
  const key=PHOTO[si%PHOTO.length];
  const im=(window.DFOOD&&window.DFOOD[key])||'';
  return `<a class="hmc m${(pos%4)+1} ${st}" href="diet.html">
   ${im?`<img src="${im}" alt="${esc(m.name||'وجبة')}" loading="lazy">`:''}
   <span class="hmcl"><span class="hmcn">${esc(String(m.name||'وجبة'))}</span><span class="hmcs"><svg viewBox="0 0 24 24">${ic}</svg>${txt}</span></span>
   <span class="hmct">${esc(m.time_label||'')}</span></a>`}).join('');
}

function waterHtml(){
 const l=(water/1000),g=WGOAL/1000,pct=Math.min(100,Math.round(water/WGOAL*100));
 return `<div class="hrwv"><img src="${(window.DFOOD&&window.DFOOD.water)||''}" alt="كوب مياه">
  <div class="hrwn"><b>${AN(r1(l))} <i>/ ${AN(r1(g))} لتر</i></b><span>${pct}% من هدف اليوم</span>
   <div class="hrbar" style="margin-top:5px"><i style="width:${pct}%"></i></div></div></div>
  <div class="hrwbtns"><button type="button" data-ml="250">+250ml</button><button type="button" data-ml="500">+500ml</button><button type="button" data-ml="750">+750ml</button><button type="button" data-ml="1000">+1L</button></div>`;
}

function render(){
 const cur=pts.length?+pts[pts.length-1].weight:null;
 $('hW').textContent=cur==null?'—':AN(r1(cur));
 $('hG').textContent=target==null?'الهدف: مش متسجل':'الهدف: '+AN(r1(target))+' كجم ↗';
 $('hRing').innerHTML=ring(ringPct());
 $('hMeals').innerHTML=mealsHtml();
 $('hCh').innerHTML=chart();
 $('hWater').innerHTML=waterHtml();
 $('hDt').textContent=WD[T.getDay()]+' '+T.getDate()+' '+MO[T.getMonth()]+' '+T.getFullYear();
 if(name){$('hNm').textContent=name}
 if(pkg){$('hPk').lastChild.textContent=String(pkg).replace(/[\u0660-\u0669]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))}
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
 const P=await Promise.all([
  q(sb.from('profiles').select('*').eq('id',cid).maybeSingle()),
  q(sb.from('weight_logs').select('log_date,weight').eq('user_id',cid).order('log_date').limit(365)),
  q(sb.from('coach_targets').select('target').eq('client_id',cid).eq('metric','weight').limit(1)),
  q(sb.from('checkins').select('week_date,weight').eq('user_id',cid).order('week_date').limit(200)),
  q(sb.from('diet_plans').select('id').eq('client_id',cid).order('created_at',{ascending:false}).limit(1)),
  q(sb.from('diet_water').select('ml').eq('client_id',cid).eq('log_date',TODAY).limit(1))
 ]);
 const p=P[0]&&P[0].data||{},WL=(P[1]&&P[1].data)||[],TG=(P[2]&&P[2].data)||[],CK=(P[3]&&P[3].data)||[],DP=(P[4]&&P[4].data)||[],DW=(P[5]&&P[5].data)||[];
 name=(p&&p.full_name)||'';pkg=(p&&(p.package_label||p.package||p.plan_name))||'';
 const M=new Map();
 CK.filter(x=>x.weight!=null&&x.week_date).forEach(x=>M.set(String(x.week_date).slice(0,10),+x.weight));
 WL.filter(x=>x.weight!=null&&x.log_date).forEach(x=>M.set(String(x.log_date).slice(0,10),+x.weight));
 pts=[...M.entries()].sort((a,b)=>a[0]<b[0]?-1:1).map(([d,w])=>({log_date:d,weight:w}));
 target=TG.length&&TG[0].target!=null?+TG[0].target:null;
 water=DW.length?(+DW[0].ml||0):0;
 if(DP.length){
  try{meals=((await sb.from('diet_meals').select('*').eq('plan_id',DP[0].id).order('position')).data)||[]}catch(e){}
  try{logs=((await sb.from('diet_logs').select('meal_id,log_date,done').eq('client_id',cid).eq('log_date',TODAY).limit(50)).data)||[]}catch(e){}
 }
 if(!pkg){const k=$('hPk');if(k)k.style.display='none'}
 render();
})();

document.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('#hShr,#hShr2');if(b){share()}
 const bell=e.target.closest&&e.target.closest('#hBell');if(bell){const t=document.getElementById('tchb');if(t)t.click();else window.open('https://wa.me/201094042817','_blank','noopener')}
 const th=e.target.closest&&e.target.closest('#hThm');if(th){
  const light=document.documentElement.getAttribute('data-theme')==='light';
  const nx=light?'dark':'light';
  if(nx==='light')document.documentElement.setAttribute('data-theme','light');else document.documentElement.removeAttribute('data-theme');
  try{localStorage.setItem('tvtheme',nx);localStorage.setItem('cchTheme',nx)}catch(_){}
 }
 const w=e.target.closest&&e.target.closest('#hWater button');if(w){}
});
})();
