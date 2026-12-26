/* v231: remove weekday pills, full-body character, overlap guards */
(function(){
function male(){return document.documentElement.classList.contains('gender-male')||window.TRAINEE_GENDER==='male';}
function swapChar(){
  if(!window.POSE_CLIPBOARD)return false;
  document.querySelectorAll('.mint-wo-img').forEach(function(im){
    if(im.getAttribute('src')!==window.POSE_CLIPBOARD)im.setAttribute('src',window.POSE_CLIPBOARD);
  });
  return true;
}
function run(){if(!male())return;
  document.querySelectorAll('.mint-day-chips').forEach(function(e){e.remove();});
  if(document.querySelector('.mint-wo-img')&&!swapChar()&&!window.__mint231pose){
    window.__mint231pose=1;
    var s=document.createElement('script');s.src='poses/pose-clipboard.js?v=231';
    s.onload=swapChar;document.head.appendChild(s);
  }
}
new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',run);run();
var n=0,iv=setInterval(function(){run();if(++n>40)clearInterval(iv)},500);
})();
