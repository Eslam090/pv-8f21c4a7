
function ptlCard(t){t=String(t||'').trim();if(!t||document.querySelector('#app .ptl'))return;const a=document.getElementById('app');if(!a)return;const c=document.createElement('div');c.className='c ptl';c.textContent=t;a.insertBefore(c,a.firstChild)}
(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function accItem(title,inner,icon){return `<div class="acb"><button type="button" class="ach" aria-expanded="false"><span class="aci">${icon||'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>'}</span><b>${esc(title)}</b><span class="chv"><svg viewBox="0 0 24 24"><path d="M6 9.5 12 15l6-5.5"/></svg></span></button><div class="acp"><div><div class="aci2">${inner}</div></div></div></div>`}
function accBind(){if(accBind.d)return;accBind.d=1;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.ach');if(!b)return;const a=b.closest('.acc');if(!a)return;
 const it=b.parentElement,open=!it.classList.contains('on');
 a.querySelectorAll('.acb').forEach(x=>{x.classList.remove('on');const h=x.querySelector('.ach');if(h)h.setAttribute('aria-expanded','false')});
 if(open){it.classList.add('on');b.setAttribute('aria-expanded','true')}});}
accBind();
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
 return `<div class="sw" style="margin-top:8px"><b>بدائل الوجبة كلها (سعرات قريبة)</b>${cur?`<div style="margin-top:6px"><b>${esc(cur.title)}</b><ul class="sl">${cur.ingredients.map(i=>`<li>${esc(i.name)} - ${AN(i.grams)} جم</li>`).join('')}</ul><ol class="sl">${cur.steps.map(t=>`<li>${esc(t)}</li>`).join('')}</ol><div class="est">الدهون الصحية غير متاحة لهذا البديل، فإجمالي الدهون الصحية غير مكتمل. تقديري.</div></div>`:''}<div class="row" style="margin-top:6px;justify-content:flex-start">${op.map(a=>`<button class="s" style="min-height:38px;padding:3px 10px" data-alt="${m.id}:${a.id}">${esc(a.title)} · ${AN(r1(a.nutrition_per_serving.kcal))} سعرة${cur&&cur.id===a.id?' ✓':''}</button>`).join('')}${cur?`<button class="s" style="min-height:38px;padding:3px 10px" data-alt="${m.id}:">ارجع للوجبة الأصلية (${AN(r1(tot))} سعرة)</button>`:''}</div></div>`};
const say=(t,ok)=>{$('msg').textContent=t;$('msg').className='m '+(ok?'ok':'er')};
const mt=its=>its.reduce((a,i)=>({kcal:a.kcal+(+i.kcal||0),p:a.p+(+i.p||0),c:a.c+(+i.c||0),f:a.f+(+i.f||0),fib:a.fib+(+i.fib||0),uf:a.uf+(+i.uf||0),ufna:a.ufna+(i.ufna?1:0)}),{kcal:0,p:0,c:0,f:0,fib:0,uf:0,ufna:0});
const mi=n=>/فطار/.test(n)?ico('egg'):/قبل/.test(n)?ico('bolt'):/غداء/.test(n)?ico('meat'):/عشاء/.test(n)?ico('moon'):/سناك|سناكس/.test(n)?ico('nut'):ico('fork');
const anyEst=its=>its.some(i=>i.est||(i.swap&&i.swap.est));
function macBox(t,tg,none){const MC={flame:['#A73E33','#FBE0D9'],meat:['#AF5636','#F6E2D3'],bread:['#A26A24','#F8ECD4'],leaf:['#547744','#E7F0DB'],avo:['#346354','#DDEDE3']};
 const row=(k,l,v,g,u)=>{const[cc,bb]=MC[k];return !g?`<div class="mc" style="--mc:${cc};--mb:${bb}"><i class="mi">${ico(k)}</i><b>—</b><span>${l}: لم يحدّد الكوتش الهدف بعد</span></div>`:none?`<div class="mc" style="--mc:${cc};--mb:${bb}"><i class="mi">${ico(k)}</i><b>${r1(g)}${u}</b><span>${l} (هدف اليوم)</span></div>`:`<div class="mc" style="--mc:${cc};--mb:${bb}"><i class="mi">${ico(k)}</i><b>${r1(v)}${u}</b><span>${l} / ${r1(g)}</span><div class="bar"><i style="width:${Math.min(100,v/g*100)}%"></i></div></div>`};
 return `<div class="mac">${row('flame','سعرات',t.kcal,tg&&tg.kcal,'')}${row('meat','بروتين',t.p,tg&&tg.p,' جم')}${row('bread','كارب',t.c,tg&&tg.c,' جم')}${row('leaf','ألياف',t.fib,tg&&tg.fib,' جم')}${t.ufna&&!none?`<div class="mc" style="--mc:#346354;--mb:#DDEDE3"><i class="mi">${ico('avo')}</i><b>غير مكتمل</b><span>دهون صحية</span><div class="mcn">البديل المختار لا يحتوي على دهون صحية</div></div>`:row('avo','دهون صحية',t.uf,tg&&tg.uf,' جم')}</div>`}
function notesHtml(s){const parts=(String(s).match(/[^.!؟?…]+[.!؟?…]*/g)||[String(s)]).map(x=>x.trim()).filter(Boolean);
 if(!parts.length)return '';
 const body=parts.map(p=>{const tag=/أساس/.test(p)?'الأساس':/(^|\s)لو\s|زوّد|زود|اقترح|اقتراح/.test(p)?'اقتراح':'';
  p=p.replace(/^\s*(الأساس|اقتراح)\s*:\s*/,'');
  return `<div class="dxnote">${tag?`<i>${tag}</i>`:''}<span>${esc(p)}</span></div>`}).join('');
 const html=accItem('ملاحظات الكوتش',body,`<svg viewBox="0 0 24 24">${IC.fork[1]}</svg>`);
 return `<div class="acc">${html.replace('<div class="acb">','<div class="acb on">').replace('aria-expanded="false"','aria-expanded="true"')}</div>`}
/* ---------- v2 render ---------- */
const AN=n=>String(n??'').replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]).replace(/\./g,'٫');
let clientName='';
function dispTitle(t,name){let s=String(t||'').trim();const fn=String(name||'').trim().split(/\s+/)[0];
 if(fn){const q=fn.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');s=s.replace(new RegExp('\\s*[-—–·]?\\s*'+q+'\\s*[-—–·]?\\s*','g'),' ')}
 s=s.replace(/^خطة\s*تغذية\s*/,'').replace(/^[-—–·]\s*/,'').replace(/\s*[-—–·]\s*$/,'').replace(/\s+/g,' ').trim();
 return s?('خطة تغذية يومية — '+s.replace(/\s*[—–-]\s*/g,' · ')):'خطة تغذية يومية';}
const DXM=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const DXD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const dxDate=v=>{try{const d=new Date(v+'T12:00:00');if(isNaN(d))return AN(v||'');return DXD[d.getDay()]+' '+AN(d.getDate())+' '+DXM[d.getMonth()]+' '+AN(d.getFullYear())}catch(e){return AN(v||'')}};
const fmtD=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const lat=s=>String(s??'').replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06F0-\u06F9]/g,c=>String(c.charCodeAt(0)-1776));
function tmOf(t){const s=lat(t||'');const m=s.match(/(\d{1,2})\s*:\s*(\d{2})/);if(!m)return null;let h=+m[1],mi=+m[2];if(/م|pm/i.test(s)&&h<12)h+=12;if(/ص|am/i.test(s)&&h===12)h=0;return h*60+mi}
const PH=window.DFOOD||{};
const slotOf2=n=>/فطار/.test(n)?'b':/غداء/.test(n)?'l':/عشاء/.test(n)?'d':/سناك|سناكس/.test(n)?'s':/قبل/.test(n)?'s':'l';
const MEALPH={b:'breakfast',l:'chicken',s:'snack',d:'dinner'};
const MCOL={b:'#F97316',l:'#16A34A',s:'#3985E8',d:'#9064D8'};
function tmShort(t){const s=lat(t||'');const m=s.match(/(\d{1,2})/);if(!m)return '';
 const h=+m[1];const per=/صباح/.test(s)?'ص':/(مساء|ظهر|عصر|مغرب|عشا|ليل)/.test(s)?'م':'';
 return AN(h)+':٠٠'+(per?' '+per:'');}
const phOf=n=>PH[MEALPH[slotOf2(n)]]||PH.bowl||'';
const dayNo=()=>{try{const c=new Date(String(plan.created_at||'').slice(0,10)+'T12:00:00'),d=new Date($('dt').value+'T12:00:00');if(isNaN(c)||isNaN(d))return 1;return Math.max(1,Math.round((d-c)/864e5)+1)}catch(e){return 1}};
const C=2*Math.PI*50;
function dxDonut(pct,inner,small){
 const off=(C*(1-Math.max(0,Math.min(1,+pct||0)))).toFixed(1);
 return `<div class="dxdonut${small?' sm':''}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="dxdb" cx="60" cy="60" r="50"/><circle class="dxdv" cx="60" cy="60" r="50" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off}" transform="rotate(-90 60 60)"/></svg><div class="dxdc">${inner}</div></div>`}
function dxSeg(ok,mid,lo,inner){
 const T=(ok+mid+lo)||1,gap=3;let off=0,out='';
 [[ok,'#16A779'],[mid,'#E8A23A'],[lo,'#D14343']].forEach(([v,c])=>{if(!v)return;const full=v/T*C,len=Math.max(1.5,full-gap);
  out+=`<circle cx="60" cy="60" r="50" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${len.toFixed(1)} ${(C-len).toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" transform="rotate(-90 60 60)"/>`;off+=full});
 if(!ok&&!mid&&!lo)out=`<circle class="dxdb" cx="60" cy="60" r="50"/>`;
 return `<div class="dxdonut"><svg viewBox="0 0 120 120" aria-hidden="true">${out}</svg><div class="dxdc">${inner}</div></div>`}
function dxMac(k,l,v,g,u,est,ph){const pct=g?Math.min(100,v/g*100):0;
 return `<div class="dxm dxm-${k}">${ph?`<img class="dxmp" src="${ph}" alt="">`:''}<b>${AN(r1(v))}</b><small>${l} (${u})</small>${g?`<em>من ${est?'~':''}${AN(r1(g))}</em><div class="dxbar"><i style="width:${pct.toFixed(0)}%"></i></div><span class="dxpc">${AN(Math.round(pct))}٪</span>`:'<em>الهدف غير محدد</em>'}</div>`}
function dxWeek(){
 const now=new Date(),rows=[];
 for(let i=6;i>=0;i--){const d=new Date(now.getTime()-i*864e5),k=fmtD(d),tot=meals.length;
  const dn=meals.filter(m=>logs.some(l=>l.meal_id===m.id&&l.log_date===k&&l.done)).length;
  const r=tot?dn/tot:0;rows.push({k,dn,tot,r,cls:r>=0.8?'ok':r<=0?'low':'mid',lab:DXD[d.getDay()]+' '+AN(d.getDate())+' '+DXM[d.getMonth()]})}
 const ok=rows.filter(r=>r.r>=0.8).length,lo=rows.filter(r=>r.r<=0).length,mid=rows.length-ok-lo;
 const dn=rows.reduce((a,b)=>a+b.dn,0),tot=rows.reduce((a,b)=>a+b.tot,0);
 return {ok,mid,lo,dn,tot,pct:tot?Math.round(dn/tot*100):0,any:meals.length>0,rows}};
const ICFLAME='<svg viewBox="0 0 24 24"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>';
const ICCHART='<svg viewBox="0 0 24 24"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>';
const ICCAL='<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>';
const ICFORK='<svg viewBox="0 0 24 24"><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10"/></svg>';
const ICDROP='<svg viewBox="0 0 24 24"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>';
const ICCHK='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg>';
const ICARROW='<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>';
function render(){
 const d=$('dt').value,all=mt(meals.flatMap(effItems)),done=meals.filter(m=>logs.some(l=>l.meal_id===m.id&&l.log_date===d&&l.done));
 const tg={kcal:plan.kcal??all.kcal,p:plan.protein_g??all.p,c:plan.carbs_g??all.c,fib:plan.fiber_g??all.fib,uf:plan.healthy_fat_g??all.uf};
 const eaten=mt(done.flatMap(eff));
 const fatT=plan.fat_g??all.f,fatEst=plan.fat_g==null,kg=n=>AN(r1(n));
 const kT=tg.kcal||0,kD=eaten.kcal||0,rem=Math.max(0,kT-kD),pc=kT?Math.min(1,kD/kT):0;
 if($('dxdate'))$('dxdate').textContent=dxDate(d);
 if($('dxwho'))$('dxwho').textContent=clientName||'';
 if($('dxtit'))$('dxtit').textContent=dispTitle(plan.title,clientName);
 if($('dxsub'))$('dxsub').textContent=String(plan.diet_type||'').trim();
 if($('dxday'))$('dxday').textContent='اليوم '+AN(dayNo());
 if($('dxhero'))$('dxhero').innerHTML=PH.bowl?`<img src="${PH.bowl}" alt="">`:'';
 const xs=(l,v,g)=>g?`<span>${l} <bdi dir="ltr">${kg(v)} من ${kg(g)} جم</bdi></span>`:'';
 $('top').innerHTML=`<div class="dxcard">
  <div class="dxwh"><span class="dxi">${ICCHART}</span>ملخص التغذية اليومي</div>
  <div class="dxsb">
   <div class="dxsk">${dxDonut(pc,`<span class="fl">${ICFLAME}</span><b>${kg(kD)}</b><span>سعرة حرارية</span>${kT?`<em>من ${kg(kT)}</em>`:''}`)}${kT?`<span class="dxpct">${AN(Math.round(pc*100))}٪</span><span class="dxrem">الباقي ${kg(rem)} سعرة</span>`:'<span class="dxrem">لم يحدّد الكوتش هدف السعرات</span>'}</div>
   <div class="dxmacs">${dxMac('p','بروتين',eaten.p,tg.p,'جم',0,PH.chicken)}${dxMac('c','كارب',eaten.c,tg.c,'جم',0,PH.rice)}${dxMac('f','دهون',eaten.f,fatT,'جم',fatEst,PH.avocado)}</div>
  </div>
  <div class="dxxs">${xs('ألياف',eaten.fib,tg.fib)}${xs('دهون صحية',eaten.uf,tg.uf)}</div>
  <div class="dxnb">${done.length?'السعرات محسوبة من الوجبات المعلَّمة فقط':'لم تُعلَّم أي وجبة اليوم بعد. علّم الوجبة بعد تناولها لتُحسب هنا.'}</div>
  ${plan.notes?notesHtml(plan.notes):''}
 </div>`;
 const nowD=new Date(),isToday=d===fmtD(nowD),nowM=nowD.getHours()*60+nowD.getMinutes();
 $('meals').innerHTML=`<div class="dxcard"><div class="dxwh"><span class="dxi">${ICFORK}</span>وجبات اليوم</div><div class="dxmlist">${meals.map(m=>{
  const E=eff(m),t=mt(E),dn=done.includes(m),op=OPEN.has(m.id),tm=tmOf(m.time_label);
  const st=dn?['done','مكتملة']:(isToday&&tm!=null&&tm>nowM)?['next','قادم']:['todo','لم تُسجّل'];
  const prev=E.map(i=>i.name).join(' · ');
  const sw=E.map((i,x)=>i.swap?`<div class="sw"><b>${esc(i.name)}</b><div>${i._swapped?'الأصلي':'بديل'}: ${esc(i.swap.name)}${i.swap.qty?' ('+AN(esc(i.swap.qty))+')':''} <span>${ico('flame')}${AN(r1(i.swap.kcal))}</span></div><button type="button" class="s" data-sw="${m.id}:${x}">${i._swapped?'ارجع للأصلي':'استخدم البديل'}</button></div>`:'').join('');
  const ah=altHtml(m);
  return `<div class="dxmeal ${st[0]} m-${slotOf2(m.name)}"><button type="button" class="dxmh2" data-tsw="${m.id}" aria-expanded="${op}">
    <span class="dxmph"><img src="${phOf(m.name)}" alt=""></span>
    <span class="dxmn"><b>${esc(m.name)}</b><small>${esc(prev||'—')}</small></span>
    <span class="dxmmeta"><span class="dxmkcal">${AN(r1(t.kcal))} سعرة</span>${tmShort(m.time_label)?`<span class="dxmtime" style="background:${MCOL[slotOf2(m.name)]}">${tmShort(m.time_label)}</span>`:''}<span class="dxmst ${st[0]}">${st[0]==='done'?ICCHK:''}${st[1]}</span></span></button>
   <div class="dxmb">${op?`<ul class="dxil">${E.map(i=>`<li><b>${esc(i.name)}</b>${i.qty?`<span>${AN(esc(i.qty))}</span>`:''}<i>${AN(r1(i.kcal))}</i></li>`).join('')}</ul>
   <div class="dxmtt"><span><i>بروتين</i><b>${AN(r1(t.p))} جم</b></span><span><i>كارب</i><b>${AN(r1(t.c))} جم</b></span><span><i>دهون</i><b>${AN(r1(t.f))} جم</b></span><span><i>ألياف</i><b>${AN(r1(t.fib))} جم</b></span></div>${anyEst(E)?'<div class="dxest">أرقام الوجبة تقديرية</div>':''}
   ${sw}${ah}${!sw&&!ah?'<div class="dxnb">لا توجد بدائل مسجّلة لهذه الوجبة.</div>':''}
   <label class="dxchk"><input type="checkbox" data-m="${m.id}" ${dn?'checked':''} ${own?'':'disabled'}> تم التناول</label>`:`<div class="dxnb">${AN(E.length)} مكون · بروتين ${AN(r1(t.p))} جم · كارب ${AN(r1(t.c))} جم · دهون ${AN(r1(t.f))} جم</div>`}</div></div>`}).join('')||'<div class="dxnb">لا توجد وجبات في هذه الخطة.</div>'}</div></div>`;
 const wt=+plan.water_l||0,sl=plan.salt_g,pcw=wt?Math.min(100,Math.round(water/1000/wt*100)):(water>0?100:0);
 $('wat').innerHTML=`<div class="dxcard dxwcard"><div class="dxwh"><span class="dxi" style="background:#E4F6FB;color:#16A6B6">${ICDROP}</span>شرب المياه</div>
  <div class="dxwg">${PH.water?`<div class="dxwph"><img src="${PH.water}" alt=""></div>`:''}
   <div class="dxwi"><b>${AN(r1(water/1000))} / ${wt?AN(r1(wt)):'—'} <i>لتر</i></b><span>${AN(pcw)}٪ من هدف اليوم</span><div class="dxbar"><i style="width:${pcw}%"></i></div></div></div>
  ${own?`<div class="dxwbtns"><button data-w="1000">+١ لتر</button><button data-w="750">+٧٥٠ مل</button><button data-w="500">+٥٠٠ مل</button><button data-w="250">+٢٥٠ مل</button></div>`:''}
  ${sl!=null?`<div class="dxnb">الملح: حد أقصى ${AN(r1(sl))} جم في اليوم · تقدير عام</div>`:''}</div>`;
 const W=dxWeek();
 $('wk').innerHTML=`<div class="dxcard"><div class="dxwh"><span class="dxi" style="background:#EEF2FB;color:#3985E8">${ICCAL}</span>تقرير التغذية الأسبوعي</div>
  <div class="dxwkb">${dxSeg(W.ok,W.mid,W.lo,`<b>${AN(W.pct)}٪</b><span>من الوجبات</span>`)}
   <div class="dxwkl"><div><span>أيام كاملة</span><b>${AN(W.ok)}</b><i class="ok"></i></div><div><span>أيام جزئية</span><b>${AN(W.mid)}</b><i class="mid"></i></div><div><span>أيام بدون تسجيل</span><b>${AN(W.lo)}</b><i class="low"></i></div></div></div>
  <div class="dxwkc">${AN(W.dn)} من ${AN(W.tot)} وجبة مسجّلة خلال آخر ٧ أيام</div>
  <button type="button" class="dxwfull" id="wkFull">${ICCHART}عرض التقرير الكامل</button>
  <div class="dxdays hide" id="wkDays">${W.rows.map(r=>`<div class="dxday"><span>${r.lab}</span><b class="${r.cls}">${r.tot?AN(r.dn)+' من '+AN(r.tot)+' وجبة':'لا توجد وجبات'}</b></div>`).join('')}</div></div>`;
 {const gm=m=>eff(m).reduce((a,i)=>{const x=String(i.qty||'').match(/(\d+(?:\.\d+)?)\s*(?:جم|جرام|g)(?:\s|$)/);return x?a+ +x[1]:a},0);
  const rows=meals.map(m=>({n:m.name,g:gm(m)})).filter(r=>r.g>0);
  $('wgt').innerHTML=rows.length?rows.map(r=>`<div class="wr"><span>${esc(r.n)}</span><b>${AN(r1(r.g))} جم</b></div>`).join('')+'<div class="dxnb">مجموع الأوزان المكتوبة بالجرام في الخطة.</div>':'<div class="em">الكميات في الخطة مش مكتوبة بالجرام.</div>'}
 const seen=new Map();meals.flatMap(shopItems).forEach(i=>{const k=i.name.trim();if(!seen.has(k))seen.set(k,[]);if(i.qty)seen.get(k).push(i.qty)});
 const ck=LS(shKey());
 const qty=q=>{const M=15,PL={'شريحة':'شرائح','علبة':'علب','معلقة صغيرة':'معالق صغيرة','معلقة كبيرة':'معالق كبيرة'};let g=0,u=new Map(),other=[];q.forEach(v=>{v=String(v).trim();const m1=v.match(/^(\d+(?:\.\d+)?)\s*(?:جم|جرام|g)(?:\s|$)/);if(m1){g+=+m1[1]*M;return}const m2=v.match(/^(\d+)\s+(.+)$/);if(m2){u.set(m2[2],(u.get(m2[2])||0)+ +m2[1]*M);return}if(PL[v]){u.set(v,(u.get(v)||0)+M);return}other.push(v==='حسب الرغبة'?'حسب الرغبة، الكمية غير محددة':v+(M>1?' × '+M:''))});const out=[];if(g)out.push(g>=1000?r1(g/1000)+' كجم':r1(g)+' جم');u.forEach((n,k)=>out.push(n+' '+(n>1&&PL[k]?PL[k]:k)));return out.concat(other).join(' + ')};
 $('shop').innerHTML=`<div class="dxnb" style="margin-top:0">الكميات لـ١٥ يوم حسب الخطة الحالية، بنفس وحدات الخطة. علّم ما اشتريته.</div><div>${[...seen].map(([n,q])=>`<label class="chk"><input type="checkbox" data-sh="${esc(n)}" ${ck[n]?'checked':''}> <span style="${ck[n]?'text-decoration:line-through;opacity:.6':''}">${esc(n)}${q.length?' - '+esc(qty(q)):''}</span></label>`).join('')}</div>`}
document.addEventListener('click',e=>{const wf=e.target.closest&&e.target.closest('#wkFull');if(wf){const p=$('wkDays');p.classList.toggle('hide');wf.innerHTML=ICCHART+(p.classList.contains('hide')?'عرض التقرير الكامل':'إخفاء التقرير');return}
 const tb=e.target.closest&&e.target.closest('[data-tsw]');if(tb){const id=tb.dataset.tsw;OPEN.has(id)?OPEN.delete(id):OPEN.add(id);render();return}});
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
  $('app').innerHTML='<div class="c">لا توجد خطة تغذية مسجّلة على هذا الحساب بعد.'+est+'</div>';return}
 plan=p[0];if(!own)$('who').textContent='عرض المدرّب (قراءة فقط)';
 try{const pr=await sb.from('profiles').select('full_name').eq('id',cid).maybeSingle();clientName=(pr&&pr.data&&pr.data.full_name)||''}catch(e){clientName=''}
 meals=((await sb.from('diet_meals').select('*').eq('plan_id',plan.id).order('position')).data||[]).map(m=>({...m,items:Array.isArray(m.items)?m.items:[]}));
 logs=(await sb.from('diet_logs').select('*').eq('client_id',cid).limit(5000)).data||[];
 $('dt').value=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);$('dt').onchange=async()=>{await loadWater();render()};$('dt').dispatchEvent(new Event('input'));await loadWater();render()})();
})();
