
accBind();
function ptlCard(t){t=String(t||'').trim();if(!t||document.querySelector('#app .ptl'))return;const a=document.getElementById('app');if(!a)return;const c=document.createElement('div');c.className='c ptl';c.textContent=t;a.insertBefore(c,a.firstChild)}
(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function accItem(title,inner,icon){return `<div class="acb"><button type="button" class="ach" aria-expanded="false"><span class="aci">${icon||'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>'}</span><b>${esc(title)}</b><span class="chv"><svg viewBox="0 0 24 24"><path d="M6 9.5 12 15l6-5.5"/></svg></span></button><div class="acp"><div><div class="aci2">${inner}</div></div></div></div>`}
function accBind(){if(accBind.d)return;accBind.d=1;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.ach');if(!b)return;const a=b.closest('.acc');if(!a)return;
 const it=b.parentElement,open=!it.classList.contains('on');
 a.querySelectorAll('.acb').forEach(x=>{x.classList.remove('on');const h=x.querySelector('.ach');if(h)h.setAttribute('aria-expanded','false')});
 if(open){it.classList.add('on');b.setAttribute('aria-expanded','true')}});}
const weekly=new URLSearchParams(location.search).get('view')==='shop';
const IC={"flame": ["#A73E33", "<path d=\"M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z\"/>"], "meat": ["#AF5636", "<circle cx=\"9\" cy=\"9\" r=\"5\"/><path d=\"M13 13l6 6M17 21l4-4\"/>"], "bread": ["#A26A24", "<path d=\"M5 10a4 4 0 0 1 3-6h8a4 4 0 0 1 3 6v9H5z\"/>"], "leaf": ["#547744", "<path d=\"M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19l8-8\"/>"], "avo": ["#346354", "<path d=\"M12 3c3 0 4 4 5 7s2 4 2 6a7 7 0 0 1-14 0c0-2 1-3 2-6s2-7 5-7z\"/><circle cx=\"12\" cy=\"15\" r=\"2.5\"/>"], "drop": ["#3C587A", "<path d=\"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z\"/>"], "salt": ["#5D6293", "<path d=\"M8 8h8l-1 12H9zM9 8V5h6v3M11 12h2\"/>"], "egg": ["#A26A24", "<path d=\"M12 3c4 0 6 6 6 10a6 6 0 0 1-12 0c0-4 2-10 6-10z\"/>"], "cup": ["#327C81", "<path d=\"M5 6h14l-2 14H7zM5 6c0-2 14-2 14 0\"/>"], "nut": ["#8D6047", "<path d=\"M12 3c4 2 6 6 6 10s-3 8-6 8-6-4-6-8 2-8 6-10zM9 11h6\"/>"], "olive": ["#547744", "<ellipse cx=\"12\" cy=\"13\" rx=\"5\" ry=\"7\"/><path d=\"M12 6c0-2 1-3 3-3\"/>"], "fish": ["#3C587A", "<path d=\"M3 12c4-6 11-6 14 0-3 6-10 6-14 0zM17 12l4-4v8z\"/>"], "salad": ["#547744", "<path d=\"M3 11h18a9 9 0 0 1-18 0zM8 11c0-3 2-5 4-5 2 0 4 2 4 5\"/>"], "potato": ["#82713C", "<path d=\"M5 12c0-5 6-8 11-6 4 2 4 7 1 11-3 3-12 2-12-5z\"/><path d=\"M10 10h.01M14 13h.01M9 15h.01\"/>"], "cart": ["#70518B", "<path d=\"M3 4h3l2 11h10l2-8H7\"/><circle cx=\"10\" cy=\"19\" r=\"1.5\"/><circle cx=\"17\" cy=\"19\" r=\"1.5\"/>"], "bolt": ["#A26A24", "<path d=\"M13 2L5 14h6l-1 8 8-12h-6z\"/>"], "moon": ["#5D6293", "<path d=\"M20 14a8 8 0 1 1-10-10 7 7 0 0 0 10 10z\"/>"], "fork": ["#17120D", "<path d=\"M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10\"/>"]};const EM={"\ud83d\udd25": "flame", "\ud83e\udd69": "meat", "\ud83c\udf5e": "bread", "\ud83c\udf3f": "leaf", "\ud83e\udd51": "avo", "\ud83d\udca7": "drop", "\ud83e\uddc2": "salt", "\ud83d\uded2": "cart", "\ud83e\udd5a": "egg", "\ud83e\udedb": "leaf", "\ud83e\udd5b": "cup", "\ud83e\udd5c": "nut", "\ud83c\udf57": "meat", "\ud83e\uded2": "olive", "\ud83d\udc1f": "fish", "\ud83e\udd57": "salad", "\ud83e\udd54": "potato", "\ud83c\udf74": "fork", "\ud83c\udf73": "egg", "\u26a1": "bolt", "\ud83c\udf19": "moon", "\ud83c\udf7d\ufe0f": "fork", "\ud83c\udf7d": "fork"};
const ico=k=>{const v=IC[k]||IC.fork;return `<svg class="si" viewBox="0 0 24 24" aria-hidden="true" style="color:${v[0]}">${v[1]}</svg>`};const eico=e=>ico(EM[String(e||'').replace(/\uFE0F/g,'')]||'fork');
const ar=n=>String(n).replace(/\d/g,d=>'0123456789'[d]);const OPEN=new Set();
const r1=x=>Math.round((+x||0)*10)/10;
let me,cid,own=true,plan,meals=[],logs=[],water=0;
const LS=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return {}}},SS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const swKey=()=>'dsw:'+cid+':'+$('dt').value,shKey=()=>'dshop:'+cid;
const effItems=m=>{const u=LS(swKey())[m.id]||[];return m.items.map((i,x)=>u.includes(x)&&i.swap?{...i.swap,icon:i.icon,swap:{name:i.name,qty:i.qty,kcal:i.kcal,est:i.est},_swapped:1}:i)};
const slotOf=n=>/فطار/.test(n)?'فطار':/قبل/.test(n)?'قبل التمرين':/غداء/.test(n)?'غداء بعد الطبخ':/عشاء/.test(n)?'عشاء':'';
const altKey=()=>'dalt:'+cid+':'+$('dt').value;
const getAlt=m=>(window.MEALSWAPS||[]).find(a=>a.id===(LS(altKey())[m.id]||''));
const eff=m=>{const a=getAlt(m);if(a){const n=a.nutrition_per_serving;return [{name:a.title,qty:a.portion,kcal:n.kcal,p:n.protein_g,c:n.carbs_g,f:n.fat_g,fib:n.fiber_g,uf:n.healthy_fat_g||0,ufna:n.healthy_fat_g==null?1:0,est:1,icon:'',_alt:a}]}return effItems(m)};
const shopItems=m=>{const a=getAlt(m);return a?a.ingredients.map(i=>({name:i.name,qty:i.grams+' جم'})):effItems(m)};
const altHtml=m=>{const op=(window.MEALSWAPS||[]).filter(a=>a.meal===slotOf(m.name));if(!op.length)return '';const cur=getAlt(m);const tot=mt(effItems(m)).kcal;
 return `<div class="sw" style="margin-top:8px"><b>بدائل الوجبة كلها (سعرات قريبة)</b>${cur?`<div style="margin-top:6px"><b>${esc(cur.title)}</b><ul class="sl">${cur.ingredients.map(i=>`<li>${esc(i.name)} - ${esc(i.grams)} جم</li>`).join('')}</ul><ol class="sl">${cur.steps.map(t=>`<li>${esc(t)}</li>`).join('')}</ol><div class="est">الدهون الصحية غير متاحة لهذا البديل، فإجمالي الدهون الصحية غير مكتمل. تقديري.</div></div>`:''}<div class="row" style="margin-top:6px;justify-content:flex-start">${op.map(a=>`<button class="s" style="min-height:38px;padding:3px 10px" data-alt="${m.id}:${a.id}">${esc(a.title)} · ${r1(a.nutrition_per_serving.kcal)} سعرة${cur&&cur.id===a.id?' ✓':''}</button>`).join('')}${cur?`<button class="s" style="min-height:38px;padding:3px 10px" data-alt="${m.id}:">ارجع للوجبة الأصلية (${r1(tot)} سعرة)</button>`:''}</div></div>`};
const say=(t,ok)=>{$('msg').textContent=t;$('msg').className='m '+(ok?'ok':'er')};
const mt=its=>its.reduce((a,i)=>({kcal:a.kcal+(+i.kcal||0),p:a.p+(+i.p||0),c:a.c+(+i.c||0),f:a.f+(+i.f||0),fib:a.fib+(+i.fib||0),uf:a.uf+(+i.uf||0),ufna:a.ufna+(i.ufna?1:0)}),{kcal:0,p:0,c:0,f:0,fib:0,uf:0,ufna:0});
const mi=n=>/فطار/.test(n)?ico('egg'):/قبل/.test(n)?ico('bolt'):/غداء/.test(n)?ico('meat'):/عشاء/.test(n)?ico('moon'):/سناك|سناكس/.test(n)?ico('nut'):ico('fork');
const anyEst=its=>its.some(i=>i.est||(i.swap&&i.swap.est));
function macBox(t,tg,none){const MC={flame:['#A73E33','#FBE0D9'],meat:['#AF5636','#F6E2D3'],bread:['#A26A24','#F8ECD4'],leaf:['#547744','#E7F0DB'],avo:['#346354','#DDEDE3']};
 const row=(k,l,v,g,u)=>{const[cc,bb]=MC[k];return !g?`<div class="mc" style="--mc:${cc};--mb:${bb}"><i class="mi">${ico(k)}</i><b>—</b><span>${l}: الكوتش لسه ما حدّدش الهدف</span></div>`:none?`<div class="mc" style="--mc:${cc};--mb:${bb}"><i class="mi">${ico(k)}</i><b>${r1(g)}${u}</b><span>${l} (هدف اليوم)</span></div>`:`<div class="mc" style="--mc:${cc};--mb:${bb}"><i class="mi">${ico(k)}</i><b>${r1(v)}${u}</b><span>${l} / ${r1(g)}</span><div class="bar"><i style="width:${Math.min(100,v/g*100)}%"></i></div></div>`};
 return `<div class="mac">${row('flame','سعرات',t.kcal,tg&&tg.kcal,'')}${row('meat','بروتين',t.p,tg&&tg.p,' جم')}${row('bread','كارب',t.c,tg&&tg.c,' جم')}${row('leaf','ألياف',t.fib,tg&&tg.fib,' جم')}${t.ufna&&!none?`<div class="mc" style="--mc:#346354;--mb:#DDEDE3"><i class="mi">${ico('avo')}</i><b>غير مكتمل</b><span>دهون صحية</span><div class="mcn">البديل المختار مفيهوش قيمة دهون صحية</div></div>`:row('avo','دهون صحية',t.uf,tg&&tg.uf,' جم')}</div>`}
function notesHtml(s){const parts=(String(s).match(/[^.!؟?…]+[.!؟?…]*/g)||[String(s)]).map(x=>x.trim()).filter(Boolean);
 const sec=[['ملاحظات الكوتش','fork',[]],['الأساس','salt',[]],['الاقتراح','bolt',[]]];
 parts.forEach(p=>{/أساس/.test(p)?sec[1][2].push(p):/(^|\s)لو\s|زوّد|زود|اقترح|اقتراح/.test(p)?sec[2][2].push(p):sec[0][2].push(p)});
 const body=sec.filter(x=>x[2].length).map(([t,k,a])=>accItem(t,a.map(p=>`<div>${esc(p)}</div>`).join(''),`<svg viewBox="0 0 24 24">${(IC[k]||IC.fork)[1]}</svg>`)).join('');
 return body?`<div class="acc">${body}</div>`:''}
function render(){
 const d=$('dt').value,all=mt(meals.flatMap(effItems)),done=meals.filter(m=>logs.some(l=>l.meal_id===m.id&&l.log_date===d&&l.done));
 const tg={kcal:plan.kcal??all.kcal,p:plan.protein_g??all.p,c:plan.carbs_g??all.c,fib:plan.fiber_g??all.fib,uf:plan.healthy_fat_g??all.uf};
 const eaten=mt(done.flatMap(eff));
 const fatT=plan.fat_g??all.f,fatEst=plan.fat_g==null,kg=n=>ar(r1(n)),kT=tg.kcal||0,kD=eaten.kcal||0,rem=Math.max(0,kT-kD),pc=kT?Math.min(1,kD/kT):0,AL=157;
 const tile=(cl,l,v,g,est)=>`<div class="mt ${cl}"><b>${l}</b><span class="mv">${kg(v)} جم</span><small>${g?'من '+(est?'~':'')+kg(g)+' جم':'الكوتش لسه ما حدّدش الهدف'}</small><div class="mb"><i style="width:${g?Math.min(100,v/g*100):0}%"></i></div></div>`;
 const xs=(l,v,g)=>g?`<span class="xc">${l} <bdi dir="ltr">${kg(v)} / ${kg(g)}</bdi> جم</span>`:'';
 $('top').innerHTML=`<div class="top2"><div class="c mcd"><h2>الماكروز اليومية</h2><div class="sub">${esc(plan.title||'')}${plan.diet_type?' · '+esc(plan.diet_type):''} · ${plan.kcal==null?'الهدف = مجموع الخطة (تقديري)':'الهدف من الكوتش'}</div><div class="mts">${tile('pr','البروتين',eaten.p,tg.p)}${tile('cb','الكربوهيدرات',eaten.c,tg.c)}${tile('ft','الدهون',eaten.f,fatT,fatEst)}</div><div class="xcs">${xs('ألياف',eaten.fib,tg.fib)}${xs('دهون صحية',eaten.uf,tg.uf)}</div><div class="nb">${done.length?'اللي اتأكل النهاردة من الهدف':'لسه ما علّمتش أي وجبة النهاردة. علّم الوجبة بعد ما تاكلها وهتتحسب هنا.'}</div>${plan.notes?notesHtml(plan.notes):''}</div>
 <div class="c kcd"><h2>السعرات اليومية</h2><div class="gg"><svg viewBox="0 0 120 70"><defs><linearGradient id="gk" x1="0" x2="1"><stop offset="0" stop-color="#FFB27A"/><stop offset=".5" stop-color="#FF8A3D"/><stop offset="1" stop-color="#FF5A1F"/></linearGradient></defs><path d="M10 62A50 50 0 0 1 110 62" fill="none" stroke="#E9EDF3" stroke-width="10" stroke-linecap="round"/><path d="M10 62A50 50 0 0 1 110 62" fill="none" stroke="url(#gk)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${AL}" stroke-dashoffset="${(AL*(1-pc)).toFixed(1)}"/></svg><div class="gn2"><b><bdi dir="ltr">${kg(kD)} / ${kg(kT)}</bdi></b><span>سعرة</span></div></div><div class="kr"><span>المستهلكة</span><b>${kg(kD)} سعرة</b></div><div class="kr"><span>المتبقية</span><b>${kg(rem)} سعرة</b></div></div></div>`;
 const wt=+plan.water_l||0,sl=plan.salt_g;
 $('wat').innerHTML=`<h2><span class="ic">${ico('drop')}</span>الميّه</h2><div class="wwrap"><div class="wglass"><div class="wfill" id="wfill" data-p="${wt?Math.min(100,Math.round(water/10/wt)):(water>0?100:0)}" style="height:${window._wp||0}%"><svg class="wv" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6Q25 1 50 6T100 6T150 6T200 6V12H0Z" fill="#8FD4F7"/></svg></div><div class="wgp">${wt?Math.min(100,Math.round(water/10/wt))+'٪':''}</div></div><div class="winfo"><b>${r1(water/1000)} لتر</b><span>${wt?'من '+r1(wt)+' لتر':'النهاردة'}</span></div></div>${own?`<div class="row" style="margin-top:10px"><button data-w="250">+ كوب 250 مل</button><button data-w="500">+ زجاجة 500 مل</button><button class="s" data-w="-250">- كوب</button></div>`:''}<div class="est" style="margin-top:6px">${wt?'الهدف تقدير عام (حوالي 35 مل لكل كجم من وزنك).':''}</div>${sl!=null?`<div class="it"><div class="n"><span class="ic">${ico('salt')}</span>الملح</div><div class="m2" style="direction:rtl">حد أقصى ${r1(sl)} جم في اليوم · تقدير عام</div></div>`:''}`;
 {const f=$('wfill');if(f)requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.height=f.dataset.p+'%';window._wp=+f.dataset.p}))}

 $('meals').innerHTML=meals.map(m=>{const E=eff(m),t=mt(E),dn=done.includes(m),op=OPEN.has(m.id);
  const sw=E.map((i,x)=>i.swap?`<div class="sw"><b>${esc(i.name)}</b><div>${i._swapped?'الأصلي':'بديل'}: ${esc(i.swap.name)}${i.swap.qty?' ('+esc(i.swap.qty)+')':''} <span dir="ltr">${ico('flame')}${r1(i.swap.kcal)}</span></div><button type="button" class="s" data-sw="${m.id}:${x}">${i._swapped?'ارجع للأصلي':'استخدم البديل'}</button></div>`:'').join('');
  const ah=altHtml(m);
  return `<div class="c mealc ${dn?'dn':''}"><div class="mh"><h3><span class="ic">${mi(m.name)}</span>${esc(m.name)}</h3><small>${esc(m.time_label||'')}</small></div>
  <div class="mic">${E.map(i=>`<span class="fi" title="${esc(i.name)}">${eico(i.icon)}</span>`).join('')}</div>
  <ul class="mil">${E.map(i=>`<li><b>${esc(i.name)}</b><span>${esc(i.qty||'')}</span></li>`).join('')}</ul>
  <div class="mtt"><span>${ar(r1(t.kcal))} سعرة</span><span>بروتين ${ar(r1(t.p))}</span><span>كارب ${ar(r1(t.c))}</span><span>دهون ${ar(r1(t.f))}</span>${anyEst(E)?'<span class="est">تقديري</span>':''}</div>
  <button type="button" class="swb" data-tsw="${m.id}" aria-expanded="${op}">تبديل المكونات</button>
  ${op?`<div class="swp">${sw}${ah}${!sw&&!ah?'<div class="em">مفيش بدائل للوجبة دي في الخطة.</div>':''}</div>`:''}
  <label class="chk"><input type="checkbox" data-m="${m.id}" ${dn?'checked':''} ${own?'':'disabled'}> تم التناول</label></div>`}).join('');
 {const gm=m=>eff(m).reduce((a,i)=>{const x=String(i.qty||'').match(/(\d+(?:\.\d+)?)\s*(?:جم|جرام|g)(?:\s|$)/);return x?a+ +x[1]:a},0);
  const rows=meals.map(m=>({n:m.name,g:gm(m)})).filter(r=>r.g>0);
  $('wgt').innerHTML='<h2><span class="ic">'+ico('salt')+'</span>أوزان الوجبات</h2>'+(rows.length?rows.map(r=>`<div class="wr"><span>${esc(r.n)}</span><b>${ar(r1(r.g))} جم</b></div>`).join('')+'<div class="est" style="margin-top:6px">مجموع الأوزان المكتوبة بالجرام في الخطة.</div>':'<div class="em">الكميات في الخطة مش مكتوبة بالجرام.</div>')}
 const seen=new Map();meals.flatMap(shopItems).forEach(i=>{const k=i.name.trim();if(!seen.has(k))seen.set(k,[]);if(i.qty)seen.get(k).push(i.qty)});
 const ck=LS(shKey());
 const qty=q=>{const M=15,PL={'شريحة':'شرائح','علبة':'علب','معلقة صغيرة':'معالق صغيرة','معلقة كبيرة':'معالق كبيرة'};let g=0,u=new Map(),other=[];q.forEach(v=>{v=String(v).trim();const m1=v.match(/^(\d+(?:\.\d+)?)\s*(?:جم|جرام|g)(?:\s|$)/);if(m1){g+=+m1[1]*M;return}const m2=v.match(/^(\d+)\s+(.+)$/);if(m2){u.set(m2[2],(u.get(m2[2])||0)+ +m2[1]*M);return}if(PL[v]){u.set(v,(u.get(v)||0)+M);return}other.push(v==='حسب الرغبة'?'حسب الرغبة، الكمية غير محددة':v+(M>1?' × '+M:''))});const out=[];if(g)out.push(g>=1000?r1(g/1000)+' كجم':r1(g)+' جم');u.forEach((n,k)=>out.push(n+' '+(n>1&&PL[k]?PL[k]:k)));return out.concat(other).join(' + ')};

 $('shop').innerHTML=`<h2>${ico('cart')} قايمة المشتريات لـ15 يوم</h2><div class="q" style="font-size:13px">الكميات لـ15 يوم حسب الخطة الحالية، بنفس وحدات الخطة. علّم اللي اشتريته.</div><div>${[...seen].map(([n,q])=>`<label class="chk" style="font-weight:500"><input type="checkbox" data-sh="${esc(n)}" ${ck[n]?'checked':''}> <span style="${ck[n]?'text-decoration:line-through;opacity:.6':''}">${esc(n)}${q.length?' - '+esc(qty(q)):''}</span></label>`).join('')}</div>`}
document.addEventListener('click',e=>{const tb=e.target.closest&&e.target.closest('[data-tsw]');if(tb){const id=tb.dataset.tsw;OPEN.has(id)?OPEN.delete(id):OPEN.add(id);render();return}});
document.addEventListener('click',e=>{const al=e.target.dataset&&e.target.dataset.alt;if(al!==undefined){const [mid,aid]=al.split(':'),key=altKey(),st=LS(key);if(aid&&st[mid]!==aid)st[mid]=aid;else delete st[mid];SS(key,st);return render()}const k=e.target.dataset&&e.target.dataset.sw;if(!k)return;const [mid,x]=k.split(':'),key=swKey(),st=LS(key),a=st[mid]||[],n=+x;st[mid]=a.includes(n)?a.filter(v=>v!==n):a.concat(n);SS(key,st);render()});
document.addEventListener('click',async e=>{const t=e.target,d=t.dataset&&t.dataset.w;if(!d||!own)return;const day=$('dt').value,nv=Math.max(0,Math.min(20000,water+ +d));
 const {error}=await sb.from('diet_water').upsert({client_id:me,log_date:day,ml:nv},{onConflict:'client_id,log_date'});if(error)return say('الحفظ ما تمش. حاول تاني بعد شوية.',0);water=nv;say('تم الحفظ ✔',1);render()});
async function loadWater(){const d=$('dt').value;const r=await sb.from('diet_water').select('ml').eq('client_id',cid).eq('log_date',d).limit(1);water=r.data&&r.data[0]?r.data[0].ml:0}
document.addEventListener('change',async e=>{const t=e.target;if(t.dataset&&t.dataset.sh!==undefined){const st=LS(shKey());st[t.dataset.sh]=t.checked;SS(shKey(),st);return render()}if(!t.dataset||!t.dataset.m||!own)return;
 const row={client_id:me,meal_id:t.dataset.m,log_date:$('dt').value,done:t.checked};
 const {data,error}=await sb.from('diet_logs').upsert(row,{onConflict:'client_id,meal_id,log_date'}).select().single();
 if(error){t.checked=!t.checked;return say('الحفظ ما تمش. حاول تاني بعد شوية.',0)}
 logs=logs.filter(l=>!(l.meal_id===row.meal_id&&l.log_date===row.log_date));logs.push(data);say('تم الحفظ ✔',1);render()});
(async()=>{const {data}=await sb.auth.getSession();if(!data.session){$('need').classList.remove('hide');return}
 me=data.session.user.id;cid=new URLSearchParams(location.search).get('client')||me;own=cid===me;$('app').classList.remove('hide');
 const p=(await sb.from('diet_plans').select('*').eq('client_id',cid).order('created_at',{ascending:false}).limit(1)).data||[];
 if(!p.length){let est='';try{
   let wl=(await sb.from('weight_logs').select('weight').eq('user_id',cid).order('log_date',{ascending:false}).limit(1)).data||[];
   if(!wl.length)wl=(await sb.from('checkins').select('weight').eq('user_id',cid).not('weight','is',null).order('week_date',{ascending:false}).limit(1)).data||[];
   const ckf=(await sb.from('checkins').select('body_fat').eq('user_id',cid).not('body_fat','is',null).order('week_date',{ascending:false}).limit(5)).data||[];
   const bf=ckf.find(r=>r.body_fat!=null&&r.body_fat!=='');
   if(wl.length&&bf){const w=+wl[0].weight,lean=w*(1-+bf.body_fat/100),kcal=Math.round((370+21.6*lean)*1.4/10)*10;
    est='<div style="margin-top:10px;font-size:15px">احتياجك اليومي التقريبي: <bdi dir="ltr">~'+String(kcal).replace(/\d/g,d=>'0123456789'[d])+'</bdi> كالوري <small>(تقديري من وزنك ونسبة دهونك)</small></div>'}}catch(e){}
  $('app').innerHTML='<div class="c">مفيش خطة تغذية متسجّلة على الحساب ده لسه.'+est+'</div>';return}
 plan=p[0];ptlCard(plan.title);if(!own)$('who').textContent='عرض المدرّب (قراءة فقط)';
 meals=((await sb.from('diet_meals').select('*').eq('plan_id',plan.id).order('position')).data||[]).map(m=>({...m,items:Array.isArray(m.items)?m.items:[]}));
 logs=(await sb.from('diet_logs').select('*').eq('client_id',cid).limit(5000)).data||[];
 $('dt').value=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);$('dt').onchange=async()=>{await loadWater();render()};$('dt').dispatchEvent(new Event('input'));await loadWater();render()})();
})();
