/* preview harness only — fake supabase client with representative data (never shipped) */
(function(){
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const D=n=>iso(new Date(Date.now()-n*864e5));
const T=[['t1','Esraa El Naggar'],['t2','Ahmed Magdy'],['t3','Basem Saeed'],['t4','Mohamed Abu Halawa'],['t5','Nancy'],['t6','Dalash'],['t7','Habiba Essam'],['t8','Osama']];
const TRAINEES=T.map(x=>({id:x[0],full_name:x[1],role:'trainee'}));
const plan={t1:5,t2:2,t3:1,t4:4,t5:3,t6:2,t7:1,t8:0};
const SETS=[],MEALS=[],WATER=[];
T.forEach((x,i)=>{const lv=plan[x[0]];
 for(let d=0;d<28;d++){const day=D(d);
  for(let k=0;k<lv;k++) if((d+k+i)%3!==0) SETS.push({client_id:x[0],log_date:day,done:true});
  if(lv>0&&(d+i)%2===0) MEALS.push({client_id:x[0],log_date:day,done:true});
  if(lv>1&&(d+i)%2===0) WATER.push({client_id:x[0],log_date:day,ml:2000});
 }});
const CHK=[];
T.forEach((x,i)=>{for(let w=0;w<6;w++)CHK.push({user_id:x[0],week_date:D(w*7),adherence:String(50+((i*7+w*5)%45)),weight:90-i*3-w*0.6})});
const PAYROWS=[
 {client_id:'t2',client_name:'Ahmed Magdy',amount:1500,months:1,paid_on:D(2)},
 {client_id:'t5',client_name:'Nancy',amount:3000,months:3,paid_on:D(6)},
 {client_id:'t3',client_name:'Basem Saeed',amount:1500,months:1,paid_on:D(9)},
 {client_id:'t1',client_name:'Esraa',amount:1500,months:1,paid_on:D(14)},
 {client_id:'t4',client_name:'Mohamed',amount:1500,months:1,paid_on:D(40)}
];
const NOTE=[{client_id:'t2',note:'PAY|1500|'+D(2)+'|1|Ahmed Magdy'},{client_id:'t5',note:'PAY|3000|'+D(6)+'|3|Nancy'}];
function rows(t,f){
 f=f||{};
 if(t==='profiles'){if(f.role==='trainee')return TRAINEES;if(f.id)return [{id:f.id,role:'coach'}];return TRAINEES.concat([{id:'coach',full_name:'د. إسلام راشد',role:'coach'}])}
 if(t==='set_logs')return f.client_id?SETS.filter(r=>r.client_id===f.client_id&&(!f.log_date||r.log_date===f.log_date)).map((r,k)=>({exercise_id:'e'+(k%4),set_no:k+1,weight:40+(k%4)*5,reps:10,done:true})):SETS;
 if(t==='diet_logs')return f.client_id?MEALS.filter(r=>r.client_id===f.client_id&&(!f.log_date||r.log_date===f.log_date)).map((r,k)=>({meal_id:'m'+(k%4),done:true})):MEALS;
 if(t==='diet_water')return f.client_id?WATER.filter(r=>r.client_id===f.client_id&&(!f.log_date||r.log_date===f.log_date)):WATER;
 if(t==='checkins')return CHK;
 if(t==='coach_notes')return NOTE;
 if(t==='client_phases')return TRAINEES.map((x,i)=>({client_id:x.id,phase:(i%5)+1,phase_started:D(30),completed_phases:[1,2]}));
 if(t==='booking_requests')return [{id:'b1'},{id:'b2'}];
 if(t==='payments')return PAYROWS;
 if(t==='page_views')return Array.from({length:186},(_,i)=>({vid:'v'+(i%54)}));
 if(t==='diet_plans')return [{id:'dp1',client_id:f.client_id,title:'خطة التضخيم',kcal:2600,water_l:3}];
 if(t==='workout_plans')return [{id:'wp1',client_id:f.client_id,title:'Push / Pull / Legs'}];
 if(t==='diet_meals')return ['فطار','غداء','سناك','عشاء'].map((n,i)=>({id:'m'+i,plan_id:'dp1',name:n,time_label:['8ص','1م','5م','9م'][i],position:i,items:[{name:'شوفان',qty:60,kcal:380},{name:'بيض',qty:3,kcal:210}]}));
 if(t==='plan_exercises')return ['بنش برس','كتف أمامي','سكوات','عقلة'].map((n,i)=>({id:'e'+i,plan_id:'wp1',name:n,section_label:'Push',sets:[1,2,3,4],position:i}));
 return [];
}
function builder(t){const f={};const b={
 select(){return b},eq(k,v){f[k]=v;return b},gte(){return b},lte(){return b},like(){return b},order(){return b},limit(){return b},
 maybeSingle(){const r=rows(t,f);return Promise.resolve({data:r[0]||null,error:null})},
 single(){const r=rows(t,f);return Promise.resolve({data:r[0]||null,error:null})},
 upsert(){return Promise.resolve({data:null,error:null})},
 then(res,rej){return Promise.resolve({data:rows(t,f),error:null}).then(res,rej)}};return b}
window.supabase={createClient:function(){return{
 auth:{getSession:async()=>({data:{session:{user:{id:'coach'}}}}),signOut:async()=>({})},
 from:function(t){return builder(t)}}}};
})();
/* preview-only: reveal masked numbers for screenshots */
setInterval(function(){
 document.querySelectorAll('.pv-blur').forEach(function(e){e.classList.remove('pv-blur')});
 document.querySelectorAll('.pv-eye').forEach(function(e){e.style.display='none'});
},300);
