/* thm.js v2 — trainee theme locked to approved dark colourful.
   Light toggle removed: any saved light preference is overwritten. */
(function(){
  try{localStorage.setItem('tvtheme','dark')}catch(e){}
  document.documentElement.removeAttribute('data-theme');
  window.tvThemeSet=function(){document.documentElement.removeAttribute('data-theme')};
  window.tvTheme=window.tvThemeSet;
  function hide(){var b=document.getElementById('bSet');
    if(b){b.style.display='none';b.setAttribute('aria-hidden','true');b.tabIndex=-1}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hide);else hide();
})();
