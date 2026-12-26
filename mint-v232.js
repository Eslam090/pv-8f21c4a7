/* v232: full-body character (legs/feet) wins over v223 cropped swap; week flow guard */
(function(){
function male(){return document.documentElement.classList.contains('gender-male')||window.TRAINEE_GENDER==='male';}
function apply(){
  if(!male())return;
  document.querySelectorAll('.mint-wo-img,.mint-wo-full').forEach(function(im){
    im.classList.remove('mint-wo-img');im.classList.add('mint-wo-full');
    if(window.POSE_CLIPBOARD&&im.getAttribute('src')!==window.POSE_CLIPBOARD)im.setAttribute('src',window.POSE_CLIPBOARD);
  });
  document.querySelectorAll('.tg-char-wo img').forEach(function(im){
    if(window.POSE_CLIPBOARD&&im.getAttribute('src')!==window.POSE_CLIPBOARD)im.setAttribute('src',window.POSE_CLIPBOARD);
  });
  if(!window.POSE_CLIPBOARD&&!window.__mint232pose){
    window.__mint232pose=1;
    var s=document.createElement('script');s.src='poses/pose-clipboard.js?v=232';
    s.onload=apply;document.head.appendChild(s);
  }
}
new MutationObserver(function(muts){
  var hit=muts.some(function(m){return m.type==='attributes'||m.addedNodes.length;});
  if(hit)apply();
}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src','class']});
document.addEventListener('DOMContentLoaded',apply);apply();
var n=0,iv=setInterval(function(){apply();if(++n>60)clearInterval(iv)},400);
})();
