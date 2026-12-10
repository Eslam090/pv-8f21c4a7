(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ar=n=>String(n).replace(/\d/g,d=>'0123456789'[d]),f1=v=>ar(String(+(+v).toFixed(1)));
const iso=d=>d.toISOString().slice(0,10);
const ZN=[['chest','الصدر'],['arm','البايسبس'],['waist','الخصر'],['thigh','الفخذ']];
let me,ck=[],goal='',sel='chest',S={};
function goalOf(g){g=String(g||'');if(/نزول|تنشيف|خسار|دهون|رشاقة|تخسيس/.test(g))return 'lose';if(/زياد|عضل|تضخيم|بناء|ضخامة/.test(g))return 'gain';return null}
function good(m,d){if(d===0)return null;const up=d>0;if(m==='skeletal_muscle_kg'||m==='chest'||m==='arm'||m==='thigh')return goalOf(goal)==='lose'&&m!=='skeletal_muscle_kg'?up:up;if(m==='body_fat')return !up;if(m==='waist')return !up;return null}
function ser(){S={};['chest','arm','waist','thigh','skeletal_muscle_kg','body_fat','weight'].forEach(m=>S[m]=ck.filter(r=>r[m]!=null&&r[m]!=='').map(r=>({d:r.week_date,v:+r[m]})))}
const last=m=>S[m].length?S[m][S[m].length-1]:null;
const delta=m=>{const q=S[m];return q.length>1?+(q[q.length-1].v-q[q.length-2].v).toFixed(1):null};
const dchip=(m,d)=>{if(d==null)return '<i class="bs">قياس أول</i>';if(d===0)return '<span class="df">ثابت</span>';const g=good(m,d);return `<span class="df ${g===true?'gd':g===false?'bd':''}">${d>0?'↑':'↓'} <bdi dir="ltr">${f1(Math.abs(d))}</bdi></span>`};
function fig(back){const dots=ZN.filter(z=>back?(z[0]==='waist'||z[0]==='thigh'):true);
 const pos={chest:[60,92],arm:[100,112],waist:[60,138],thigh:[48,196]};
 return `<svg viewBox="0 0 120 300" class="bfg"><g fill="#fff" stroke="#C3CAD6" stroke-width="2" stroke-linejoin="round"><circle cx="60" cy="24" r="14"/><path d="M42 46h36l14 10 8 56-9 3-7-34-3 56 4 100-11 6-9-92h-8l-9 92-11-6 4-100-3-56-7 34-9-3 8-56z"/></g>${dots.map(([m])=>{const[x,y]=pos[m];const xs=m==='arm'||m==='thigh'?[x,120-x]:[x];return xs.map((cx,i)=>i===0||m!=='chest'&&m!=='waist'?`<g class="dt ${sel===m?'on':''}" data-z="${m}" tabindex="0" role="button" aria-label="${ZN.find(z=>z[0]===m)[1]}"><circle cx="${cx}" cy="${y}" r="9" class="gl"/><circle cx="${cx}" cy="${y}" r="5" class="cr"/></g>`:'').join('')}).join('')}</svg>`}
function draw(){
 ser();const lm=last('skeletal_muscle_kg'),lf=last('body_fat'),lw=last('weight');
 const mp=lm&&lw?Math.min(100,lm.v/lw.v*100):null;
 const cal=ZN.map(([m,l])=>{const x=last(m);return `<button type="button" class="co ${sel===m?'on':''}" data-z="${m}"><b>${l}</b><span>${x?f1(x.v)+' سم':'لسه مفيش قياس'}</span>${x?dchip(m,delta(m)):''}</button>`}).join('');
 const nm=ZN.find(z=>z[0]===sel)[1],cur=last(sel);
 $('bd').innerHTML=`<div class="bgr"><section class="c bmap"><h2>الخريطة التشريحية التفاعلية</h2><div class="bfs"><div><div class="bt">من الأمام</div>${fig(0)}</div><div class="cos">${cal}</div><div><div class="bt">من الخلف</div>${fig(1)}</div></div>
 <form class="qin" id="qf"><label for="qv">قياس ${nm} (سم)</label><div class="qr"><input id="qv" type="number" inputmode="decimal" step="0.1" min="10" max="300" placeholder="${cur?f1(cur.v):'مثلاً ١٠٠'}" required><button class="sv" type="submit">حفظ</button></div><div class="m" id="qm"></div><small class="nt">${cur?'آخر قياس '+f1(cur.v)+' سم بتاريخ <bdi dir="ltr">'+ar(cur.d)+'</bdi>. الفرق بيتحسب عن القياس اللي قبله.':'لسه ما سجلتش قياس ل'+nm+'.'}</small></form></section>
 <div class="bside"><section class="c ibc"><h2>التركيب الحيوي للجسم (InBody)</h2>
 <div class="ib1"><div class="ih"><b>الكتلة العضلية الجافة</b>${lm&&S.skeletal_muscle_kg.length>1?dchip('skeletal_muscle_kg',delta('skeletal_muscle_kg')):''}</div><div class="iv">${lm?f1(lm.v)+' كجم':'<span class="em2">لسه مفيش قياس</span>'}</div><div class="ibar mu"><i style="width:${mp==null?0:mp}%"></i></div>${mp==null?'':`<small>${f1(mp)}٪ من وزنك</small>`}</div>
 <div class="ib1"><div class="ih"><b>نسبة الدهون</b>${lf&&S.body_fat.length>1?dchip('body_fat',delta('body_fat')):''}</div><div class="iv">${lf?f1(lf.v)+'٪':'<span class="em2">لسه مفيش قياس</span>'}</div><div class="ibar ft"><i style="width:${lf?Math.min(100,lf.v):0}%"></i></div></div>
 <form class="qin" id="ibf"><label>تسجيل قياس InBody</label><div class="g"><div><input id="im" type="number" inputmode="decimal" step="0.1" min="5" max="150" placeholder="العضلات (كجم)"></div><div><input id="if" type="number" inputmode="decimal" step="0.1" min="2" max="70" placeholder="الدهون (٪)"></div></div><button class="sv" type="submit">حفظ القياس</button><div class="m" id="im2"></div></form></section>
 <section class="c upc"><h2>تحميل سريع لتقرير InBody</h2><label class="drop" id="dz" for="uf"><svg viewBox="0 0 24 24"><path d="M12 16V5M7.5 9.500 12 5l4.500 4.500M5 19h14"/></svg><b>اسحب وأفلت ملف PDF أو صورة هنا</b><span>أو اضغط لاختيار ملف من جهازك</span></label><input id="uf" type="file" accept="application/pdf,image/png,image/jpeg,image/webp" hidden><div class="m" id="um"></div></section></div></div>`;
 bind()}
async function saveRow(row){const today=iso(new Date(Date.now()+2*36e5));
 const r=(await sb.from('checkins').select('id').eq('user_id',me).eq('week_date',today).limit(1)).data||[];let er;
 if(r.length)er=(await sb.from('checkins').update(row).eq('id',r[0].id)).error;else er=(await sb.from('checkins').insert({...row,user_id:me,week_date:today})).error;
 if(!er){const x=ck.find(c=>c.week_date===today);if(x)Object.assign(x,row);else ck.push({...row,user_id:me,week_date:today});ck.sort((a,b)=>a.week_date<b.week_date?-1:1)}
 return er}
const nz=v=>{v=String(v).replace(/[٠-٩]/g,c=>'0123456789'.indexOf(c)).replace(/[٫,]/g,'.');return v===''||isNaN(+v)?null:+v};
function bind(){
 document.querySelectorAll('[data-z]').forEach(e=>{const go=()=>{sel=e.dataset.z;draw();const i=$('qv');if(i)i.focus({preventScroll:true})};e.onclick=go;e.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();go()}}});
 $('qf').onsubmit=async e=>{e.preventDefault();const v=nz($('qv').value),m=$('qm');if(v==null||v<10||v>300){m.className='m er';m.textContent='اكتب رقم صحيح بالسنتيمتر.';return}
  const er=await saveRow({[sel]:v});if(er){m.className='m er';m.textContent='الحفظ ما تمش. حاول تاني بعد شوية.';return}draw();const n=$('qm');n.className='m ok';n.textContent='تم الحفظ ✔'};
 $('ibf').onsubmit=async e=>{e.preventDefault();const a=nz($('im').value),b=nz($('if').value),m=$('im2');if(a==null&&b==null){m.className='m er';m.textContent='اكتب العضلات أو الدهون على الأقل.';return}
  if((a!=null&&(a<5||a>150))||(b!=null&&(b<2||b>70))){m.className='m er';m.textContent='راجع الأرقام.';return}
  const row={};if(a!=null)row.skeletal_muscle_kg=a;if(b!=null)row.body_fat=b;const er=await saveRow(row);if(er){m.className='m er';m.textContent='الحفظ ما تمش. حاول تاني بعد شوية.';return}draw();const n=$('im2');n.className='m ok';n.textContent='تم الحفظ ✔'};
 const dz=$('dz'),uf=$('uf');
 const up=async f=>{const m=$('um');if(!f)return;if(!/^(application\/pdf|image\/(png|jpeg|webp))$/.test(f.type)){m.className='m er';m.textContent='الملف لازم يكون PDF أو صورة.';return}
  if(f.size>10*1048576){m.className='m er';m.textContent='الملف أكبر من ١٠ ميجا.';return}
  const ext=f.type==='application/pdf'?'pdf':f.type.split('/')[1].replace('jpeg','jpg'),p=me+'/inbody-'+iso(new Date())+'-'+Date.now()+'.'+ext;
  m.className='m';m.textContent='بيترفع...';const {error}=await sb.storage.from('checkin-photos').upload(p,f,{contentType:f.type,upsert:false});
  if(error){m.className='m er';m.textContent='الرفع ما تمش. تقدر تكتب أرقام الـ InBody يدوي من فوق.';return}
  m.className='m ok';m.textContent='اتحفظ التقرير ✔ ('+esc(f.name)+')'};
 uf.onchange=()=>{up(uf.files[0]);uf.value=''};
 ['dragenter','dragover'].forEach(t=>dz.addEventListener(t,e=>{e.preventDefault();dz.classList.add('ov')}));
 ['dragleave','drop'].forEach(t=>dz.addEventListener(t,e=>{e.preventDefault();dz.classList.remove('ov')}));
 dz.addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files[0];up(f)})}
(async()=>{const {data}=await sb.auth.getSession();if(!data.session){location.replace('account.html');return}
 me=data.session.user.id;const cq=new URLSearchParams(location.search).get('client');if(cq&&cq!==me){me=cq;['qf','ibf'].forEach(i=>{const e=$(i);if(e)e.style.display='none'});const z=$('dz');if(z){const c=z.closest('.card,section')||z;c.style.display='none'}}
 ck=(await sb.from('checkins').select('*').eq('user_id',me).order('week_date',{ascending:true}).limit(300)).data||[];
 draw()})();
})();
