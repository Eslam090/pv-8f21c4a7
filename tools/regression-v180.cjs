const fs=require('fs'),path=require('path'),http=require('http');
const {chromium}=require('/opt/hatch/skills/spaces/ts-runtime/dist/node_modules/playwright-core');
const root=path.join(process.env.HOME,'workspace/your_files/site-zero-errors-v180-2026-12-17/final-files');
const shots=path.join(process.env.HOME,'workspace/your_files/site-zero-errors-v180-2026-12-17/shots');
fs.mkdirSync(shots,{recursive:true});
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2'};
const server=http.createServer(async(req,res)=>{
 let u=decodeURIComponent(new URL(req.url,'http://x').pathname); if(u==='/')u='/index.html';
 const f=path.join(root,u);
 if(fs.existsSync(f)&&fs.statSync(f).isFile()){res.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});return fs.createReadStream(f).pipe(res)}
 try{const r=await fetch('https://dr-eslam.de5.net'+req.url);const b=Buffer.from(await r.arrayBuffer());
  res.writeHead(r.status,{'content-type':r.headers.get('content-type')||'application/octet-stream'});res.end(b)}
 catch(e){res.writeHead(502);res.end('bad gateway')}
});
const pages=(process.argv[2]?process.argv[2].split(','):fs.readdirSync(root).filter(x=>x.endsWith('.html')).sort());
const wide=new Set(['index.html','plans.html','calculator.html','faq.html','trainee.html','posts.html','terms.html','signup.html','pwchange.html','requests.html','login.html']);
const measure=()=>{const vw=innerWidth,out={scrollW:document.documentElement.scrollWidth,vw,outside:0,vertical:0,clipped:0,touch:0,broken:0,overlap:0,examples:[]};
 const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'&&r.bottom>0&&r.top<innerHeight};
 const els=[...document.querySelectorAll('body *')].filter(vis);
 for(const e of els){const r=e.getBoundingClientRect();
  if(r.left<-2||r.right>vw+2){out.outside++;if(out.examples.length<8)out.examples.push('outside '+e.tagName+'.'+e.className+' '+Math.round(r.left)+','+Math.round(r.right))}
  const t=(e.childNodes.length&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))?e.textContent.trim():'';
  if(t&&r.width<42&&r.height>90){out.vertical++;if(out.examples.length<8)out.examples.push('vertical '+e.className+' '+t.slice(0,30))}
  const s=getComputedStyle(e);
  if(t&&(s.overflow==='hidden'||s.overflowY==='hidden')&&(e.scrollHeight>e.clientHeight+3||e.scrollWidth>e.clientWidth+3)&&!e.classList.contains('cap')){out.clipped++;if(out.examples.length<8)out.examples.push('clipped '+e.className+' '+t.slice(0,30))}
  if(e.matches('a,button,input,select,textarea,summary')&&(r.width<47.5||r.height<47.5)){out.touch++;if(out.examples.length<8)out.examples.push('touch '+e.tagName+'.'+e.className+' '+Math.round(r.width)+'x'+Math.round(r.height)+' '+t.slice(0,20))}
  if(e.tagName==='IMG'&&e.complete&&e.naturalWidth===0){out.broken++;if(out.examples.length<8)out.examples.push('broken '+e.getAttribute('src'))}
 }
 const leaves=els.filter(e=>{const t=e.textContent.trim();let f=false;for(let x=e;x;x=x.parentElement)if(getComputedStyle(x).position==='fixed')f=true;return t&&e.children.length===0&&e.getBoundingClientRect().height<220&&!f});
 for(let i=0;i<leaves.length;i++)for(let j=i+1;j<leaves.length;j++){const a=leaves[i].getBoundingClientRect(),b=leaves[j].getBoundingClientRect();
  const ix=Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left)),iy=Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
  if(ix*iy>0.35*Math.min(a.width*a.height,b.width*b.height)&&ix>8&&iy>8){out.overlap++;if(out.examples.length<8)out.examples.push('overlap '+leaves[i].className+'/'+leaves[j].className)}}
 return out};
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=server.address().port;
 const browser=await chromium.launch({executablePath:'/home/hatch/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome',args:['--no-sandbox']});
 const results=[];
 for(const page of pages)for(const width of (wide.has(page)||page.startsWith('coach-')?[390,1280]:[390])){
  const ctx=await browser.newContext({viewport:{width,height:width===390?844:900},locale:'ar-EG'});
  const pg=await ctx.newPage();const errors=[];pg.on('pageerror',e=>errors.push(String(e).slice(0,160)));
  try{await pg.goto(`http://127.0.0.1:${port}/${page}?v=180`,{waitUntil:'domcontentloaded',timeout:30000});await pg.waitForTimeout(1800);
   const m=await pg.evaluate(measure);results.push({page,width,...m,errors});
   const shotMap={'index.html':'public-home-390.png','gold-home.html':'trainee-home-390.png','day4.html':'trainee-day-390.png','diet.html':'trainee-nutrition-390.png','signup.html':'signup-390.png','posts.html':'posts-390.png','coach-home.html':'coach-390.png'};
   if(width===390&&shotMap[page])await pg.screenshot({path:path.join(shots,shotMap[page])});
  }catch(e){results.push({page,width,error:String(e).slice(0,200),errors})}
  await ctx.close();
 }
 await browser.close();server.close();
 fs.writeFileSync(path.join(shots,'..','work','regression-results.json'),JSON.stringify(results,null,2));
 for(const r of results)console.log(r.page,r.width,'scroll',r.scrollW,'out',r.outside,'vert',r.vertical,'clip',r.clipped,'touch',r.touch,'broken',r.broken,'overlap',r.overlap,'err',r.errors?.length,r.examples?.join(' | ')||r.error||'');
})();
