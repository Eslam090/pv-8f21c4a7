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
    s.src='poses/pose-f-'+name+'.js?v=rose188';
    s.onload=function(){ refresh(); };
    s.onerror=function(){ loading[name]=0; };
    document.head.appendChild(s);
  }
  var loadingM={};
  function ensureMale(name){
    if(window.TRAINEE_GENDER!=='male') return;
    var K='POSE_'+String(name).toUpperCase();
    if(window[K]||loadingM[name]) return;
    loadingM[name]=1;
    var s=document.createElement('script');
    s.src='poses/pose-'+name+'.js?v=1';
    s.onload=function(){ P[name]=window[K]; WH[name]=window[K+'_WH']||''; refresh(); };
    s.onerror=function(){ loadingM[name]=0; };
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
    if(!P[name]){ ensureMale(name); return {src:null,wh:''}; }
    return {src:P[name],wh:WH[name]||''};
  }
  function refresh(){
    [].slice.call(document.querySelectorAll('[data-char]')).forEach(function(el){
      var name=el.getAttribute('data-char')||'flex';
      if(female()) el.classList.add('is-female'); else el.classList.remove('is-female');
      var p=pick(name); if(!p.src) return;
      var img=el.querySelector('img');
      if(!img){ img=new Image(); img.alt=''; img.decoding='async'; img.loading='lazy'; try{img.fetchPriority='low'}catch(e){} el.appendChild(img); }
      if(img.getAttribute('src')!==p.src){
        var wh=String(p.wh||'').split('x');
        if(wh.length===2){ img.width=parseInt(wh[0],10)||0; img.height=parseInt(wh[1],10)||0; }
        img.src=p.src;
      }
    });
  }
  var st=document.createElement('style');
  st.textContent='[data-char]{position:absolute;pointer-events:none;z-index:3}'
   +'[data-char] img{display:block;width:100%;height:auto}'
   +'[data-char].bump img{transform:scale(1.03)}';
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
      /* perf: no scroll/mouse parallax (was repainting a big filtered image every frame) */
    });
    return els.length;
  }
  window.HERO_CHAR={poses:P,wh:WH,mount:mount,refresh:refresh,count:mount()};
  /* pages set window.TRAINEE_GENDER after fetching the profile — pick it up and swap */
  var tries=0,_lastG=window.TRAINEE_GENDER||'',t=setInterval(function(){
    var g=window.TRAINEE_GENDER||'';
    if(g&&g!==_lastG){_lastG=g;refresh();}
    if(++tries>60){ clearInterval(t); }
  },500);
})();
