(function(){
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function sheet(title,html){const s=document.createElement('div');s.className='sh';s.innerHTML='<div><h3>'+title+'</h3>'+html+'<button class="li x" data-x>إغلاق</button></div>';s.addEventListener('click',e=>{if(e.target===s||e.target.dataset.x!==undefined)s.remove()});document.body.appendChild(s);return s}
window.tvSheet=sheet;
const more=()=>sheet('المزيد','<a class="li" href="track.html"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="11.500" r="4.500"/><path d="M12 11.500l2-2.500M8 17h8"/></svg>تتبّعي (الوزن والمياه)</a><a class="li" href="terms.html"><svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>الشروط والسياسات</a><a class="li" href="https://wa.me/201094042817" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H11l-5 4v-4H4z"/></svg>واتساب الكوتش</a><a class="li" href="index.html"><svg viewBox="0 0 24 24"><path d="M3 11.500 12 4l9 7.500V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/></svg>الموقع الرئيسي</a><button class="li" id="tvpw" type="button"><svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="3"/><path d="M11 12h9M17 12v3M20 12v2"/></svg>تغيير كلمة المرور</button><button class="li" id="tvlo" type="button"><svg viewBox="0 0 24 24"><path d="M9 4H5v16h4M14 8l4 4-4 4M18 12H9"/></svg>تسجيل خروج</button>');
function wire(sb){const m=()=>{more();const pwB=document.getElementById('tvpw');if(pwB)pwB.onclick=function(){if(window.pwSheet)window.pwSheet(sb)};$('tvlo').onclick=async()=>{try{localStorage.removeItem('pvrole')}catch(e){}sb.auth.signOut();setTimeout(()=>{location.href='account.html'},400)}};
 ['sMore','bMore'].forEach(i=>{const b=$(i);if(b)b.onclick=m});
 const bell=$('bBell');if(bell)bell.onclick=()=>{const b=document.getElementById('tchb');if(b)b.click();else window.open('https://wa.me/201094042817','_blank','noopener')};
 sb.auth.getSession().then(async r=>{const u=r.data&&r.data.session&&r.data.session.user;if(!u)return;
  const p=(await sb.from('profiles').select('*').eq('id',u.id).maybeSingle()).data,n=(p&&p.full_name)||'';
  if($('nm2'))$('nm2').textContent=n;if($('av2'))$('av2').textContent=n?n.trim()[0]:'؟';
  const pk=(p&&(p.package_label||p.package||p.plan_name))||'٣ شهور';if($('pkg'))$('pkg').textContent=pk;
  const s=document.createElement('script');s.src='tchat.js?v=2';document.body.appendChild(s)})}
window.tvWire=wire;
})();
(function(){
const M='0123456789';let busy=false;
function conv(root){if(busy)return;busy=true;try{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentNode&&n.parentNode.nodeName;return p==='SCRIPT'||p==='STYLE'||p==='TEXTAREA'||!/\d/.test(n.nodeValue)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});const a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(n=>{n.nodeValue=n.nodeValue.replace(/\d/g,d=>M[d])})}finally{busy=false}}
window.tvArabic=function(){const t=document.querySelector('main')||document.body;conv(t);let q;new MutationObserver(ms=>{let go=false;for(const m of ms){if(m.type==='characterData')continue;for(const a of m.addedNodes){go=true;break}if(go)break}if(!go)return;clearTimeout(q);q=setTimeout(()=>conv(t),120)}).observe(t,{childList:true,subtree:true})};
})();
(function(){
const $=id=>document.getElementById(id),M='0123456789';
const toast=t=>{let e=document.querySelector('.ts');if(e)e.remove();e=document.createElement('div');e.className='ts';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2600)};
window.tvTop=function(sb){
 const sh=$('bShr');if(sh)sh.onclick=async()=>{const u='https://dr-eslam.de5.net/',t='د. إسلام راشد: تدريب أونلاين';try{if(navigator.share){await navigator.share({title:t,url:u});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(u);toast('اتنسخ لينك الموقع')}catch(e){tvSheet('مشاركة','<a class="li" href="https://wa.me/?text='+encodeURIComponent(t+' '+u)+'" target="_blank" rel="noopener">إرسال على واتساب</a>')}};
 const st=$('bSet');if(st)st.onclick=()=>{const d=document.documentElement,k=d.getAttribute('data-theme')==='dark';if(k)d.removeAttribute('data-theme');else d.setAttribute('data-theme','dark');try{localStorage.setItem('tvtheme',k?'light':'dark')}catch(e){}};
 const q=$('q'),box=$('sres');if(q&&box){let t;const PAGES=[['الرئيسية','account.html'],['التمارين','plan.html'],['التغذية','diet.html'],['التقدم','progress.html'],['تسجيل قياس','track.html']];
  q.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(async()=>{const k=q.value.trim();if(!k){box.classList.add('hide');return}
   let h=PAGES.filter(a=>a[0].includes(k)).map(a=>'<a href="'+a[1]+'">'+a[0]+'<small>صفحة</small></a>').join('');
   const e=(await sb.from('plan_exercises').select('name').ilike('name','%'+k.replace(/[%,]/g,'')+'%').limit(6)).data||[];const seen={};
   h+=e.filter(x=>!seen[x.name]&&(seen[x.name]=1)).map(x=>'<a href="plan.html">'+String(x.name).replace(/[<>&"]/g,'')+'<small>تمرين</small></a>').join('');
   box.innerHTML=h||'<a href="#" onclick="return false">مفيش نتيجة</a>';box.classList.remove('hide')},250)});
  document.addEventListener('click',ev=>{if(!ev.target.closest('.srch'))box.classList.add('hide')})}
 sb.auth.getSession().then(async r=>{const u=r.data&&r.data.session&&r.data.session.user;if(!u)return;const p=(await sb.from('profiles').select('full_name').eq('id',u.id).maybeSingle()).data,n=((p&&p.full_name)||'').trim();if($('av')&&n)$('av').textContent=n[0]})};
 /* arabic digits while typing in set inputs */
 document.addEventListener('input',e=>{const i=e.target;if(!(i&&i.tagName==='INPUT'&&i.dataset&&i.dataset.f&&i.dataset.f!=='d'))return;const p=i.selectionStart,v=i.value.replace(/\d/g,d=>M[d]).replace(/[^٠-٩.٫,]/g,'').replace(/,/g,'٫');if(v!==i.value){i.value=v;try{i.setSelectionRange(p,p)}catch(x){}}});
 /* date label in arabic digits */
 window.tvDate=function(id){const d=$(id);if(!d)return;const w=document.createElement('label');w.className='dtw';d.parentNode.insertBefore(w,d);const s=document.createElement('span');w.appendChild(s);w.appendChild(d);
  const up=()=>{const v=d.value;s.textContent=v?new Date(v+'T12:00:00').toLocaleDateString('ar-EG-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'اختار التاريخ'};
  d.addEventListener('change',up);d.addEventListener('input',up);up();setTimeout(up,800);setTimeout(up,2500);d.addEventListener('click',()=>{try{d.showPicker()}catch(e){}})};
 /* keep active tab visible */
 window.tvTabs=function(id){const t=$(id);if(!t)return;new MutationObserver(()=>{const a=t.querySelector('.on');if(!a)return;const tr=t.getBoundingClientRect(),ar=a.getBoundingClientRect();if(ar.left<tr.left||ar.right>tr.right)t.scrollLeft+=(ar.left+ar.right)/2-(tr.left+tr.right)/2})
  .observe(t,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})};
})();
