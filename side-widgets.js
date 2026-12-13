/* shared coach sidebar widgets: Instinct live pulse + platform activity (real data) */
(function(){
function pulse(){
 var p=document.getElementById('pulse'),tx=document.getElementById('instTxt');if(!p)return;
 var sb=window.__sb||((window.supabase&&window.SB)?supabase.createClient(SB.url,SB.key,window.SB_OPTS):null);
 if(!sb){p.className='cch-pulse warn';tx.textContent='حالة انستنكت محتاجة تسجيل دخول';return}
 sb.auth.getSession().then(function(ss){var ses=ss&&ss.data&&ss.data.session;if(!ses)throw 0;return window.DBGET('status')}).then(function(j){
  var up=new Date(j.updated_at||j.generated_at||0),mins=Math.round((Date.now()-up.getTime())/60000);
  if(!isFinite(mins)||mins<0||mins>1440){p.className='cch-pulse warn';tx.textContent='الحالة مش مقروءة · مفيش وقت تحديث'}
  else if(mins<=15){p.className='cch-pulse on';tx.textContent='متصل وبيحدث لحظياً · قبل '+mins+' دقيقة'}
  else{p.className='cch-pulse warn';tx.textContent='البيانات قديمة · آخر تحديث قبل '+mins+' دقيقة'}
 }).catch(function(){p.className='cch-pulse warn';tx.textContent='حالة انستنكت محتاجة تسجيل دخول'});
}
function setPerf(pct,sub){var a=document.getElementById('pfPct'),b=document.getElementById('pfSub');if(!a)return;a.textContent=pct;if(b)b.textContent=sub}
async function perf(sb){
 var today=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
 var p=await sb.from('profiles').select('id').eq('role','trainee');
 var ids=((p.data)||[]).map(function(x){return x.id});
 if(!ids.length){setPerf('—','مفيش متدربين مسجلين على المنصة');return}
 if(p.error){setPerf('—','مش قادر أقرأ بيانات المتدربين دلوقتي');return}
 var r=await Promise.all([
  sb.from('diet_logs').select('client_id').in('client_id',ids).eq('log_date',today).limit(1000),
  sb.from('set_logs').select('client_id').in('client_id',ids).eq('log_date',today).limit(1000),
  sb.from('diet_water').select('client_id').in('client_id',ids).eq('log_date',today).limit(300)]);
 var s={};r.forEach(function(x){(x.data||[]).forEach(function(row){s[row.client_id]=1})});
 var n=Object.keys(s).length;
 setPerf(n?Math.round(n/ids.length*100)+'%':'0%',n+' من '+ids.length+' متدرب سجّلوا النهاردة');
}
window.SideLogout=function(sb){
 var bs=document.querySelectorAll('#bOut,[data-logout]');if(!bs.length)return;
 function out(){
  Array.prototype.forEach.call(bs,function(b){b.disabled=true;if(b.classList.contains('cch-out'))b.textContent='بيسجّل خروج…'});
  try{sb.auth.signOut()}catch(e){}
  try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('sb-')===0||k==='pvrole'||k==='cchTheme'||k==='cchBellSeen')localStorage.removeItem(k)})}catch(e){}
  try{sessionStorage.clear()}catch(e){}
  location.replace('login.html');
 }
 Array.prototype.forEach.call(bs,function(b){b.onclick=out});
};
window.SideWidgets=function(sb){pulse();perf(sb).catch(function(){setPerf('—','مش قادر أحسب النشاط دلوقتي')});window.SideLogout(sb)};
})();
