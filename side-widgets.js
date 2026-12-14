/* shared coach sidebar widgets: Instinct live pulse + weekly platform activity (real data) */
(function(){
var SB=null;
function withTimeout(p,ms){return Promise.race([p,new Promise(function(_,rj){setTimeout(function(){rj(new Error('timeout'))},ms||8000)})])}
function pulse(){
 var p=document.getElementById('pulse'),tx=document.getElementById('instTxt');if(!p||!tx)return;
 var sb=SB||window.__sb;
 if(!sb||!window.DBGET){p.className='cch-pulse warn';tx.textContent='حالة انستنكت محتاجة تسجيل دخول';return}
 withTimeout(sb.auth.getSession()).then(function(ss){
  var ses=ss&&ss.data&&ss.data.session;if(!ses)throw 0;
  return withTimeout(window.DBGET('status'));
 }).then(function(j){
  var up=new Date((j&&(j.updated_at||j.generated_at))||0),mins=Math.round((Date.now()-up.getTime())/60000);
  if(!isFinite(mins)||mins<0||mins>1440){p.className='cch-pulse warn';tx.textContent='الحالة مش مقروءة · مفيش وقت تحديث'}
  else if(mins<=15){p.className='cch-pulse on';tx.textContent='متصل وبيحدث لحظياً · قبل '+mins+' دقيقة'}
  else{p.className='cch-pulse warn';tx.textContent='البيانات قديمة · آخر تحديث قبل '+mins+' دقيقة'}
 }).catch(function(){p.className='cch-pulse warn';tx.textContent='حالة انستنكت محتاجة تسجيل دخول'});
}
function setPerf(pct,sub){var a=document.getElementById('pfPct'),b=document.getElementById('pfSub');if(!a)return;a.textContent=pct;if(b)b.textContent=sub}
async function perf(sb){
 if(!document.getElementById('pfPct'))return;
 var wk=new Date(Date.now()-6*864e5-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
 var p=await sb.from('profiles').select('id').eq('role','trainee');
 if(p.error){setPerf('—','مش قادر أقرأ بيانات المتدربين دلوقتي');return}
 var ids=((p.data)||[]).map(function(x){return x.id});
 if(!ids.length){setPerf('—','مفيش متدربين مسجلين على المنصة');return}
 var r=await Promise.all([
  sb.from('diet_logs').select('client_id').in('client_id',ids).gte('log_date',wk).eq('done',true).order('log_date',{ascending:false}).limit(3000),
  sb.from('set_logs').select('client_id').in('client_id',ids).gte('log_date',wk).eq('done',true).order('log_date',{ascending:false}).limit(3000),
  sb.from('diet_water').select('client_id,ml').in('client_id',ids).gte('log_date',wk).order('log_date',{ascending:false}).limit(3000),
  sb.from('checkins').select('user_id').in('user_id',ids).gte('week_date',wk).order('week_date',{ascending:false}).limit(1000)]);
 if(r.some(function(x){return x.error}))throw new Error('perf');
 var s={};
 r.slice(0,2).forEach(function(x){(x.data||[]).forEach(function(row){s[row.client_id]=1})});
 (r[2].data||[]).forEach(function(row){if(+row.ml>0)s[row.client_id]=1});
 (r[3].data||[]).forEach(function(row){s[row.user_id]=1});
 var n=Object.keys(s).length;
 setPerf(n?Math.round(n/ids.length*100)+'%':'لسه مسجلش',n?n+' من '+ids.length+' متدرب سجّلوا آخر 7 أيام':'لسه مسجلش حد آخر 7 أيام');
}
window.SideLogout=function(sb){
 var bs=document.querySelectorAll('#bOut,[data-logout]');if(!bs.length)return;
 var busy=false;
 async function out(){
  if(busy)return;busy=true;
  Array.prototype.forEach.call(bs,function(b){b.disabled=true;if(b.classList.contains('cch-out'))b.textContent='بيسجّل خروج…'});
  try{await withTimeout(sb.auth.signOut(),2500)}catch(e){}
  try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('sb-')===0||k==='pvrole'||k==='cchBellSeen')localStorage.removeItem(k)})}catch(e){}
  try{sessionStorage.clear()}catch(e){}
  location.replace('login.html');
 }
 Array.prototype.forEach.call(bs,function(b){b.onclick=out});
};
window.SideWidgets=function(sb){
 if(!sb)return;SB=sb;
 pulse();
 perf(sb).catch(function(){setPerf('—','مش قادر أحسب النشاط دلوقتي')});
 window.SideLogout(sb);
};
})();
