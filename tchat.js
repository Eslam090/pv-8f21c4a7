(function(){
if(window.__tchat)return;window.__tchat=1;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const fmt=t=>{const d=new Date(t);const h=d.getHours(),m=String(d.getMinutes()).padStart(2,'0');return (h%12||12)+':'+m+(h<12?' ص':' م')};
function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
ready(async()=>{
 try{
  let sb=window.__sb;
  if(!sb){if(!window.supabase||!window.SB)return;sb=window.__sb=supabase.createClient(SB.url,SB.key)}
  const ses=await sb.auth.getSession();
  if(!ses||!ses.data||!ses.data.session)return;
  const me=ses.data.session.user.id;
  const pr=await sb.from('profiles').select('role').eq('id',me).maybeSingle();
  if(!pr.data||pr.data.role!=='trainee')return;
  const cr=await sb.from('profiles').select('id,full_name').eq('role','coach').limit(1);
  const coach=cr.data&&cr.data[0];if(!coach)return;
  const wrap=document.createElement('div');wrap.id='tch';
  wrap.innerHTML='<button id="tchb" type="button" aria-label="مراسلة الكوتش"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.9 8.9 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z"/></svg><span id="tchd" class="hide">0</span></button>'
  +'<div id="tchp" class="hide"><div class="tchh"><b>'+esc(coach.full_name||'الكوتش')+'</b><span class="tchs">كوتشك</span><button id="tchx" type="button" aria-label="إغلاق">✕</button></div><div id="tchm"></div><div class="tchf"><input id="tchi" type="text" maxlength="2000" placeholder="اكتب رسالة..."><button id="tchs2" type="button" aria-label="إرسال"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 20l18-8L3 4v6l12 2-12 2z"/></svg></button></div></div>';
  document.body.appendChild(wrap);
  const $=id=>document.getElementById(id);
  let unread=0,open=false,msgs=[];
  const q=()=>sb.from('messages').select('id,sender_id,recipient_id,body,created_at,read_at').or('and(sender_id.eq.'+me+',recipient_id.eq.'+coach.id+'),and(sender_id.eq.'+coach.id+',recipient_id.eq.'+me+')').order('created_at',{ascending:true}).limit(300);
  async function badge(){
   const r=await sb.from('messages').select('id',{count:'exact',head:true}).eq('recipient_id',me).eq('sender_id',coach.id).is('read_at',null);
   unread=r.count||0;$('tchd').textContent=ar(unread);$('tchd').classList.toggle('hide',unread===0);
  }
  function paint(){
   if(!msgs.length){$('tchm').innerHTML='<div class="tche">مفيش رسايل لسه. ابعت أول رسالة لكوتشك.</div>';return}
   $('tchm').innerHTML=msgs.map(m=>{const mine=m.sender_id===me;return '<div class="tchw '+(mine?'me':'co')+'"><div class="tchk">'+esc(m.body)+'<span class="tcht">'+fmt(m.created_at)+'</span></div></div>'}).join('');
   $('tchm').scrollTop=$('tchm').scrollHeight;
  }
  async function load(){const r=await q();msgs=(r.data||[]);paint()}
  async function markRead(){const r=await sb.from('messages').update({read_at:new Date().toISOString()}).eq('recipient_id',me).eq('sender_id',coach.id).is('read_at',null).select('id');if(!r.error)badge()}
  async function send(){
   const t=$('tchi').value.trim();if(!t)return;
   $('tchi').value='';
   const r=await sb.from('messages').insert({sender_id:me,recipient_id:coach.id,body:t});
   if(r.error){$('tchi').value=t;const e=document.createElement('div');e.className='tche';e.textContent='مقدرتش أبعت: '+r.error.message;$('tchm').appendChild(e);return}
   await load();
  }
  async function toggle(v){
   open=v===undefined?!open:v;
   $('tchp').classList.toggle('hide',!open);
   if(open){await load();await markRead();setTimeout(()=>$('tchi').focus(),120)}
  }
  $('tchb').addEventListener('click',()=>toggle());
  $('tchx').addEventListener('click',()=>toggle(false));
  $('tchs2').addEventListener('click',send);
  $('tchi').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}});
  await badge();
  setInterval(()=>{if(document.hidden)return;if(open){load();markRead()}else badge()},15000);
 }catch(e){}
});
})();
