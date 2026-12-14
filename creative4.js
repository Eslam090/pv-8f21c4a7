(function(){
  if(document.querySelector('.c4-sticky'))return;
  var bar=document.createElement('nav');
  bar.className='c4-sticky';
  bar.setAttribute('aria-label','روابط سريعة');
  bar.innerHTML='<a href="https://wa.me/201094042817?text='+encodeURIComponent('أهلًا دكتور إسلام، عايز أبدأ')+'" target="_blank" rel="noopener">واتساب</a><a href="#plans">ابدأ الآن</a>';
  document.body.appendChild(bar);
})();
