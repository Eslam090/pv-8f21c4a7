/* ex-sheet.js - full exercise screen: opens on tap, start/finish, logging reuses the card rows */
(function(){
  var sheet=null,cur=null,curHome=null,timer=null,t0=0;
  function build(){
    if(sheet) return sheet;
    sheet=document.createElement('div');
    sheet.className='tg-sheet';
    sheet.hidden=true;
    sheet.innerHTML='<div class="tg-sheet-bg"></div><div class="tg-sheet-panel" role="dialog" aria-modal="true" aria-label="شاشة التمرين">'
      +'<div class="tg-sheet-top"><span class="tg-sheet-timer" id="exTimer">00:00</span><button type="button" class="tg-sheet-x" aria-label="إغلاق">✕</button></div>'
      +'<div class="tg-sheet-body"></div>'
      +'<div class="tg-sheet-actions"><button type="button" class="tg-btn tg-btn-primary" id="exStartBtn">ابدأ التمرين</button>'
      +'<button type="button" class="tg-btn tg-btn-done" id="exDoneBtn" hidden>خلّصت</button></div>'
      +'</div>';
    document.body.appendChild(sheet);
    sheet.querySelector('.tg-sheet-x').addEventListener('click',close);
    sheet.querySelector('.tg-sheet-bg').addEventListener('click',close);
    sheet.querySelector('#exStartBtn').addEventListener('click',function(){
      t0=Date.now();
      this.hidden=true;
      sheet.querySelector('#exDoneBtn').hidden=false;
      timer=setInterval(function(){
        var s=Math.floor((Date.now()-t0)/1000);
        var m=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
        var el=sheet.querySelector('#exTimer'); if(el) el.textContent=m;
      },1000);
    });
    sheet.querySelector('#exDoneBtn').addEventListener('click',function(){
      var next=sheet.querySelector('.tg-set-check:not(.on):not([disabled])');
      if(next){next.click();this.textContent='خلّصت مجموعة — اللي بعدها';}
      else close();
    });
    sheet.addEventListener('click',function(e){
      if(e.target.closest && e.target.closest('.tg-set-check')){ setTimeout(close,700); }
    });
    return sheet;
  }
  function close(){
    if(!sheet||sheet.hidden) return;
    clearInterval(timer);timer=null;
    var body=sheet.querySelector('.tg-sheet-body');
    if(curHome){
      [].slice.call(body.children).forEach(function(n){curHome.appendChild(n);});
    }
    body.innerHTML='';
    if(window.FEMEX_SHEET_CLOSE)try{window.FEMEX_SHEET_CLOSE()}catch(e){}
    sheet.hidden=true;
    var st=sheet.querySelector('#exStartBtn'),dn=sheet.querySelector('#exDoneBtn'),tm=sheet.querySelector('#exTimer');
    if(st)st.hidden=false; if(dn)dn.hidden=true; if(tm)tm.textContent='00:00';
    cur=null;curHome=null;
  }
  function open(card){
    if(!card) return;
    build();
    var head=card.querySelector('.tg-ex-head');
    var rows=[].slice.call(card.querySelectorAll('.tg-set-head,.tg-set-row'));
    if(!head) return;
    cur=card; curHome=head.parentElement;
    var body=sheet.querySelector('.tg-sheet-body');
    body.appendChild(head);
    rows.forEach(function(r){body.appendChild(r);});
    if(window.FEMEX_SHEET_OPEN)try{window.FEMEX_SHEET_OPEN(head)}catch(e){}
    sheet.hidden=false;
    sheet.querySelector('.tg-sheet-panel').scrollTop=0;
  }
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&sheet&&!sheet.hidden)close();
  });
  document.addEventListener('click',function(e){
    var t=e.target;
    if(!t||!t.closest) return;
    if(sheet && !sheet.hidden) return;
    if(t.closest('.tg-sheet')) return;
    if(t.closest('input,label,select,textarea')) return;
    if(t.closest('.tg-set-check')) return;
    var card=t.closest('.tg-ex');
    if(!card) return;
    var _fg=t.closest('.tg-ex-fig'); if(_fg&&_fg.getAttribute('data-v')) return; /* pair toggle handles it; otherwise fig opens sheet */
    open(card);
  });
})();
