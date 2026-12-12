/* hero-char.js v14 - shared interactive character component
   Pose files define window.POSE_<NAME> (data URI) + window.POSE_<NAME>_WH ("WxH").
   Usage: <div data-char="flex" ...></div><script src="hero-char.js?v=11"></script> */
(function(){
  var P={},WH={};
  Object.keys(window).forEach(function(key){
    if(key.indexOf('POSE_')!==0) return;
    if(/_WH$/.test(key)) return;
    var v=window[key];
    if(typeof v!=='string'||v.indexOf('data:image')!==0) return;
    var k=key.slice(5).toLowerCase();
    P[k]=v; WH[k]=window[key+'_WH']||'';
  });
  ['flex','dumbbell','shake','clipboard','measure','calm','cartoon','coach'].forEach(function(k){
    var v=window['POSE_'+k.toUpperCase()];
    if(v&&!P[k]){P[k]=v;WH[k]=window['POSE_'+k.toUpperCase()+'_WH']||'';}
  });
  var st=document.createElement('style');
  st.textContent='[data-char]{position:absolute;pointer-events:none;z-index:3;will-change:transform}'
   +'[data-char] img{display:block;width:100%;height:auto;filter:drop-shadow(0 12px 18px rgba(32,40,70,.18));transition:transform .38s cubic-bezier(.22,1,.36,1);transform-origin:50% 92%}'
   +'[data-char].bump img{transform:scale(1.035) rotate(-1.2deg)}'
   +'[data-char].ok img{filter:drop-shadow(0 0 14px rgba(201,162,39,.5)) drop-shadow(0 12px 18px rgba(32,40,70,.18))}';
  document.head.appendChild(st);
  function mount(){
    var els=[].slice.call(document.querySelectorAll('[data-char]'));
    els.forEach(function(el){
      var name=el.getAttribute('data-char')||'flex';
      var src=P[name]||P.flex||P.cartoon||(Object.keys(P).length?P[Object.keys(P)[0]]:null); if(!src) return;
      if(!el.querySelector('img')){
        var img=new Image();img.alt='';img.decoding='async';
        var wh=(WH[name]||WH.flex||'').split('x');
        if(wh.length===2){img.width=parseInt(wh[0],10)||0;img.height=parseInt(wh[1],10)||0;}
        img.src=src;el.appendChild(img);
      }
      var base=el.style.transform||'', sy=0, tmx=0, tmy=0, raf=null;
      function draw(){ raf=null;
        var dy=Math.max(-22,Math.min(22,sy*0.06));
        el.style.transform=(base?base+' ':'')+'translate3d('+tmx.toFixed(2)+'px,'+(dy+tmy).toFixed(2)+'px,0) rotate('+(tmx*0.25).toFixed(2)+'deg)';
      }
      function req(){ if(!raf) raf=requestAnimationFrame(draw); }
      addEventListener('scroll',function(){ sy=window.scrollY||0; req(); },{passive:true});
      if(matchMedia('(hover:hover) and (pointer:fine)').matches){
        addEventListener('mousemove',function(e){
          tmx=Math.max(-8,Math.min(8,(e.clientX/innerWidth-.5)*16));
          tmy=Math.max(-6,Math.min(6,(e.clientY/innerHeight-.5)*10));
          req();
        },{passive:true});
      }
      el.addEventListener('click',function(){el.classList.add('bump');setTimeout(function(){el.classList.remove('bump');},340);});
      document.addEventListener('click',function(e){
        var t=e.target.closest&&e.target.closest('.btn,.wbtns button,.qs a,.it,.save');
        if(t){el.classList.add('ok');setTimeout(function(){el.classList.remove('ok');},700);}
      },{passive:true});
      req();
    });
    return els.length;
  }
  window.HERO_CHAR={poses:P,wh:WH,mount:mount,count:mount()};
})();
