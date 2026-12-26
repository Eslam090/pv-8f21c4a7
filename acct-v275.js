/* acct-v275: her profile card - female avatar asset, and the email stays on one line */
(function(){
  function once(){
    var female=document.documentElement.classList.contains('gender-female');
    if(!female)return;
    document.querySelectorAll('img.pf-avatar,#pfAvatar,.pf-avatar').forEach(function(i){
      var s=i.getAttribute('src')||'';
      if(s.indexOf('char-yellow')>=0||s.indexOf('/male/')>=0){i.setAttribute('src','assets/female/avatar-female.png');}
    });
    document.querySelectorAll('body *').forEach(function(e){
      if(e.children.length>0)return;
      var t=(e.textContent||'').trim();
      if(t.indexOf('@')>0&&t.indexOf(' ')<0){
        e.style.setProperty('white-space','nowrap','important');
        e.style.setProperty('font-size','9.5px','important');
        e.style.setProperty('letter-spacing','0','important');
        e.style.setProperty('overflow-wrap','normal','important');
        e.style.setProperty('word-break','normal','important');
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',once);
  once();setTimeout(once,900);setTimeout(once,2200);
})();
