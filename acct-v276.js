/* acct-v276: her account page shows ONE character - the female avatar in the header too */
(function(){
  function once(){
    if(!document.documentElement.classList.contains('gender-female'))return;
    document.querySelectorAll('img').forEach(function(i){
      var s=i.getAttribute('src')||'';
      if(s.indexOf('char-yellow')>=0){
        i.setAttribute('src','assets/female/avatar-female.png');
        i.style.setProperty('border-radius','50%','important');
        i.style.setProperty('object-fit','cover','important');
      }
    });
    document.querySelectorAll('body *').forEach(function(e){
      if(e.children.length>0)return;
      var t=(e.textContent||'').trim();
      if(t.indexOf('@')>0&&t.indexOf(' ')<0){
        e.style.setProperty('white-space','nowrap','important');
        e.style.setProperty('font-size','9.5px','important');
        e.style.setProperty('overflow-wrap','normal','important');
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',once);
  once();setTimeout(once,900);setTimeout(once,2200);setTimeout(once,3500);
})();
