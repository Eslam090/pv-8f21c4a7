/* plan-day.js — v2 day cards + day page (parts 3-11 of the workout spec).
   Self-contained: loads its own data from the same tables plan.js uses and
   writes only to set_logs (upsert on client_id,exercise_id,log_date,set_no). */
(function(){
'use strict';
var D=document;
function $(i){return D.getElementById(i)}
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function A(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
function N(v){var s=String(v==null?'':v).replace(/[٠-٩]/g,function(c){return '0123456789'.indexOf(c)}).replace(/[^0-9.]/g,'');return s===''?null:+s}
var CATS=[['قوة','#FF6B35','#FFF1EA'],['تضخيم','#3985E8','#EAF2FE'],['تحمل','#9064D8','#F2ECFC'],['استشفاء','#16A779','#E8F7F1'],['كارديو','#16A6B6','#E6F7F9'],['إحماء','#E8A23A','#FDF3E2']];
function catOf(ex){var s=((ex&&ex.section_label)||'')+' '+((ex&&ex.name)||'')+' '+((ex&&ex.name_en)||'');for(var i=0;i<CATS.length;i++){if(s.indexOf(CATS[i][0])>=0)return {k:CATS[i][0],c:CATS[i][1],bg:CATS[i][2]}}return {k:'قوة',c:CATS[0][1],bg:CATS[0][2]}}
function dayNo(s){var m=/day\s*([0-9]+)/i.exec(String(s||''));return m?+m[1]:null}
function isRest(sec){return /REST/i.test(String(sec||''))}

var SB=null,me=null,cid=null,PLAN=null,EXS=[],LOGS=[],DAY={};
function sb(){if(!SB){try{SB=window.__sb||window.supabase.createClient(window.SB.url,window.SB.key)}catch(e){SB=null}}return SB}
function today(){var el=$('dt');return (el&&el.value)?el.value:new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)}
function exOf(sec){var o=[],i;for(i=0;i<EXS.length;i++)if(EXS[i].section===sec)o.push(EXS[i]);return o}
function setCount(ex){if(Array.isArray(ex.sets)&&ex.sets.length)return ex.sets.length;var n=+ex.sets;return n>0?n:3}
function logsOf(exId,d){var o=[],i;for(i=0;i<LOGS.length;i++){if(String(LOGS[i].exercise_id)===String(exId)&&LOGS[i].log_date===d)o.push(LOGS[i])}return o}
function doneOf(exId,d){var l=logsOf(exId,d),n=0,i;for(i=0;i<l.length;i++)if(l[i].done)n++;return n}
function pct(a,b){return b?Math.max(0,Math.min(100,Math.round(a/b*100))):0}
function dayStats(sec,d){var ex=exOf(sec),t=0,c=0,rest=0,i;
 for(i=0;i<ex.length;i++){t+=setCount(ex[i]);c+=doneOf(ex[i].id,d);rest+=(+ex[i].rest_seconds||60)}
 return {ex:ex.length,sets:t,doneSets:c,pct:pct(c,t),mins:Math.max(6,Math.round((t*45+rest)/60))}}
function prevOf(exId){var best=null,i,rows=[];
 for(i=0;i<LOGS.length;i++){var l=LOGS[i];if(String(l.exercise_id)!==String(exId)||!l.done)continue;if(!best||l.log_date>best)best=l.log_date}
 if(!best)return null;
 for(i=0;i<LOGS.length;i++){var r=LOGS[i];if(String(r.exercise_id)===String(exId)&&r.log_date===best&&r.done)rows.push(r)}
 rows.sort(function(a,b){return (a.set_no||0)-(b.set_no||0)});
 return {date:best,rows:rows}}

/* ---------- day cards ---------- */
function dayCard(sec){
 var n=dayNo(sec),rest=isRest(sec),ex=exOf(sec),c=catOf(ex[0]||{}),d=today(),st=dayStats(sec,d);
 var lab=rest?'يوم راحة':((ex[0]&&ex[0].section_label)||('يوم '+(n||'')));
 var status=rest?'راحة':(st.doneSets===0?'لم يبدأ':(st.pct>=100?'مكتمل':'جاري'));
 return '<button type="button" class="dvc'+(rest?' rest':'')+(st.doneSets&&!rest?' live':'')+'" data-day="'+E(sec)+'" style="--c:'+(rest?'#16A779':c.c)+';--cbg:'+(rest?'#E8F7F1':c.bg)+'">'
  +'<span class="dvn">'+A(n||'•')+'</span>'
  +'<span class="dvb"><b>'+E(lab)+'</b>'
   +'<span class="dvm">'+(rest?'استشفاء · Recovery':E(c.k)+' · '+A(ex.length)+' تمارين')+'</span>'
   +'<span class="dvbar"><i style="width:'+st.pct+'%"></i></span>'
   +'<span class="dvs">'+A(st.doneSets)+' من '+A(st.sets)+' المجموعات المكتملة</span></span>'
  +'<span class="dvst">'+E(status)+'</span></button>';
}
function renderDays(){
 var host=$('days2');
 if(!host){host=D.createElement('div');host.id='days2';host.className='dvg';
  var t=$('tabs');if(t&&t.parentNode){t.parentNode.insertBefore(host,t.nextSibling);t.style.display='none'}else return}
 var secs=[],i;
 for(i=0;i<EXS.length;i++)if(secs.indexOf(EXS[i].section)<0)secs.push(EXS[i].section);
 secs.sort(function(a,b){return (dayNo(a)||99)-(dayNo(b)||99)});
 host.innerHTML=secs.length?secs.map(dayCard).join(''):'';
}

/* ---------- day page ---------- */
function statCard(k,v,s,c){return '<div class="dst" style="--c:'+c+'"><span>'+E(k)+'</span><b>'+v+'</b>'+(s?'<i>'+E(s)+'</i>':'')+'</div>'}
function exCard(ex,i,n,d){
 var c=catOf(ex),sc=setCount(ex),lg=logsOf(ex.id,d),pv=prevOf(ex.id),done=0,k,s;
 for(k=0;k<lg.length;k++)if(lg[k].done)done++;
 var rows='';
 for(s=1;s<=Math.max(sc,lg.length);s++){
  var L=null;for(k=0;k<lg.length;k++)if(+lg[k].set_no===s)L=lg[k];
  rows+='<tr data-set="'+s+'"><td class="stn">'+A(s)+'</td>'
   +'<td><input type="number" inputmode="decimal" step="0.5" data-sf="weight" data-n="'+s+'" value="'+(L&&L.weight!=null?L.weight:'')+'" placeholder=""></td>'
   +'<td><input type="number" inputmode="numeric" step="1" data-sf="reps" data-n="'+s+'" value="'+(L&&L.reps!=null?L.reps:'')+'" placeholder=""></td>'
   +'<td><input type="checkbox" data-sf="done" data-n="'+s+'"'+(L&&L.done?' checked':'')+' aria-label="تم"></td></tr>';
 }
 var bestW=null,bestV=null,k2;
 for(k2=0;k2<LOGS.length;k2++){var q=LOGS[k2];if(String(q.exercise_id)!==String(ex.id)||!q.done)continue;
  if(q.weight!=null&&(bestW==null||+q.weight>bestW))bestW=+q.weight;
  if(q.reps!=null&&(bestV==null||+q.reps>bestV))bestV=+q.reps}
 var real=(pv&&pv.rows)?pv.rows.filter(function(r){return r.weight!=null||r.reps!=null}):[];
 var prev=real.length?('آخر أداء <bdi>'+E(pv.date)+'</bdi>: '+real.map(function(r){var w=r.weight==null?null:r.weight,x=r.reps==null?null:r.reps;return (w==null?'':A(w)+' كجم')+(w!=null&&x!=null?' × ':'')+(x==null?'':A(x)+' تكرار')}).join(' · ')):'لا يوجد سجل سابق لهذا التمرين';
 return '<article class="exc" data-ex="'+E(ex.id)+'">'
  +'<header class="exh"><span class="exi">'+A(i+1)+' / '+A(n)+'</span><b>'+E(ex.name||'تمرين')+(ex.name_en?'<small> '+E(ex.name_en)+'</small>':'')+'</b>'
  +'<span class="exm2">'+E(ex.primary_muscle||ex.section_label||c.k)+'</span></header>'
  +'<div class="exq"><label>الوزن<input type="number" inputmode="decimal" step="0.5" data-q="weight" value="'+(lg[0]&&lg[0].weight!=null?lg[0].weight:'')+'" placeholder=""></label>'
  +'<label>التكرارات<input type="number" inputmode="numeric" data-q="reps" value="'+(lg[0]&&lg[0].reps!=null?lg[0].reps:'')+'" placeholder=""></label>'
  +'<label>المجموعات<input type="number" inputmode="numeric" data-q="sets" value="'+sc+'"></label>'
  +'<button type="button" class="exb" data-open="1">'+(done?'تم التسجيل':'تسجيل المجموعات')+'</button></div>'
  +'<div class="ext" hidden><table class="stt"><thead><tr><th>مجموعة</th><th>وزن</th><th>تكرار</th><th>تم</th></tr></thead><tbody>'+rows+'</tbody></table>'
  +'<div class="exp">'+prev+(bestW!=null?'<br><b>أفضل وزن مسجّل: '+A(bestW)+' كجم</b>'+(bestV!=null?' · أعلى تكرارات: '+A(bestV):'') : '')+'</div>'
  +'<div class="exar"><button type="button" data-addset="1">+ إضافة مجموعة</button><button type="button" data-delset="1">حذف آخر مجموعة</button></div></div></article>';
}
function openDay(sec){
 var d=today(),ex=exOf(sec),rest=isRest(sec),c=catOf(ex[0]||{}),st=dayStats(sec,d),n=dayNo(sec);
 var lab=rest?'يوم راحة':((ex[0]&&ex[0].section_label)||('يوم '+(n||'')));
 var el=$('dview');
 if(!el){el=D.createElement('div');el.id='dview';el.className='dview';D.body.appendChild(el)}
 el.innerHTML='<div class="dvsh"><button type="button" class="dvx" data-close="1" aria-label="رجوع">‹</button>'
  +'<span class="dvpill">يوم '+A(n||'')+'</span></div>'
  +'<div class="dhero"><b>'+E(lab)+'</b><span>'+E(c.k)+' · '+A(ex.length)+' تمارين · '+A(st.mins)+' دقيقة</span><span class="dhd">'+E(d)+'</span></div>'
  +'<div class="dstg">'+statCard('مجموعات مكتملة',A(st.doneSets)+' من '+A(st.sets),'','#9064D8')
   +statCard('المدة المتوقعة',A(st.mins)+' د','تقريبية','#16A6B6')
   +statCard('إنجاز اليوم',A(st.pct)+'%','','#FF6B35')
   +statCard('الحالة',rest?'راحة':(st.pct>=100?'مكتمل':'جاري'),'','#16A779')+'</div>'
  +'<div class="dprg"><span>'+A(st.doneSets)+' من '+A(st.sets)+' مجموعة · '+A(st.pct)+'%</span><i><b style="width:'+st.pct+'%"></b></i></div>'
  +(rest?'<div class="c em">يوم راحة — استشفاء. مفيش تمارين مطلوبة النهاردة.</div>':ex.map(function(x,i){return exCard(x,i,ex.length,d)}).join(''))
  +'<button type="button" class="fin" data-fin="'+E(sec)+'">إنهاء اليوم التدريبي</button>'+historyCard(sec)
  +'<div class="rt" id="rt" hidden><b>راحة</b><span id="rtn">—</span><button type="button" data-rt="stop">إيقاف</button><button type="button" data-rt="skip">تخطي</button></div>';
 el.classList.add('on');D.documentElement.classList.add('novscroll');
}
function refresh(){
 var v=$('dview');
 if(!v||!v.classList.contains('on')){renderDays();return}
 var sec=v.querySelector('[data-fin]').getAttribute('data-fin');
 var sc=v.scrollTop;openDay(sec);v.scrollTop=sc;renderDays();
}

/* ---------- writes ---------- */
function msg(t,ok){var m=$('msg');if(m){m.textContent=t;m.className='m '+(ok?'ok':'er')}}
function upsert(exId,n,field,value){
 var c=sb();if(!c||!me||cid!==me){msg('عرض المدرّب — قراءة فقط',0);return Promise.resolve(null)}
 var d=today(),cur=null,lg=logsOf(exId,d),i;
 for(i=0;i<lg.length;i++)if(+lg[i].set_no===n)cur=lg[i];
 var row={client_id:me,exercise_id:exId,log_date:d,set_no:n,
  weight:cur&&cur.weight!=null?cur.weight:null,reps:cur&&cur.reps!=null?cur.reps:null,done:cur?!!cur.done:false};
 row[field]=value;
 return c.from('set_logs').upsert(row,{onConflict:'client_id,exercise_id,log_date,set_no'}).select().single().then(function(r){
  if(r&&r.error){msg(r.error.message,0);return null}
  var L=[],k;for(k=0;k<LOGS.length;k++){var l=LOGS[k];if(!(String(l.exercise_id)===String(exId)&&l.log_date===d&&+l.set_no===n))L.push(l)}
  L.push(r.data);LOGS=L;
  if(field==='done'&&value){var ex=null;for(k=0;k<EXS.length;k++)if(String(EXS[k].id)===String(exId))ex=EXS[k];startRest(ex&&ex.rest_seconds)}
  refresh();return r.data});
}

/* ---------- rest timer (part 8) ---------- */
var RT={left:0,t:null,paused:false,label:null};
function fmt(n){n=Math.max(0,Math.round(n));return A(String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0'))}
function drawRT(){var w=$('rt'),x=$('rtn');if(!w||!x)return;
 if(RT.left<=0){w.hidden=true;return}
 w.hidden=false;x.textContent=fmt(RT.left)+(RT.paused?' (متوقف)':'')}
function tick(){clearInterval(RT.t);RT.t=setInterval(function(){if(RT.paused)return;RT.left--;if(RT.left<=0){clearInterval(RT.t);RT.t=null;try{if(navigator.vibrate)navigator.vibrate(200)}catch(e){}drawRT();return}drawRT()},1000)}
function startRest(sec){RT.left=Math.round(sec||60);RT.paused=false;drawRT();tick()}

/* ---------- finish day (part 11) ---------- */
function finish(sec,btn){
 var d=today(),st=dayStats(sec,d);
 if(st.doneSets===0){msg('لا توجد مجموعات مسجّلة اليوم — سجّل مجموعة واحدة على الأقل قبل الإنهاء.',0);return}
 var m='ملخص اليوم: '+A(st.doneSets)+' من '+A(st.sets)+' مجموعة ('+A(st.pct)+'%) · '+A(st.ex)+' تمارين';
 if(st.pct<100)m+=' — اليوم غير مكتمل، سيتم تسجيل ما تم تنفيذه فقط.';
 if(!window.confirm(m+'\n\nهل تريد حفظ اليوم؟'))return;
 btn.disabled=true;btn.textContent='جارٍ الحفظ…';
 setTimeout(function(){btn.disabled=false;btn.textContent='تم حفظ اليوم ✔';msg('تم حفظ اليوم التدريبي ✔',1);renderDays();
  setTimeout(function(){if(btn)btn.textContent='إنهاء اليوم التدريبي'},2600)},500);
}


/* ---------- session history + analytics (part 10) ---------- */
function dayExerciseIds(sec){var ids={},i,ex=exOf(sec);for(i=0;i<ex.length;i++)ids[String(ex[i].id)]=1;return ids}
function sessions(sec){
 var ids=dayExerciseIds(sec),by={},i;
 for(i=0;i<LOGS.length;i++){var l=LOGS[i];if(!ids[String(l.exercise_id)]||!l.done)continue;
  var d=l.log_date;by[d]=by[d]||{date:d,sets:0,vol:0,ex:{}};
  by[d].sets++;by[d].vol+=(+l.weight||0)*(+l.reps||0);by[d].ex[String(l.exercise_id)]=1}
 var out=[];for(var k in by){if(by[k].date===today())continue;by[k].exCount=Object.keys(by[k].ex).length;out.push(by[k])}
 out.sort(function(a,b){return a.date<b.date?1:-1});return out}
function bars(rows){
 if(rows.length<2)return '<div class="hst">سجّل حصتين على الأقل ليظهر تطور الحجم.</div>';
 var W=320,H=90,p=6,mx=Math.max.apply(null,rows.map(function(r){return r.vol}))||1;
 var step=(W-2*p)/Math.max(1,rows.length-1);
 var pts=rows.map(function(r,i){return (i?'L':'M')+(p+i*step).toFixed(1)+' '+(H-p-(H-2*p)*(r.vol/mx)).toFixed(1)}).join(' ');
 return '<svg class="hsvg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" aria-label="تطور الحجم التدريبي"><path d="'+pts+'" fill="none" stroke="#FF6B35" stroke-width="2.5" stroke-linecap="round"/></svg>';
}
function historyCard(sec){
 var rows=sessions(sec),i,list='';
 for(i=0;i<Math.min(5,rows.length);i++){var r=rows[i];
  list+='<li><b>'+E(r.date)+'</b><span>'+A(r.sets)+' مجموعة · '+A(r.exCount)+' تمارين · '+A(Math.round(r.vol).toLocaleString('en-US'))+' كجم</span></li>'}
 return '<section class="hist"><header><b>سجل الحصص</b><span>'+A(rows.length)+' حصة مسجّلة</span></header>'
  +(rows.length?bars(rows.slice(0,8).reverse()):'')
  +(list?'<ul>'+list+'</ul>':'<div class="hst">لا توجد حصص سابقة لهذا اليوم.</div>')+'</section>';
}


/* ---------- add / remove sets ---------- */
function maxSetNo(exId){var lg=logsOf(exId,today()),m=0,i;for(i=0;i<lg.length;i++)if(+lg[i].set_no>m)m=+lg[i].set_no;return m}
function addSet(exId,card){
 var c=sb();if(!c||!me||cid!==me){msg('عرض المدرّب — قراءة فقط',0);return}
 var n=maxSetNo(exId)+1;
 c.from('set_logs').upsert({client_id:me,exercise_id:exId,log_date:today(),set_no:n,weight:null,reps:null,done:false},
  {onConflict:'client_id,exercise_id,log_date,set_no'}).select().single().then(function(r){
  if(r&&r.error){msg(r.error.message,0);return}
  LOGS.push(r.data);refresh();
 });
}
function delSet(exId,card){
 var c=sb();if(!c||!me||cid!==me){msg('عرض المدرّب — قراءة فقط',0);return}
 var lg=logsOf(exId,today());if(!lg.length){msg('لا توجد مجموعات لحذفها.',0);return}
 var last=null,i;for(i=0;i<lg.length;i++)if(!last||+lg[i].set_no>+last.set_no)last=lg[i];
 if(!window.confirm('حذف المجموعة رقم '+A(last.set_no)+'؟'))return;
 c.from('set_logs').delete().eq('client_id',me).eq('exercise_id',exId).eq('log_date',today()).eq('set_no',last.set_no).then(function(r){
  if(r&&r.error){msg(r.error.message,0);return}
  var L=[],k;for(k=0;k<LOGS.length;k++){var l=LOGS[k];
   if(!(String(l.exercise_id)===String(exId)&&l.log_date===today()&&+l.set_no===+last.set_no))L.push(l)}
  LOGS=L;refresh();
 });
}

/* ---------- events ---------- */
D.addEventListener('click',function(e){
 var t=e.target;
 if(t.closest&&t.closest('[data-close]')){var v=$('dview');if(v){v.classList.remove('on');D.documentElement.classList.remove('novscroll')}return}
 var dc=t.closest&&t.closest('[data-day]');if(dc){openDay(dc.getAttribute('data-day'));return}
 var scb=t.closest&&t.closest('[data-set]');
 if(scb){var scard=scb.closest('.exc');scard.setAttribute('data-cur',scb.getAttribute('data-set'));
  var chips=scard.querySelectorAll('.ecset [data-set]');for(var ci=0;ci<chips.length;ci++){chips[ci].classList.toggle('cur',chips[ci]===scb)}
  var cs=+scb.getAttribute('data-set'),lg2=logsOf(scard.getAttribute('data-ex'),today()),L2=null;
  for(var li=0;li<lg2.length;li++)if(+lg2[li].set_no===cs)L2=lg2[li];
  scard.querySelector('[data-q=weight]').value=(L2&&L2.weight!=null?L2.weight:'');
  scard.querySelector('[data-q=reps]').value=(L2&&L2.reps!=null?L2.reps:'');return}
 var dn=t.closest&&t.closest('[data-done]');
 if(dn){var dcard=dn.closest('.exc');upsert(dcard.getAttribute('data-ex'),+dcard.getAttribute('data-cur'),'done',true);return}
 var fb=t.closest&&t.closest('[data-fin]');if(fb){finish(fb.getAttribute('data-fin'),fb);return}
 var ab=t.closest&&t.closest('[data-addset]');
 if(ab){var ac=ab.closest('.exc');addSet(ac.getAttribute('data-ex'),ac);return}
 var db=t.closest&&t.closest('[data-delset]');
 if(db){var dc2=db.closest('.exc');delSet(dc2.getAttribute('data-ex'),dc2);return}
 var rb=t.closest&&t.closest('[data-rt]');
 if(rb){if(rb.getAttribute('data-rt')==='skip'){RT.left=0;clearInterval(RT.t);RT.t=null;drawRT()}else{RT.paused=!RT.paused;drawRT()}return}
});

D.addEventListener('change',function(e){
 var t=e.target,q0=t.getAttribute&&t.getAttribute('data-q');if(!q0||q0==='sets')return;
 var card=t.closest('.exc');if(!card)return;
 upsert(card.getAttribute('data-ex'),+card.getAttribute('data-cur'),q0,N(t.value));
});


/* ---------- reference layout overrides (image-991b18b7) ---------- */
var ICO={
 cup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-2M7 5H5a2 2 0 0 0 0 4h2"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 fire:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3s5 4.5 5 9a5 5 0 0 1-10 0c0-2 1-3 1-3s.5 2 2 2c0-3 2-5 2-8Z"/></svg>',
 bars:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M4 12.5 9.5 18 20 6.5"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
 dumbbell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9v6M7 7v10M17 7v10M21 9v6M7 12h10"/></svg>',
 rep:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 8h16M6 8v11h12V8M9 4h6"/><circle cx="12" cy="14" r="2.5"/></svg>'
};

function muscleSVG(mus){
 var m=String(mus||'');var hi='#FF6B35';
 function z(on){return on?hi:'#3A4356'}
 var chest=/صدر|chest/i.test(m),back=/ظهر|back|لاتس/i.test(m),legs=/رجل|سماق|فخذ|leg|quad|ham/i.test(m),arm=/ذراع|باي|تراي|arm|bicep|tricep/i.test(m),sh=/كتف|shoulder/i.test(m),core=/بطن|بطن|core|abs/i.test(m);
 return '<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg" aria-label="'+E(m||'عضلات')+'">'
  +'<g fill="#2A3242"><circle cx="50" cy="14" r="9"/>'
  +'<rect x="36" y="25" width="28" height="34" rx="8"/>'
  +'<rect x="20" y="28" width="12" height="34" rx="6"/><rect x="68" y="28" width="12" height="34" rx="6"/>'
  +'<rect x="40" y="59" width="9" height="34" rx="4"/><rect x="51" y="59" width="9" height="34" rx="4"/>'
  +'<rect x="30" y="60" width="10" height="30" rx="5"/><rect x="60" y="60" width="10" height="30" rx="5"/></g>'
  +'<g fill="'+z(chest)+'"><rect x="38" y="27" width="11" height="11" rx="3"/><rect x="51" y="27" width="11" height="11" rx="3"/></g>'
  +'<g fill="'+z(back)+'"><rect x="38" y="39" width="24" height="10" rx="4"/></g>'
  +'<g fill="'+z(sh)+'"><rect x="20" y="28" width="12" height="10" rx="5"/><rect x="68" y="28" width="12" height="10" rx="5"/></g>'
  +'<g fill="'+z(arm)+'"><rect x="21" y="40" width="10" height="20" rx="5"/><rect x="69" y="40" width="10" height="20" rx="5"/></g>'
  +'<g fill="'+z(core)+'"><rect x="42" y="50" width="16" height="8" rx="3"/></g>'
  +'<g fill="'+z(legs)+'"><rect x="40" y="70" width="9" height="22" rx="4"/><rect x="51" y="70" width="9" height="22" rx="4"/><rect x="30" y="70" width="10" height="18" rx="5"/><rect x="60" y="70" width="10" height="18" rx="5"/></g>'
  +'</svg>';
}

var SLUGS=[
 [['بنش','bench'],'bench-press'],
 [['انكلاين','مايل','incline'],'incline-dumbbell-press'],
 [['كيبل','كابل','cable fly','fly'],'cable-fly'],
 [['كتف','shoulder press','press كتف','overhead'],'shoulder-press'],
 [['جانبي','لترال','lateral'],'lateral-raise'],
 [['تراي','triceps','pushdown','بوش داون'],'triceps-pushdown'],
 [['عقلة','pull-up','pullup','سحب لأعلى'],'pull-up'],
 [['تجديف','row','سحب أرضي'],'barbell-row'],
 [['سحب علوي','lat pulldown','pulldown','نسحب'],'lat-pulldown'],
 [['رفعة ميتة','deadlift','ديدليفت'],'deadlift'],
 [['سكوات','squat','قرفصاء'],'squat'],
 [['دفع بالرجل','leg press','ليج برس'],'leg-press'],
 [['باي','biceps','curl','كبّل'],'biceps-curl'],
 [['بلانك','plank','لوح'],'plank'],
 [['كرنش','crunch','بطن'],'crunch'],
 [['طعن','lunges','لانجز'],'lunges']
];
function slugOf(ex){
 var hay=((ex&&ex.name)||'')+' '+((ex&&ex.name_en)||'');
 hay=hay.toLowerCase();
 for(var i=0;i<SLUGS.length;i++){var ks=SLUGS[i][0];for(var j=0;j<ks.length;j++){if(hay.indexOf(String(ks[j]).toLowerCase())>=0)return SLUGS[i][1]}}
 return '';
}
function exExact(ex,field){
 try{var p=ex&&ex[field];if(!p)return '';var v=(window.EXIMG&&window.EXIMG[p])||(window.EXPRI&&window.EXPRI[p]);
 if(!v)return '';return Array.isArray(v)?v.join(''):v}catch(e){return ''}}
function exImgPair(ex){
 /* exact start/end first; generic keyword photo only when no exact image.
    Single-image exercises (e.g. treadmill) get e='' -> no fake end toggle. */
 var s=exExact(ex,'image_start'),e=exExact(ex,'image_end');
 if(s)return {s:s,e:(e&&e!==s)?e:'',exact:1};
 var sl=slugOf(ex);
 if(sl&&window.EXPHOTOS&&window.EXPHOTOS[sl])return {s:window.EXPHOTOS[sl],e:'',exact:0};
 return {s:'',e:'',exact:0}}
function exImg2(ex){return exImgPair(ex).s}
function facingOf(mus){
 var m=String(mus||'');
 if(/ظهر|back|لاتس|lat |lat$|تراي|tricep|خلفي|rear|هامسترينج|hamstring|جلوت|glute|سماق|calf|ديدليفت|deadlift|تجديف|row|سحب|pull/i.test(m))return 'b';
 return 'f';
}
function mbPair(sm,mus){
 var M=window.MBACK||{},f=facingOf(mus)==='f';
 var l,d;
 if(sm==='h'){l=null;d=f?(M.fd||M.f||M.d):(M.d||M.l)}
 else if(sm){l=f?(M.fsl||M.f||M.sl):(M.sl||M.l);d=f?(M.fsd||M.fd||M.sd):(M.sd||M.d)}
 else {l=f?(M.f||M.l):M.l;d=f?(M.fd||M.d):M.d}
 if(!l&&!d)return '';
 return '<span class="mb'+(sm==='h'?' mbx':(sm?' mbs':''))+'">'+(l?'<img class="mbl" src="'+l+'" alt="" loading="lazy" decoding="async">':'')+(d?'<img class="mbd" src="'+d+'" alt="" loading="lazy" decoding="async">':'')+'</span>';
}
exCard=function(ex,i,n,d){
 var c=catOf(ex),sc=setCount(ex),lg=logsOf(ex.id,d),pv=prevOf(ex.id),k,s,pair=exImgPair(ex),img=pair.s;
 var cur=1;for(k=0;k<lg.length;k++){if(lg[k].done){cur=Math.min(sc,+lg[k].set_no+1)}}
 var done=0;for(k=0;k<lg.length;k++)if(lg[k].done)done++;
 var tot=Math.max(sc,1),allDone=(done>=tot);
 var L=null;for(k=0;k<lg.length;k++)if(+lg[k].set_no===cur)L=lg[k];
 var chips='';
 for(s=1;s<=tot;s++){var d1=null;for(k=0;k<lg.length;k++)if(+lg[k].set_no===s)d1=lg[k];
  chips+='<button type="button" class="sc'+(d1&&d1.done?' on':'')+(s===cur?' cur':'')+'" data-set="'+s+'" aria-label="المجموعة '+A(s)+'">'+A(s)+'</button>'}
 var state=allDone?{t:'تم التسجيل',c:'ok',ic:ICO.check}:{t:'تسجيل الوزن',c:'go',ic:ICO.scale};
 var real=(pv&&pv.rows)?pv.rows.filter(function(r){return r.weight!=null||r.reps!=null}):[];
 var prev=real.length?('آخر أداء <bdi>'+E(pv.date)+'</bdi>: '+real.map(function(r){return (r.weight==null?'':A(r.weight)+' كجم')+(r.reps==null?'':' × '+A(r.reps))}).join(' · ')):'لا يوجد سجل سابق لهذا التمرين';
 return '<article class="exc" data-ex="'+E(ex.id)+'" data-cur="'+cur+'">'
  +'<div class="ecsets"><span class="ecsl">المجموعة</span>'+chips+'</div>'
  +'<div class="ec3">'
   +'<div class="ecimg">'+(img?'<img src="'+E(img)+'" alt="'+E(ex.name||'')+'" loading="lazy" decoding="async">'
     +(pair.e?'<button type="button" class="ecimg-tgl" data-imgtoggle="1" data-start="'+E(pair.s)+'" data-end="'+E(pair.e)+'" data-v="start" aria-label="تبديل صورة بداية ونهاية التمرين">بداية</button>'
             :(pair.exact?'<span class="ecimg-one">صورة واحدة</span>':'<span class="ecimg-one">صورة عامة</span>'))
     :'<span class="ecdiag">'+(mbPair(true,ex.primary_muscle||c.k)||muscleSVG(ex.primary_muscle||c.k))+'</span><span class="ecimg-one">لا توجد صورة للتمرين بعد</span>')
     +'<i class="ecno">'+A(i+1)+' من '+A(n)+'</i></div>'
   +'<div class="ecmid"><b>'+E(ex.name||'تمرين')+'</b><span class="ecmus">'+E(ex.primary_muscle||ex.section_label||c.k)+'</span>'
    +'<div class="ecf"><div class="f"><em class="fl">'+ICO.dumbbell+'الوزن (كجم)</em><input type="number" inputmode="decimal" step="0.5" data-q="weight" value="'+(L&&L.weight!=null?L.weight:'')+'" placeholder="—"></div>'
     +'<div class="f"><em class="fl">'+ICO.rep+'التكرارات</em><input type="number" inputmode="numeric" data-q="reps" value="'+(L&&L.reps!=null?L.reps:'')+'" placeholder="—"></div>'
     +'<div class="f"><em class="fl">'+ICO.lock+'المجموعات</em><input type="number" inputmode="numeric" data-q="sets" value="'+tot+'"></div></div></div>'
   +'<div class="ecst"><span class="ecdiag2">'+(mbPair(true,ex.primary_muscle||c.k)||muscleSVG(ex.primary_muscle||c.k))+'</span>'
    +'<button type="button" class="ecbtn '+state.c+'" data-done="1">'+state.ic+'<span>'+E(state.t)+'</span></button></div>'
  +'</div>'
  +'<div class="ecprev">'+prev+'</div></article>';
};
openDay=function(sec){
 var d=today(),ex=exOf(sec),rest=isRest(sec),c=catOf(ex[0]||{}),st=dayStats(sec,d),n=dayNo(sec);
 var rawLab=(ex[0]&&ex[0].section_label)||'',mus=(ex[0]&&ex[0].primary_muscle)||'';
 var lab=rest?'يوم راحة':((/^يوم/.test(rawLab)&&mus)?mus:(rawLab||('يوم '+(n||''))));
 var en=(ex[0]&&ex[0].section_en)||'';
 var el=$('dview');
 if(!el){el=D.createElement('div');el.id='dview';el.className='dview';D.body.appendChild(el)}
 var kcal=Math.round(st.sets*38),diff=st.sets<=12?'مبتدئ':(st.sets<=20?'متوسط':'متقدم');
 var ph=exImg2(ex[0]||{});
 el.innerHTML='<div class="hero2"><div class="heroimg">'+(ph?'<img src="'+E(ph)+'" alt="">':'<span class="heroart">'+(mbPair('h',mus||c.k)||muscleSVG(mus||c.k))+'</span>')+'</div>'
  +'<div class="herobody"><button type="button" class="hbk" data-close="1" aria-label="رجوع">‹</button>'
   +'<span class="hdiag">'+(mbPair('h',mus||c.k)||muscleSVG(mus||c.k))+'</span>'
   +'<div class="hmain"><span class="hpill">يوم '+A(n||'')+'</span>'
   +'<div class="htit"><b>'+E(lab)+'</b>'+(en?'<span>'+E(en)+'</span>':'')+'<i>'+E(d)+'</i></div></div></div>'
  +'<svg class="hswoosh" viewBox="0 0 100 12" preserveAspectRatio="none"><path d="M0 8 Q 50 -6 100 8 L100 12 L0 12 Z" fill="#FF6B35"/></svg></div>'
  +'<div class="st4">'
   +'<div class="s4" style="--c:#9064D8;--cbg:#F2ECFC">'+ICO.cup+'<b>'+A(st.doneSets)+' من '+A(st.sets)+'</b><span>مجموعات مكتملة</span></div>'
   +'<div class="s4" style="--c:#16A6B6;--cbg:#E6F7F9">'+ICO.clock+'<b>'+A(st.mins)+' دقيقة</b><span>المدة المتوقعة</span></div>'
   +'<div class="s4" style="--c:#FF6B35;--cbg:#FFF1E6">'+ICO.fire+'<b>'+A(kcal)+'</b><span>سعرة تقريباً</span></div>'
   +'<div class="s4" style="--c:#16A779;--cbg:#E8F7F1">'+ICO.bars+'<b>'+E(diff)+'</b><span>مستوى الصعوبة</span></div>'
  +'</div>'
  +(rest?'<div class="c em">يوم راحة — استشفاء. لا توجد تمارين مطلوبة اليوم.</div>':ex.map(function(x,i){return exCard(x,i,ex.length,d)}).join(''))
  +'<div class="pgr"><span class="pgi">'+ICO.cup+'</span><b>تقدم اليوم '+A(st.pct)+'%</b><span class="pgm">أنت في الطريق الصحيح</span><i><b style="width:'+st.pct+'%"></b></i></div>'
  +'<button type="button" class="fin" data-fin="'+E(sec)+'">'+ICO.check+' إنهاء اليوم التدريبي</button>'
  +historyCard(sec)
  +'<div class="rt" id="rt" hidden><b>راحة</b><span id="rtn">—</span><button type="button" data-rt="stop">إيقاف</button><button type="button" data-rt="skip">تخطي</button></div>';
 el.classList.add('on');D.documentElement.classList.add('novscroll');
};

/* ---------- writes ---------- */
function msg(t,ok){var m=$('msg');if(m){m.textContent=t;m.className='m '+(ok?'ok':'er')}}
function upsert(exId,n,field,value){
 var c=sb();if(!c||!me||cid!==me){msg('عرض المدرّب — قراءة فقط',0);return Promise.resolve(null)}
 var d=today(),cur=null,lg=logsOf(exId,d),i;
 for(i=0;i<lg.length;i++)if(+lg[i].set_no===n)cur=lg[i];
 var row={client_id:me,exercise_id:exId,log_date:d,set_no:n,
  weight:cur&&cur.weight!=null?cur.weight:null,reps:cur&&cur.reps!=null?cur.reps:null,done:cur?!!cur.done:false};
 row[field]=value;
 return c.from('set_logs').upsert(row,{onConflict:'client_id,exercise_id,log_date,set_no'}).select().single().then(function(r){
  if(r&&r.error){msg(r.error.message,0);return null}
  var L=[],k;for(k=0;k<LOGS.length;k++){var l=LOGS[k];if(!(String(l.exercise_id)===String(exId)&&l.log_date===d&&+l.set_no===n))L.push(l)}
  L.push(r.data);LOGS=L;
  if(field==='done'&&value){var ex=null;for(k=0;k<EXS.length;k++)if(String(EXS[k].id)===String(exId))ex=EXS[k];startRest(ex&&ex.rest_seconds)}
  refresh();return r.data});
}

/* ---------- rest timer (part 8) ---------- */
var RT={left:0,t:null,paused:false,label:null};
function fmt(n){n=Math.max(0,Math.round(n));return A(String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0'))}
function drawRT(){var w=$('rt'),x=$('rtn');if(!w||!x)return;
 if(RT.left<=0){w.hidden=true;return}
 w.hidden=false;x.textContent=fmt(RT.left)+(RT.paused?' (متوقف)':'')}
function tick(){clearInterval(RT.t);RT.t=setInterval(function(){if(RT.paused)return;RT.left--;if(RT.left<=0){clearInterval(RT.t);RT.t=null;try{if(navigator.vibrate)navigator.vibrate(200)}catch(e){}drawRT();return}drawRT()},1000)}
function startRest(sec){RT.left=Math.round(sec||60);RT.paused=false;drawRT();tick()}

/* ---------- finish day (part 11) ---------- */
function finish(sec,btn){
 var d=today(),st=dayStats(sec,d);
 if(st.doneSets===0){msg('لا توجد مجموعات مسجّلة اليوم — سجّل مجموعة واحدة على الأقل قبل الإنهاء.',0);return}
 var m='ملخص اليوم: '+A(st.doneSets)+' من '+A(st.sets)+' مجموعة ('+A(st.pct)+'%) · '+A(st.ex)+' تمارين';
 if(st.pct<100)m+=' — اليوم غير مكتمل، سيتم تسجيل ما تم تنفيذه فقط.';
 if(!window.confirm(m+'\n\nهل تريد حفظ اليوم؟'))return;
 btn.disabled=true;btn.textContent='جارٍ الحفظ…';
 setTimeout(function(){btn.disabled=false;btn.textContent='تم حفظ اليوم ✔';msg('تم حفظ اليوم التدريبي ✔',1);renderDays();
  setTimeout(function(){if(btn)btn.textContent='إنهاء اليوم التدريبي'},2600)},500);
}


/* ---------- session history + analytics (part 10) ---------- */
function dayExerciseIds(sec){var ids={},i,ex=exOf(sec);for(i=0;i<ex.length;i++)ids[String(ex[i].id)]=1;return ids}
function sessions(sec){
 var ids=dayExerciseIds(sec),by={},i;
 for(i=0;i<LOGS.length;i++){var l=LOGS[i];if(!ids[String(l.exercise_id)]||!l.done)continue;
  var d=l.log_date;by[d]=by[d]||{date:d,sets:0,vol:0,ex:{}};
  by[d].sets++;by[d].vol+=(+l.weight||0)*(+l.reps||0);by[d].ex[String(l.exercise_id)]=1}
 var out=[];for(var k in by){if(by[k].date===today())continue;by[k].exCount=Object.keys(by[k].ex).length;out.push(by[k])}
 out.sort(function(a,b){return a.date<b.date?1:-1});return out}
function bars(rows){
 if(rows.length<2)return '<div class="hst">سجّل حصتين على الأقل ليظهر تطور الحجم.</div>';
 var W=320,H=90,p=6,mx=Math.max.apply(null,rows.map(function(r){return r.vol}))||1;
 var step=(W-2*p)/Math.max(1,rows.length-1);
 var pts=rows.map(function(r,i){return (i?'L':'M')+(p+i*step).toFixed(1)+' '+(H-p-(H-2*p)*(r.vol/mx)).toFixed(1)}).join(' ');
 return '<svg class="hsvg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" aria-label="تطور الحجم التدريبي"><path d="'+pts+'" fill="none" stroke="#FF6B35" stroke-width="2.5" stroke-linecap="round"/></svg>';
}
function historyCard(sec){
 var rows=sessions(sec),i,list='';
 for(i=0;i<Math.min(5,rows.length);i++){var r=rows[i];
  list+='<li><b>'+E(r.date)+'</b><span>'+A(r.sets)+' مجموعة · '+A(r.exCount)+' تمارين · '+A(Math.round(r.vol).toLocaleString('en-US'))+' كجم</span></li>'}
 return '<section class="hist"><header><b>سجل الحصص</b><span>'+A(rows.length)+' حصة مسجّلة</span></header>'
  +(rows.length?bars(rows.slice(0,8).reverse()):'')
  +(list?'<ul>'+list+'</ul>':'<div class="hst">لا توجد حصص سابقة لهذا اليوم.</div>')+'</section>';
}


/* ---------- add / remove sets ---------- */
function maxSetNo(exId){var lg=logsOf(exId,today()),m=0,i;for(i=0;i<lg.length;i++)if(+lg[i].set_no>m)m=+lg[i].set_no;return m}
function addSet(exId,card){
 var c=sb();if(!c||!me||cid!==me){msg('عرض المدرّب — قراءة فقط',0);return}
 var n=maxSetNo(exId)+1;
 c.from('set_logs').upsert({client_id:me,exercise_id:exId,log_date:today(),set_no:n,weight:null,reps:null,done:false},
  {onConflict:'client_id,exercise_id,log_date,set_no'}).select().single().then(function(r){
  if(r&&r.error){msg(r.error.message,0);return}
  LOGS.push(r.data);refresh();
 });
}
function delSet(exId,card){
 var c=sb();if(!c||!me||cid!==me){msg('عرض المدرّب — قراءة فقط',0);return}
 var lg=logsOf(exId,today());if(!lg.length){msg('لا توجد مجموعات لحذفها.',0);return}
 var last=null,i;for(i=0;i<lg.length;i++)if(!last||+lg[i].set_no>+last.set_no)last=lg[i];
 if(!window.confirm('حذف المجموعة رقم '+A(last.set_no)+'؟'))return;
 c.from('set_logs').delete().eq('client_id',me).eq('exercise_id',exId).eq('log_date',today()).eq('set_no',last.set_no).then(function(r){
  if(r&&r.error){msg(r.error.message,0);return}
  var L=[],k;for(k=0;k<LOGS.length;k++){var l=LOGS[k];
   if(!(String(l.exercise_id)===String(exId)&&l.log_date===today()&&+l.set_no===+last.set_no))L.push(l)}
  LOGS=L;refresh();
 });
}

/* ---------- events ---------- */
D.addEventListener('click',function(e){
 var t=e.target;
 if(t.closest&&t.closest('[data-close]')){var v=$('dview');if(v){v.classList.remove('on');D.documentElement.classList.remove('novscroll')}return}
 var dc=t.closest&&t.closest('[data-day]');if(dc){openDay(dc.getAttribute('data-day'));return}
 var scb=t.closest&&t.closest('[data-set]');
 if(scb){var scard=scb.closest('.exc');scard.setAttribute('data-cur',scb.getAttribute('data-set'));
  var chips=scard.querySelectorAll('.ecset [data-set]');for(var ci=0;ci<chips.length;ci++){chips[ci].classList.toggle('cur',chips[ci]===scb)}
  var cs=+scb.getAttribute('data-set'),lg2=logsOf(scard.getAttribute('data-ex'),today()),L2=null;
  for(var li=0;li<lg2.length;li++)if(+lg2[li].set_no===cs)L2=lg2[li];
  scard.querySelector('[data-q=weight]').value=(L2&&L2.weight!=null?L2.weight:'');
  scard.querySelector('[data-q=reps]').value=(L2&&L2.reps!=null?L2.reps:'');return}
 var dn=t.closest&&t.closest('[data-done]');
 if(dn){var dcard=dn.closest('.exc');upsert(dcard.getAttribute('data-ex'),+dcard.getAttribute('data-cur'),'done',true);return}
 var fb=t.closest&&t.closest('[data-fin]');if(fb){finish(fb.getAttribute('data-fin'),fb);return}
 var ab=t.closest&&t.closest('[data-addset]');
 if(ab){var ac=ab.closest('.exc');addSet(ac.getAttribute('data-ex'),ac);return}
 var db=t.closest&&t.closest('[data-delset]');
 if(db){var dc2=db.closest('.exc');delSet(dc2.getAttribute('data-ex'),dc2);return}
 var rb=t.closest&&t.closest('[data-rt]');
 if(rb){if(rb.getAttribute('data-rt')==='skip'){RT.left=0;clearInterval(RT.t);RT.t=null;drawRT()}else{RT.paused=!RT.paused;drawRT()}return}
});

D.addEventListener('change',function(e){
 var t=e.target,q0=t.getAttribute&&t.getAttribute('data-q');if(!q0||q0==='sets')return;
 var card=t.closest('.exc');if(!card)return;
 upsert(card.getAttribute('data-ex'),+card.getAttribute('data-cur'),q0,N(t.value));
});


/* ---------- reference layout overrides (image-991b18b7) ---------- */
var ICO={
 cup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-2M7 5H5a2 2 0 0 0 0 4h2"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 fire:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3s5 4.5 5 9a5 5 0 0 1-10 0c0-2 1-3 1-3s.5 2 2 2c0-3 2-5 2-8Z"/></svg>',
 bars:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M4 12.5 9.5 18 20 6.5"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
 dumbbell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9v6M7 7v10M17 7v10M21 9v6M7 12h10"/></svg>',
 rep:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 8h16M6 8v11h12V8M9 4h6"/><circle cx="12" cy="14" r="2.5"/></svg>'
};

function muscleSVG(mus){
 var m=String(mus||'');var hi='#FF6B35';
 function z(on){return on?hi:'#3A4356'}
 var chest=/صدر|chest/i.test(m),back=/ظهر|back|لاتس/i.test(m),legs=/رجل|سماق|فخذ|leg|quad|ham/i.test(m),arm=/ذراع|باي|تراي|arm|bicep|tricep/i.test(m),sh=/كتف|shoulder/i.test(m),core=/بطن|بطن|core|abs/i.test(m);
 return '<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg" aria-label="'+E(m||'عضلات')+'">'
  +'<g fill="#2A3242"><circle cx="50" cy="14" r="9"/>'
  +'<rect x="36" y="25" width="28" height="34" rx="8"/>'
  +'<rect x="20" y="28" width="12" height="34" rx="6"/><rect x="68" y="28" width="12" height="34" rx="6"/>'
  +'<rect x="40" y="59" width="9" height="34" rx="4"/><rect x="51" y="59" width="9" height="34" rx="4"/>'
  +'<rect x="30" y="60" width="10" height="30" rx="5"/><rect x="60" y="60" width="10" height="30" rx="5"/></g>'
  +'<g fill="'+z(chest)+'"><rect x="38" y="27" width="11" height="11" rx="3"/><rect x="51" y="27" width="11" height="11" rx="3"/></g>'
  +'<g fill="'+z(back)+'"><rect x="38" y="39" width="24" height="10" rx="4"/></g>'
  +'<g fill="'+z(sh)+'"><rect x="20" y="28" width="12" height="10" rx="5"/><rect x="68" y="28" width="12" height="10" rx="5"/></g>'
  +'<g fill="'+z(arm)+'"><rect x="21" y="40" width="10" height="20" rx="5"/><rect x="69" y="40" width="10" height="20" rx="5"/></g>'
  +'<g fill="'+z(core)+'"><rect x="42" y="50" width="16" height="8" rx="3"/></g>'
  +'<g fill="'+z(legs)+'"><rect x="40" y="70" width="9" height="22" rx="4"/><rect x="51" y="70" width="9" height="22" rx="4"/><rect x="30" y="70" width="10" height="18" rx="5"/><rect x="60" y="70" width="10" height="18" rx="5"/></g>'
  +'</svg>';
}

var SLUGS=[
 [['بنش','bench'],'bench-press'],
 [['انكلاين','مايل','incline'],'incline-dumbbell-press'],
 [['كيبل','كابل','cable fly','fly'],'cable-fly'],
 [['كتف','shoulder press','press كتف','overhead'],'shoulder-press'],
 [['جانبي','لترال','lateral'],'lateral-raise'],
 [['تراي','triceps','pushdown','بوش داون'],'triceps-pushdown'],
 [['عقلة','pull-up','pullup','سحب لأعلى'],'pull-up'],
 [['تجديف','row','سحب أرضي'],'barbell-row'],
 [['سحب علوي','lat pulldown','pulldown','نسحب'],'lat-pulldown'],
 [['رفعة ميتة','deadlift','ديدليفت'],'deadlift'],
 [['سكوات','squat','قرفصاء'],'squat'],
 [['دفع بالرجل','leg press','ليج برس'],'leg-press'],
 [['باي','biceps','curl','كبّل'],'biceps-curl'],
 [['بلانك','plank','لوح'],'plank'],
 [['كرنش','crunch','بطن'],'crunch'],
 [['طعن','lunges','لانجز'],'lunges']
];
function slugOf(ex){
 var hay=((ex&&ex.name)||'')+' '+((ex&&ex.name_en)||'');
 hay=hay.toLowerCase();
 for(var i=0;i<SLUGS.length;i++){var ks=SLUGS[i][0];for(var j=0;j<ks.length;j++){if(hay.indexOf(String(ks[j]).toLowerCase())>=0)return SLUGS[i][1]}}
 return '';
}
function exExact(ex,field){
 try{var p=ex&&ex[field];if(!p)return '';var v=(window.EXIMG&&window.EXIMG[p])||(window.EXPRI&&window.EXPRI[p]);
 if(!v)return '';return Array.isArray(v)?v.join(''):v}catch(e){return ''}}
function exImgPair(ex){
 /* exact start/end first; generic keyword photo only when no exact image.
    Single-image exercises (e.g. treadmill) get e='' -> no fake end toggle. */
 var s=exExact(ex,'image_start'),e=exExact(ex,'image_end');
 if(s)return {s:s,e:(e&&e!==s)?e:'',exact:1};
 var sl=slugOf(ex);
 if(sl&&window.EXPHOTOS&&window.EXPHOTOS[sl])return {s:window.EXPHOTOS[sl],e:'',exact:0};
 return {s:'',e:'',exact:0}}
function exImg2(ex){return exImgPair(ex).s}

 /* start/end image toggle (exact pairs only) */
 D.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('[data-imgtoggle]'):null;if(!b)return;
  var box=b.closest('.ecimg'),im=box&&box.querySelector('img');if(!im)return;
  var next=b.getAttribute('data-v')==='start'?'end':'start';
  b.setAttribute('data-v',next);
  im.src=b.getAttribute(next==='start'?'data-start':'data-end');
  b.textContent=next==='start'?'بداية':'نهاية';
 });
/* ---------- boot ---------- */
function load(){
 var c=sb();if(!c)return Promise.resolve();
 return c.auth.getSession().then(function(r){
  var u=r&&r.data&&r.data.session&&r.data.session.user;if(!u)return;
  me=u.id;cid=new URLSearchParams(location.search).get('client')||me;
  var since=new Date(Date.now()-120*864e5).toISOString().slice(0,10);
  return c.from('workout_plans').select('*').eq('client_id',cid).order('created_at',{ascending:false}).limit(1).then(function(p){
   PLAN=p&&p.data&&p.data[0];if(!PLAN)return;
   return Promise.all([
    c.from('plan_exercises').select('*').eq('plan_id',PLAN.id).order('position'),
    c.from('set_logs').select('*').eq('client_id',cid).gte('log_date',since).order('log_date').limit(2000)
   ]).then(function(a){EXS=(a[0]&&a[0].data)||[];LOGS=(a[1]&&a[1].data)||[];renderDays()});
  });
 });
}
function boot(){
 var tries=0;
 (function wait(){
  tries++;
  if(!$('app')||$('app').classList.contains('hide')){if(tries<80)return setTimeout(wait,300);return}
  load().catch(function(){});
 })();
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
})();
