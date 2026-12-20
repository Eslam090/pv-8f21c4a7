(function(){
var $=function(id){return document.getElementById(id)};
function n(v){return Number(v||0).toLocaleString('en')}
function set(id,t){var e=$(id);if(e)e.textContent=t}
async function boot(){
 var sb=window.__sb;
 if(!sb&&window.supabase&&window.SB){sb=window.__sb=supabase.createClient(SB.url,SB.key,window.SB_OPTS)}
 if(!sb)return;
 var ss=await sb.auth.getSession();
 if(!ss.data.session)return;
 var me=await sb.from('profiles').select('role').eq('id',ss.data.session.user.id).maybeSingle();
 if(!me.data||me.data.role!=='coach')return;
 var now=new Date(),d7=new Date(now.getTime()-7*864e5).toISOString();
 var month=now.toISOString().slice(0,8)+'01';
 var wk7=new Date(now.getTime()-6*864e5).toISOString().slice(0,10);
 var res=await Promise.all([
  sb.from('page_views').select('vid',{count:'exact'}).gte('created_at',d7).limit(5000),
  sb.from('profiles').select('id',{count:'exact',head:true}).eq('role','trainee'),
  sb.from('set_logs').select('client_id').gte('log_date',wk7).eq('done',true).limit(5000),
  sb.from('payments').select('amount').gte('paid_on',month).limit(5000),
  sb.from('booking_requests').select('id',{count:'exact',head:true}).eq('status','pending')
 ]);
 if(!res[0].error){
  var vids={};(res[0].data||[]).forEach(function(r){if(r.vid)vids[r.vid]=1});
  set('prVisits',n(res[0].count)+' زيارة');
  set('prVisitors',n(Object.keys(vids).length)+' زائر فريد آخر 7 أيام');
 }else{set('prVisits','مش متاحة');set('prVisitors','مصدر الزيارات ما ردش')}
 if(!res[1].error)set('prTrainees',n(res[1].count)+' متدرب');
 if(!res[2].error){
  var act={};(res[2].data||[]).forEach(function(r){act[r.client_id]=1});
  set('prActive',n(Object.keys(act).length)+' نشطين آخر 7 أيام');
 }
 if(!res[3].error){
  var sum=(res[3].data||[]).reduce(function(a,r){return a+(Number(r.amount)||0)},0);
  set('prMoney',n(sum)+' جنيه');
 }
 if(!res[4].error)set('prRequests',n(res[4].count)+' طلب مستني الرد');
}
boot().catch(function(){set('prVisits','مش متاحة');set('prVisitors','حدّث الصفحة وحاول تاني')});
})();
