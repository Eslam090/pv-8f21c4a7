/* homepage behaviour: المزيد dropdown, mobile drawer, active nav item */
(function () {
  var more = document.querySelector('.vmore');
  if (more) {
    var mb = more.querySelector('button');
    mb.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var open = more.classList.toggle('open');
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function () {
      more.classList.remove('open');
      mb.setAttribute('aria-expanded', 'false');
    });
    more.querySelector('.vmore-d').addEventListener('click', function () {
      more.classList.remove('open');
      mb.setAttribute('aria-expanded', 'false');
    });
  }

  var burger = document.querySelector('.vburger'), drawer = document.querySelector('.vdrawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('vopen');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a') || e.target.closest('.vd-close')) {
        document.body.classList.remove('vopen');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.body.classList.remove('vopen');
    if (more) more.classList.remove('open');
  });

  var links = [].slice.call(document.querySelectorAll('.vmenu > a[href^="#"]'));
  if (!links.length) return;
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function mark() {
    var y = window.scrollY + 140, cur = -1;
    targets.forEach(function (t, i) { if (t && t.offsetTop <= y) cur = i; });
    links.forEach(function (l, i) { l.classList.toggle('on', i === cur); });
  }
  window.addEventListener('scroll', mark, { passive: true });
  window.addEventListener('resize', mark);
  mark();
})();

/* ===== one continuous page: bounded parallax + scroll reveal ===== */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var rv = [].slice.call(document.querySelectorAll(
    'main section .box,main section .card,main section .plan,main section .qa,main section .tkb,main section .vcalc'
  )).filter(function (el) { return el.offsetParent !== null; });

  if (!reduce && 'IntersectionObserver' in window && rv.length) {
    rv.forEach(function (el) { el.classList.add('rv'); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    rv.forEach(function (el) { io.observe(el); });
    var net = function () {
      var h = window.innerHeight || 0;
      rv.forEach(function (el) {
        if (!el.classList.contains('rv-in') && el.getBoundingClientRect().top < h * 0.98) el.classList.add('rv-in');
      });
    };
    window.addEventListener('scroll', net, { passive: true });
    window.addEventListener('resize', net);
    setTimeout(net, 900); setTimeout(net, 2200); setTimeout(net, 4000);
  }

  var items = [];
  function add(sel, speed, max) {
    [].slice.call(document.querySelectorAll(sel)).forEach(function (el) {
      if (el.offsetParent === null) return;
      el.classList.add('parallax-widget');
      el.dataset.speed = speed;
      items.push({ el: el, s: speed, m: max, top: 0, host: el.closest('section') || el });
    });
  }
  add('.vhero .vw-panel', 0.06, 54);
  add('.vhero .vw-badge', 0.05, 34);
  add('.vhero .vw-steps', 0.08, 38);
  add('.vhero .vw-45', 0.06, 10);
  add('.vhero .vw-60', 0.08, 10);
  add('.vhero .vw-subs', 0.09, 10);
  add('main section .plate', 0.12, 46);

  if (items.length && !reduce) {
    var measure = function () {
      items.forEach(function (it) {
        it.el.style.willChange = 'translate';
        it.top = it.host.getBoundingClientRect().top + window.scrollY;
      });
    };
    var frame = 0;
    var run = function () {
      frame = 0;
      var y = window.scrollY || window.pageYOffset || 0;
      items.forEach(function (it) {
        var p = y - it.top;
        if (p < 0) p = 0;
        var off = p * it.s;
        if (off > it.m) off = it.m;
        it.el.style.translate = '0 ' + off.toFixed(1) + 'px';
      });
    };
    var onScroll = function () { if (!frame) frame = requestAnimationFrame(run); };
    measure(); run();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { measure(); run(); });
    window.addEventListener('load', function () { measure(); run(); });
    setTimeout(function () { measure(); run(); }, 1200);
  }
})();

/* calculator: activity chips drive the real select, so the maths is unchanged */
(function () {
  var chips = document.getElementById('vc-act'), sel = document.getElementById('act');
  if (!chips || !sel) return;
  function sync() {
    [].forEach.call(chips.children, function (b) {
      b.classList.toggle('on', b.getAttribute('data-val') === sel.value);
    });
  }
  chips.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('button[data-val]') : null;
    if (!b) return;
    sel.value = b.getAttribute('data-val');
    sel.dispatchEvent(new Event('input', { bubbles: true }));
    sync();
  });
  sel.addEventListener('input', sync);
  sync();
})();

/* fixed parallax widget layer: slow drift at 0.2x */
(function(){
  var layer=document.querySelector('.global-parallax-bg-container'); if(!layer) return;
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cards=[].slice.call(layer.children), y=0, ticking=false;
  function frame(){
    ticking=false;
    for(var i=0;i<cards.length;i++){
      var k=0.2*(i%2?-1:1);
      cards[i].style.transform='translate3d(0,'+(y*k).toFixed(1)+'px,0)';
    }
  }
  window.addEventListener('scroll',function(){
    y=window.pageYOffset||document.documentElement.scrollTop;
    if(!ticking){ticking=true;requestAnimationFrame(frame);}
  },{passive:true});
})();

/* before/after comparison slider (drag with mouse, touch, keyboard) */
(function(){
  var root=document.getElementById('ba-root'); if(!root) return;
  var N=5,cur=0,pos=50,drag=false;
  var en=document.documentElement.lang==='en';
  root.innerHTML='<div class="ba-wrap">'
   +'<div class="ba-stage" id="ba-stage" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-label="'+(en?'before and after comparison':'مقارنة قبل وبعد — اسحب الشريط')+'">'
   +'<img class="ba-b" alt="'+(en?'before':'قبل')+'" draggable="false">'
   +'<img class="ba-a" alt="'+(en?'after':'بعد')+'" draggable="false">'
   +'<div class="ba-bar" aria-hidden="true"></div>'
   +'<div class="ba-tags"><span class="ba-tag ba-tag-b">'+(en?'Before':'قبل')+'</span><span class="ba-tag ba-tag-a">'+(en?'After':'بعد')+'</span></div>'
   +'</div><div class="ba-thumbs" id="ba-thumbs" role="tablist" aria-label="'+(en?'result photos':'صور النتائج')+'"></div>';
  var stage=root.querySelector('#ba-stage'), b=stage.querySelector('.ba-b'), a=stage.querySelector('.ba-a'), thumbs=root.querySelector('#ba-thumbs');
  for(var k=1;k<=N;k++){
    var t=document.createElement('button');
    t.type='button'; t.setAttribute('role','tab');
    t.setAttribute('aria-selected',k===1?'true':'false');
    t.setAttribute('aria-label',(en?'result ':'نتيجة ')+k);
    t.innerHTML='<img src="assets/ba/b'+k+'.jpg" alt="" loading="lazy" draggable="false">';
    (function(i){t.addEventListener('click',function(){set(i);});})(k-1);
    thumbs.appendChild(t);
  }
  function set(i){
    cur=i;
    b.src='assets/ba/b'+(i+1)+'.jpg'; a.src='assets/ba/a'+(i+1)+'.jpg';
    for(var j=0;j<thumbs.children.length;j++)thumbs.children[j].setAttribute('aria-selected',j===i?'true':'false');
    setPos(pos);
  }
  function setPos(p){
    p=Math.max(2,Math.min(98,p)); pos=p;
    stage.style.setProperty('--p',p+'%');
    stage.setAttribute('aria-valuenow',Math.round(p));
  }
  function pctFromX(cx){var r=stage.getBoundingClientRect();return (cx-r.left)/r.width*100;}
  function down(x){drag=true;stage.classList.add('ba-drag');setPos(pctFromX(x));}
  function move(x){if(drag)setPos(pctFromX(x));}
  function up(){drag=false;stage.classList.remove('ba-drag');}
  if(window.PointerEvent){
    stage.addEventListener('pointerdown',function(e){if(e.button&&e.button!==0)return;try{stage.setPointerCapture(e.pointerId)}catch(_){}down(e.clientX);e.preventDefault();});
    stage.addEventListener('pointermove',function(e){if(drag){move(e.clientX);e.preventDefault();}});
    stage.addEventListener('pointerup',up); stage.addEventListener('pointercancel',up);
  }else{
    stage.addEventListener('mousedown',function(e){down(e.clientX);e.preventDefault();});
    window.addEventListener('mousemove',function(e){move(e.clientX);});
    window.addEventListener('mouseup',up);
    stage.addEventListener('touchstart',function(e){down(e.touches[0].clientX);},{passive:true});
    stage.addEventListener('touchmove',function(e){move(e.touches[0].clientX);e.preventDefault();},{passive:false});
    stage.addEventListener('touchend',up);
  }
  stage.addEventListener('keydown',function(e){
    var k=e.key;
    if(k==='ArrowLeft'||k==='ArrowDown'){setPos(pos-4);e.preventDefault();}
    else if(k==='ArrowRight'||k==='ArrowUp'){setPos(pos+4);e.preventDefault();}
    else if(k==='Home'){setPos(2);e.preventDefault();}
    else if(k==='End'){setPos(98);e.preventDefault();}
    else if(k===' '||k==='Enter'){setPos(pos===50?98:50);e.preventDefault();}
  });
  set(0);
})();
