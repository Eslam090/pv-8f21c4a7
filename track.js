(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today=new Date().toISOString().slice(0,10);document.querySelectorAll('input[type=date]').forEach(i=>i.value=today);
function msg(el,t,ok){el.textContent=t;el.className='m '+(ok?'ok':'er')}
function chart(pts,unit){ // pts: [{d:'YYYY-MM-DD',v:number}] ascending
 if(pts.length<2)return '<div class="m">سجّل مرتين على الأقل عشان يظهر الرسم</div>';
 const W=600,H=220,p=34,t=x=>new Date(x).getTime(),x0=t(pts[0].d),x1=t(pts[pts.length-1].d)||x0+1;
 const vs=pts.map(a=>a.v),mn=Math.min(...vs)-1,mx=Math.max(...vs)+1;
 const X=d=>p+(W-2*p)*((t(d)-x0)/((x1-x0)||1)),Y=v=>H-p-(H-2*p)*((v-mn)/((mx-mn)||1));
 const line=pts.map((a,i)=>(i?'L':'M')+X(a.d).toFixed(1)+' '+Y(a.v).toFixed(1)).join(' ');
 const lp=pts[pts.length-1],dots=`<circle cx="${X(lp.d).toFixed(1)}" cy="${Y(lp.v).toFixed(1)}" r="9" fill="#FF5C53" stroke="#fff" stroke-width="3"/>`;
 return `<svg viewBox="0 0 ${W} ${H}" direction="ltr"><rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#E3E7EE" stroke-width="2"/>
 <text x="6" y="${Y(mx).toFixed(0)}" font-size="12">${mx.toFixed(1)}</text><text x="6" y="${Y(mn).toFixed(0)}" font-size="12">${mn.toFixed(1)}</text>
 <path d="${line}" fill="none" stroke="none"/><path d="${line}" fill="none" stroke="#FF5C53" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>${dots}
 <text x="${p}" y="${H-8}" font-size="12">${esc(pts[0].d)}</text><text x="${W-p}" y="${H-8}" font-size="12" text-anchor="end">${esc(pts[pts.length-1].d)}</text></svg>`}
async function load(){
 const w=(await sb.from('weight_logs').select('*').order('log_date').limit(365)).data||[];
 const k=(await sb.from('workout_logs').select('*').order('log_date',{ascending:false}).limit(100)).data||[];
 if(w.length){const f=+w[0].weight,l=+w[w.length-1].weight,d=(l-f).toFixed(1);$('wk').innerHTML=`<span>أول وزن ${f}</span><span>آخر وزن ${l}</span><span dir="ltr">التغيير ${d>0?'+':''}${d}</span>`}else $('wk').innerHTML='';
 $('wc').innerHTML=chart(w.map(r=>({d:r.log_date,v:+r.weight})));
 const days=new Set(k.map(r=>r.log_date)),vol=k.reduce((s,r)=>s+(r.sets||0)*(r.reps||0)*(+r.load_kg||0),0);
 $('kk').innerHTML=`<span>أيام تمرين ${days.size}</span><span>إجمالي الحجم ${Math.round(vol)} كجم</span>`;
 const perDay={};k.forEach(r=>perDay[r.log_date]=(perDay[r.log_date]||0)+(r.sets||0)*(r.reps||0)*(+r.load_kg||0));
 $('kc').innerHTML=chart(Object.keys(perDay).sort().map(d=>({d,v:perDay[d]})));
 $('kt').innerHTML='<tr><th>التاريخ</th><th>التمرين</th><th>م×ت</th><th>كجم</th><th></th></tr>'+k.slice(0,30).map(r=>`<tr><td>${esc(r.log_date)}</td><td>${esc(r.exercise)}</td><td>${esc(r.sets)}×${esc(r.reps)}</td><td>${esc(r.load_kg)}</td><td><button class="del" data-k="${r.id}" title="حذف">✕</button></td></tr>`).join('')}
async function ins(table,form,m){return async e=>{e.preventDefault();const row={};for(const [k,v] of new FormData(form).entries())if(v!=='')row[k]=['exercise','notes','log_date'].includes(k)?v:Number(v);
 const {error}=await sb.from(table).insert(row);if(error)return msg(m,error.message,0);msg(m,'تم الحفظ ✔',1);form.querySelectorAll('input:not([type=date])').forEach(i=>i.value='');load()}}
document.addEventListener('click',async e=>{const id=e.target.dataset&&e.target.dataset.k;if(!id)return;await sb.from('workout_logs').delete().eq('id',id);load()});
(async()=>{const {data}=await sb.auth.getSession();if(!data.session){$('need').classList.remove('hide');return}
 $('app').classList.remove('hide');$('wf').onsubmit=await ins('weight_logs',$('wf'),$('wm'));$('kf').onsubmit=await ins('workout_logs',$('kf'),$('km'));load();dload()
async function dload(){
 const u=(await sb.auth.getUser()).data.user;if(!u)return null;
 const r=(await sb.from('checkins').select('id,water,steps,calories').eq('user_id',u.id).eq('week_date',today).limit(1)).data||[];
 const c=r[0];
 $('dd').innerHTML=c?`<span>مياه: ${c.water??0} كوبايات</span><span>خطوات: ${c.steps??0}</span><span>سعرات: ${c.calories??0}</span>`:'لسه مسجلتش النهارده';
 return c}
$('df')&&$('df').addEventListener('submit',async e=>{
 e.preventDefault();
 const u=(await sb.auth.getUser()).data.user;if(!u)return;
 const row={};for(const [k,v] of new FormData(e.target).entries())if(v!=='')row[k]=Number(v);
 if(!Object.keys(row).length)return msg($('dm'),'اكتب قيمة واحدة على الأقل',0);
 const cur=await dload();
 let er;
 if(cur){er=(await sb.from('checkins').update(row).eq('id',cur.id)).error}
 else{row.user_id=u.id;row.week_date=today;er=(await sb.from('checkins').insert(row)).error}
 if(er)return msg($('dm'),er.message,0);
 msg($('dm'),'تم الحفظ ✔',1);dload()});
})();
})();
