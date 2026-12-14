(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key,window.SB_OPTS));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let plan=null,cid=null,orig=[],loadSeq=0,saving=false;
const say=(t,ok)=>{$('msg').textContent=t;$('msg').className='m '+(ok?'ok':'er')};
const NF=[['kcal','سعرات'],['p','بروتين'],['c','كارب'],['f','دهون'],['fib','ألياف'],['uf','دهون صحية']];
const nums=(pre,o)=>NF.map(([k,l])=>`<div><label>${l}</label><input aria-label="${l}" type="number" step="0.1" min="0" data-k="${pre}${k}" value="${o&&o[k]!=null?esc(o[k]):''}"></div>`).join('');
function itemHtml(it){it=it||{};const sw=it.swap;return `<div class="it" data-it><div class="g2"><div><label>الصنف</label><input aria-label="الصنف" placeholder="مثال: صدور فراخ" data-k="name" value="${esc(it.name)}"></div><div><label>الكمية</label><input aria-label="الكمية" placeholder="مثال: 150 جم" data-k="qty" value="${esc(it.qty)}"></div><div><label>أيقونة</label><input aria-label="أيقونة" placeholder="اختياري" data-k="icon" value="${esc(it.icon||'')}" maxlength="4"></div></div><div class="g">${nums('',it)}</div>
 <label><input type="checkbox" data-k="est" style="width:auto;min-height:0" ${it.est?'checked':''}> تقديري</label>
 <div class="sw ${sw?'':'hide'}" data-sw><b>البديل</b><div class="g2" style="grid-template-columns:2fr 1fr"><div><label>الاسم</label><input aria-label="اسم البديل" placeholder="مثال: تونة" data-k="s.name" value="${esc(sw&&sw.name)}"></div><div><label>الكمية</label><input aria-label="كمية البديل" placeholder="مثال: علبة" data-k="s.qty" value="${esc(sw&&sw.qty)}"></div></div><div class="g">${nums('s.',sw)}</div></div>
 <button class="s" type="button" data-a="sw">بديل</button><button class="d" type="button" data-a="rmi">حذف الصنف</button></div>`}
function mealHtml(m){m=m||{};return `<div class="c" data-meal data-id="${esc(m.id||'')}"><div class="g2" style="grid-template-columns:2fr 1fr"><div><label>الوجبة</label><input aria-label="اسم الوجبة" placeholder="مثال: فطار" data-k="mname" value="${esc(m.name)}"></div><div><label>وقت/ملاحظة</label><input aria-label="وقت أو ملاحظة الوجبة" placeholder="مثال: 9 صباحًا" data-k="mtime" value="${esc(m.time_label)}"></div></div><div data-items>${(m.items||[]).map(itemHtml).join('')}</div><button class="s" type="button" data-a="addi">+ صنف</button><button class="d" type="button" data-a="rmm">حذف الوجبة</button></div>`}
const val=(root,k)=>root.querySelector(`[data-k="${k}"]`);
const num=v=>v===''||v==null?null:+v;
function readItem(el){const g=k=>val(el,k).value.trim(),o={name:g('name'),qty:g('qty'),icon:g('icon'),est:val(el,'est').checked};NF.forEach(([k])=>o[k]=+g(k)||0);
 if(!el.querySelector('[data-sw]').classList.contains('hide')&&g('s.name')){const s={name:g('s.name'),qty:g('s.qty'),est:o.est};NF.forEach(([k])=>s[k]=+g('s.'+k)||0);o.swap=s}return o}
document.addEventListener('click',e=>{const t=e.target,a=t.dataset&&t.dataset.a;if(!a)return;const meal=t.closest('[data-meal]'),it=t.closest('[data-it]');
 if(a==='addi')meal.querySelector('[data-items]').insertAdjacentHTML('beforeend',itemHtml());
 else if(a==='rmi'&&confirm('حذف الصنف؟'))it.remove();
 else if(a==='sw')it.querySelector('[data-sw]').classList.toggle('hide');
 else if(a==='rmm'&&confirm('حذف الوجبة بالكامل؟'))meal.remove()});
$('addm').onclick=()=>$('meals').insertAdjacentHTML('beforeend',mealHtml({items:[{}]}));
const doOut=async()=>{try{await sb.auth.signOut()}catch(e){};location.replace('login.html')};
document.querySelectorAll('[data-logout]').forEach(b=>b.onclick=doOut);const bo=$('bOut');if(bo)bo.onclick=doOut;
let trainees=[];
async function loadOverview(){const dp=await sb.from('diet_plans').select('id,client_id,title,kcal,protein_g,created_at').order('created_at',{ascending:false}).limit(500);
 if(dp.error){$('ov').innerHTML='<div class="m er">حصل خطأ في تحميل خطط التغذية. حدّث الصفحة وحاول تاني.</div>';return}
 const latestIds=trainees.map(c=>{const p=(dp.data||[]).find(x=>x.client_id===c.id);return p?p.id:null}).filter(Boolean);
 const dm=latestIds.length?await sb.from('diet_meals').select('plan_id').in('plan_id',latestIds).limit(5000):{data:[]};
 if(dm.error){$('ov').innerHTML='<div class="m er">حصل خطأ في تحميل خطط التغذية. حدّث الصفحة وحاول تاني.</div>';return}
 const cnt={};(dm.data||[]).forEach(x=>{cnt[x.plan_id]=(cnt[x.plan_id]||0)+1});
 $('ov').innerHTML=trainees.length?trainees.map(c=>{const p=(dp.data||[]).find(x=>x.client_id===c.id);
  const meta=p?[p.kcal!=null?p.kcal+' سعرة':null,p.protein_g!=null?'بروتين '+p.protein_g+' جم':null,(cnt[p.id]||0)+' وجبة'].filter(Boolean).join(' · '):'';
  return `<button type="button" data-ov="${esc(c.id)}" class="${c.id===cid?'on':''}"><b>${esc({'Esraa Mohamed Ahmed El Naggar':'إسراء النجار','Esraa El Naggar':'إسراء النجار','Esraa Mohamed':'إسراء النجار','Esraa':'إسراء النجار','Ahmed Magdy':'أحمد مجدي','Basem Saeed':'باسم سعيد','Mohamed Abu Halawa':'محمد أبو حلاوة','Dalash':'دلاش','Nancy':'نانسي'}[(c.full_name||'').trim()]||c.full_name||'بدون اسم')}</b><span>${p?esc(p.title||'خطة التغذية')+(meta?' · '+esc(meta):''):'مفيش خطة تغذية لسه — اضغط لإنشاء خطة'}</span></button>`}).join(''):'<div class="m">مفيش متدربين مسجلين لحد دلوقتي.</div>'}
async function loadClient(id){cid=id;const my=++loadSeq;document.querySelectorAll('[data-ov]').forEach(x=>x.classList.toggle('on',x.dataset.ov===id));$('ed').classList.add('hide');if(!id)return;$('none').textContent='بيحمّل خطة المتدرب…';
 try{
 const pr=await sb.from('diet_plans').select('*').eq('client_id',id).order('created_at',{ascending:false}).limit(1);
 if(pr.error)throw pr.error;const p=pr.data||[];if(my!==loadSeq)return;plan=p[0]||null;
 const mr=plan?await sb.from('diet_meals').select('*').eq('plan_id',plan.id).order('position'):null;
 if(mr&&mr.error)throw mr.error;if(my!==loadSeq)return;const ms=mr?(mr.data||[]):[];orig=ms.map(m=>m.id);
 $('ti').value=plan?plan.title:'خطة التغذية';$('dtp').value=plan?plan.diet_type||'':'';$('nt').value=plan?plan.notes||'':'';
 [['k','kcal'],['p','protein_g'],['c','carbs_g'],['f','fat_g'],['fb','fiber_g'],['hf','healthy_fat_g'],['wl','water_l'],['sg','salt_g']].forEach(([i,c])=>$(i).value=plan&&plan[c]!=null?plan[c]:'');
 $('meals').innerHTML=ms.map(m=>mealHtml({...m,items:Array.isArray(m.items)?m.items:[]})).join('');if(!plan){$('wl').value=4;$('sg').value=5}$('ed').classList.remove('hide');$('none').textContent='';say('',1)}catch(e){if(my===loadSeq)$('none').textContent='مش قادر أفتح الخطة دلوقتي. حدّث الصفحة وحاول تاني.'}}
$('cl').onchange=()=>loadClient($('cl').value);
$('save').onclick=async()=>{if(saving||!cid)return;saving=true;$('save').disabled=true;try{
 const bad=[...document.querySelectorAll('[data-meal]')].find(el=>!val(el,'mname').value.trim());if(bad){bad.scrollIntoView({block:'center'});return say('اكتب اسم الوجبة أو احذفها بزر حذف الوجبة قبل الحفظ.',0)}
 const badI=[...document.querySelectorAll('[data-it]')].find(el=>!val(el,'name').value.trim()&&NF.some(([k])=>+val(el,k).value));if(badI){badI.scrollIntoView({block:'center'});return say('فيه صنف له أرقام من غير اسم. اكتب الاسم أو احذف الصنف.',0)}
 const row={client_id:cid,title:$('ti').value.trim()||'خطة التغذية',diet_type:$('dtp').value.trim()||null,notes:$('nt').value.trim()||null,kcal:num($('k').value),protein_g:num($('p').value),carbs_g:num($('c').value),fat_g:num($('f').value),fiber_g:num($('fb').value),water_l:num($('wl').value),salt_g:num($('sg').value),healthy_fat_g:num($('hf').value),updated_at:new Date().toISOString()};
 let pid;if(plan){const r=await sb.from('diet_plans').update(row).eq('id',plan.id);if(r.error)throw r.error;pid=plan.id}else{const r=await sb.from('diet_plans').insert(row).select().single();if(r.error)throw r.error;pid=r.data.id;plan=r.data}
 const els=[...document.querySelectorAll('[data-meal]')],keep=[];
 await Promise.all(els.map(async(el,i)=>{const name=val(el,'mname').value.trim();if(!name)return;
  const m={plan_id:pid,client_id:cid,position:i+1,name,time_label:val(el,'mtime').value.trim()||null,items:[...el.querySelectorAll('[data-it]')].map(readItem).filter(x=>x.name)};
  if(el.dataset.id){const r=await sb.from('diet_meals').update(m).eq('id',el.dataset.id);if(r.error)throw r.error;keep.push(el.dataset.id)}
  else{const r=await sb.from('diet_meals').insert(m).select().single();if(r.error)throw r.error;el.dataset.id=r.data.id;keep.push(r.data.id)}}));
 const gone=orig.filter(x=>!keep.includes(x));
 if(gone.length){const r=await sb.from('diet_meals').delete().in('id',gone);if(r.error)throw r.error}
 orig=keep;say('تم الحفظ ✔',1);loadOverview()}catch(e){say(e.message||String(e),0)}finally{saving=false;$('save').disabled=false}};
(async()=>{try{const {data}=await sb.auth.getSession();if(!data.session){$('need').classList.remove('hide');return}
 const me=(await sb.from('profiles').select('role').eq('id',data.session.user.id).maybeSingle()).data;
 if(!me||me.role!=='coach'){$('need').classList.remove('hide');return}
 $('app').classList.remove('hide');document.documentElement.classList.remove('locked');
 const cl=(await sb.from('profiles').select('id,full_name,role').eq('role','trainee').order('full_name')).data||[];trainees=cl;
 $('cl').innerHTML='<option value="">اختار المتدرب</option>'+cl.map(c=>`<option value="${esc(c.id)}">${esc({'Esraa Mohamed Ahmed El Naggar':'إسراء النجار','Esraa El Naggar':'إسراء النجار','Esraa Mohamed':'إسراء النجار','Esraa':'إسراء النجار','Ahmed Magdy':'أحمد مجدي','Basem Saeed':'باسم سعيد','Mohamed Abu Halawa':'محمد أبو حلاوة','Dalash':'دلاش','Nancy':'نانسي'}[(c.full_name||'').trim()]||c.full_name||c.id)}</option>`).join('');
 await loadOverview();
 $('ov').addEventListener('click',e=>{const b=e.target.closest('[data-ov]');if(!b)return;$('cl').value=b.dataset.ov;loadClient(b.dataset.ov)});
 const q=new URLSearchParams(location.search).get('client');if(q){$('cl').value=q;loadClient(q)}}catch(e){$('ov').innerHTML='<div class="m er">مش قادر أحمّل خطط التغذية دلوقتي. حدّث الصفحة وحاول تاني.</div>'}})();
})();
