(function(){var b=document.body;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if(!/[?&]intro=1/.test(location.search)){b.classList.add('go');return}
var src=document.querySelector('#hero'),u=src?src.getAttribute('src'):'';
var o=document.createElement('div');o.id='intro';o.setAttribute('aria-hidden','true');
function half(c){return '<div class="ih '+c+'"><div class="ip"></div><div class="it">د. إسلام راشد</div></div>'}
o.innerHTML=half('l')+half('r');document.body.appendChild(o);
if(u)o.querySelectorAll('.ip').forEach(function(e){e.style.backgroundImage='url("'+u+'")'});
b.classList.add('intro');
setTimeout(function(){o.classList.add('open');b.classList.add('go')},600);
setTimeout(function(){o.classList.add('gone');b.classList.remove('intro')},1500);})();
(function(){var T=[].slice.call(document.querySelectorAll('.ft')),B=document.querySelectorAll('.fbig'),P=document.querySelectorAll('.fpan');
function pick(i){T.forEach(function(t,k){t.classList.toggle('on',k===i);t.setAttribute('aria-selected',k===i)});B.forEach(function(e,k){e.classList.toggle('on',k===i)});P.forEach(function(e,k){e.classList.toggle('on',k===i)})}
T.forEach(function(t,k){t.addEventListener('click',function(){pick(k)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowDown'||e.key==='ArrowLeft'?1:e.key==='ArrowUp'||e.key==='ArrowRight'?-1:0;if(n){e.preventDefault();var j=(k+n+T.length)%T.length;pick(j);T[j].focus()}})})})();
(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(rm){document.body.classList.add('rm');return}
var d=document,root=d.documentElement,bar=d.createElement('div');bar.id='sp';d.body.appendChild(bar);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.dataset.cnt!==undefined)count(e.target);io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
d.querySelectorAll('.sh,.strip,main>section>.wrap').forEach(function(e){io.observe(e)});
/* count-up prices, on first view */
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);cio.unobserve(e.target)}})},{threshold:.6});
d.querySelectorAll('.price span[dir=ltr],.price s').forEach(function(e){var t=e.textContent.trim();if(/^[\d,]+$/.test(t)){e.dataset.final=t;cio.observe(e)}});
function count(el){var f=el.dataset.final;if(!f)return;el.textContent=f;return;var n=+f.replace(/,/g,''),t0=null;
function s(t){if(!t0)t0=t;var p=Math.min((t-t0)/1200,1),v=Math.round(n*(1-Math.pow(1-p,3)));el.textContent=p<1?v.toLocaleString('en-US'):f;if(p<1)requestAnimationFrame(s)}
requestAnimationFrame(s)}
[].forEach.call(d.querySelectorAll('[data-final]'),function(e){e.textContent=e.dataset.final});
/* parallax: hero + plates, one rAF per scroll */
var hero=d.querySelector('.hero2'),plates=[].slice.call(d.querySelectorAll('.plate')),tick=false,small=matchMedia('(max-width:700px)');
function upd(){tick=false;var y=scrollY,h=innerHeight;
(/[?&]perf=0/.test(location.search)?root:bar).style.setProperty('--sp',Math.min(y/Math.max(1,d.body.scrollHeight-h),1).toFixed(4));
if(hero&&y<h*1.2){hero.style.setProperty('--hp',Math.min(y/(h*.9),1).toFixed(3));hero.style.setProperty('--hy',(y*.12).toFixed(1)+'px')}
if(!small.matches)if(!small.matches)document.querySelectorAll('.fl').forEach(function(f,i){f.style.setProperty('--fy',(-y*(.1+i*.07)).toFixed(1)+'px')});
if(!small.matches)plates.forEach(function(p){var r=p.getBoundingClientRect();if(r.bottom>-100&&r.top<h+100)p.style.setProperty('--py',(((r.top+r.height/2)-h/2)*-.08).toFixed(1)+'px')})}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
})();
(function(){var h=document.querySelector('.hero2');if(!h||matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(hover:hover)').matches)return;
var t=false,px=0,py=0,cx=0,cy=0;
h.addEventListener('mousemove',function(e){var r=h.getBoundingClientRect();px=(e.clientX-r.left)/r.width;py=(e.clientY-r.top)/r.height;if(!t){t=true;requestAnimationFrame(f)}});
h.addEventListener('mouseleave',function(){px=.5;py=.5;if(!t){t=true;requestAnimationFrame(f)}});
function f(){t=false;cx+=(px-cx)*.18;cy+=(py-cy)*.18;h.style.setProperty('--mx',((cx-.5)*2).toFixed(3));h.style.setProperty('--my',((cy-.5)*2).toFixed(3));h.style.setProperty('--bx',(cx*100).toFixed(1)+'%');h.style.setProperty('--by',(cy*100).toFixed(1)+'%');if(Math.abs(px-cx)>.002||Math.abs(py-cy)>.002){t=true;requestAnimationFrame(f)}}
})();
(function(){var h=document.querySelector('.hero2');if(!h||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
addEventListener('scroll',function(){if(scrollY<innerHeight*2||/[?&]perf=0/.test(location.search))h.style.setProperty('--rr',(scrollY*.06).toFixed(1)+'deg')},{passive:true})})();
