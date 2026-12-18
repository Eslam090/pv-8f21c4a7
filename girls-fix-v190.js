/* v190 girls: expressive girl pose per program-day card, different pose each */
(function(){
  if(!document.documentElement.classList.contains('gender-female'))return;
  var POSES=['dumbbell','flex','shake','clipboard','measure','calm','coach','cartoon'];
  var loading={};
  function load(name){
    var K='POSE_F_'+name.toUpperCase();
    if(window[K]||loading[name])return;
    loading[name]=1;
    var s=document.createElement('script');
    s.src='poses/pose-f-'+name+'.js?v=rose188';
    s.onload=apply;s.onerror=function(){loading[name]=0};
    document.head.appendChild(s);
  }
  function apply(){
    var imgs=document.querySelectorAll('.tg-day .tg-muscle-ico');
    imgs.forEach(function(img,i){
      var name=POSES[i%POSES.length];
      var src=window['POSE_F_'+name.toUpperCase()];
      if(src){if(img.getAttribute('src')!==src)img.src=src;img.alt='شخصية البنت في وضع تمرين';}
      else load(name);
    });
  }
  apply();
  document.addEventListener('DOMContentLoaded',apply);
  new MutationObserver(apply).observe(document.documentElement,{childList:true,subtree:true});
})();
