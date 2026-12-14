/* v2-account.js — يملأ كروت الحالة الستة في account.html من نفس بيانات الحساب (إضافة فقط، مش بيلمس أي منطق موجود) */
(function(){
const box=document.getElementById('cards'); if(!box||!window.supabase||!window.SB)return;
const sb=supabase.createClient(SB.url,SB.key);
const svg=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const I={
 apple:'<path d="M12 8c-3.5 0-6 2.6-6 6s2.4 6 4.5 6c.9 0 1.2-.4 1.5-.4s.6.4 1.5.4c2.1 0 4.5-2.6 4.5-6s-2.5-6-6-6z"/><path d="M12 8c0-2 1-3.4 3-4"/>',
 dumb:'<path d="M4 10v4M8 7v10M16 7v10M20 10v4M8 12h8"/>',
 chart:'<path d="M4 20V10M10 20V5M16 20v-7M22 20H2"/>',
 ruler:'<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>',
 heart:'<path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20z"/>',
 tro:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/><path d="M12 14v3M9 20h6"/>',
 chev:'<path d="M9 6l6 6-6 6"/>'};
const num=n=>{const v=Number(n);return isFinite(v)?(Math.round(v*10)/10).toLocaleString('en-US'):'—'};
const iso=d=>new Date(d).toISOString().slice(0,10);
const DAY=86400000, T=new Date();
const card=(cls,ic,t,v,s,href,empty)=>'<a class="sc c-'+cls+(empty?' empty':'')+'" href="'+href+'"><span class="wash"></span>'
 +'<span class="ttl">'+svg(I[ic])+t+'</span><span class="val">'+v+'</span><span class="sub">'+s+'</span>'
 +'<span class="go">'+svg(I.chev)+'</span></a>';
sb.auth.getSession().then(async r=>{
 const u=r&&r.data&&r.data.session&&r.data.session.user; if(!u)return;
 const me=u.id;
 const [wl,ct,ci,dl,sl,wp]=await Promise.all([
  sb.from('weight_logs').select('log_date,weight').eq('user_id',me).order('log_date').limit(365),
  sb.from('coach_targets').select('target').eq('client_id',me).eq('metric','weight').limit(1),
  sb.from('checkins').select('week_date,weight,sleep_hours').eq('user_id',me).order('week_date').limit(200),
  sb.from('diet_logs').select('log_date,done').eq('user_id',me).gte('log_date',iso(T.getTime()-14*DAY)).limit(600),
  sb.from('set_logs').select('exercise_id,log_date,done').eq('client_id',me).gte('log_date',iso(T.getTime()-14*DAY)).limit(3000),
  sb.from('workout_plans').select('id').eq('client_id',me).order('created_at',{ascending:false}).limit(1)
 ]);
 const W=(wl&&wl.data)||[], C=(ci&&ci.data)||[], DL=(dl&&dl.data)||[], SL=(sl&&sl.data)||[], TG=(ct&&ct.data)||[];
 const pts=W.filter(x=>x.weight!=null);
 const goal=TG[0]&&TG[0].target!=null?Number(TG[0].target):null;
 const days7=[...Array(7)].map((_,i)=>iso(T.getTime()-i*DAY));
 const dlDone=new Set(DL.filter(x=>x.done!==false).map(x=>x.log_date));
 const nutDays=days7.filter(d=>dlDone.has(d)).length;
 const ses=new Set(SL.filter(x=>x.done!==false).map(x=>x.log_date).filter(d=>d>=iso(T.getTime()-7*DAY)));
 let planned=0;
 if(wp&&wp.data&&wp.data[0]){const pe=await sb.from('plan_exercises').select('section').eq('plan_id',wp.data[0].id).limit(400);
  planned=new Set(((pe&&pe.data)||[]).map(x=>x.section).filter(x=>x!=null)).size}
 const p30=pts.filter(x=>new Date(x.log_date).getTime()>=T.getTime()-30*DAY);
 let chg=null; if(p30.length>=2){const a=Number(p30[0].weight),b=Number(p30[p30.length-1].weight); if(a)chg=Math.round(((b-a)/a)*1000)/10}
 const sl7=C.filter(x=>x.sleep_hours!=null&&new Date(x.week_date).getTime()>=T.getTime()-21*DAY);
 const avg=sl7.length?sl7.reduce((a,b)=>a+Number(b.sleep_hours),0)/sl7.length:null;
 const rest=Math.max(0,(planned||7)-ses.size);
 const ach=[]; if(pts.length||C.length)ach.push('أول قياس'); if(ses.size)ach.push('أول حصة');
 if(new Set(SL.filter(x=>x.done!==false).map(x=>x.log_date)).size>=10)ach.push('١٠ حصص');
 const lw=pts.length?Number(pts[pts.length-1].weight):null;
 if(goal!=null&&lw!=null&&lw<=goal)ach.push('الهدف اتحقق');
 if(nutDays>=5)ach.push('أسبوع التزام');
 box.innerHTML=[
  card('grn','apple','التغذية',nutDays?Math.round(nutDays/7*100)+'%':'لسه مفيش بيانات',nutDays?nutDays+' من ٧ أيام فيها تسجيل':'مفيش تسجيل أكل في آخر ٧ أيام','diet.html',!nutDays),
  card('org','dumb','التمارين',ses.size?(planned&&ses.size<=planned?ses.size+' / '+planned:(ses.size===1?'حصة واحدة':ses.size+' حصص')):'لسه مفيش بيانات',ses.size?(planned?'من '+planned+' أيام مخططة في آخر ٧ أيام':'حصص متسجلة في آخر ٧ أيام'):'مفيش حصص متسجلة','plan4.html',!ses.size),
  card('blu','chart','التقدم',chg!=null?(chg>0?'+':'')+num(chg)+'%':'لسه مفيش بيانات',chg!=null?'تغير الوزن في ٣٠ يوم':'محتاج قياسين على الأقل','progress4.html',chg==null),
  card('pur','ruler','قياسات الجسم',C.length?String(C.length):'لسه مفيش بيانات',C.length?'قياس مسجل':'مفيش قياسات مسجلة','body.html',!C.length),
  card('tur','heart','التعافي',avg!=null?(avg>=7?'جيد':avg>=6?'متوسط':'قليل'):'لسه مفيش بيانات',avg!=null?('نوم '+num(avg)+' ساعة'+(rest>0?' · '+rest+' يوم راحة':'')):'محتاج متابعة نوم أو راحة','week4.html',avg==null),
  card('gld','tro','الإنجازات',ach.length?String(ach.length):'لسه مفيش بيانات',ach.length?ach.slice(-2).join(' · '):'مفيش محطات محققة','progress4.html',!ach.length)
 ].join('');

 /* fallback: لو كارت الوزن الأصلي فضل فاضي، املأه من نفس البيانات الحقيقية */
 setTimeout(()=>{
  const v=document.getElementById('wv'); if(!v)return;
  const txt=(v.textContent||'').replace(/[\s\u00a0]/g,'');
  if(txt && txt!=='—' && txt!=='-')return;
  if(!pts.length)return;
  const lw=Number(pts[pts.length-1].weight);
  v.textContent=lw.toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1});
  const d=document.getElementById('wd'); if(d)d.textContent='آخر قياس · '+new Date(pts[pts.length-1].log_date+'T12:00:00').toLocaleDateString('ar-EG',{day:'numeric',month:'long'});
  const g=document.getElementById('wg'); if(g)g.textContent='الهدف: '+(goal!=null?goal+' كجم':'مش متسجل');
 },1800);
}).catch(()=>{});
})();
