(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MT=[['weight','الوزن','كجم'],['waist','الخصر','سم'],['abdomen_cm','البطن','سم'],['chest','الصدر','سم'],['shoulder_cm','عرض الكتف','سم'],['arm','الذراع','سم'],['forearm_cm','الساعد','سم'],['thigh','الفخذ','سم'],['calf_cm','السمانة','سم'],['hips','الأرداف','سم'],['body_fat','نسبة الدهون','%'],['skeletal_muscle_kg','العضلات','كجم']],COL=['#FF5C53','#3b82f6'];
let act=['weight','waist'],D=null,goal=null;
function goalOf(g){g=g?String(g):'';if(/نزول|تنشيف|خسار|دهون|رشاقة|تخسيس/.test(g))return 'lose';if(/زياد|عضل|تضخيم|بناء|ضخامة/.test(g))return 'gain';return null}
function good(m,d){if(!goal||d===0)return null;const up=d>0;if(goal==='lose')return (m==='chest'||m==='arm'||m==='thigh')?up:!up;return m==='waist'?!up:up}
function ser(m){const o={};D.ck.forEach(r=>{if(r[m]!=null&&r[m]!=='')o[r.week_date]=+r[m]});if(m==='weight')D.wl.forEach(r=>{if(r.weight!=null)o[r.log_date]=+r.weight});return Object.keys(o).sort().map(d=>({d,v:o[d]}))}
const f1=v=>String(+(+v).toFixed(1));
function draw(){const S={};MT.forEach(([m])=>S[m]=ser(m));
 const ib=(()=>{let d=null;D.ck.forEach(r=>{if((r.body_fat!=null&&r.body_fat!=='')||(r.skeletal_muscle_kg!=null&&r.skeletal_muscle_kg!==''))if(!d||r.week_date>d)d=r.week_date});return d})();
 if(!MT.some(([m])=>S[m].length)){$('main').innerHTML='<div class="em">لسه مفيش قياسات مسجلة. سجّل متابعتك الأسبوعية وهتظهر هنا.</div><a class="up" href="account.html">تحديث البيانات</a>';return}
 const W=640,H=300,pl=30,pr=30,pt=24,pb=34;let lines='',lg='';
 const wk=new Set();act.forEach(m=>S[m].forEach(p=>wk.add(p.d)));const ds=[...wk].sort();
 const X=d=>ds.length<2?W/2:pl+(W-pl-pr)*ds.indexOf(d)/(ds.length-1);
 act.forEach((m,k)=>{const P=S[m].filter(p=>ds.includes(p.d));if(!P.length)return;const vs=P.map(p=>p.v),mn=Math.min(...vs),mx=Math.max(...vs),Y=v=>mx===mn?H/2:H-pb-(H-pt-pb)*((v-mn)/(mx-mn)),c=COL[k];
  const d=P.map((p,i)=>(i?'L':'M')+X(p.d).toFixed(1)+' '+Y(p.v).toFixed(1)).join(' ');
  lines+=`<path d="${d}" fill="none" stroke="none"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>`+(ib&&ds.includes(ib)?(()=>{const p=P.find(q=>q.d===ib);if(!p)return '';const cx=X(p.d),cy=Y(p.v);const tag=k===0?`<text x="${Math.min(Math.max(cx,pl+14),W-pr-14)}" y="${Math.max(cy-16,pt-2)}" font-size="12" font-weight="900" text-anchor="middle" fill="#6B7383">انبدي</text>`:'';return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="10" fill="${c}" stroke="#fff" stroke-width="3"/>${tag}`})():'');
  const all=S[m],a=all[0].v,b=all[all.length-1].v,lab=MT.find(x=>x[0]===m);lg+=`<span><i style="background:${c}"></i>${lab[1]}: <em>${f1(a)} ← ${f1(b)} ${lab[2]}</em></span>`});
 const MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],arD=t=>String(t).replace(/\d/g,c=>'0123456789'[c]);
 const ml=[];{let lm='';ds.forEach(d=>{const k=String(d).slice(0,7);if(k.length>=7&&k!==lm){lm=k;ml.push({d,k})}})}
 const mstep=Math.max(1,Math.ceil(ml.length/7)),estW=t=>t.length*7.8;
 const cand=ml.map((o,i)=>{if(i!==0&&i!==ml.length-1&&i%mstep)return null;const t=MN[+o.k.slice(5)-1]+' '+arD(o.k.slice(0,4)),w=estW(t);let x,anc,l,r;if(i===0){x=pl;anc='end';l=pl;r=pl+w}else if(i===ml.length-1){x=W-pr;anc='start';l=W-pr-w;r=W-pr}else{x=X(o.d);anc='middle';l=x-w/2;r=x+w/2}return {x,anc,l,r,t}}).filter(Boolean);
 const keep=[];cand.forEach((c,ci)=>{const p=keep[keep.length-1];if(!p||c.l>p.r+12){keep.push(c)}else if(ci===cand.length-1){keep[keep.length-1]=c}});
 const xl=keep.map(c=>`<text x="${c.x}" y="${H-8}" font-size="15" font-weight="700" text-anchor="${c.anc}">${c.t}</text>`).join('');
 const ch=`<svg class="ch" viewBox="0 0 ${W} ${H}"><line x1="${pl}" y1="${H-pb}" x2="${W-pr}" y2="${H-pb}" stroke="#C3CAD6" stroke-width="2"/><line x1="${pl}" y1="${pt-8}" x2="${pl}" y2="${H-pb}" stroke="#C3CAD6" stroke-width="2"/>${[.33,.66].map(t=>`<line x1="${pl}" x2="${W-pr}" y1="${(pt+(H-pb-pt)*t).toFixed(0)}" y2="${(pt+(H-pb-pt)*t).toFixed(0)}" stroke="#E3E7EE" stroke-dasharray="6 6"/>`).join('')}${lines}${xl}</svg>`;
 const EST={abdomen_cm:['waist',1.05],shoulder_cm:['chest',1.15],forearm_cm:['arm',0.78],calf_cm:['thigh',0.68]};
 const rb=MT.map(([m,l,u])=>{const s=S[m];if(!s.length){const e=EST[m];if(e&&S[e[0]]&&S[e[0]].length){const ev=+(S[e[0]][S[e[0]].length-1].v*e[1]).toFixed(1);return `<button class="rb" type="button" data-m="${m}" disabled style="opacity:.8"><b>${l}</b><span dir="ltr">~${f1(ev)} <u>${u}</u></span><i class="bl">تقديري</i></button>`}return `<button class="rb" type="button" data-m="${m}" disabled style="opacity:.5"><b>${l}</b><span>-</span></button>`}const a=s[0].v,b=s[s.length-1].v,d=+(b-a).toFixed(1),g=good(m,d);const bl=s.length<2?'<i class="bl">خط الأساس</i>':'';const pm=s.length>1&&d!==0?`<i class="pm ${g===true?'gd':g===false?'bd':''}">${d>0?'+':'−'}</i>`:'';return `<button class="rb${act.includes(m)?' on':''}" type="button" data-m="${m}"><b>${l}</b><span dir="ltr">${f1(b)} <u>${u}</u></span>${bl}${pm}</button>`}).join('');
 $('main').innerHTML=`<div class="dk"><div class="cd"><i class="tp1"></i><i class="tp2"></i>${ch}<div class="lg">${lg}</div><p class="nt">كل خط على مقياسه الخاص. اضغط على قياسين من الدواير عشان تقارنهم. الدايرة الخضرا على الخط بتوضّح تاريخ آخر قياس انبدي.</p></div><div><div class="rg">${rb}</div><a class="up" href="account.html">تحديث البيانات</a></div></div>`;
 document.querySelectorAll('.rb[data-m]:not([disabled])').forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(act.includes(m)){if(act.length>1)act=act.filter(x=>x!==m)}else{act=act.concat(m).slice(-2)}draw()})}

const ar=n=>String(n).replace(/\d/g,d=>'0123456789'[d]);
const iso=d=>d.toISOString().slice(0,10);
function wkKey(d){const t=new Date(d+'T00:00:00Z'),day=(t.getUTCDay()+1)%7;t.setUTCDate(t.getUTCDate()-day);return iso(t)}
function smooth(pts){if(pts.length<3)return pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');let d='M'+pts[0][0].toFixed(1)+' '+pts[0][1].toFixed(1);for(let i=0;i<pts.length-1;i++){const a=pts[i-1]||pts[i],b=pts[i],c=pts[i+1],e=pts[i+2]||c,t=.18;d+=' C'+(b[0]+(c[0]-a[0])*t).toFixed(1)+' '+(b[1]+(c[1]-a[1])*t).toFixed(1)+' '+(c[0]-(e[0]-b[0])*t).toFixed(1)+' '+(c[1]-(e[1]-b[1])*t).toFixed(1)+' '+c[0].toFixed(1)+' '+c[1].toFixed(1)}return d}
function chip(d,m){const g=good(m,d);return `<span class="df ${d===0?'':g===true?'gd':g===false?'bd':''}"><bdi dir="ltr">${d>0?'+':d<0?'−':''}${ar(f1(Math.abs(d)))}</bdi></span>`}
function ppDraw(){const E=D.ex||{},S={};MT.forEach(([m])=>S[m]=ser(m));
 const w=S.weight,wl=w.length?w[w.length-1].v:null,w0=w.length?w[0].v:null,dw=w.length>1?+(wl-w0).toFixed(1):null;
 // weight card
 let spark='';if(w.length>1){const vs=w.map(p=>p.v),mn=Math.min(...vs),mx=Math.max(...vs),W=200,H=60,pts=w.map((p,i)=>[8+(W-16)*i/(w.length-1),mx===mn?H/2:H-8-(H-16)*(p.v-mn)/(mx-mn)]);const d=smooth(pts);spark=`<svg viewBox="0 0 ${W} ${H}" class="spk"><path d="${d} L${pts[pts.length-1][0]} ${H} L${pts[0][0]} ${H}Z" fill="#fff" fill-opacity=".22"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="${pts[pts.length-1][0]}" cy="${pts[pts.length-1][1]}" r="4" fill="#fff"/></svg>`}
 const wc=`<section class="c wcr"><span>الوزن الحالي</span><b>${wl==null?'—':ar(f1(wl))+' كجم'}</b>${spark}${dw==null?`<em class="chp">${wl==null?'لسه مفيش وزن مسجّل':'أول قياس'}</em>`:`<em class="chp"><bdi dir="ltr">${dw>0?'+':dw<0?'−':''}${ar(f1(Math.abs(dw)))}</bdi> كجم منذ البداية</em>`}</section>`;
 // consistency
 const now=new Date(Date.now()+2*36e5),ms=iso(now).slice(0,8)+'01',dn=now.getUTCDate();
 const days=new Set();(E.sl||[]).filter(l=>l.done&&l.log_date>=ms).forEach(l=>days.add(l.log_date));(E.dl||[]).filter(l=>l.done&&l.log_date>=ms).forEach(l=>days.add(l.log_date));
 const cons=E.ok?Math.min(100,Math.round(days.size/dn*100)):null,C=2*Math.PI*30;
 const ring=cons==null?'<div class="em2">—</div>':`<div class="rn"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="30" fill="none" stroke="#E9EDF3" stroke-width="9"/><circle cx="40" cy="40" r="30" fill="none" stroke="#ff5a1f" stroke-width="9" stroke-linecap="round" transform="rotate(-90 40 40)" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-cons/100)).toFixed(1)}"/></svg><b>${ar(cons)}٪</b></div>`;
 const c1=`<div class="qi"><h3>معدل الالتزام</h3>${ring}<small>أيام سجّلت فيها تمرين أو وجبة هذا الشهر: ${cons==null?'—':ar(days.size)+' من '+ar(dn)}</small></div>`;
 // body
 const bf=S.body_fat,mu=S.skeletal_muscle_kg,ln=(l,s,u,m)=>s.length?`<div class="bl2"><span>${l}: <bdi dir="ltr">${ar(f1(s[s.length-1].v))}${u}</bdi></span>${s.length>1?chip(+(s[s.length-1].v-s[0].v).toFixed(1),m):'<i class="bs">خط الأساس</i>'}</div>`:'';
 const c2=`<div class="qi"><h3>قياسات الجسم</h3>${bf.length||mu.length?ln('الدهون',bf,'٪','body_fat')+ln('العضلات',mu,' كجم','skeletal_muscle_kg'):'<div class="em2">لسه مفيش قياس InBody أو دهون مسجّل.</div>'}</div>`;
 // weight change vs goal
 const gT=E.goal;
 const c3=`<div class="qi"><h3>تطور الوزن</h3>${dw==null?'<div class="em2">محتاج قياسين وزن على الأقل.</div>':`<b class="big"><bdi dir="ltr">${dw>0?'+':dw<0?'−':''}${ar(f1(Math.abs(dw)))}</bdi> كجم</b><small>منذ أول قياس</small>`}${gT!=null&&wl!=null?`<div class="gl">الهدف: <bdi dir="ltr">${ar(f1(gT))}</bdi> كجم · باقي <bdi dir="ltr">${ar(f1(Math.abs(wl-gT)))}</bdi> كجم</div>`:'<div class="gl mut">الكوتش لسه ما حدّدش وزن هدف.</div>'}</div>`;
 const qi=`<section class="c qis"><h2>المؤشرات السريعة</h2><div class="qg">${c1}${c2}${c3}</div></section>`;
 // photos
 const ph=E.ph||[];let pc;
 if(ph.length>=2){pc=`<section class="c phc"><h2>معرض صور التحوّل (قبل وبعد)</h2><div class="ba" id="ba" dir="ltr"><img src="${ph[0].u}" alt="البداية"><div class="af" id="baf"><img src="${ph[1].u}" alt="الأسبوع الحالي"></div><div class="hd" id="bah"><i>⇄</i></div><span class="lb l">البداية</span><span class="lb r">الأحدث</span><input type="range" min="0" max="100" value="50" id="bar" aria-label="مقارنة الصور قبل وبعد"></div><p class="nt">صورك إنت بس وبتظهرلك إنت. من متابعة <bdi dir="ltr">${ar(ph[0].d)}</bdi> لمتابعة <bdi dir="ltr">${ar(ph[1].d)}</bdi>.</p></section>`}
 else pc=`<section class="c phc"><h2>معرض صور التحوّل (قبل وبعد)</h2><div class="em">${ph.length===1?'عندك صورة واحدة بس. ارفع صور في متابعة تانية وهتتقارن هنا.':'لسه مفيش صور جسم مرفوعة. ارفع صور قدام في المتابعة هتظهر هنا.'}</div></section>`;
 // volume chart
 const vol={},st={};(E.sl||[]).filter(l=>l.done).forEach(l=>{const k=wkKey(l.log_date);vol[k]=(vol[k]||0)+(+l.weight||0)*(+l.reps||0);const n=E.nm&&E.nm[l.exercise_id]||'';if(/سكوات|squat|بنش|bench/i.test(n)&&l.weight!=null){const x=st[k]=st[k]||{};x[n]=Math.max(x[n]||0,+l.weight)}});
 const wks=Object.keys(vol).sort(),stw=wks.map(k=>st[k]?Math.max(...Object.values(st[k])):null);
 let vc;if(wks.length<2)vc=`<section class="c vcc"><h2>تطور الحجم التدريبي والقوة</h2><div class="em">محتاج تمرين متسجّل في أسبوعين على الأقل عشان يظهر الرسم.</div></section>`;
 else{const W=420,H=190,pl=12,pt=14,pb=28,X=i=>pl+(W-2*pl)*i/(wks.length-1);const ln2=(vals,c)=>{const v=vals.filter(x=>x!=null);if(v.length<2)return '';const mn=Math.min(...v),mx=Math.max(...v),Y=x=>mx===mn?(H-pb+pt)/2:H-pb-(H-pb-pt)*((x-mn)/(mx-mn));const pts=vals.map((x,i)=>x==null?null:[X(i),Y(x)]).filter(Boolean);return `<path d="${smooth(pts)}" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`+`<circle cx="${pts[pts.length-1][0].toFixed(1)}" cy="${pts[pts.length-1][1].toFixed(1)}" r="4.5" fill="${c}" stroke="#fff" stroke-width="2"/>`};
  const hasSt=stw.filter(x=>x!=null).length>1;
  vc=`<section class="c vcc"><h2>تطور الحجم التدريبي والقوة</h2><div class="lg2"><span><i style="background:#FF5C53"></i>الحجم التدريبي الأسبوعي</span>${hasSt?'<span><i style="background:#3b82f6"></i>القوة (سكوات / بنش)</span>':''}</div><svg viewBox="0 0 ${W} ${H}" class="vch"><line x1="${pl}" y1="${H-pb}" x2="${W-pl}" y2="${H-pb}" stroke="#E3E7EE" stroke-width="2"/>${ln2(wks.map(k=>vol[k]),'#FF5C53')}${hasSt?ln2(stw,'#3b82f6'):''}<text x="${pl}" y="${H-8}" font-size="12" fill="#6B7383" direction="ltr">${ar(wks[0])}</text><text x="${W-pl}" y="${H-8}" font-size="12" text-anchor="end" fill="#6B7383" direction="ltr">${ar(wks[wks.length-1])}</text></svg><p class="nt">كل خط على مقياسه الخاص. الحجم = الوزن × العدّات للمجموعات اللي علّمتها تمت${hasSt?'. القوة = أعلى وزن أسبوعي في السكوات والبنش':'. مفيش سكوات أو بنش متسجّل كفاية للقوة'}.</p></section>`}
 // table
 const rows=MT.map(([m,l,u])=>{const s=S[m];if(!s.length)return '';const a=s[0].v,b=s[s.length-1].v;return `<tr><td>${l}</td><td><bdi dir="ltr">${ar(f1(a))}</bdi> ${u}</td><td><bdi dir="ltr">${ar(f1(b))}</bdi> ${u}</td><td>${s.length>1?chip(+(b-a).toFixed(1),m):'<i class="bs">خط الأساس</i>'}</td></tr>`}).join('');
 const tb=`<section class="c tbc"><h2>تغييرات مقاسات الجسم</h2>${rows?`<table class="mtb"><thead><tr><th>المنطقة</th><th>البداية</th><th>الحالي</th><th>الفرق</th></tr></thead><tbody>${rows}</tbody></table>`:'<div class="em">لسه مفيش قياسات مسجلة.</div>'}</section>`;
 $('pp').innerHTML=`<div class="ppg"><div class="r1">${wc}${qi}</div><div class="r2"><div class="pcol a">${tb}</div><div class="pcol b">${vc}${pc}</div></div></div>`;
 const bar=$('bar');if(bar){const f=()=>{$('baf').style.clipPath='inset(0 0 0 '+bar.value+'%)';$('bah').style.left=bar.value+'%'};bar.oninput=f;f()}}
(async function(){const u0=(await sb.auth.getUser()).data.user;if(!u0){location.replace('account.html');return}const cq=new URLSearchParams(location.search).get('client'),u=cq&&cq!==u0.id?Object.assign({},u0,{id:cq,email:''}):u0;
 const ck=await sb.from('checkins').select('*').eq('user_id',u.id).order('week_date',{ascending:true}).limit(200),wl=await sb.from('weight_logs').select('log_date,weight').eq('user_id',u.id).limit(500);
 let a=null;try{a=(await sb.from('assessments').select('goal').eq('user_id',u.id).maybeSingle()).data}catch(e){}goal=goalOf(a&&a.goal);
 try{const p=(await sb.from('profiles').select('full_name').eq('id',u.id).single()).data||{};const n=p.full_name||u.email||'';$('nm').textContent=n;$('ini').textContent=(n.trim().charAt(0)||'؟').toUpperCase()}catch(e){}
 D={ck:ck.data||[],wl:wl.data||[]};D.ex={};
 try{const since=iso(new Date(Date.now()-120*864e5)),ms=iso(new Date()).slice(0,8)+'01';
  const sl=(await sb.from('set_logs').select('exercise_id,log_date,done,weight,reps').eq('client_id',u.id).gte('log_date',since).limit(5000)).data||[],dl=(await sb.from('diet_logs').select('log_date,done').eq('client_id',u.id).gte('log_date',ms).limit(500)).data||[];
  D.ex.sl=sl;D.ex.dl=dl;D.ex.ok=true;
  const ids=[...new Set(sl.map(l=>l.exercise_id))];if(ids.length){const ee=(await sb.from('plan_exercises').select('id,name').in('id',ids)).data||[];D.ex.nm={};ee.forEach(e=>D.ex.nm[e.id]=e.name)}}catch(e){}
 try{const g=(await sb.from('coach_targets').select('target').eq('client_id',u.id).eq('metric','weight').limit(1)).data||[];if(g.length&&g[0].target!=null&&g[0].target!=='')D.ex.goal=+g[0].target}catch(e){}
 try{const withP=D.ck.filter(r=>r.photos&&r.photos.length),fr=r=>r.photos.find(x=>x.split('/').pop().indexOf('front')===0),us=[];
  const pick=withP.length>1?[withP[0],withP[withP.length-1]]:withP.slice(0,1);
  for(const r of pick){const p=fr(r);if(!p)continue;const x=await sb.storage.from('checkin-photos').createSignedUrl(p,600);if(x.data&&x.data.signedUrl)us.push({u:x.data.signedUrl,d:r.week_date})}
  D.ex.ph=us}catch(e){D.ex.ph=[]}
 draw();ppDraw()})();
})();
