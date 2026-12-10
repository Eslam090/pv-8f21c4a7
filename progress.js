/* progress.js v3 — صفحة التقدم بالمرجع الجديد */
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const AN=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace(/\./g,'٫');
const r1=x=>Math.round((+x||0)*10)/10;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DXM=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const df=d=>{const x=new Date(d+'T00:00:00');return AN(x.getDate())+' '+DXM[x.getMonth()]};
const mnth=d=>{const x=new Date(d+'T00:00:00');return DXM[x.getMonth()]};
const ds=d=>{const x=new Date(d+'T00:00:00');return AN(x.getDate())+' '+DXM[x.getMonth()]+' '+AN(x.getFullYear())};
const EMP='<div class="pge">لا توجد بيانات كافية بعد. ستظهر هنا بعد تسجيل أول قياس.</div>';
const ICI={chart:'<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>',ruler:'<path d="M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4"/>',cam:'<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.2"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',fire:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>'};
const ic=k=>`<svg class="pgi" viewBox="0 0 24 24" aria-hidden="true">${ICI[k]||ICI.chart}</svg>`;
let me,cid,own=true,ck=[],wl=[],sl=[],dl=[],wt=[],goal='',target=null,photos=[],name='';
function series(){
 const o={};
 ck.forEach(r=>{if(r.weight!=null&&r.weight!=='')o[r.week_date]=+r.weight});
 wl.forEach(r=>{if(r.weight!=null&&r.weight!=='')o[r.log_date]=+r.weight});
 return Object.keys(o).sort().map(d=>({d,v:o[d]}));
}
function lastField(k){for(let i=ck.length-1;i>=0;i--){const v=ck[i][k];if(v!=null&&v!=='')return {v:+v,d:ck[i].week_date}}return null}
function firstField(k){for(let i=0;i<ck.length;i++){const v=ck[i][k];if(v!=null&&v!=='')return {v:+v,d:ck[i].week_date}}return null}
function dstat(cur,unit,invert){
 if(!cur||!cur.x)return '<div class="pgstat c-non"><span class="pgsl">—</span><b class="pgsv">—</b><span class="pgse">لا توجد بيانات</span></div>';
 const f=firstField(cur.k);let dd=null;
 if(f&&f.d!==cur.x.d)dd=r1(cur.x.v-f.v);
 const good=dd==null?null:(invert?dd<0:dd>0);
 const cls=dd==null?'':(dd===0?'':(good?'gd':'bd'));
 return `<div class="pgstat ${cur.c}"><span class="pgsl">${cur.l}</span><b class="pgsv">${AN(r1(cur.x.v))}<i>${cur.u}</i></b>${dd==null?'<span class="pgse">قياس واحد مسجّل</span>':`<span class="pgse ${cls}"><bdi dir="ltr">${dd>0?'+':dd<0?'−':''}${AN(Math.abs(dd))}${cur.u}</bdi> من أول قياس</span>`}</div>`;
}
function chart(){
 const s=series();
 if(s.length<2)return `<div class="pgwh">${ic('chart')}تطور الوزن</div>${s.length?`<div class="pge">قياس واحد مسجّل (${AN(r1(s[0].v))} كجم). محتاج قياسين على الأقل لرسم المنحنى.</div>`:EMP}`;
 const pts=s.slice(-12),W=340,H=140,P=10;
 const vs=pts.map(p=>p.v),mn=Math.min(...vs),mx=Math.max(...vs),sp=Math.max(1,mx-mn);
 const X=i=>P+(W-2*P)*(pts.length===1?0:i/(pts.length-1)),Y=v=>H-P-((v-mn)/sp)*(H-2*P);
 const line=pts.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(p.v).toFixed(1)).join(' ');
 const area=line+` L${X(pts.length-1).toFixed(1)} ${H-P} L${X(0).toFixed(1)} ${H-P} Z`;
 const dots=pts.map((p,i)=>`<circle cx="${X(i).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="3" class="pgdot"/>`).join('');
 const last=pts[pts.length-1];
 return `<div class="pgwh">${ic('chart')}تطور الوزن<span class="pgchip">آخر ${AN(pts.length)} قياس</span></div>
 <div class="pgch"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="pgG1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B35" stop-opacity=".28"/><stop offset="1" stop-color="#FF6B35" stop-opacity="0"/></linearGradient></defs><path d="${area}" fill="url(#pgG1)"/><path d="${line}" fill="none" stroke="#FF6B35" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg>
 <span class="pgvl">${AN(r1(last.v))} كجم</span></div>
 <div class="pgx"><span>${mnth(pts[0].d)}</span><span>${mnth(pts[pts.length-1].d)}</span></div>`;
}
const MEA=[['chest','الصدر'],['waist','الخصر'],['hips','الورك'],['abdomen_cm','البطن'],['shoulder_cm','الكتف'],['arm','الذراع'],['forearm_cm','الساعد'],['thigh','الفخذ'],['calf_cm','الساق']];
function meas(){
 const rows=MEA.map(([k,l])=>{const a=lastField(k),b=firstField(k);return a?{l,v:a.v,d:a.v-b.v}:null}).filter(Boolean);
 if(!rows.length)return `<div class="pgwh">${ic('ruler')}مقاسات الجسم</div>${EMP}`;
 const top=rows.slice(0,3),rest=rows.slice(3);
 return `<div class="pgwh">${ic('ruler')}مقاسات الجسم<span class="pgchip">${df(lastField('waist')?lastField('waist').d:ck[ck.length-1].week_date)}</span></div>
 <div class="pgml">${top.map(r=>`<div><span>${r.l}</span><b>${AN(r1(r.v))} <i>سم</i></b>${r.d?`<em class="${r.d<0?'gd':'bd'}"><bdi dir="ltr">${r.d>0?'+':''}${AN(r1(r.d))}</bdi></em>`:''}</div>`).join('')}</div>
 ${rest.length?`<details class="pgdet"><summary>عرض التفاصيل</summary><div class="pgml">${rest.map(r=>`<div><span>${r.l}</span><b>${AN(r1(r.v))} <i>سم</i></b>${r.d?`<em class="${r.d<0?'gd':'bd'}"><bdi dir="ltr">${r.d>0?'+':''}${AN(r1(r.d))}</bdi></em>`:''}</div>`).join('')}</div></details>`:''}`;
}
function donut(p,inner){
 const R=52,C=2*Math.PI*R,off=C*(1-p/100);
 return `<div class="pgdn"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="${R}" class="pgt"/><circle cx="60" cy="60" r="${R}" class="pgp" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 60 60)"/></svg><div class="pgdc">${inner}</div></div>`;
}
function adher(){
 const tot=sl.length,dn=sl.filter(x=>x.done).length;
 const days=[...new Set(dl.filter(x=>x.done).map(x=>x.log_date))].length;
 const wsum=wt.reduce((a,x)=>a+(+x.ml||0),0),wavg=wt.length?wsum/wt.length/1000:0;
 const wtgt=3.5;
 if(!tot&&!days&&!wt.length)return `<div class="pgwh">${ic('target')}نسبة الالتزام</div>${EMP}`;
 const p=tot?Math.round(dn/tot*100):0;
 return `<div class="pgwh">${ic('target')}نسبة الالتزام</div>
 <div class="pgab">${donut(p,`<b>${AN(p)}٪</b><span>من التمارين</span>`)}
  <div class="pgal">
   <div><span>التمارين</span><b>${AN(dn)} من ${AN(tot)}</b><i class="ok"></i></div>
   <div><span>أيام التغذية</span><b>${AN(days)} من ٣٠</b><i class="mid"></i></div>
   <div><span>المياه يوميًا</span><b>${AN(r1(wavg))} من ${AN(wtgt)} لتر</b><i class="low"></i></div>
  </div></div>`;
}
function goals(){
 const s=series(),cur=s.length?s[s.length-1].v:null;
 if(cur==null||!target)return `<div class="pgwh">${ic('target')}هدف الوزن</div><div class="pge">${target?'لا يوجد قياس وزن مسجّل بعد.':'الكوتش لم يحدّد هدف الوزن بعد.'}</div>`;
 const start=s[0].v,rem=r1(Math.abs(cur-target));
 const span=Math.abs(start-target),done=span?Math.min(100,Math.max(0,Math.round(Math.abs(start-cur)/span*100))):(cur===target?100:0);
 return `<div class="pgwh">${ic('target')}هدف الوزن</div>
 <div class="pgg"><b>${AN(r1(target))} <i>كجم</i></b><span>${rem>0?`باقي ${AN(rem)} كجم`:'وصلت للهدف'}</span></div>
 <div class="pgbar"><i style="width:${done}%"></i></div><div class="pggs"><span>${AN(done)}٪ من الطريق</span><span>بدأت من ${AN(r1(start))} كجم</span></div>`;
}
function pho(){
 if(!photos.length)return `<div class="pgwh">${ic('cam')}صور التقدم</div><div class="pge">لا توجد صور محفوظة بعد. أضف صورك من صفحة <a href="checkin.html">متابعة</a> وستظهر هنا للمقارنة.</div>`;
 const a=photos[0],b=photos[photos.length-1];
 return `<div class="pgwh">${ic('cam')}صور التقدم</div><div class="pgph">${a?`<figure><img src="${a.u}" alt="صورة ${df(a.d)}" loading="lazy"><figcaption>قبل · ${df(a.d)}</figcaption></figure>`:''}${b&&photos.length>1?`<figure><img src="${b.u}" alt="صورة ${df(b.d)}" loading="lazy"><figcaption>الآن · ${df(b.d)}</figcaption></figure>`:''}</div>`;
}
function render(){
 const w=lastField('weight'),bf=lastField('body_fat'),wa=lastField('waist');
 $('pgwho').textContent=name?name:'';
 $('pgstats').innerHTML=[
  dstat({k:'weight',l:'الوزن الحالي',u:' كجم',c:'c-blu',x:w},' كجم',goal!=='gain'),
  dstat({k:'body_fat',l:'نسبة الدهون',u:'٪',c:'c-grn',x:bf},'٪',true),
  dstat({k:'waist',l:'محيط الخصر',u:' سم',c:'c-pur',x:wa},' سم',true),
  (()=>{const tot=sl.length,dn=sl.filter(x=>x.done).length;if(!tot)return '<div class="pgstat c-org"><span class="pgsl">الالتزام</span><b class="pgsv">—</b><span class="pgse">لا توجد بيانات</span></div>';
   const p=Math.round(dn/tot*100);return `<div class="pgstat c-org"><span class="pgsl">الالتزام</span><b class="pgsv">${AN(p)}<i>٪</i></b><span class="pgse">${p>=80?'ممتاز':p>=50?'جيد':'محتاج متابعة'}</span></div>`})()
 ].join('');
 $('pgW').innerHTML=chart();
 $('pgC').innerHTML=meas();
 $('pgA').innerHTML=adher();
 $('pgG').innerHTML=goals();
 $('pgPh').innerHTML=pho();
}
(function(){
 document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('#pgchips button');if(!b)return;
  const f=b.dataset.f;
  [...document.querySelectorAll('#pgchips button')].forEach(x=>x.classList.toggle('on',x===b));
  document.querySelectorAll('.pgcard').forEach(c=>{c.classList.toggle('hide',f!=='all'&&c.dataset.f!==f)});
  $('pgstats').classList.toggle('hide',f!=='all'&&f!=='w');
 });
})();
(async()=>{
 const {data}=await sb.auth.getSession();
 if(!data.session){$('need').classList.remove('hide');return}
 me=data.session.user.id;cid=new URLSearchParams(location.search).get('client')||me;own=cid===me;
 $('app').classList.remove('hide');
 try{ck=(await sb.from('checkins').select('*').eq('user_id',cid).order('week_date',{ascending:true}).limit(200)).data||[]}catch(e){}
 try{wl=(await sb.from('weight_logs').select('log_date,weight').eq('user_id',cid).limit(500)).data||[]}catch(e){}
 try{const a=(await sb.from('assessments').select('goal').eq('user_id',cid).maybeSingle()).data;goal=(a&&a.goal)||''}catch(e){}
 try{const p=(await sb.from('profiles').select('full_name').eq('id',cid).maybeSingle()).data;name=(p&&p.full_name)||''}catch(e){}
 try{const g=(await sb.from('coach_targets').select('target').eq('client_id',cid).eq('metric','weight').limit(1)).data;if(g&&g.length&&g[0].target!=null&&g[0].target!=='')target=+g[0].target}catch(e){}
 const since=new Date(Date.now()-30*864e5).toISOString().slice(0,10);
 try{sl=(await sb.from('set_logs').select('log_date,done').eq('client_id',cid).gte('log_date',since).limit(5000)).data||[]}catch(e){}
 try{dl=(await sb.from('diet_logs').select('log_date,done').eq('client_id',cid).gte('log_date',since).limit(5000)).data||[]}catch(e){}
 try{wt=(await sb.from('diet_water').select('log_date,ml').eq('client_id',cid).gte('log_date',since).limit(500)).data||[]}catch(e){}
 try{const withP=ck.filter(r=>Array.isArray(r.photos)&&r.photos.length).slice(-2);
  for(const r of withP){const x=await sb.storage.from('checkin-photos').createSignedUrl(r.photos[0],600);if(x.data&&x.data.signedUrl)photos.push({u:x.data.signedUrl,d:r.week_date})}}catch(e){}
 render();
})();
