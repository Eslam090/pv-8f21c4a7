/* v221 runtime audit: remove any old dark/yellow/beige surface for male */
(function(){function male(){return document.documentElement.classList.contains('gender-male')}
function rgb(s){var m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(s||'');return m?[+m[1],+m[2],+m[3],m[4]==null?1:+m[4]]:null}
function lum(c){return (0.2126*c[0]+0.7152*c[1]+0.0722*c[2])/255}
function fix(){if(!male())return;document.querySelectorAll('body *').forEach(function(el){
 if(el.tagName==='IMG'||el.tagName==='svg'||el.closest('.tg-nav')||el.classList.contains('logo-face'))return;
 var cs=getComputedStyle(el),bg=rgb(cs.backgroundColor),fg=rgb(cs.color);
 if(bg&&bg[3]>0.5&&lum(bg)<0.28){el.style.setProperty('background','#ffffff','important');el.style.setProperty('color','#1e2622','important');el.style.setProperty('border-color','#e3e8e4','important')}
 else if(bg&&bg[3]>0.5&&bg[0]>200&&bg[1]>160&&bg[2]<120){el.style.setProperty('background','linear-gradient(180deg,#c2f2df,#a9e8d2)','important');el.style.setProperty('color','#234034','important')}
 if(fg&&lum(fg)>0.55&&fg[0]>150&&fg[2]<170&&cs.backgroundColor!=='rgba(0, 0, 0, 0)'){}
 if(fg&&fg[0]>170&&fg[1]>150&&fg[2]>110&&fg[2]<190){el.style.setProperty('color','#46524b','important')}
});}
fix();setInterval(fix,1200);new MutationObserver(function(){clearTimeout(window.__m221);window.__m221=setTimeout(fix,300)}).observe(document.body,{childList:true,subtree:true});
})();
