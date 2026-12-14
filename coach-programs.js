(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key,window.SB_OPTS));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let plan=null,cid=null,orig=[],LIB=[];
const say=(t,ok)=>{$('msg').textContent=t;$('msg').className='m '+(ok?'ok':'er')};
(function(){const seen={};Object.keys(window.EXIDX||{}).forEach(k=>{if(/-start\.png$/.test(k))seen[k.replace(/-start\.png$/,'')]=1});LIB=Object.keys(seen).sort()})();
const lbl=b=>String(b).split('/').pop().replace(/-/g,' ');
const imgOpts=cur=>'<option value="">بدون صورة</option>'+LIB.map(b=>`<option value="${esc(b)}"${b===cur?' selected':''}>${esc(lbl(b))}</option>`).join('');
const setRow=s=>`<div class="sr2"><input data-k="reps" value="${esc(s&&s.reps!=null?s.reps:'')}" placeholder="8-10"><input data-k="weight" type="number" step="0.5" min="0" value="${s&&s.weight!=null?esc(s.weight):''}" placeholder="كجم"><button class="d" data-a="rms" type="button" title="حذف المجموعة">×</button></div>`;
function exHtml(e){e=e||{};const sets=Array.isArray(e.sets)&&e.sets.length?e.sets:[{reps:'',weight:null}];
 const base=e.image_start?String(e.image_start).replace(/-start\.png$/,''):'';
 return `<div class="c ex" data-ex data-id="${esc(e.id||'')}">
 <div class="g3"><div><label>القسم</label><input data-k="section" value="${esc(e.section||'A')}" maxlength="3"></div><div><label>اسم القسم</label><input data-k="section_label" value="${esc(e.section_label||'')}"></div><div><label>التمرين</label><input data-k="name" value="${esc(e.name||'')}"></div></div>
 <div class="g2b"><div><label>راحة</label><input data-k="rest_text" value="${esc(e.rest_text||'')}"></div><div><label>الصورة</label><select data-k="img">${imgOpts(base)}</select></div></div>
 <label>المجموعات (عدّات + وزن)</label><div data-sets>${sets.map(setRow).join('')}</div>
 <button class="s" data-a="adds" type="button">+ مجموعة</button>
 <label>ملاحظة</label><input data-k="note" value="${esc(e.note||'')}">
 <div class="exb"><button class="s" data-a="up" type="button">↑ فوق</button><button class="s" data-a="dn" type="button">↓ تحت</button><button class="d" data-a="rmx" type="button">حذف التمرين</button></div></div>`}
function cardioHtml(c){c=c||{};return `<div class="c cd2" data-cd><div class="g2b"><div><label>عنوان البلوك</label><input data-k="ctitle" value="${esc(c.title||'')}"></div></div><label>الخطوات (سطر لكل خطوة)</label><textarea data-k="csteps">${esc((c.steps||[]).join('\n'))}</textarea><button class="d" data-a="rmc" type="button">حذف البلوك</button></div>`}
const val=(r,k)=>r.querySelector(`[data-k="${k}"]`);
document.addEventListener('click',e=>{const t=e.target,a=t.dataset&&t.dataset.a;if(!a)return;
 const ex=t.closest('[data-ex]');
 if(a==='adds'){val(ex,'reps')&&ex.querySelector('[data-sets]').insertAdjacentHTML('beforeend',setRow({}))}
 else if(a==='rms'){const rows=ex.querySelectorAll('.sr2');if(rows.length>1)t.closest('.sr2').remove()}
 else if(a==='rmx'){if(confirm('حذف التمرين؟'))ex.remove()}
 else if(a==='up'){const p=ex.previousElementSibling;if(p&&p.hasAttribute('data-ex'))ex.parentNode.insertBefore(ex,p)}
 else if(a==='dn'){const n=ex.nextElementSibling;if(n&&n.hasAttribute('data-ex'))ex.parentNode.insertBefore(n,ex)}
 else if(a==='addx'){$('exs').insertAdjacentHTML('beforeend',exHtml({section:lastSec()}))}
 else if(a==='addc'){$('cardio').insertAdjacentHTML('beforeend',cardioHtml({}))}
 else if(a==='rmc'){t.closest('[data-cd]').remove()}});
function lastSec(){const all=[...document.querySelectorAll('[data-ex] [data-k="section"]')];return all.length?all[all.length-1].value||'A':'A'}
$('addx').onclick=()=>{$('exs').insertAdjacentHTML('beforeend',exHtml({section:lastSec()}))};
$('addc').onclick=()=>{$('cardio').insertAdjacentHTML('beforeend',cardioHtml({}))};
const doOut=async()=>{try{await sb.auth.signOut()}catch(e){};location.replace('login.html')};
document.querySelectorAll('[data-logout]').forEach(b=>b.onclick=doOut);const bo=$('bOut');if(bo)bo.onclick=doOut;
async function loadClient(id){cid=id;$('ed').classList.add('hide');if(!id)return;
 const p=(await sb.from('workout_plans').select('*').eq('client_id',id).order('created_at',{ascending:false}).limit(1)).data||[];plan=p[0]||null;
 const ex=plan?((await sb.from('plan_exercises').select('*').eq('plan_id',plan.id).order('position')).data||[]):[];
 orig=ex.map(x=>x.id);
 $('ti').value=plan?plan.title||'':'خطة التمرين';
 const cd=plan&&Array.isArray(plan.cardio)?plan.cardio:[];
 $('cardio').innerHTML=cd.map(cardioHtml).join('');
 $('exs').innerHTML=ex.map(exHtml).join('');
 $('ed').classList.remove('hide');say('',1)}
$('cl').onchange=()=>loadClient($('cl').value);
function readCardio(){return [...document.querySelectorAll('[data-cd]')].map(b=>({title:(val(b,'ctitle').value||'').trim()||null,steps:(val(b,'csteps').value||'').split('\n').map(s=>s.trim()).filter(Boolean)})).filter(b=>b.steps.length)}
$('save').onclick=async()=>{try{
 const exs=[...document.querySelectorAll('[data-ex]')];
 const bad=exs.find(el=>!val(el,'name').value.trim());if(bad){bad.scrollIntoView({block:'center'});return say('فيه تمرين من غير اسم. اكتب الاسم أو احذفه.',0)}
 const row={client_id:cid,title:$('ti').value.trim()||'خطة التمرين',cardio:readCardio()};
 let pid;
 if(plan){const r=await sb.from('workout_plans').update(row).eq('id',plan.id);if(r.error)throw r.error;pid=plan.id}
 else{const r=await sb.from('workout_plans').insert(row).select().single();if(r.error)throw r.error;pid=r.data.id;plan=r.data}
 const keep=[];
 for(let i=0;i<exs.length;i++){const el=exs[i],base=val(el,'img').value;
  const sets=[...el.querySelectorAll('.sr2')].map(s=>({reps:val(s,'reps').value.trim(),weight:val(s,'weight').value===''?null:+val(s,'weight').value})).filter(s=>s.reps||s.weight!=null);
  const m={plan_id:pid,client_id:cid,section:(val(el,'section').value||'A').trim(),section_label:val(el,'section_label').value.trim()||null,position:i+1,name:val(el,'name').value.trim(),sets:sets.length?sets:[],note:val(el,'note').value.trim()||null,rest_text:val(el,'rest_text').value.trim()||null};
  if(base){m.image_start=base+'-start.png';m.image_end=base+'-end.png'}
  if(el.dataset.id){const r=await sb.from('plan_exercises').update(m).eq('id',el.dataset.id);if(r.error)throw r.error;keep.push(el.dataset.id)}
  else{const r=await sb.from('plan_exercises').insert(m).select().single();if(r.error)throw r.error;el.dataset.id=r.data.id;keep.push(r.data.id)}}
 const gone=orig.filter(x=>!keep.includes(x));
 if(gone.length){const r=await sb.from('plan_exercises').delete().in('id',gone);if(r.error)throw r.error}
 orig=keep;say('تم الحفظ ✔',1)}catch(e){say(e.message||String(e),0)}};
(async()=>{const {data}=await sb.auth.getSession();if(!data.session){$('need').classList.remove('hide');return}
 const me=(await sb.from('profiles').select('role').eq('id',data.session.user.id).single()).data;
 if(!me||me.role!=='coach'){$('need').classList.remove('hide');return}
 $('app').classList.remove('hide');document.documentElement.classList.remove('locked');
 const [clR,wpR,peR]=await Promise.all([sb.from('profiles').select('id,full_name').eq('role','trainee').order('full_name'),sb.from('workout_plans').select('id,client_id,title,created_at').order('created_at',{ascending:false}).limit(500),sb.from('plan_exercises').select('plan_id').limit(5000)]);
 const cl=clR.data||[],wp=wpR.data||[],pe=peR.data||[];
 $('cl').innerHTML='<option value="">اختار المتدرب</option>'+cl.map(c=>`<option value="${esc(c.id)}">${esc({'Ahmed Magdy':'أحمد مجدي'}[(c.full_name||'').trim()]||c.full_name||c.id)}</option>`).join('');
 const cnt={};pe.forEach(x=>{cnt[x.plan_id]=(cnt[x.plan_id]||0)+1});
 $('ov').innerHTML=cl.length?cl.map(c=>{const p=wp.find(x=>x.client_id===c.id);
  return `<button type="button" data-ov="${esc(c.id)}"><b>${esc({'Ahmed Magdy':'أحمد مجدي'}[(c.full_name||'').trim()]||c.full_name||'بدون اسم')}</b><span>${p?esc(p.title||'خطة التمرين')+' · '+(cnt[p.id]||0)+' تمرين':'مفيش خطة لسه — اضغط لإنشاء خطة'}</span></button>`}).join(''):'<div class="m">مفيش متدربين مسجلين لحد دلوقتي.</div>';
 $('ov').addEventListener('click',e=>{const b=e.target.closest('[data-ov]');if(!b)return;$('cl').value=b.dataset.ov;loadClient(b.dataset.ov);
  document.querySelectorAll('[data-ov]').forEach(x=>x.classList.toggle('on',x===b))});
 const q=new URLSearchParams(location.search).get('client');if(q){$('cl').value=q;loadClient(q);
  document.querySelectorAll('[data-ov]').forEach(x=>x.classList.toggle('on',x.dataset.ov===q))}})();
})();
