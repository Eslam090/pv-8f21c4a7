import fs from 'node:fs';
import { execSync } from 'node:child_process';
const F='status.json';
const j=JSON.parse(fs.readFileSync(F,'utf8'));
const now=new Date();
const cairo=d=>new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit',hour12:false}).format(d);
const iso=d=>{const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).formatToParts(d);const g=t=>p.find(x=>x.type===t).value;return `${g('year')}-${g('month')}-${g('day')}T${g('hour')}:${g('minute')}:${g('second')}+02:00`};
const sh=c=>{try{return execSync(c,{encoding:'utf8'}).trim()}catch(e){return ''}};
j.generated_at=iso(now);
j.last_deploy=cairo(now);
delete j.last_global_update;delete j.step_minutes;
/* build: sha only. no free-text commit message goes to the public file */
j.build={commit:(process.env.GITHUB_SHA||sh('git rev-parse --short HEAD')).slice(0,7)};
/* tasks: progress only for tracked tasks (a person updates steps). no ETA is ever computed */
for(const t of j.tasks||[]){
  t.eta_minutes=null;
  const d=+t.finished_steps||0,n=+t.total_steps||0;
  t.progress=n?Math.round(d/n*100):0;
}
const key=x=>{const [h,m]=x.split(':').map(Number);return (h<12?h+24:h)*60+m};/* work runs across midnight: early hours count as later */
const ups=(j.tasks||[]).map(t=>t.last_update).filter(Boolean).sort((a,b)=>key(a)-key(b));
j.tasks_updated=ups.length?ups[ups.length-1]:'';
const iu=(j.tasks||[]).map(t=>t.updated_at).filter(Boolean).sort();if(iu.length)j.tasks_updated=cairo(new Date(iu[iu.length-1]));
/* public activity: fixed allowlist of generic labels. the commit text is only used to pick a label, never printed */
const LABELS=[[/^merge|idx\.css/i,'ترتيب ملفات التصميم'],[/revert/i,'تراجع عن تعديل'],[/coach|كوتش/i,'تحسين لوحة الكوتش'],[/account|sign-?in|classic|حساب|دخول/i,'تحسين صفحة الحساب'],[/calc|حاسب/i,'تحسين حاسبة السعرات'],[/\bEN\b|english|bidi|lang/i,'تحسين النسخة الإنجليزية'],[/\bblog\b|\bstore\b|flags|\bnav\b|menu|منيو/i,'تحسين التنقل والقوائم'],[/css|دمج/i,'ترتيب ملفات التصميم'],[/status|live|publish/i,'تحديث صفحة المتابعة'],[/home|هوم/i,'تحسين صفحة المتدرب']];
const label=s=>{for(const [re,l] of LABELS)if(re.test(s))return l;return 'تحديث على الموقع'};
const log=sh("git log -60 --format=%ct%x09%s").split('\n').filter(Boolean).map(l=>{const i=l.indexOf('\t');return {t:new Date(+l.slice(0,i)*1000),a:label(l.slice(i+1))}});
const h=[];for(const e of log){if(h.length&&h[h.length-1].action===e.a)continue;h.push({time:cairo(e.t),task:'الموقع',action:e.a});if(h.length>=10)break}
j.history=h;
fs.writeFileSync(F,JSON.stringify(j,null,1)+'\n');
console.log('status.json updated',j.generated_at,j.build.commit);
