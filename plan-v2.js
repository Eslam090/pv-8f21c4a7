/* plan-v2.js — نظرة عامة على البرنامج + إحصائيات حقيقية لصفحة التمارين (إضافة فقط) */
(function(){
const app=document.getElementById('app'); if(!app||!window.supabase||!window.SB)return;
const sb=supabase.createClient(SB.url,SB.key);
const DAY=864e5, T=new Date(), iso=d=>new Date(d).toISOString().slice(0,10);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const fmtDate=d=>{if(!d)return null;const s=String(d);const dt=/^\d{4}-\d{2}-\d{2}$/.test(s)?new Date(s+'T12:00:00'):new Date(s);return isNaN(dt.getTime())?null:dt.toLocaleDateString('ar-EG-u-nu-latn',{day:'numeric',month:'long',year:'numeric'});};

function mount(){ if(document.getElementById('pov'))return document.getElementById('pov');
 const s=document.createElement('section'); s.id='pov'; s.className='pov';
 app.insertBefore(s, app.firstChild); return s; }

sb.auth.getSession().then(async r=>{
 const u=r&&r.data&&r.data.session&&r.data.session.user; if(!u)return; const me=u.id;
 const [wp,ph]=await Promise.all([
  sb.from('workout_plans').select('*').eq('client_id',me).order('created_at',{ascending:false}).limit(1),
  sb.from('client_phases').select('*').eq('client_id',me).maybeSingle()
 ]);
 const plan=wp&&wp.data&&wp.data[0]; if(!plan)return;
 const [pe,sl,wl]=await Promise.all([
  sb.from('plan_exercises').select('id,section,section_label,name').eq('plan_id',plan.id).limit(400),
  sb.from('set_logs').select('exercise_id,log_date,done,weight,reps').eq('client_id',me).gte('log_date',iso(T.getTime()-90*DAY)).limit(4000),
  sb.from('workout_logs').select('id,log_date').eq('client_id',me).order('log_date',{ascending:false}).limit(100)
 ]);
 const PE=(pe&&pe.data)||[], SL=(sl&&sl.data)||[], WL=(wl&&wl.data)||[];
 const secs=[...new Set(PE.map(x=>x.section).filter(x=>x!=null&&String(x).trim()!==''))];
 const days=secs.length;
 const doneDates=new Set(SL.filter(x=>x.done!==false).map(x=>x.log_date));
 const weekStart=iso(T.getTime()-6*DAY);
 const weekDone=[...doneDates].filter(d=>d>=weekStart).length;
 const sessionsDone=doneDates.size||WL.length;
 const startRaw=[plan.start_date,plan.created_at].find(v=>fmtDate(v))||null;
 const startDate=fmtDate(startRaw);
 const startTs=startRaw?new Date(startRaw):null;
 const planned=Math.max(days,sessionsDone);
 const startedDays=(startTs&&!isNaN(startTs.getTime()))?Math.max(1,Math.round((T-startTs)/DAY)):null;
 const weekNo=startedDays?Math.min(4,Math.ceil(startedDays/7)):null;
 const consistency=(startedDays&&days)?Math.min(100,Math.round(sessionsDone/Math.max(1,startedDays/days)*100)):null;
 const totalEx=PE.length, doneEx=new Set(SL.filter(x=>x.done!==false).map(x=>x.exercise_id)).size;
 const phaseRaw=(ph&&ph.data&&(ph.data.phase||ph.data.phase_key))||null;
 const phase=phaseRaw?String(phaseRaw).replace(/^phase\s*(\d+)$/i,(m,n)=>'المرحلة '+(+n)):null;
 const name=plan.title||plan.name||'برنامج التمرين';
 const stats=[
  ['حصص مخططة',planned?String(planned)+' أيام':'غير مسجل'],
  ['حصص مكتملة',sessionsDone?String(sessionsDone):'لسه مفيش'],
  ['المتبقي الأسبوع ده',days?(Math.max(0,days-weekDone)||'خلصت الأسبوع'):'—'],
  ['إنجاز الأسبوع',days?Math.round(Math.min(1,weekDone/Math.max(1,days))*100)+'%':'—'],
  ['إجمالي التمارين',String(totalEx)],
  ['الانتظام',consistency!=null?consistency+'%':'لسه مفيش']
 ];
 const s=mount();const ptl=document.querySelector('#app .ptl');if(ptl)ptl.style.display='none';
 s.innerHTML='<div class="povh"><div><b>'+esc(name)+'</b>'
  +'<span>'+(phase?'المرحلة: '+esc(phase)+' · ':'')+(startDate?'بدأ '+startDate:'تاريخ البداية مش مسجل')+'</span></div>'
  +'<span class="povd">'+(weekNo?'أسبوع '+weekNo:'—')+'</span></div>'
  +'<div class="povg">'+stats.map(([k,v])=>'<div class="povs"><span>'+esc(k)+'</span><b>'+esc(v)+'</b></div>').join('')+'</div>';
}).catch(()=>{});
})();

/* hide the empty daily-volume card (title included) whatever render path drew it */
(function(){function tidy(){var t=document.getElementById('tot');if(!t)return;var c=t.parentNode;if(!c||!c.querySelector)return;var has=!!t.querySelector('svg');if(has){c.style.display=''}else if(t.textContent.trim()===''){c.style.display='none'}else{c.style.display=''}}
if(document.readyState!=='loading'){setInterval(tidy,700)}else{document.addEventListener('DOMContentLoaded',function(){setInterval(tidy,700)})}})();
