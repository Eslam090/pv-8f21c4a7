(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n0=n=>Number(n||0).toLocaleString('en');
const OFF=3;
const hourOf=iso=>(new Date(iso).getUTCHours()+OFF)%24;
const dayOf=iso=>new Date(new Date(iso).getTime()+OFF*36e5).toISOString().slice(0,10);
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
 var out=[],page=0,size=1000;
 while(page<20){
  var r=await sb.from('page_views').select(cols).gte('created_at',fromIso).order('created_at',{ascending:false}).range(page*size,page*size+size-1);
  if(r.error)break;
  var d=r.data||[];out=out.concat(d);
  if(d.length<size)break;
  page++;
 }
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
  '<stop offset="0%" stop-color="#ff5a1f" stop-opacity=".28"/><stop offset="100%" stop-color="#ff5a1f" stop-opacity="0"/>'+
  '</linearGradient></defs>'+
  '<path d="'+area+'" fill="url(#gA)"/>'+
  '<path d="'+line+'" fill="none" stroke="var(--rd)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'+
  marks+
  '</svg>';
}

function ring(pct){
 var R=52,C=2*Math.PI*R,off=C*(1-pct/100);
 return '<div class="ring"><svg viewBox="0 0 130 130" width="134" height="134">'+
  '<circle cx="65" cy="65" r="'+R+'" fill="none" stroke="var(--line)" stroke-width="12"/>'+
  '<circle cx="65" cy="65" r="'+R+'" fill="none" stroke="var(--rd)" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'" transform="rotate(-90 65 65)"/>'+
  '</svg><b>'+pct+'%</b></div>';
}

function empty(id,t){$(id).innerHTML='<p class="u-sub" style="margin:6px 0 0">'+esc(t)+'</p>'}

async function boot(){
 var ss=await sb.auth.getSession();
 if(!ss.data.session){$('need').classList.remove('hide');return}
 var me=(await sb.from('profiles').select('role').eq('id',ss.data.session.user.id).single()).data;
 if(!me||me.role!=='coach'){$('need').classList.remove('hide');return}
 $('app').classList.remove('hide');document.documentElement.classList.remove('locked');

 var now=Date.now(),d7=new Date(now-7*864e5).toISOString(),d14=new Date(now-14*864e5).toISOString();
 var pv=await fetchAll('created_at,vid,path',d14);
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

 var tr=((await sb.from('profiles').select('id').eq('role','trainee')).data)||[];
 var ids=tr.map(function(x){return x.id});
 if(!ids.length){empty('ring','مفيش متدربين مسجلين على المنصة.');return}
 var res=await Promise.all([
  sb.from('set_logs').select('client_id').in('client_id',ids).gte('created_at',d7).limit(5000),
  sb.from('diet_logs').select('client_id').in('client_id',ids).gte('created_at',d7).limit(5000),
  sb.from('checkins').select('user_id,adherence').in('user_id',ids).gte('created_at',d7).limit(5000)]);
 var act={};(res[0].data||[]).forEach(function(r){act[r.client_id]=1});(res[1].data||[]).forEach(function(r){act[r.client_id]=1});(res[2].data||[]).forEach(function(r){act[r.user_id]=1});
 var n=Object.keys(act).length,pct=Math.round(n/ids.length*100);
 var ad=(res[2].data||[]).map(function(r){return r.adherence}).filter(function(v){return v!=null&&isFinite(v)});
 var adTxt=ad.length?'<p class="u-sub" style="text-align:center;margin:2px 0 0">متوسط الالتزام من تسجيلات الحضور: '+Math.round(ad.reduce(function(a,b){return a+b},0)/ad.length)+'%</p>':'';
 $('ring').innerHTML=ring(pct)+'<p class="u-sub" style="text-align:center;margin:2px 0 0">'+n0(n)+' من '+n0(ids.length)+' متدرب سجّلوا نشاط خلال آخر 7 أيام</p>'+adTxt;
}
boot().catch(function(e){$('app').classList.remove('hide');if(!$('app').classList.contains('hide'))document.documentElement.classList.remove('locked');empty('chart','مش قادر أقرأ التحليلات دلوقتي.');});
})();
