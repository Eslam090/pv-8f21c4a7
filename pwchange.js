/* تغيير كلمة المرور — شيت مشترك لكل صفحات المتدرب */
(function(){
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function inject(){
  if(document.getElementById('pwcss'))return;
  var st=document.createElement('style');st.id='pwcss';
  st.textContent='.pwx{margin-top:4px}.pwl{display:block;font-weight:800;font-size:14px;color:var(--mut);margin:12px 0 6px}.pwi{width:100%;min-height:48px;padding:8px 14px;border:1px solid var(--line);border-radius:12px;background:var(--fi);color:var(--ink);font-size:16px;font-weight:700;direction:ltr;text-align:left;box-sizing:border-box}.pwi:focus{outline:2px solid var(--gn);outline-offset:1px}.pwn{font-size:13px;font-weight:700;color:var(--mut);margin-top:10px}.pwm{margin-top:8px;font-weight:800;font-size:14px;min-height:20px}.pwm.ok{color:var(--gn)}.pwm.er{color:var(--rd)}.pwgo{margin-top:14px;justify-content:center;background:var(--ink)!important;color:var(--card)!important}.pwgo[disabled]{opacity:.6}';
  document.head.appendChild(st);
}
function sheet(title,html){
  inject();
  var s=document.createElement('div');s.className='sh';
  s.innerHTML='<div><h3>'+esc(title)+'</h3>'+html+'<button class="li x" type="button" data-x>إغلاق</button></div>';
  s.addEventListener('click',function(e){if(e.target===s||e.target.getAttribute('data-x')!==null)s.remove()});
  document.body.appendChild(s);return s;
}
window.pwSheet=function(sb){
  if(!sb||!sb.auth)return;
  if(document.getElementById('pw1'))return;
  sheet('تغيير كلمة المرور',
   '<div class="pwx" id="pwform">'
  +'<label class="pwl" for="pw1">كلمة المرور الجديدة</label>'
  +'<input class="pwi" id="pw1" type="password" autocomplete="new-password" spellcheck="false" placeholder="٦ حروف على الأقل">'
  +'<label class="pwl" for="pw2">تأكيد كلمة المرور الجديدة</label>'
  +'<input class="pwi" id="pw2" type="password" autocomplete="new-password" spellcheck="false">'
  +'<div class="pwn">هتفضل داخل بحسابك زي ما إنت، مش هتخرج.</div>'
  +'<button class="li pwgo" id="pwgo" type="button">حفظ كلمة المرور</button>'
  +'<div class="pwm" id="pwmsg" role="status" aria-live="polite"></div>'
  +'</div>');
  var go=document.getElementById('pwgo'),msg=document.getElementById('pwmsg');
  function say(t,c){msg.textContent=t;msg.className='pwm '+(c||'')}
  go.onclick=async function(){
    var a=document.getElementById('pw1').value,b=document.getElementById('pw2').value;
    if(!a||!b){say('اكتب كلمة المرور وتأكيدها.','er');return}
    if(a.length<6){say('كلمة المرور قصيرة، لازم ٦ حروف على الأقل.','er');return}
    if(a!==b){say('التأكيد مش مطابق لكلمة المرور.','er');return}
    go.disabled=true;say('بنجرّب نحفظ...','');
    try{
      var r=await sb.auth.updateUser({password:a});
      if(r&&r.error)throw r.error;
      say('تم تغيير كلمة المرور ✅ استخدمها المرة الجاية في الدخول.','ok');
      document.getElementById('pw1').value='';document.getElementById('pw2').value='';
      go.textContent='تم الحفظ';
    }catch(e){
      var m=String((e&&(e.message||e.error_description))||'');
      var t='ماحصلش تغيير. جرّب تاني بعد شوية.';
      if(/at least|too short|weak|minimum/i.test(m))t='كلمة المرور قصيرة، لازم ٦ حروف على الأقل.';
      else if(/different from the old/i.test(m))t='كلمة المرور الجديدة لازم تكون مختلفة عن القديمة.';
      else if(/session|jwt|not logged|refresh|unauthor/i.test(m))t='محتاج تسجّل دخول تاني وبعدها جرّب.';
      else if(/rate|too many|security/i.test(m))t='محاولات كتير في وقت قصير، استنى شوية وجرّب.';
      say(t,'er');
    }
    go.disabled=false;
  };
  var p2=document.getElementById('pw2');
  if(p2)p2.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();go.click()}});
};
})();
