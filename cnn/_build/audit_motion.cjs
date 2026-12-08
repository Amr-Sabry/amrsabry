// Frame-by-frame collision audit of every motion template (every 2nd frame at 25 fps) + contact sheets.
// Run from the repo root: NODE_PATH=$(npm root -g) node cnn/_build/audit_motion.cjs   (output: cnn/_build/audit/, not committed)
const http=require('http'),fs=require('fs'),path=require('path');const{chromium}=require('playwright');
const ROOT=path.resolve(__dirname,'..','..'),OUT=path.join(__dirname,'audit');fs.mkdirSync(OUT,{recursive:true});
const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.json':'application/json'};
const server=http.createServer((q,s)=>{let p=decodeURIComponent(q.url.split('?')[0]);let f=path.join(ROOT,p);if(!path.extname(f)&&fs.existsSync(f+'.html'))f+='.html';
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s)});
const CASES=JSON.parse(process.argv[2]||'null');
(async()=>{await new Promise(r=>server.listen(0,r));const base='http://localhost:'+server.address().port;
 const b=await chromium.launch();const p=await b.newPage();await p.addInitScript(()=>localStorage.clear());
 p.on('pageerror',e=>console.log('PAGEERROR',e.message));
 await p.goto(base+'/cnn/motion');await p.waitForTimeout(1500);
 const ids=await p.evaluate(()=>{window.__cnnba.state.playing=false;return [...document.querySelectorAll('.card')].map(c=>c.dataset.id)});
 const cases=CASES||ids.map(id=>({id}));
 const res=[];
 for(const cs of cases){const r=await p.evaluate(cs=>window.__cnnba.audit(cs.id,cs.over),cs);r.name=cs.name||cs.id;res.push(r);
   console.log(`${r.name.padEnd(22)} dur ${r.dur}s  findings ${r.findings.length}${r.warn?'  warn: '+r.warn:''}`);
   r.findings.slice(0,12).forEach(f=>console.log('    ',f.type,'|',f.a,'|',f.b||'','@',f.t.toFixed(2),f.box?JSON.stringify(f.box):''));
   if(cs.sheet!==false){ // contact sheet: 8 frames across the timeline
     const d=await p.evaluate(cs=>{const A=window.__cnnba,st=A.state,keep=st.tpl,kv=st.vals[cs.id];st.tpl=cs.id;if(cs.over)st.vals[cs.id]={...kv,...cs.over};
       st.scene=A.BUILD[cs.id](st.vals[cs.id]);const sc=st.scene;const times=cs.times||[0.2,0.45,0.7,1.0,1.5,2.2,sc.hold||3,sc.dur-0.9,sc.dur-0.6,sc.dur-0.35];
       const k=0.25,w=1080*k,h=1920*k,cv=document.createElement('canvas');cv.width=w*times.length;cv.height=h+30;const x=cv.getContext('2d');x.fillStyle='#222';x.fillRect(0,0,cv.width,cv.height);
       const f=document.createElement('canvas');f.width=1080;f.height=1920;const fx=f.getContext('2d');
       times.forEach((t,i)=>{A.render(fx,t,{});x.drawImage(f,i*w,0,w,h);x.fillStyle='#fff';x.font='16px sans-serif';x.fillText(t.toFixed(2)+'s',i*w+6,h+20)});
       st.tpl=keep;st.vals[cs.id]=kv;return cv.toDataURL('image/jpeg',0.85)},cs);
     fs.writeFileSync(path.join(OUT,`sheet-${r.name}.jpg`),Buffer.from(d.split(',')[1],'base64'))}
 }
 fs.writeFileSync(path.join(OUT,'audit.json'),JSON.stringify(res,null,1));
 await b.close();server.close()})();
