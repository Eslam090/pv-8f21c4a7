(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key,window.SB_OPTS));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const say=(id,t,ok)=>{const e=$(id);e.textContent=t;e.className='m '+(ok?'ok':'er')};
const money=n=>Number(n||0).toLocaleString('en');
/* القيم المنشورة دلوقتي على الموقع — بتتحمّل كبداية لحد ما تحفظ أول مرة */
const DEF={
 profile:{name:'د. إسلام راشد',title:'معيد بكلية علوم الرياضة جامعة الأزهر · محاضر',bio:'تمرين بخطة = نتيجة بدليل.',signature_svg:'',portrait_url:''},
 packages:[
  {slug:'ready',name:'الجداول الجاهزة',price:1000,discount_pct:0,enabled:true},
  {slug:'weekly',name:'المتابعة الأسبوعية',price:4500,discount_pct:20,enabled:true},
  {slug:'vip',name:'المتابعة اليومية VIP',price:9000,discount_pct:25,enabled:true}
 ]
};
let S=JSON.parse(JSON.stringify(DEF)),tables=false,coachId=null;
const MARK='SET|site|';
const fin=p=>Math.round(Number(p.price||0)*(1-Number(p.discount_pct||0)/100));

function rowHtml(p,i){
 return '<div class="pk" data-i="'+i+'">'+
 '<div class="row">'+
  '<div><label>الباقة</label><input aria-label="الباقة" placeholder="اسم الباقة" data-k="name" value="'+esc(p.name)+'"></div>'+
  '<div><label>السعر قبل الخصم</label><input aria-label="السعر قبل الخصم" placeholder="مثال: 4500" data-k="price" type="number" min="0" step="50" value="'+esc(p.price)+'"></div>'+
  '<div><label>الخصم %</label><input aria-label="الخصم %" placeholder="مثال: 20" data-k="discount_pct" type="number" min="0" max="90" step="1" value="'+esc(p.discount_pct)+'"></div>'+
  '<div><label>السعر النهائي</label><div class="fin" data-fin>'+money(fin(p))+'</div></div>'+
 '</div>'+
 '<div class="off"><label class="sw"><input type="checkbox" data-k="enabled"'+(p.enabled?' checked':'')+'><i></i><span data-onlbl>'+(p.enabled?'ظاهرة في الموقع':'موقوفة')+'</span></label></div>'+
 '</div>';
}
function paintPk(){$('pks').innerHTML=S.packages.map(rowHtml).join('')}
function readPk(){
 [...$('pks').querySelectorAll('[data-i]')].forEach(function(el){
  var i=+el.dataset.i,p=S.packages[i];
  p.name=el.querySelector('[data-k="name"]').value.trim();
  p.price=Number(el.querySelector('[data-k="price"]').value||0);
  p.discount_pct=Number(el.querySelector('[data-k="discount_pct"]').value||0);
  p.enabled=el.querySelector('[data-k="enabled"]').checked;
  el.querySelector('[data-fin]').textContent=money(fin(p));
  el.querySelector('[data-onlbl]').textContent=p.enabled?'ظاهرة في الموقع':'موقوفة';
 });
}
document.addEventListener('input',function(e){if(e.target.closest&&e.target.closest('#pks'))readPk()});
document.addEventListener('change',function(e){if(e.target.closest&&e.target.closest('#pks'))readPk()});

function paintProfile(){
 $('nm').value=S.profile.name||'';$('ti').value=S.profile.title||'';$('bio').value=S.profile.bio||'';
 var svg=S.profile.signature_svg||'',por=S.profile.portrait_url||'';
 $('sigP').innerHTML=svg?(svg.slice(0,4)==='<svg'?svg.replace(/<script[\s\S]*?<\/script>/gi,'').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi,''):'<img alt="التوقيع" loading="lazy" decoding="async" src="'+esc(svg)+'">'):'';
 $('porP').innerHTML=por?'<img alt="الصورة" loading="lazy" decoding="async" src="'+esc(por)+'">':'';
 $('sigN').textContent=svg?'فيه توقيع محفوظ':'مفيش ملف';
 $('porN').textContent=por?'فيه صورة محفوظة':'مفيش ملف';
}

async function upload(file,name){
 var r=await sb.storage.from('site-assets').upload(name,file,{upsert:true,contentType:file.type||undefined,cacheControl:'3600'});
 if(r.error)throw r.error;
 return sb.storage.from('site-assets').getPublicUrl(name).data.publicUrl+'?v='+Date.now();
}
async function pickFile(file,kind){
 if(!file)return;
 if(file.size>700*1024){say('m1','الملف كبير: خليه أقل من 700 كيلوبايت.',0);return}
 var ext=(file.name.split('.').pop()||'').toLowerCase();
 var name=kind==='sig'?'signature.'+(ext==='svg'?'svg':'png'):'portrait.'+(ext==='webp'?'webp':ext==='svg'?'svg':'png');
 try{
  var url=await upload(file,name);
  if(kind==='sig'){S.profile.signature_svg=url;$('sigN').textContent='مرفوع: '+file.name}
  else{S.profile.portrait_url=url;$('porN').textContent='مرفوعة: '+file.name}
  paintProfile();say('m1','الملف اترفع. اضغط حفظ البيانات عشان يثبت.',1);
 }catch(e){say('m1','مش قادر أرفع الملف: '+(e.message||e),0)}
}
$('fsig').onchange=function(){pickFile(this.files[0],'sig')};
$('fpor').onchange=function(){pickFile(this.files[0],'por')};

function payload(){return JSON.stringify({profile:S.profile,packages:S.packages,updated_at:new Date().toISOString()})}

async function loadNotes(){
 var r=await sb.from('coach_notes').select('id,note').like('note',MARK+'%').order('id',{ascending:false}).limit(1);
 if(r.error)return null;
 var row=(r.data||[])[0];if(!row)return null;
 try{return JSON.parse(row.note.slice(MARK.length))}catch(e){return null}
}
async function saveNotes(body){
 var r=await sb.from('coach_notes').select('id,note').like('note',MARK+'%').order('id',{ascending:false}).limit(1);
 var row=(r.data||[])[0];
 if(row){var u=await sb.from('coach_notes').update({note:MARK+body}).eq('id',row.id);if(u.error)throw u.error}
 else{var c=await sb.from('coach_notes').insert({client_id:coachId,note:MARK+body});if(c.error)throw c.error}
}

async function load(){
 var both=await Promise.all([sb.from('site_settings').select('*').eq('id',1).maybeSingle(),sb.from('packages').select('*').order('position')]);
 var t=both[0];
 if(!t.error){
  tables=true;
  var pk=both[1];
  if(t.data)S.profile={name:t.data.name||'',title:t.data.title||'',bio:t.data.bio||'',signature_svg:t.data.signature_svg||'',portrait_url:t.data.portrait_url||''};
  if((pk.data||[]).length)S.packages=pk.data.map(function(p){return {slug:p.slug,name:p.name,price:p.price,discount_pct:p.discount_pct,enabled:p.enabled}});
 }else{
  var n=await loadNotes();
  if(n&&n.profile){S.profile=n.profile;if(Array.isArray(n.packages)&&n.packages.length)S.packages=n.packages}
 }
 paintProfile();paintPk();
}

async function saveProfile(){
 if($('sv1').disabled)return;$('sv1').disabled=true;
 var body={name:$('nm').value.trim(),title:$('ti').value.trim(),bio:$('bio').value.trim(),signature_svg:S.profile.signature_svg||'',portrait_url:S.profile.portrait_url||''};
 S.profile=Object.assign(S.profile,body);
 try{
  if(tables){var r=await sb.from('site_settings').upsert(Object.assign({id:1},body),{onConflict:'id'});if(r.error)throw r.error}
  else await saveNotes(payload());
  say('m1','تم الحفظ ✔',1);
 }catch(e){say('m1',e.message||String(e),0)}finally{$('sv1').disabled=false}
}
function badPk(){
 for(var i=0;i<S.packages.length;i++){
  var p=S.packages[i],nm=(p.name||'الباقة');
  if(!p.name)return 'فيه باقة من غير اسم.';
  if(!(Number(p.price)>0))return 'سعر «'+nm+'» لازم يكون رقم أكبر من صفر.';
  if(!(Number(p.discount_pct)>=0&&Number(p.discount_pct)<=90))return 'خصم «'+nm+'» لازم يكون بين 0 و90.';
 }
 return '';
}
async function savePk(){
 if($('sv3').disabled)return;readPk();
 var bad=badPk();
 if(bad){say('m3',bad,0);return}
 $('sv3').disabled=true;
 try{
  if(tables){
   var rs=await Promise.all(S.packages.map(function(p,i){
    return sb.from('packages').upsert({slug:p.slug,name:p.name,price:p.price,discount_pct:p.discount_pct,enabled:p.enabled,position:i},{onConflict:'slug'});
   }));
   var badR=rs.find(function(r){return r.error});if(badR)throw badR.error;
  }else await saveNotes(payload());
  say('m3','تم الحفظ ✔',1);
 }catch(e){say('m3',e.message||String(e),0)}finally{$('sv3').disabled=false}
}
$('sv1').onclick=saveProfile;$('sv3').onclick=savePk;
document.querySelectorAll('#bOut,[data-logout]').forEach(function(b){b.onclick=async function(){try{await sb.auth.signOut()}catch(e){}location.replace('login.html')}});

(async function(){
 var ss=await sb.auth.getSession();
 if(!ss.data.session){return}
 coachId=ss.data.session.user.id;
 var me=(await sb.from('profiles').select('role').eq('id',coachId).maybeSingle()).data;
 if(!me||me.role!=='coach'){return}
 document.documentElement.classList.remove('locked');
 $('app').classList.remove('hide');
 await load();
})().catch(function(e){if(!document.documentElement.classList.contains('locked'))say('m1','مش قادر أقرأ الإعدادات دلوقتي. حدّث الصفحة وحاول تاني.',0)});
})();
