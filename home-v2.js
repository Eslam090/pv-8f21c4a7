(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>{const v=Number(n);return isFinite(v)?(Math.round(v*10)/10).toLocaleString('en-US'):'—'};
const d0=d=>new Date(d+'T12:00:00');
const DAY=86400000, now=()=>new Date();
const iso=d=>d.toISOString().slice(0,10);

/* theme */
const TK='v2theme';
function setTheme(t){document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem(TK,t)}catch(e){}}
setTheme((function(){try{return localStorage.getItem(TK)||'light'}catch(e){return 'light'}})());

const sb=supabase.createClient(window.SB.url,window.SB.key);

/* icons */
const I={
 bell:'<path d="M18 16v-5a6 6 0 1 0-12 0v5l-1.5 2.5h15z"/><path d="M10 19.5a2 2 0 0 0 4 0"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
 moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
 logo:'<rect x="2" y="9.5" width="3" height="5" rx="1"/><rect x="19" y="9.5" width="3" height="5" rx="1"/><rect x="6" y="7" width="3.5" height="10" rx="1.2"/><rect x="14.5" y="7" width="3.5" height="10" rx="1.2"/><path d="M9.5 12h5"/>',
 dumbbell:'<path d="M4 10v4M8 7v10M16 7v10M20 10v4M8 12h8"/>',
 apple:'<path d="M12 8c-3.5 0-6 2.6-6 6s2.4 6 4.5 6c.9 0 1.2-.4 1.5-.4s.6.4 1.5.4c2.1 0 4.5-2.6 4.5-6s-2.5-6-6-6z"/><path d="M12 8c0-2 1-3.4 3-4"/>',
 chart:'<path d="M4 20V10M10 20V5M16 20v-7M22 20H2"/>',
 ruler:'<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>',
 trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/><path d="M12 14v3M9 20h6"/>',
 heart:'<path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20z"/>',
 chev:'<path d="M9 6l6 6-6 6"/>',
 home:'<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 food:'<path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M12 12c-.5-3.5 1.2-6 5-6.5.3 3.5-1.2 6-5 6.5"/>',
 body:'<circle cx="12" cy="5" r="2.2"/><path d="M12 7.5v7M8 10h8M9 20l3-5 3 5"/>',
 more:'<circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 11h18"/>'
};
const svg=(p,cls)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="'+(cls||'')+'">'+p+'</svg>';

/* header bits */
$('thm').innerHTML=svg(I.sun); $('bell').innerHTML=svg(I.bell)+'<span class="bd" id="bdg" hidden></span>';
$('thm').onclick=()=>{const t=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';setTheme(t);};
$('bell').onclick=()=>window.open('https://wa.me/201094042817','_blank','noopener');
$('av').onclick=()=>location.href='account.html';
$('logo').innerHTML=svg(I.logo);
document.querySelectorAll('.bn a[href="home-v2.html"],.bn a[href="account.html"]').forEach(a=>a.classList.add('on'));

/* more sheet */
const sheet=(title,html)=>{const s=document.createElement('div');s.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(10,12,18,.55);display:grid;place-items:end center;padding:10px';
 s.innerHTML='<div style="background:var(--card);color:var(--tx);border-radius:18px;padding:14px;width:100%;max-width:420px;display:flex;flex-direction:column;gap:8px">'
  +'<b style="font-size:14px;margin-bottom:2px">'+title+'</b>'+html
  +'<button class="sx" style="min-height:48px;border-radius:12px;background:var(--bg);border:1px solid var(--line);font-weight:700">إغلاق</button></div>';
 s.addEventListener('click',e=>{if(e.target===s||e.target.closest('.sx'))s.remove()});document.body.appendChild(s)};
const linkS='style="display:flex;align-items:center;min-height:48px;padding:0 12px;border-radius:12px;background:var(--bg);border:1px solid var(--line)"';
document.querySelectorAll('[data-more]').forEach(b=>b.onclick=e=>{e.preventDefault();
 sheet('المزيد','<a '+linkS+' href="track.html">تتبّعي (الوزن والمياه)</a><a '+linkS+' href="account.html">حسابي</a><a '+linkS+' href="terms.html">الشروط</a><a '+linkS+' href="#" id="lo">خروج</a>');
 const lo=document.getElementById('lo');if(lo)lo.onclick=async()=>{try{localStorage.removeItem('pvrole')}catch(e){}await sb.auth.signOut();location.href='account.html'};});

/* ---------- data ---------- */
const state={};
function card(cls,icon,title,val,sub,href,empty){
 return '<a class="sc c-'+cls+(empty?' empty':'')+'" href="'+href+'"><span class="wash"></span>'
  +'<span class="ttl">'+svg(I[icon])+esc(title)+'</span>'
  +'<span class="val">'+val+'</span>'
  +'<span class="sub">'+esc(sub||'')+'</span>'
  +'<span class="go">'+svg(I.chev)+'</span></a>';
}
function line(points,w,h,pad){
 const xs=points.map((p,i)=>i), ys=points.map(p=>p.v);
 const mn=Math.min(...ys), mx=Math.max(...ys), rg=(mx-mn)||1;
 const X=i=>w-pad- (i*(w-2*pad))/(Math.max(1,points.length-1));
 const Y=v=>h-pad-((v-mn)*(h-2*pad))/rg;
 const d=points.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(p.v).toFixed(1)).join(' ');
 const area=d+' L'+X(points.length-1).toFixed(1)+' '+(h-pad)+' L'+X(0).toFixed(1)+' '+(h-pad)+' Z';
 return {d,area,pts:points.map((p,i)=>[X(i),Y(p.v)])};
}
function donut(p,c,f){
 const tot=(p*4+c*4+f*9)||1, segs=[[p*4,'var(--grn)'],[c*4,'var(--blu)'],[f*9,'var(--gld)']];
 const R=52, C=2*Math.PI*R; let off=0, out='';
 segs.forEach(([v,col])=>{const len=(v/tot)*C; out+='<circle class="c" cx="66" cy="66" r="'+R+'" stroke="'+col+'" stroke-dasharray="'+len.toFixed(1)+' '+(C-len).toFixed(1)+'" stroke-dashoffset="'+(-off).toFixed(1)+'" transform="rotate(-90 66 66)"/>'; off+=len;});
 return '<svg class="donut" viewBox="0 0 132 132"><circle class="c" cx="66" cy="66" r="52" stroke="var(--line)"/>'+out
  +'<text class="ctr" x="66" y="64" text-anchor="middle">'+num(state.kcal||0)+'</text>'
  +'<text class="cl" x="66" y="80" text-anchor="middle">سعرة</text></svg>';
}

async function load(){
 let me=null;
 try{const r=await sb.auth.getSession();me=r.data&&r.data.session&&r.data.session.user&&r.data.session.user.id}catch(e){}
 if(!me){document.getElementById('v2m').innerHTML='<div class="bc"><div class="body"><div class="empty">لازم تسجّل دخول الأول.<br><a href="login.html" style="color:var(--org);font-weight:700">دخول</a></div></div></div>';return}
 const t=new Date(), wk=t.getTime()-7*DAY, m30=t.getTime()-30*DAY;
 const [prof,wl,ct,ci,dp,dl,sl,wp]=await Promise.all([
  sb.from('profiles').select('full_name,role').eq('id',me).maybeSingle(),
  sb.from('weight_logs').select('log_date,weight').eq('user_id',me).order('log_date').limit(365),
  sb.from('coach_targets').select('target').eq('client_id',me).eq('metric','weight').limit(1),
  sb.from('checkins').select('week_date,weight,body_fat,sleep_hours,water').eq('user_id',me).order('week_date').limit(200),
  sb.from('diet_plans').select('*').eq('client_id',me).order('created_at',{ascending:false}).limit(1),
  sb.from('diet_logs').select('log_date,done').eq('user_id',me).gte('log_date',iso(new Date(wk-7*DAY))).limit(600),
  sb.from('set_logs').select('exercise_id,log_date,done').eq('client_id',me).gte('log_date',iso(new Date(wk-7*DAY))).limit(3000),
  sb.from('workout_plans').select('id').eq('client_id',me).order('created_at',{ascending:false}).limit(1)
 ]);
 const P=(prof&&prof.data)||{}, W=(wl&&wl.data)||[], T=(ct&&ct.data)||[], C=(ci&&ci.data)||[];
 const DP=(dp&&dp.data&&dp.data[0])||null, DL=(dl&&dl.data)||[], SL=(sl&&sl.data)||[];

 /* name */
 const nm=(P.full_name||'').trim();
 if(nm){$('av').textContent=nm[0];}

 /* weight */
 const pts=W.filter(x=>x.weight!=null).map(x=>({d:x.log_date,v:Number(x.weight)}));
 const lastW=pts.length?pts[pts.length-1]:null;
 const cw=C.filter(x=>x.weight!=null).map(x=>({d:x.week_date,v:Number(x.weight)}));
 if(!lastW&&cw.length)lastW=cw[cw.length-1];
 state.weight=lastW?lastW.v:null;
 $('wval').textContent=state.weight!=null?num(state.weight):'—';
 $('wsub').textContent=lastW?('آخر قياس · '+d0(lastW.d).toLocaleDateString('ar-EG',{day:'numeric',month:'long'})):'لسه مفيش قياس مسجل';
 const first=(pts.length+cw.length)<=1;
 $('hbadge').hidden=!first;
 const goal=T[0]&&T[0].target!=null?Number(T[0].target):null;
 state.goal=goal;
 $('hgoal').innerHTML='الهدف: '+(goal!=null?num(goal)+' كجم':'مش متسجل');
 /* goal progress ring (merged from the AI design tool) */
 (function(){
  const el=$('hring'), arc=$('harc'), pct=$('hpct');
  if(!el||!arc||!pct)return;
  const all=[...pts,...cw].sort((a,b)=>a.d<b.d?-1:1);
  const start=all.length?all[0].v:null;
  let p=null;
  if(start!=null&&goal!=null&&state.weight!=null&&Math.abs(start-goal)>0.01){
   p=((start-state.weight)/(start-goal))*100;
   p=isFinite(p)?Math.max(0,Math.min(100,Math.round(p))):null;
  }
  if(p==null){el.hidden=true;return}
  const C=2*Math.PI*34;
  el.hidden=false;
  arc.style.strokeDasharray=C.toFixed(1);
  arc.style.strokeDashoffset=(C*(1-p/100)).toFixed(1);
  pct.textContent=p+'%';
 })();

 /* nutrition: % of last 7 days with any diet log */
 const days7=[...Array(7)].map((_,i)=>iso(new Date(t.getTime()-i*DAY)));
 const dlDone=new Set(DL.filter(x=>x.done!==false).map(x=>x.log_date));
 const nutDays=days7.filter(d=>dlDone.has(d)).length;
 const nutPct=Math.round(nutDays/7*100);

 /* training: sessions in last 7 days vs planned days */
 const sessions=new Set(SL.filter(x=>x.done!==false).map(x=>x.log_date).filter(d=>d>=iso(new Date(wk))));
 let planned=0;
 if(wp&&wp.data&&wp.data[0]){
  const pe=await sb.from('plan_exercises').select('section').eq('plan_id',wp.data[0].id).limit(400);
  const secs=new Set(((pe&&pe.data)||[]).map(x=>x.section).filter(x=>x!=null));
  planned=secs.size;
 }
 const sDone=sessions.size;

 /* progress: weight change last 30 days */
 let chg=null;
 const p30=pts.filter(x=>d0(x.d).getTime()>=m30);
 if(p30.length>=2){const a=p30[0].v,b=p30[p30.length-1].v;if(a)chg=Math.round(((b-a)/a)*1000)/10;}

 /* measurements */
 const meas=C.length;

 /* achievements: real milestones */
 const ach=[];
 if(pts.length||cw.length)ach.push('أول قياس');
 if(sDone>=1)ach.push('أول حصة');
 const totalS=new Set(SL.filter(x=>x.done!==false).map(x=>x.log_date)).size;
 if(totalS>=10)ach.push('١٠ حصص');
 if(goal!=null&&state.weight!=null&&state.weight<=goal)ach.push('الهدف اتحقق');
 if(nutDays>=5)ach.push('أسبوع التزام');

 /* recovery: avg sleep last 7 checkins + rest days */
 const sl7=C.filter(x=>x.sleep_hours!=null&&d0(x.week_date).getTime()>=t.getTime()-21*DAY);
 const avgSleep=sl7.length?sl7.reduce((a,b)=>a+Number(b.sleep_hours),0)/sl7.length:null;
 const restDays=Math.max(0,(planned||7)-sDone);

 /* calories */
 const kcal=DP?(DP.kcal||DP.target||null):null;
 state.kcal=kcal;
 const P_=DP?(DP.protein_g||0):0, Cc=DP?(DP.carbs_g||0):0, F_=DP?(DP.fat_g||0):0;

 /* render cards */
 const cards=[
  card('grn','apple','التغذية', nutDays?nutPct+'%':'لسه مفيش بيانات', nutDays?(nutDays+' من ٧ أيام فيها تسجيل'):'مفيش تسجيل أكل في آخر ٧ أيام','diet.html',!nutDays),
  card('org','dumbbell','التمارين', sDone?(planned&&sDone<=planned?sDone+' / '+planned:(sDone===1?'حصة واحدة':sDone+' حصص')):'لسه مفيش بيانات', sDone?(planned?'من '+planned+' أيام مخططة في آخر ٧ أيام':'حصص متسجلة في آخر ٧ أيام'):'مفيش حصص متسجلة','plan.html',!sDone),
  card('blu','chart','التقدم', chg!=null?(chg>0?'+':'')+num(chg)+'%':'لسه مفيش بيانات', chg!=null?'تغير الوزن في ٣٠ يوم':'محتاج قياسين على الأقل','progress.html',chg==null),
  card('pur','ruler','قياسات الجسم', meas?String(meas):'لسه مفيش بيانات', meas?'قياس مسجل':'مفيش قياسات مسجلة','body.html',!meas),
  card('tur','heart','التعافي', avgSleep!=null?(avgSleep>=7?'جيد':avgSleep>=6?'متوسط':'قليل'):'لسه مفيش بيانات',
    avgSleep!=null?('نوم '+num(avgSleep)+' ساعة'+(restDays>0?' · '+restDays+' يوم راحة':'')):'محتاج متابعة نوم أو راحة','track.html',avgSleep==null),
  card('gld','trophy','الإنجازات', ach.length?String(ach.length):'لسه مفيش بيانات', ach.length?ach.slice(-2).join(' · '):'مفيش محطات محققة','progress.html',!ach.length)
 ];
 $('cards').innerHTML=cards.join('');

 /* weekly chart */
 const w7=pts.filter(x=>d0(x.d).getTime()>=wk).slice(-7);
 if(w7.length>=2){
  const g=line(w7,320,150,18);
  $('wkc').innerHTML='<svg class="chart" viewBox="0 0 320 150" preserveAspectRatio="none"><defs><linearGradient id="gAr" x1="0" y1="0" x2="0" y2="1">'
   +'<stop offset="0" stop-color="#FF6B35" stop-opacity=".28"/><stop offset="1" stop-color="#FF6B35" stop-opacity="0"/></linearGradient></defs>'
   +'<path class="ar" d="'+g.area+'"/><path class="ln" d="'+g.d+'"/>'
   +g.pts.map(p=>'<circle class="pt" cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="3.2"/>').join('')+'</svg>'
   +'<div class="axis">'+w7.map(x=>'<span>'+d0(x.d).toLocaleDateString('ar-EG',{weekday:'short'})+'</span>').join('')+'</div>';
  const a=w7[0].v,b=w7[w7.length-1].v,pc=a?Math.round(((b-a)/a)*1000)/10:0;
  $('wkchg').className='chg'+(pc<0?' dn':'');
  $('wkchg').textContent=(pc>0?'+':'')+num(pc)+'%';
 }else{
  $('wkc').innerHTML='<div class="empty">لسه مفيش قياسات كفاية لرسم رحلتك الأسبوعية.</div>';
  $('wkchg').textContent='';
 }
 /* donut */
 if(kcal){
  $('kc').innerHTML='<div class="donutwrap">'+donut(P_,Cc,F_)
   +'<div class="mac"><div class="r"><span>بروتين</span><b>'+num(P_)+' جم</b><i style="background:var(--grn)"></i></div>'
   +'<div class="r"><span>كارب</span><b>'+num(Cc)+' جم</b><i style="background:var(--blu)"></i></div>'
   +'<div class="r"><span>دهون</span><b>'+num(F_)+' جم</b><i style="background:var(--gld)"></i></div></div></div>';
 }else{
  $('kc').innerHTML='<div class="empty">مفيش خطة تغذية محسوبة على حسابك لسه.</div>';
 }
}
load().catch(e=>{document.getElementById('v2m').innerHTML='<div class="bc"><div class="body"><div class="empty">حصلت مشكلة في تحميل البيانات. جرّب تحديث الصفحة.</div></div></div>'});
})();
