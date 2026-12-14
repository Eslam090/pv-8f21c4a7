/* hero-char.js v17 - shared interactive character component (gender aware)
   Pose files define window.POSE_<NAME> (data URI) + window.POSE_<NAME>_WH ("WxH").
   Female trainee poses load lazily from poses/pose-f-<name>.js when
   window.TRAINEE_GENDER === 'female' (falls back to the male pose if missing).
   Usage: <div data-char="flex" ...></div><script src="hero-char.js?v=15"></script> */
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
  try{
    var _s=null;
    for(var _k=0;_k<localStorage.length;_k++){var _key=localStorage.key(_k);
      if(_key&&/^sb-.*-auth-token$/.test(_key)){try{_s=JSON.parse(localStorage.getItem(_key))}catch(e){}break}}
    var _uid=(new URLSearchParams(location.search).get('client'))||(_s&&_s.user&&_s.user.id);
    var _c=JSON.parse(localStorage.getItem('drfit-gender')||'null');
    if(_uid&&_c&&_c.id===_uid&&_c.g)window.TRAINEE_GENDER=_c.g;
  }catch(e){}
  function female(){ return window.TRAINEE_GENDER==='female'; }
  var loading={};
  function ensureFemale(name){
    if(!female()) return;
    var K='POSE_F_'+String(name).toUpperCase();
    if(window[K]||loading[name]) return;
    loading[name]=1;
    var s=document.createElement('script');
    s.src='poses/pose-f-'+name+'.js?v=1';
    s.onload=function(){ refresh(); };
    s.onerror=function(){ loading[name]=0; };
    document.head.appendChild(s);
  }
  function pick(name){
    if(female()){
      var K='POSE_F_'+String(name).toUpperCase();
      if(window[K]) return {src:window[K],wh:window[K+'_WH']||''};
      ensureFemale(name);
      /* girls never see the male pose, not even while hers loads */
      return {src:null,wh:''};
    }
    if(window.TRAINEE_GENDER!=='male') return {src:null,wh:''};
    return {src:P[name]||P.flex||P.cartoon||null,wh:WH[name]||WH.flex||''};
  }
  function refresh(){
    [].slice.call(document.querySelectorAll('[data-char]')).forEach(function(el){
      var name=el.getAttribute('data-char')||'flex';
      if(female()) el.classList.add('is-female'); else el.classList.remove('is-female');
      var p=pick(name); if(!p.src) return;
      var img=el.querySelector('img');
      if(!img){ img=new Image(); img.alt=''; img.decoding='async'; el.appendChild(img); }
      if(img.getAttribute('src')!==p.src){
        var wh=String(p.wh||'').split('x');
        if(wh.length===2){ img.width=parseInt(wh[0],10)||0; img.height=parseInt(wh[1],10)||0; }
        img.src=p.src;
      }
    });
  }
  var st=document.createElement('style');
  st.textContent='[data-char]{position:absolute;pointer-events:none;z-index:3}'
   +'[data-char] img{display:block;width:100%;height:auto;filter:drop-shadow(0 12px 18px rgba(32,40,70,.18));transition:transform .38s cubic-bezier(.22,1,.36,1);transform-origin:50% 92%}'
   +'[data-char].bump img{transform:scale(1.035) rotate(-1.2deg)}'
   +'[data-char].ok img{filter:drop-shadow(0 0 14px rgba(201,162,39,.5)) drop-shadow(0 12px 18px rgba(32,40,70,.18))}';
  document.head.appendChild(st);
  function toHeader(){
    var hdr=document.querySelector('.tg-header');
    if(!hdr) return;
    hdr.classList.add('has-hero-char');
    [].slice.call(document.querySelectorAll('[data-char]')).forEach(function(el){
      if(el.parentElement!==hdr){ hdr.appendChild(el); }
      el.classList.add('in-header');
    });
  }
  function mount(){
    toHeader();
    var els=[].slice.call(document.querySelectorAll('[data-char]'));
    refresh();
    els.forEach(function(el){
      if(el.getAttribute('data-char-bound')==='1') return;
      el.setAttribute('data-char-bound','1');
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
  window.HERO_CHAR={poses:P,wh:WH,mount:mount,refresh:refresh,count:mount()};
  /* pages set window.TRAINEE_GENDER after fetching the profile — pick it up and swap */
  var tries=0,_lastG=window.TRAINEE_GENDER||'',t=setInterval(function(){
    var g=window.TRAINEE_GENDER||'';
    if(g&&g!==_lastG){_lastG=g;refresh();}
    if(++tries>150){ clearInterval(t); }
  },200);
})();
