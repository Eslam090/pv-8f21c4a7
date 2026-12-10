
function ptlCard(t){t=String(t||'').trim();if(!t||document.querySelector('#app .ptl'))return;const a=document.getElementById('app');if(!a)return;const c=document.createElement('div');c.className='c ptl';c.textContent=t;a.insertBefore(c,a.firstChild)}
/* exercise images: early chunk start, IndexedDB cache, skeletons, one retry */
const loadedAssets=new Set(),assetTries={};
const IDBN='pv-eximg-v4';
function idbOpen(){return new Promise(r=>{try{const q=indexedDB.open(IDBN,1);q.onupgradeneeded=()=>q.result.createObjectStore('i');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}})}
function idbAll(){return idbOpen().then(db=>db?new Promise(r=>{const o={};try{const c=db.transaction('i').objectStore('i').openCursor();c.onsuccess=()=>{const x=c.result;if(x){o[x.key]=x.value;x.continue()}else r(o)};c.onerror=()=>r(o)}catch(e){r(o)}}):{})}
function idbPut(kv){idbOpen().then(db=>{if(!db)return;try{const st=db.transaction('i','readwrite').objectStore('i');Object.keys(kv).forEach(k=>st.put(kv[k],k))}catch(e){}})}
const cachedKeys=new Set();
const hydrated=Promise.race([idbAll().then(o=>{window.EXIMG=window.EXIMG||{};Object.keys(o).forEach(k=>{if(!window.EXIMG[k]){window.EXIMG[k]=o[k]}cachedKeys.add(k)})}),new Promise(r=>setTimeout(r,500))]).catch(()=>{});
function startChunk(i){startChunk.p=startChunk.p||{};if(startChunk.p[i])return startChunk.p[i];if(loadedAssets.has(i)||assetTries[i]>=2)return Promise.resolve();
 assetTries[i]=(assetTries[i]||0)+1;
 return startChunk.p[i]=new Promise(r=>{const sc=document.createElement('script');sc.src='exassets'+i+'.js?v=4';sc.onload=()=>{loadedAssets.add(i);delete startChunk.p[i];r()};sc.onerror=()=>{sc.remove();delete startChunk.p[i];r()};document.head.appendChild(sc)})}
try{JSON.parse(localStorage.getItem('pv_exneed')||'[]').slice(0,8).forEach(i=>startChunk(i))}catch(e){}
(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function accItem(title,inner,icon){return `<div class="acb"><button type="button" class="ach" aria-expanded="false"><span class="aci">${icon||'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>'}</span><b>${esc(title)}</b><span class="chv"><svg viewBox="0 0 24 24"><path d="M6 9.5 12 15l6-5.5"/></svg></span></button><div class="acp"><div><div class="aci2">${inner}</div></div></div></div>`}
function accBind(){if(accBind.d)return;accBind.d=1;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.ach');if(!b)return;const a=b.closest('.acc');if(!a)return;
 const it=b.parentElement,open=!it.classList.contains('on');
 a.querySelectorAll('.acb').forEach(x=>{x.classList.remove('on');const h=x.querySelector('.ach');if(h)h.setAttribute('aria-expanded','false')});
 if(open){it.classList.add('on');b.setAttribute('aria-expanded','true')}});}
const ar=n=>String(n).replace(/\d/g,d=>'0123456789'[d]);
let me,cid,own=true,plan,exs=[],logs=[],sec;
function say(t,ok){$('msg').textContent=t;$('msg').className='m '+(ok?'ok':'er')}
function totHide(rows){const w=document.getElementById('tot');if(!w)return;const c=w.parentNode;if(c)c.style.display=(rows&&rows.length>1)?'':'none'}
const dayName=x=>{const m=/^day\s*(\d+)$/i.exec(String(x||''));return m?'يوم '+ar(+m[1]):(x||'')};
function chart(pts,unit){
 if(pts.length<2)return '<div class="m">سجّل في يومين على الأقل عشان يظهر الرسم</div>';
 const W=600,H=200,p=36,t=x=>new Date(x).getTime(),x0=t(pts[0].d),x1=t(pts[pts.length-1].d);
 const vs=pts.map(a=>a.v),mn=Math.min(...vs),mx=Math.max(...vs),lo=mn-(mx-mn||1)*.15,hi=mx+(mx-mn||1)*.15;
 const X=d=>p+(W-2*p)*((t(d)-x0)/((x1-x0)||1)),Y=v=>H-p-(H-2*p)*((v-lo)/((hi-lo)||1));
 const ln=pts.map((a,i)=>(i?'L':'M')+X(a.d).toFixed(1)+' '+Y(a.v).toFixed(1)).join(' ');
 const dots=pts.map(a=>`<circle cx="${X(a.d).toFixed(1)}" cy="${Y(a.v).toFixed(1)}" r="5" fill="#fff" stroke="#FF5C53" stroke-width="3"/>`).join('');
 return `<svg viewBox="0 0 ${W} ${H}" direction="ltr"><rect width="${W}" height="${H}" fill="none" stroke="#E3E7EE" stroke-width="2"/>
 <text x="4" y="${Y(mx)+4}" font-size="12">${+mx.toFixed(1)}</text><text x="4" y="${Y(mn)+4}" font-size="12">${+mn.toFixed(1)}</text>
 <path d="${ln}" fill="none" stroke="#FF5C53" stroke-width="4"/>${dots}
 <text x="${p}" y="${H-8}" font-size="12">${esc(pts[0].d)}</text><text x="${W-p}" y="${H-8}" font-size="12" text-anchor="end">${esc(pts[pts.length-1].d)}</text></svg>`}
function exImgs(e){
 const ok=p=>typeof p==='string'&&/^assets\/exercises\/[a-z0-9][a-z0-9_-]*\.(png|webp|jpg)$/i.test(p);
 const src=p=>{if(!ok(p))return null;const v=(window.EXPRI&&window.EXPRI[p])||(window.EXIMG&&window.EXIMG[p]);return Array.isArray(v)?v.join(''):(v||null)};
 const f=(p,l)=>{if(!ok(p))return '';const u=src(p);if(u)return `<img class="exm" onclick="return EXLB(this)" src="${u}" alt="${esc(e.name)} - ${l}" title="رسم توضيحي عام للحركة، مش صورة العميل" decoding="async">`;
  return `<span class="exm sk${assetFailed(p)?' fail':''}" data-p="${esc(p)}" data-l="${l}" data-n="${esc(e.name)}"></span>`};
 const h=f(e.image_start,'الوضع 1')+f(e.image_end,'الوضع 2');
 return h?`<div class="exi">${h}</div>`:''}
function exSum(e){const st=Array.isArray(e.sets)?e.sets:[];const rp=[...new Set(st.map(x=>x&&x.reps).filter(v=>v!=null&&v!==''))];
 const fr=v=>{if(v==null||v==='')return null;if(typeof v==='number'||/^\d+(\.\d+)?$/.test(String(v))){const n=+v;return n<60?n+' ثانية':(n%60?+(n/60).toFixed(1):n/60)+' دقيقة'}return String(v)};
 const rv=[e.rest_text,e.rest_seconds,e.rest,st[0]&&st[0].rest_seconds,st[0]&&st[0].rest].find(v=>v!=null&&v!=='');const rest=fr(rv);
 const neg=/negative/i.test(e.note||'');
 const tg=[`<span class="tag rd">${ar(st.length||0)} مجموعات</span>`];
 if(rp.length)tg.push(`<span class="tag gn">عدّات ${esc(ar(rp.join(' / ')))}</span>`);
 if(rest)tg.push(`<span class="tag gn">راحة ${esc(ar(rest))}</span>`);
 if(neg)tg.push('<span class="tag rd neg" title="نزّل الوزن ببطء 3-4 ثواني في آخر مجموعة" data-neg="1">نيجاتيف</span>');
 return `<div class="tags">${tg.join('')}</div>`}
function logOf(eid,d,n){return logs.find(l=>l.exercise_id===eid&&l.log_date===d&&l.set_no===n)}
function restSec(e){const st=Array.isArray(e.sets)?e.sets:[];
 const n=[e.rest_seconds,e.rest,st[0]&&st[0].rest_seconds,st[0]&&st[0].rest].find(v=>typeof v==='number'||/^\d+(\.\d+)?$/.test(String(v??'')));
 if(n!=null&&n!=='')return +n;
 const t=e.rest_text;if(!t)return null;
 const m=String(t).replace(/[٠-٩]/g,d=>'0123456789'.indexOf(d)).match(/\d+(\.\d+)?/);
 if(!m)return null;const v=+m[0];return /\u062f\u0642/.test(t)?v*60:v}
function prog(){sessUpd();const d=$('dt').value;
 if(String(sec).startsWith('REST')){$('prg').innerHTML='<div style="font-weight:900;font-size:14px">اليوم ده راحة حسب الجدول</div>';return}
 const cur=exs.filter(e=>e.section===sec),tot=cur.reduce((a,e)=>a+(Array.isArray(e.sets)?e.sets.length:0),0),ids=new Set(cur.map(e=>e.id)),dn=logs.filter(l=>l.done&&l.log_date===d&&ids.has(l.exercise_id)).length;
 const pc=tot?Math.min(100,Math.round(dn/tot*100)):0;
 $('prg').innerHTML=`<div style="display:flex;justify-content:space-between;font-weight:900;font-size:14px"><span>المجموعات المكتملة</span><span>${ar(dn)} من ${ar(tot)}</span></div><div class="pbar"><i style="width:${pc}%"></i></div>`}
let tL=0,tN=0,tI=null,tP=false,t0=0,sT=null;
const mmss=n=>{n=Math.max(0,Math.round(n));return ar(String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0'))};
function beep(){try{const A=window.AudioContext||window.webkitAudioContext,c=new A(),o=c.createOscillator(),g=c.createGain();o.frequency.value=880;g.gain.value=.08;o.connect(g);g.connect(c.destination);o.start();setTimeout(()=>{o.stop();c.close()},350)}catch(e){}}
function tDraw(){const C=2*Math.PI*52,r=$('tr_t');if(!r)return;
 const idle=!tL;$('tr_n').textContent=idle?'—':mmss(tN);
 $('tr_c').setAttribute('stroke-dasharray',C.toFixed(1));$('tr_c').setAttribute('stroke-dashoffset',idle?C.toFixed(1):(C*(1-tN/tL)).toFixed(1));
 $('tr_m').textContent=idle?'الراحة هتبدأ تلقائي لما تعلّم مجموعة تمت':(tP?'الراحة واقفة':(tN>0?'خد نفسًا عميقًا واستعد!':'خلصت الراحة، يلا المجموعة الجاية'));
 $('tr_p').textContent=tP?'كمّل':'إيقاف';$('tr_p').disabled=idle||tN<=0;$('tr_s').disabled=idle||tN<=0}
function tStop(){clearInterval(tI);tI=null}
function tRun(){tStop();tI=setInterval(()=>{if(tP)return;tN--;if(tN<=0){tN=0;tStop();beep()}tDraw()},1000)}
function tStart(sec){if(!sec)return;tL=tN=Math.round(sec);tP=false;tDraw();tRun()}
function tToggle(){if(!tL||tN<=0)return;tP=!tP;tDraw()}
function tSkip(){if(!tL)return;tN=0;tP=false;tStop();tDraw()}
function sessUpd(){const d=$('dt').value;if(String(sec).startsWith('REST')||!$('ss_v'))return;
 const cur=exs.filter(e=>e.section===sec),ids=new Set(cur.map(e=>e.id)),tot=cur.reduce((a,e)=>a+(Array.isArray(e.sets)?e.sets.length:0),0);
 const dn=logs.filter(l=>l.done&&l.log_date===d&&ids.has(l.exercise_id)),vol=dn.reduce((a,l)=>a+(+l.weight||0)*(+l.reps||0),0);
 $('ss_v').textContent=ar(Math.round(vol).toLocaleString('en-US'))+' كجم';$('ss_s').textContent=ar(dn.length)+' / '+ar(tot);
 $('ss_b').style.width=(tot?Math.min(100,dn.length/tot*100):0)+'%';
 $('ss_t').innerHTML=t0?'<bdi dir="ltr">'+mmss((Date.now()-t0)/1000)+'</bdi>':'لسه ما بدأتش'}
setInterval(()=>{if(t0)sessUpd()},1000);
function draftNote(e){const nm=String(e.name||'').toLowerCase();
 const hit=(window.COACH_NOTES||[]).find(c=>c.k.some(k=>nm.indexOf(String(k).toLowerCase())>-1));
 if(!hit)return `<div class="warn"><b>ملاحظة إرشادية</b> <i class="dft">مسودة للمراجعة</i><br>${esc(window.COACH_NOTES_DEFAULT||'')}</div>`;
 return `<div class="warn"><b>ملاحظة إرشادية</b> <i class="dft">مسودة للمراجعة</i><br>${esc(hit.n)}</div>`}
function render(){setTimeout(tDraw,0);const L=(exs.find(e=>e.section===sec)||{}).section_label;if($('pgh'))$('pgh').textContent=String(sec).startsWith('REST')?'يوم راحة':(L?'تمارين اليوم: '+L:'تمارين اليوم');
 const d=$('dt').value,secs=[...new Set(exs.map(e=>e.section))];
 let days=secs.map(s=>({s,l:dayName(exs.find(e=>e.section===s).section_label||s)}));
 if(secs.length===8)days=[...days.slice(0,4),{r:1},...days.slice(4),{r:1}];
 days=days.filter((x,i)=>!(x.r&&i&&days[i-1].r));
 const wk=(()=>{const train=days.filter(x=>!x.r),W=new Array(7).fill(null);
  const slots=train.length<=4?[0,1,3,4]:[0,1,2,3,4,5,6];
  train.slice(0,7).forEach((x,i)=>W[slots[i]]=x);
  return W.map((x,i)=>{if(!x)return {rest:1,i};return {...x,i}});
 })();
 $('tabs').innerHTML='<div class="wk" role="list">'+wk.map((x,i)=>{const key=x.rest?'REST'+i:x.s,on=sec===key;
  const done=localStorage.getItem('pv_done_'+key)==='1';
  return `<div class="wkr${x.rest?' rest':''}${on?' on':''}" role="listitem" data-k="${esc(key)}"><span class="dno">${ar(i+1)}</span><span class="dnm">${x.rest?'يوم راحة':esc(x.l)}</span><span class="bdg ${x.rest?'rs':'st'}">${x.rest?'راحة':'قوة'}</span><span class="wkc"><input type="checkbox" data-wkc="${esc(key)}" aria-label="تمارين يوم ${ar(i+1)} خلصت" ${done?'checked':''}></span></div>`}).join('')+'</div>';
 accBind();
 if(String(sec).startsWith('REST')){$('ex').innerHTML='<div class="c"><h2>يوم راحة</h2><div class="tg">مفيش تمارين في اليوم ده حسب الجدول.</div></div>';prog();
  const by={};logs.filter(l=>l.done).forEach(l=>by[l.log_date]=(by[l.log_date]||0)+(+l.weight||0)*(+l.reps||0));
  {const rr=Object.keys(by).sort().map(k=>({d:k,v:by[k]}));totHide(rr);$('tot').innerHTML=(rr.length>1)?chart(rr):''};return}
 $('ex').innerHTML=exs.filter(e=>e.section===sec).map(e=>{
  const head='<div class="sr shd"><div>المجموعة</div><div>الوزن</div><div>العدّات</div><div>تم</div></div>';
  const rows=e.sets.map((s,i)=>{const l=logOf(e.id,d,i+1),w=l?l.weight:s.weight,r=l?l.reps:s.reps,dn=l&&l.done;
   const num=v=>typeof v==='number'||/^\d+(\.\d+)?$/.test(String(v??''));
   const wl=s.weight!=null?`كجم (الهدف ${esc(s.weight)})`:'كجم',rl=s.reps!=null?`عدّات (الهدف ${esc(s.reps)})`:'عدّات';
   return `<div class="sr ${dn?'d':''}"><b>${ar(i+1)}</b><div><input type="text" dir="ltr" autocomplete="off" inputmode="decimal" data-e="${e.id}" data-n="${i+1}" data-f="w" aria-label="الوزن بالكجم" placeholder="${s.weight!=null?esc(ar(s.weight)):''}" value="${num(w)?ar(w):''}" ${own?'':'disabled'}></div><div><input type="text" dir="ltr" autocomplete="off" inputmode="numeric" data-e="${e.id}" data-n="${i+1}" data-f="r" aria-label="العدات" placeholder="${s.reps!=null?esc(ar(s.reps)):''}" value="${num(r)?ar(r):''}" ${own?'':'disabled'}></div><div class="stc"><input type="checkbox" data-e="${e.id}" data-n="${i+1}" data-f="d" ${dn?'checked':''} ${own?'':'disabled'}></div></div>`}).join('');
  const rowsAll=head+rows;
  return `<div class="c ex-card"><div class="exh">${exImgs(e)}<div class="exi2"><h3>${esc(e.name)}</h3>${exSum(e)}</div></div>${rowsAll}${e.note&&e.note.replace(/negative\s*\|?\s*/i,'')?`<div class="warn"><b>ملاحظة الكوتش</b><br>${esc(e.note.replace(/negative\s*\|?\s*/i,''))}</div>`:draftNote(e)}${own?'':`<div class="cn-ed"><b>اكتب ملاحظة الكوتش للتمرين ده</b><textarea data-cn="${e.id}" rows="2" maxlength="500" placeholder="ملاحظتك للمتدرب على التمرين ده">${esc((e.note||'').replace(/negative\s*\|?\s*/i,''))}</textarea><button type="button" data-cns="${e.id}">حفظ الملاحظة</button></div>`}<div class="exa"><button type="button" class="ghost" data-ch="${e.id}">رسم التقدّم</button></div><div id="ch${e.id}"></div></div>`}).join('');
 prog();
 const by={};logs.filter(l=>l.done).forEach(l=>by[l.log_date]=(by[l.log_date]||0)+(+l.weight||0)*(+l.reps||0));
 {const rr=Object.keys(by).sort().map(k=>({d:k,v:by[k]}));totHide(rr);$('tot').innerHTML=(rr.length>1)?chart(rr):''};loadAssets()}
function chunksOf(p){const v=window.EXIDX&&window.EXIDX[p];return v==null?[]:[].concat(v)}
function assetFailed(p){const c=chunksOf(p);if(!c.length)return true;return c.some(i=>!loadedAssets.has(i)&&(assetTries[i]||0)>=2&&!(startChunk.p&&startChunk.p[i]))}
function pathsOfSec(){const o=[];exs.filter(e=>e.section===sec).forEach(e=>[e.image_start,e.image_end].forEach(q=>{if(q&&window.EXIDX&&window.EXIDX[q])o.push(q)}));return o}
function fillImgs(){document.querySelectorAll('#ex .exm.sk').forEach(el=>{const p=el.dataset.p,v=(window.EXPRI&&window.EXPRI[p])||(window.EXIMG&&window.EXIMG[p]);
  if(v){const u=Array.isArray(v)?v.join(''):v;const im=new Image();im.className='exm';im.decoding='async';im.alt=(el.dataset.n||'')+' - '+(el.dataset.l||'');im.title='رسم توضيحي عام للحركة، مش صورة العميل';im.onclick=()=>EXLB(im);im.src=u;el.replaceWith(im)}
  else if(assetFailed(p))el.classList.add('fail')})}
function saveImgs(){const kv={};pathsOfSec().forEach(p=>{const v=window.EXIMG&&window.EXIMG[p];if(v&&!cachedKeys.has(p)){kv[p]=Array.isArray(v)?v.join(''):v;cachedKeys.add(p)}});if(Object.keys(kv).length)idbPut(kv)}
function loadAssets(){const need=new Set();pathsOfSec().forEach(p=>{if(!(window.EXIMG&&window.EXIMG[p]))chunksOf(p).forEach(i=>need.add(i))});
 try{localStorage.setItem('pv_exneed',JSON.stringify([...new Set(pathsOfSec().flatMap(chunksOf))].slice(0,8)))}catch(e){}
 const miss=[...need].filter(i=>!loadedAssets.has(i)&&(assetTries[i]||0)<2);
 if(!miss.length){fillImgs();return}
 Promise.all(miss.map(i=>startChunk(i).then(()=>{fillImgs();saveImgs()}))).then(()=>{fillImgs();saveImgs();if(miss.some(i=>!loadedAssets.has(i)&&(assetTries[i]||0)<2))setTimeout(loadAssets,400);else fillImgs()})}
function exChart(id){const by={};logs.filter(l=>l.exercise_id===id&&l.done&&l.weight!=null).forEach(l=>by[l.log_date]=Math.max(by[l.log_date]||0,+l.weight));
 $('ch'+id).innerHTML='<div class="tg">أعلى وزن في اليوم (كجم)</div>'+chart(Object.keys(by).sort().map(k=>({d:k,v:by[k]})))}
async function save(inp){const e=inp.dataset.e,n=+inp.dataset.n,d=$('dt').value,box=inp.closest('.sr');
 const nz=v=>String(v).replace(/[٠-٩]/g,c=>'0123456789'.indexOf(c)).replace(/[٫,]/g,'.').replace(/[^0-9.]/g,''),g=f=>box.querySelector(`[data-f=${f}]`),w=nz(g('w').value),r=nz(g('r').value),dn=g('d').checked;
 const row={client_id:me,exercise_id:e,log_date:d,set_no:n,weight:w===''?null:+w,reps:r===''?null:+r,done:dn};
 const {data,error}=await sb.from('set_logs').upsert(row,{onConflict:'client_id,exercise_id,log_date,set_no'}).select().single();
 if(error)return say(error.message,0);
 logs=logs.filter(l=>!(l.exercise_id===e&&l.log_date===d&&l.set_no===n));logs.push(data);box.classList.toggle('d',dn);say('تم الحفظ ✔',1);if(dn&&inp.dataset.f==='d'){if(!t0)t0=Date.now();const ex=exs.find(x=>String(x.id)===String(e));tStart(ex&&restSec(ex))}prog();
 const by={};logs.filter(l=>l.done).forEach(l=>by[l.log_date]=(by[l.log_date]||0)+(+l.weight||0)*(+l.reps||0));{const rr=Object.keys(by).sort().map(k=>({d:k,v:by[k]}));totHide(rr);$('tot').innerHTML=(rr.length>1)?chart(rr):''}}
async function saveNote(id){const ex=exs.find(x=>String(x.id)===String(id)),ta=document.querySelector('[data-cn="'+id+'"]');if(!ex||!ta)return;
 const v=ta.value.trim(),neg=/negative/i.test(ex.note||''),val=(neg?'Negative'+(v?' | '+v:''):v)||null;
 const {error}=await sb.from('plan_exercises').update({note:val}).eq('id',ex.id);
 if(error)return say('مقدرتش أحفظ الملاحظة: '+error.message,0);ex.note=val;say('تم حفظ الملاحظة ✔',1)}
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.e)save(e.target)});
document.addEventListener('click',e=>{const t=e.target;
 const wr=t.closest&&t.closest('.wkr');
 if(wr){if(t.dataset.wkc){const k=t.dataset.wkc;localStorage.setItem('pv_done_'+k,t.checked?'1':'0');return}
  const k=wr.dataset.k;if(String(k).startsWith('REST'))sec=k;else sec=k;render();return}
 if(t.dataset.neg){say('نيجاتيف: في آخر مجموعة نزّل الوزن ببطء ٣ إلى ٤ ثواني.',1)}else if(t.dataset.s){sec=t.dataset.s;render()}else if(t.dataset.r){sec=t.dataset.r;render()}else if(t.dataset.cns)saveNote(t.dataset.cns)
 else if(t.dataset.ch)exChart(t.dataset.ch)
 else if(t.closest('[data-tp]'))tToggle();else if(t.closest('[data-ts]'))tSkip()});
(async()=>{const {data}=await sb.auth.getSession();if(!data.session){$('need').classList.remove('hide');return}
 me=data.session.user.id;cid=new URLSearchParams(location.search).get('client')||me;own=cid===me;
 const p=(await sb.from('workout_plans').select('*').eq('client_id',cid).order('created_at',{ascending:false}).limit(1)).data||[];
 $('app').classList.remove('hide');
 if(!p.length){$('app').innerHTML='<div class="c">مفيش خطة تمرين متسجّلة على الحساب ده لسه.</div>';return}
 plan=p[0];ptlCard(String(plan.title||'').replace(/\s*[—-]\s*مرحلة OPT.*$/,''));if(!own)$('who').textContent='عرض المدرّب (قراءة فقط)';
 const KC=['k','kx','ky','kz'];
 const cr=(plan.cardio||[]).map((c,i)=>accItem(c.title,`<ol>${(c.steps||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`)).join('');$('cardio').innerHTML=cr?`<div class="acc">${cr}</div>`:'';accBind();
 const since=new Date(Date.now()-120*864e5).toISOString().slice(0,10);
 const [exR,logR]=await Promise.all([
   sb.from('plan_exercises').select('*').eq('plan_id',plan.id).order('position'),
   sb.from('set_logs').select('*').eq('client_id',cid).gte('log_date',since).order('log_date').limit(2000)]);
 exs=exR.data||[];
 if(!exs.length){$('app').innerHTML='<div class="c em">مفيش تمارين متسجّلة على خطتك لسه. أول ما الكوتش يضيفها هتظهر هنا.</div>';return}
 logs=logR.data||[];
 $('dt').value=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);$('dt').onchange=render;
 sec=exs[0]&&exs[0].section;await hydrated;loadAssets();render();saveImgs()})();
})();

;(function(){function boot(){var lb=document.createElement('div');lb.className='exlb';var im=document.createElement('img');im.alt='';var bt=document.createElement('button');bt.type='button';bt.setAttribute('aria-label','إغلاق');bt.innerHTML='&times;';lb.appendChild(im);lb.appendChild(bt);document.body.appendChild(lb);function close(){lb.classList.remove('on');im.removeAttribute('src')}window.EXLB=function(el){if(!el)return false;im.src=el.currentSrc||el.src;im.alt=el.alt||'';lb.classList.add('on');return false};document.addEventListener('click',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&t.classList.contains('exm')){window.EXLB(t);e.preventDefault()}},true);lb.addEventListener('click',function(e){if(e.target===lb||e.target===bt)close()});document.addEventListener('keydown',function(e){if(e.key==='Escape')close()})}if(document.body)boot();else document.addEventListener('DOMContentLoaded',boot)})();
