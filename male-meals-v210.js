/* v210 male meals compact no empty space: bronze-calm organized cards + PNG dishes. Male gate only. */
(function(){"use strict";
if(!document.documentElement.classList.contains("gender-male"))return;
var css=[
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-rows{display:grid!important;gap:6px!important;margin:0!important;padding:0!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-wrap{display:grid!important;grid-template-columns:68px minmax(0,1fr) 70px!important;grid-template-rows:auto auto!important;column-gap:8px!important;row-gap:4px!important;align-items:start!important;align-content:start!important;height:auto!important;min-height:0!important;margin:0!important;padding:8px!important;border-radius:18px!important;background:#20232E!important;border:1.5px solid var(--bronze,#D6AA52)!important;box-shadow:none!important;overflow:hidden!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-wrap:nth-child(6n+1){--bronze:#EBCB7D}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-wrap:nth-child(6n+2){--bronze:#E4C06E}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-wrap:nth-child(6n+3){--bronze:#DDB55F}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-wrap:nth-child(6n+4){--bronze:#D6AA52}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-wrap:nth-child(6n+5){--bronze:#CF9F47}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-wrap:nth-child(6n+6){--bronze:#C8963E}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-row2{display:contents!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;min-height:0!important;height:auto!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-plate{grid-column:1!important;grid-row:1/3!important;width:68px!important;height:100%!important;min-height:68px!important;min-width:68px!important;align-self:stretch!important;border-radius:14px!important;border:1.5px solid var(--bronze)!important;object-fit:cover!important;display:block!important;margin:0!important;background:#14161E!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-main{grid-column:2!important;grid-row:1/3!important;display:block!important;min-width:0!important;margin:0!important;padding:0!important;align-self:center!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-title{display:block!important;margin:0!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-title b{display:block!important;font-size:17px!important;line-height:1.35!important;font-weight:800!important;color:#F8F2E2!important;white-space:normal!important;overflow-wrap:break-word!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-time-chip{display:inline-flex!important;align-items:center!important;gap:4px!important;margin-top:4px!important;padding:1px 10px!important;border-radius:999px!important;background:#282C38!important;border:1px solid var(--bronze)!important;color:var(--bronze)!important;font-size:12.5px!important;font-weight:700!important;line-height:1.5!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-time-chip svg{width:13px!important;height:13px!important;fill:none!important;stroke:currentColor!important;stroke-width:2!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-items2{display:block!important;margin-top:4px!important;font-size:13px!important;line-height:1.5!important;font-weight:600!important;color:#D8D0BE!important;white-space:normal!important;overflow-wrap:break-word!important;-webkit-line-clamp:none!important;line-clamp:none!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-side{grid-column:3!important;grid-row:1!important;display:grid!important;gap:3px!important;justify-items:center!important;align-content:start!important;align-self:start!important;min-width:70px!important;margin:0!important;padding:0 4px 0 0!important;border-inline-start:1px solid rgba(214,170,82,.35)!important;text-align:center!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-kcal{display:block!important;font-size:22px!important;line-height:1.1!important;font-weight:800!important;color:var(--bronze)!important;white-space:nowrap!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-kcal span{display:block!important;font-size:12px!important;font-weight:700!important;color:#D8D0BE!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-status{display:inline-block!important;margin-top:2px!important;padding:2px 9px!important;border-radius:999px!important;border:1px solid rgba(216,208,190,.65)!important;background:transparent!important;color:#D8D0BE!important;font-size:11.5px!important;font-weight:700!important;line-height:1.4!important;white-space:nowrap!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-status.is-done{border-color:#C8963E!important;background:#C8963E!important;color:#14161E!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-all{grid-column:3!important;grid-row:2!important;justify-self:center!important;align-self:start!important;width:52px!important;min-width:52px!important;height:52px!important;min-height:52px!important;margin:0!important;padding:2px!important;border-radius:50%!important;border:2px solid var(--bronze)!important;background:transparent!important;color:#F8F2E2!important;font-size:11px!important;font-weight:800!important;line-height:1.2!important;display:grid!important;place-items:center!important;box-shadow:none!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-all svg{width:16px!important;height:16px!important;padding:0!important;border:0!important;background:none!important;fill:none!important;stroke:var(--bronze)!important;stroke-width:3!important;stroke-linecap:round!important;stroke-linejoin:round!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-all.is-done{background:#C8963E!important;color:#14161E!important}",
"html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-all.is-done svg{stroke:#14161E!important}",
"@media(max-width:420px){html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-wrap{grid-template-columns:64px minmax(0,1fr) 68px!important;column-gap:7px!important;padding:8px!important}html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-plate{width:64px!important;height:100%!important;min-height:64px!important;min-width:64px!important}html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-side{min-width:68px!important}html:root:root:root:root:root:root:root.gender-male body.tg .tg-meal-kcal{font-size:20px!important}}"
].join("\n");
var st=document.createElement("style");st.id="male-meals-v210";st.textContent=css;document.head.appendChild(st);
function has(t,words){return words.some(function(w){return t.indexOf(w)>-1})}
function dishKey(text){
  var t=String(text||"");
  if(has(t,["فراولة","شوكولاتة"]))return "yogurt-strawberry-chocolate";
  if(has(t,["زبادي"])&&has(t,["فول سوداني","توست"]))return "yogurt-peanut-toast";
  if(has(t,["فول مدمس","فول"]))return "foul";
  if(has(t,["توست"])&&has(t,["فاصوليا"]))return "eggs-toast-beans";
  if(has(t,["شوفان"])&&has(t,["موز"]))return "breakfast-banana";
  if(has(t,["شوفان"]))return "breakfast";
  if(has(t,["تفاح","تفاحة"])&&has(t,["لوز"]))return "apple-almonds";
  if(has(t,["زبادي"])&&has(t,["تفاح","تفاحة"]))return "yogurt-apple";
  if(has(t,["زبادي"])&&has(t,["مكسرات"]))return "yogurt-nuts-honey";
  if(has(t,["زبادي"])&&has(t,["عسل","لوز"]))return "yogurt-honey-almond";
  if(has(t,["زبادي"])&&has(t,["موز","تمر"]))return "yogurt-banana";
  if(has(t,["زبادي"])&&has(t,["فول سوداني","توست"]))return "yogurt-peanut-toast";
  if(has(t,["لحم","بقري"])&&has(t,["بطاطا"]))return "beef-sweet-potato";
  if(has(t,["لحم","بقري"]))return "beef-potato-veg";
  if(has(t,["فراخ","فرخة"])&&has(t,["بطاطس"]))return "chicken-potato-beans";
  if(has(t,["فراخ","فرخة"]))return "chicken-rice";
  if(has(t,["سمك","بلطي"]))return "fish-rice-veg";
  if(has(t,["لحم","بقري"])&&has(t,["بطاطا"]))return "beef-sweet-potato";
  if(has(t,["لحم","بقري"]))return "beef-potato-veg";
  if(has(t,["تونة"])&&has(t,["بطاطس"]))return "tuna-potato";
  if(has(t,["تونة"])&&has(t,["عيش","خبز","توست"]))return "tuna-bread";
  if(has(t,["تونة"]))return "tuna-yogurt-salad";
  if(has(t,["جبن","جبنة","قريش"])&&has(t,["طماطم"]))return "cottage-veg";
  if(has(t,["جبن","جبنة","قريش"]))return "cottage-cucumber";
  if(has(t,["بطاطس"]))return "potato";
  if(has(t,["فطار","إفطار"]))return "breakfast";
  if(has(t,["غدا","غداء"]))return "chicken-rice";
  if(has(t,["عشا","عشاء"]))return "tuna-potato";
  return "yogurt-banana";
}
var loading={};
function loadDish(key,cb){
  window.__MALE_DISHES=window.__MALE_DISHES||{};
  if(window.__MALE_DISHES[key]){cb(window.__MALE_DISHES[key]);return}
  if(loading[key]){loading[key].push(cb);return}
  loading[key]=[cb];
  var s=document.createElement("script");s.src="male-dish-"+key+".js?v=208";s.async=true;
  s.onload=function(){var v=window.__MALE_DISHES[key];(loading[key]||[]).forEach(function(f){f(v)});delete loading[key]};
  s.onerror=function(){delete loading[key]};
  document.body.appendChild(s);
}
function paint(){
  document.querySelectorAll(".tg-meal-wrap").forEach(function(wrap){
    var img=wrap.querySelector(".tg-meal-plate");if(!img)return;
    var key=dishKey(wrap.textContent);
    if(img.getAttribute("data-male-dish")===key)return;
    img.setAttribute("data-male-dish",key);
    loadDish(key,function(src){if(src&&img.getAttribute("data-male-dish")===key)img.src=src});
  });
}
paint();
var box=document.getElementById("meals");
if(box)new MutationObserver(paint).observe(box,{childList:true,subtree:true});
})();
