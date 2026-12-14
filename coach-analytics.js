(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key,window.SB_OPTS));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n0=n=>Number(n||0).toLocaleString('en');
const _hf=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',hourCycle:'h23'});
const _df=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'});
const hourOf=iso=>Number(_hf.format(new Date(iso)))%24;
const dayOf=iso=>_df.format(new Date(iso));
const MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const dLabel=k=>{const p=k.split('-');return Number(p[2])+' '+MON[Number(p[1])-1]};
const hrLbl=h=>{const ap=h<12?'ص':'م';let hh=h%12;if(hh===0)hh=12;return hh+':00 '+ap};
const hrShort=h=>{const ap=h<12?'ص':'م';let hh=h%12;if(hh===0)hh=12;return hh+' '+ap};

function smooth(pts){
 if(pts.length<2)return '';
 var d='M'+pts[0][0].toFixed(1)+' '+pts[0][1].toFixed(1);
 for(var i=0;i<pts.length-1;i++){
  var p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
  var c1x=p1[0]+(p2[0]-p0[0])/6,c1y=p1[1]+(p2[1]-p0[1])/6;
  var c2x=p2[0]-(p3[0]-p1[0])/6,c2y=p2[1]-(p3[1]-p1[1])/6;
  d+='C'+c1x.toFixed(1)+' '+c1y.toFixed(1)+','+c2x.toFixed(1)+' '+c2y.toFixed(1)+','+p2[0].toFixed(1)+' '+p2[1].toFixed(1);
 }
 return d;
}

function pick(hours,n,gap){
 var c=hours.map(function(v,i){return [v,i]}).filter(function(x){return x[0]>0}).sort(function(a,b){return b[0]-a[0]});
 var out=[];
 for(var i=0;i<c.length&&out.length<n;i++){
  var ok=out.every(function(o){return Math.abs(o[1]-c[i][1])>=gap});
  if(ok)out.push(c[i]);
 }
 return out;
}
async function fetchAll(cols,fromIso){
 var size=1000;
 var first=await sb.from('page_views').select(cols,{count:'exact'}).gte('created_at',fromIso).order('created_at',{ascending:false}).range(0,size-1);
 if(first.error)throw first.error;
 var out=first.data||[],total=Math.min(first.count||out.length,20000);
 if(total<=out.length)return out;
 var pages=[];for(var p=1;p*size<total;p++)pages.push(p);
 var rest=await Promise.all(pages.map(function(p){
  return sb.from('page_views').select(cols).gte('created_at',fromIso).order('created_at',{ascending:false}).range(p*size,p*size+size-1);
 }));
 rest.forEach(function(r){if(r.error)throw r.error;out=out.concat(r.data||[])});
 return out;
}
function drawChart(hours){
 var W=640,H=224,PL=14,PR=14,PT=30,PB=10;
 var max=Math.max(1,Math.max.apply(null,hours));
 var X=i=>W-PR-i*(W-PL-PR)/23, Y=v=>H-PB-(v/max)*(H-PT-PB);
 var pts=hours.map(function(v,i){return [X(i),Y(v)]});
 var line=smooth(pts);
 var area=line+'L'+X(23).toFixed(1)+' '+Y(0).toFixed(1)+'L'+X(0).toFixed(1)+' '+Y(0).toFixed(1)+'Z';
 var idx=pick(hours,3,3);
 var marks=idx.map(function(x){
  var h=x[1],v=x[0],cx=X(h),cy=Y(v);
  var tx=Math.min(Math.max(cx,52),W-52);
  return '<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="4.5" fill="var(--rd)" stroke="var(--card)" stroke-width="2"/>'+
         '<text class="pk" x="'+tx.toFixed(1)+'" y="'+(cy-10).toFixed(1)+'" text-anchor="middle">'+hrShort(h)+' · '+n0(v)+'</text>';
 }).join('');
 return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="توزيع الزيارات على ساعات اليوم">'+
  '<defs><linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">'+
  '<stop offset="0%" stop-color="#0e7c86" stop-opacity=".28"/><stop offset="100%" stop-color="#0e7c86" stop-opacity="0"/>'+
  '</linearGradient></defs>'+
  '<path d="'+area+'" fill="url(#gA)"/>'+
  '<path d="'+line+'" fill="none" stroke="var(--rd)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'+
  marks+
  '</svg>';
}

function ring(pct){
 var R=52,C=2*Math.PI*R,off=C*(1-pct/100);
 return '<div class="ring"><svg viewBox="0 0 130 130" width="134" height="134" role="img" aria-label="نسبة الالتزام">'+
  '<circle cx="65" cy="65" r="'+R+'" fill="none" stroke="var(--line)" stroke-width="12"/>'+
  '<circle cx="65" cy="65" r="'+R+'" fill="none" stroke="var(--rd)" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'" transform="rotate(-90 65 65)"/>'+
  '</svg><b>'+(pct?pct+'%':'لسه مسجلش')+'</b></div>';
}

function empty(id,t){$(id).innerHTML='<p class="u-sub" style="margin:6px 0 0">'+esc(t)+'</p>'}

/* ===== إنستجرام: تفاعل البوستات وأفضل وقت نشر (بيانات حقيقية من ig-posts.json) ===== */
async function loadIG(){
 try{
  var ctl=('AbortController' in window)?new AbortController():null,tmr=ctl?setTimeout(function(){ctl.abort()},8000):null;
  var r=await fetch('ig-posts.json',ctl?{signal:ctl.signal}:undefined); if(tmr)clearTimeout(tmr); if(!r.ok) throw new Error('no data');
  var d=await r.json(), m=d.meta||{}, hrs=d.hours||[];
  var full=[],sumAll=0,nAll=0;
  for(var h=0;h<24;h++){
   var f=null;
   for(var i=0;i<hrs.length;i++){if(hrs[i][0]===h){f=hrs[i];break}}
   var o={h:h,sum:f?Number(f[1]):0,n:f?Number(f[2]):0};
   o.avg=o.n?o.sum/o.n:0;
   full.push(o);sumAll+=o.sum;nAll+=o.n;
  }
  if(!nAll){$('ig-slots').innerHTML='<p class="u-sub" style="margin:6px 0 0">ملف أرقام إنستجرام فاضي.</p>';return}

  /* أفضل المواعيد: متوسط تفاعل لكل بوست، بس للساعات اللي فيها 5 بوستات أو أكتر */
  var cand=full.filter(function(x){return x.n>=5}).sort(function(a,b){return b.avg-a.avg});
  var top=[];
  for(var j=0;j<cand.length&&top.length<3;j++){
   var ok=top.every(function(o){return Math.abs(o.h-cand[j].h)>=2});
   if(ok)top.push(cand[j]);
  }
  var byRank=top.slice().sort(function(a,b){return b.avg-a.avg});
  top.sort(function(a,b){return a.h-b.h});
  $('ig-slots').innerHTML=top.map(function(x){
   return '<div class="igs"><span class="rank">'+(byRank.indexOf(x)+1)+'</span><div><b>'+hrLbl(x.h)+'</b>'+
    '<small>'+n0(x.n)+' بوست اتنشروا الساعة دي</small></div>'+
    '<div class="m"><b>'+x.avg.toFixed(1)+'</b><small>متوسط التفاعل للبوست</small></div></div>';
  }).join('')+(top.length?'<p class="u-sub" style="margin:12px 0 0">أعلى ساعة في المتوسط: '+hrLbl(top.slice().sort(function(a,b){return b.avg-a.avg})[0].h)+'</p>':'');

  /* رسمة التفاعل على مدار اليوم */
  var max=1;
  for(var q=0;q<full.length;q++){if(full[q].sum>max)max=full[q].sum}
  var bestH=top.map(function(x){return x.h});
  $('ig-bars').innerHTML=full.map(function(x){
   var hh=Math.round(x.sum/max*100);
   var on=bestH.indexOf(x.h)>-1?' class="on"':'';
   return '<i'+on+' style="height:'+Math.max(3,hh)+'%" title="'+hrLbl(x.h)+' — '+n0(x.sum)+' تفاعل من '+n0(x.n)+' بوست"></i>';
  }).join('');
  $('ig-ticks').innerHTML=[0,3,6,9,12,15,18,21,23].map(function(h){return '<span>'+hrShort(h)+'</span>'}).join('');

  /* الإجماليات والأرشيف */
  $('ig-totals').innerHTML=
   '<div class="igrow"><small>إجمالي التفاعل المسجل</small><b>'+n0(sumAll)+'</b></div>'+
   '<div class="igrow"><small>بوستات عندها أرقام تفاعل</small><b>'+n0(nAll)+' من '+n0(m.total||nAll)+'</b></div>'+
   '<div class="igrow"><small>متوسط التفاعل للبوست</small><b>'+(sumAll/nAll).toFixed(1)+'</b></div>';
  var yr=m.years||{},chips=[];
  for(var y in yr){if(yr.hasOwnProperty(y))chips.push('<span>'+n0(yr[y])+' بوست في '+y+'</span>')}
  var ty=m.types||{},TN={photo:'صور',reel:'ريلز',igtv_video:'فيديو طويل'},tch=[];
  for(var t in ty){if(ty.hasOwnProperty(t))tch.push(esc(TN[t]||t)+' '+n0(ty[t]))}
  $('ig-arch').innerHTML=(chips.length?'<span style="background:none;border:0;padding:0;color:var(--mut)">الأرشيف بالسنة</span>'+chips.join(''):'')+(tch.length?'<span>'+tch.join(' · ')+'</span>':'');

  /* اللي ناقص */
  var notes=[
   'مفيش تفاعل لكل بوست لوحده (لايكات، كومنتات، سيفز، شير، ريتش). اللي على الصفحة تجميع بالساعة من ملف Insights قديم، مش قراءة لايف من إنستجرام.',
   'نتيجة أسبوع التجربة (3–9 ديسمبر) مش مسجلة، فمقدرش أقول أي موعد جاب نتيجة أكتر في الأسبوع ده.',
   'مفيش ربط بـ Instagram أو Meta API، فالأرقام مش بتتحدث لوحدها.',
   'الحل: تصدير CSV من Meta Business Suite ← Insights ← Export، وبعدها كل بوست يتحسب لوحده والمواعيد تتظبط من أرقام أدق.'
  ];
  $('ig-note').innerHTML=notes.map(function(t){return '<div class="ignote"><i></i><span>'+esc(t)+'</span></div>'}).join('')+
   '<p class="u-sub" style="margin:10px 0 0">مصدر الأرقام: '+esc(m.src||'Instagram insights')+' — التوقيت: القاهرة.</p>';
 }catch(e){
  $('ig-slots').innerHTML='<p class="u-sub" style="margin:6px 0 0">مش لاقي ملف أرقام إنستجرام (ig-posts.json).</p>';
  $('ig-bars').innerHTML='';$('ig-note').innerHTML='';
 }
}

async function boot(){
 var ss=await sb.auth.getSession();
 if(!ss.data.session){$('need').classList.remove('hide');return}
 var me=(await sb.from('profiles').select('role').eq('id',ss.data.session.user.id).maybeSingle()).data;
 if(!me||me.role!=='coach'){$('need').classList.remove('hide');return}
 $('app').classList.remove('hide');document.documentElement.classList.remove('locked');
 loadIG();

 var now=Date.now(),d7=new Date(now-7*864e5).toISOString(),d14=new Date(now-14*864e5).toISOString();
 var wk7=new Date(now-6*864e5).toISOString().slice(0,10);
 var pvP=fetchAll('created_at,vid,path',d14);
 var trP=sb.from('profiles').select('id').eq('role','trainee');
 var pv=await pvP;
 var last=pv.filter(function(r){return r.created_at>=d7}),prev=pv.filter(function(r){return r.created_at<d7});

 var hours=new Array(24).fill(0);
 var vids={},paths={};
 last.forEach(function(r){hours[hourOf(r.created_at)]++;vids[r.vid]=1;var p=(r.path||'/').split('?')[0];paths[p]=(paths[p]||0)+1});
 var top=Object.keys(paths).sort(function(a,b){return paths[b]-paths[a]})[0];

 if(!last.length){
  empty('chart','مفيش زيارات مسجلة آخر 7 أيام.');
  $('rng').textContent='—';$('ticks').innerHTML='';
  empty('slots','مفيش بيانات كفاية أقدر أقترح منها مواعيد.');
 }else{
  var mn=dayOf(last[last.length-1].created_at),mx=dayOf(last[0].created_at);
  $('rng').textContent=dLabel(mn)+' – '+dLabel(mx);
  $('chart').innerHTML=drawChart(hours);
  $('ticks').innerHTML=[0,3,6,9,12,15,18,21,23].map(function(h){return '<span>'+hrShort(h)+'</span>'}).join('');
  var tot=last.length;
  var top3=pick(hours,3,2);
  $('slots').innerHTML=top3.map(function(x){
   return '<div class="slot"><b>'+hrLbl(x[1])+'</b><span class="u-sub">أعلى ساعة زيارات</span><span class="pct">'+Math.round(x[0]/tot*100)+'%</span></div>';
  }).join('');
 }

 var rows=[];
 var chg=prev.length?Math.round((last.length-prev.length)/prev.length*100):null;
 rows.push('<div class="rw"><small>إجمالي الزيارات (7 أيام)</small><b>'+n0(last.length)+'</b>'+
  (chg===null?'':'<span class="'+(chg>=0?'tagup':'tagdn')+'">'+(chg>=0?'+':'')+chg+'% عن الأسبوع اللي قبله</span>')+'</div>');
 rows.push('<div class="rw"><small>زوار فريدين</small><b>'+n0(Object.keys(vids).length)+'</b></div>');
 rows.push('<div class="rw"><small>متوسط الزيارات اليومية</small><b>'+n0(Math.round(last.length/7))+'</b></div>');
 var topName=top?({'/':'الصفحة الرئيسية','/index.html':'الصفحة الرئيسية'}[top]||top.replace(/^\//,'')):'';
 rows.push('<div class="rw"><small>أعلى صفحة</small><b>'+(top?esc(topName)+' · '+n0(paths[top]):'—')+'</b></div>');
 $('wk').innerHTML=rows.join('');

 var tr=((await trP).data)||[];
 var ids=tr.map(function(x){return x.id});
 if(!ids.length){empty('ring','مفيش متدربين مسجلين على المنصة.');return}
 var res=await Promise.all([
  sb.from('set_logs').select('client_id').in('client_id',ids).gte('log_date',wk7).eq('done',true).order('log_date',{ascending:false}).limit(5000),
  sb.from('diet_logs').select('client_id').in('client_id',ids).gte('log_date',wk7).eq('done',true).order('log_date',{ascending:false}).limit(5000),
  sb.from('checkins').select('user_id,adherence').in('user_id',ids).gte('week_date',wk7).order('week_date',{ascending:false}).limit(5000)]);
 var act={};(res[0].data||[]).forEach(function(r){act[r.client_id]=1});(res[1].data||[]).forEach(function(r){act[r.client_id]=1});(res[2].data||[]).forEach(function(r){act[r.user_id]=1});
 var n=Object.keys(act).length,pct=Math.round(n/ids.length*100);
 var ad=(res[2].data||[]).map(function(r){return r.adherence}).filter(function(v){return v!=null&&isFinite(v)});
 var adTxt=ad.length?'<p class="u-sub" style="text-align:center;margin:2px 0 0">متوسط الالتزام من تسجيلات الحضور: '+Math.round(ad.reduce(function(a,b){return a+b},0)/ad.length)+'%</p>':'';
 $('ring').innerHTML=ring(pct)+'<p class="u-sub" style="text-align:center;margin:2px 0 0">'+(n===1?'متدرب واحد':n===2?'متدربين':n0(n)+' '+(n>=3&&n<=10?'متدربين':'متدرب'))+' من '+(ids.length===1?'متدرب واحد':ids.length===2?'متدربين':n0(ids.length)+' '+(ids.length>=3&&ids.length<=10?'متدربين':'متدرب'))+' سجّلوا نشاط خلال آخر 7 أيام</p>'+adTxt;
}
document.querySelectorAll('#bOut,[data-logout]').forEach(function(b){b.onclick=async function(){try{await sb.auth.signOut()}catch(e){}location.replace('login.html')}});
boot().catch(function(e){if(!document.documentElement.classList.contains('locked')){empty('chart','مش قادر أقرأ التحليلات دلوقتي. حدّث الصفحة وحاول تاني.');empty('slots','');empty('ring','')}});
})();
