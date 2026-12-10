/* body.js v7 — صفحة الجسم بالمرجع الجديد (بيانات حقيقية فقط) */
(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const AN=n=>String(n).replace(/٫/g,'.');
const r1=x=>Math.round((+x||0)*10)/10;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DXM=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const df=d=>{const x=new Date(d+'T00:00:00');return AN(x.getDate())+' '+DXM[x.getMonth()]};
const num=v=>v==null||v===''?null:+v;

let ck=[],name='',photos=[],me,cid;

/* آخر قيمة موجودة لحقل معين */
function last(k){for(let i=ck.length-1;i>=0;i--){const v=num(ck[i][k]);if(v!=null&&!isNaN(v))return {v,d:ck[i].week_date}}return null}
function first(k){for(let i=0;i<ck.length;i++){const v=num(ck[i][k]);if(v!=null&&!isNaN(v))return {v,d:ck[i].week_date}}return null}
const full=()=>ck.filter(r=>['weight','waist','body_fat','chest','arm','thigh'].some(k=>num(r[k])!=null));
const howMany=()=>full().length;

/* ---------- كروت المؤشرات ---------- */
function stat(o){
 const d=o.delta==null?'':`<span class="bxse">${o.delta>0?'▲':'▼'} ${AN(r1(Math.abs(o.delta)))}${o.u||''}</span>`;
 return `<div class="bxstat ${o.c}"><span class="bxsi">${o.icon}</span><span class="bxsl">${o.l}</span>
  <b class="bxsv">${o.v==null?'—':AN(o.v)}${o.v==null?'':`<i>${o.u2||''}</i>`}</b>
  ${o.v==null?'<span class="bxse">لا توجد بيانات</span>':(d||`<span class="bxse">${o.sub||''}</span>`)}</div>`;
}
const IC={
 fat:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v8.5l6 6"/>',
 w:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 14l2.5-3 2 2L16 9"/>',
 waist:'<path d="M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4"/>',
 muscle:'<path d="M6 8c3 0 4 1.5 4 4s-1 4-4 4-3-2-3-4 1-4 3-4z"/><path d="M13 9c2.5 0 4 1.2 4 3s-1.5 3-4 3"/>',
 bmi:'<path d="M4 6h16v12H4z"/><path d="M8 10v4M12 10v4M16 10v4"/>'
};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]||IC.w}</svg>`;

function stats(){
 const fat=last('body_fat'),w=last('weight'),wa=last('waist'),mus=last('skeletal_muscle_kg'),h=last('height_cm');
 const bmi=(w&&h)?r1(w.v/Math.pow(h.v/100,2)):null;
 const bmiTag=bmi==null?'':(bmi<18.5?'نحافة':bmi<25?'طبيعي':bmi<30?'زيادة':'سمنة');
 const one=howMany()===1?'قياس واحد مسجّل':'';
 return [
  stat({c:'c-org',l:'نسبة الدهون',u2:'%',v:fat?r1(fat.v):null,icon:ic('fat'),sub:fat?('آخر قياس · '+df(fat.d)):''}),
  stat({c:'c-blu',l:'الوزن الحالي',u:' كجم',u2:' كجم',v:w?r1(w.v):null,icon:ic('w'),sub:w?('آخر قياس · '+df(w.d)):''}),
  stat({c:'c-pur',l:'محيط الخصر',u2:' سم',v:wa?r1(wa.v):null,icon:ic('waist'),sub:wa?('آخر قياس · '+df(wa.d)):''}),
  stat({c:'c-grn',l:'الكتلة العضلية',u2:' كجم',v:mus?r1(mus.v):null,icon:ic('muscle'),sub:mus?('آخر قياس · '+df(mus.d)):''}),
  stat({c:'c-gld',l:'مؤشر كتلة الجسم',u2:'',v:bmi,icon:ic('bmi'),sub:bmi==null?'':bmiTag})
 ].join('');
}

/* ---------- المقاسات الحالية ---------- */
const MS=[['chest','الصدر'],['waist','الخصر'],['abdomen_cm','البطن'],['hips','الورك'],['shoulder_cm','الكتف'],['arm','الذراع'],['forearm_cm','الساعد'],['thigh','الفخذ'],['calf_cm','السمانة']];
function meas(){
 const rows=MS.map(([k,l])=>{const v=last(k);
  return `<div class="bxm"><span>${l}</span><b>${v?AN(r1(v.v))+' سم':'—'}</b></div>`}).join('');
 const lastD=(full().slice(-1)[0]||{}).week_date;
 return `<div class="bxcard"><div class="bxch"><span class="bxi">${ic('waist')}</span><b>المقاسات الحالية</b>${lastD?`<span class="bxchip">${df(lastD)}</span>`:''}</div>
  <div class="bxmg">${rows}</div>
  <a class="bxlnk" href="checkin.html">تحديث المقاسات</a></div>`;
}

/* ---------- الصور ---------- */
function phos(){
 if(!photos.length) return `<div class="bxcard"><div class="bxch"><span class="bxi">${ic('w')}</span><b>صور التقدم</b></div>
  <div class="bxe">لا توجد صور محفوظة بعد. أضف صورك من صفحة <a href="checkin.html">متابعة</a> وستظهر هنا.</div></div>`;
 const LBL={front:'أمامي',back:'خلفي',side:'جانبي',avatar:'صورة شخصية'};
 const items=photos.map(p=>`<figure><img src="${p.u}" alt="${LBL[p.k]||'صورة تقدم'}" loading="lazy"><figcaption>${LBL[p.k]||'صورة'} · ${df(p.d)}</figcaption></figure>`).join('');
 return `<div class="bxcard"><div class="bxch"><span class="bxi">${ic('w')}</span><b>صور التقدم</b><a class="bxmore" href="progress.html">عرض الكل</a></div>
  <div class="bxph">${items}</div></div>`;
}

/* ---------- سجل القياسات ---------- */
function hist(){
 if(!ck.length) return `<div class="bxcard"><div class="bxch"><span class="bxi">${ic('bmi')}</span><b>سجل القياسات</b></div><div class="bxe">لا توجد قياسات مسجّلة بعد.</div></div>`;
 const rows=ck.slice().reverse().map(r=>{
  const parts=[];
  if(num(r.weight)!=null)parts.push('الوزن '+AN(r1(r.weight))+' كجم');
  if(num(r.body_fat)!=null)parts.push('الدهون '+AN(r1(r.body_fat))+'%');
  if(num(r.waist)!=null)parts.push('الخصر '+AN(r1(r.waist))+' سم');
  if(num(r.water)!=null)parts.push('ماء '+AN(r1(r.water))+' لتر');
  return `<div class="bxrow"><span class="bxrd">${df(r.week_date)}</span><span class="bxrt">${parts.length?esc(parts.join(' · ')):'قياس مسجّل'}</span></div>`}).join('');
 return `<div class="bxcard"><div class="bxch"><span class="bxi">${ic('bmi')}</span><b>سجل القياسات</b><span class="bxchip">${AN(ck.length)} قياس</span></div>${rows}</div>`;
}

/* ---------- الهيرو ---------- */
function hero(){
 return `<div class="bxh"><div class="bxht"><span class="bxlg" aria-hidden="true">د</span><span class="bxpill">الجسم</span></div>
  <b class="bxtit">جسمك</b><span class="bxsub">كل تفاصيل جسمك في مكان واحد</span>
  ${name?`<span class="bxwho">${esc(name)}</span>`:''}
  <svg class="bxsw" viewBox="0 0 400 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 L300 46 L0 46 Z" fill="#FF6B35"/></svg></div>`;
}

function render(){
 $('bd').innerHTML=hero()+
  `<div class="bxstats">${stats()}</div>`+
  meas()+phos()+hist()+
  `<a class="bxcta" href="checkin.html">تسجيل قياسات جديدة</a>`;
 $('bd').classList.remove('hide');
}

(async()=>{
 const {data}=await sb.auth.getSession();
 if(!data.session){$('need').classList.remove('hide');return}
 me=data.session.user.id;cid=new URLSearchParams(location.search).get('client')||me;
 try{ck=(await sb.from('checkins').select('*').eq('user_id',cid).order('week_date',{ascending:true}).limit(200)).data||[]}catch(e){}
 try{const p=(await sb.from('profiles').select('full_name').eq('id',cid).maybeSingle()).data;name=(p&&p.full_name)||''}catch(e){}
 try{
  const withP=ck.filter(r=>Array.isArray(r.photos)&&r.photos.length);
  const lastRow=withP[withP.length-1];
  if(lastRow){
   for(const k of lastRow.photos){
    if(/avatar/i.test(String(k))) continue;
    const x=await sb.storage.from('checkin-photos').createSignedUrl(k,600);
    if(x.data&&x.data.signedUrl){const b=String(k).split('/').pop().replace(/\.\w+$/,'');photos.push({u:x.data.signedUrl,d:lastRow.week_date,k:b})}
   }
  }
 }catch(e){}
 render();
})();
})();
