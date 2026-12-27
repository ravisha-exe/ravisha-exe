'use strict';
(async function main() {
 const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
 const root=path.join(__dirname,'..');const assets=path.join(root,'assets');fs.mkdirSync(assets,{recursive:true});
 const themes={dark:{bg:'#080b1a',panel:'#11152c',border:'#49457e',text:'#f6f3ff',muted:'#c1c2e7',purple:'#bc83ff',gold:'#ffc86b',blue:'#50e5ff',grid:'#171d39',levels:['#252b46','#51418a','#875adb','#b783ff','#60e7ff']},light:{bg:'#f7f4ff',panel:'#ffffff',border:'#c9b3ed',text:'#221445',muted:'#5a497c',purple:'#7c36d9',gold:'#a16012',blue:'#097fa7',grid:'#ece6fa',levels:['#e9e3f4','#c8afe9','#a485df','#7045ba','#117da8']}};
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const font='-apple-system,BlinkMacSystemFont,Segoe UI,Arial,sans-serif';
 const T=(x,y,s,c,size=18,weight=500,more='')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${weight}" ${more}>${esc(s)}</text>`;
 const line=(x,y,X,Y,c,more='')=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" fill="none" stroke-width="1.3" ${more}/>`;
 const rect=(x,y,w,h,c,b='none',r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${b}"/>`;
 const circle=(x,y,r,c,more='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${more}/>`;
 function svg(t,w,h,title,desc,body){return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">${esc(desc)}</desc><defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${t.bg}"/><stop offset=".55" stop-color="${t.panel}"/><stop offset="1" stop-color="${t.bg}"/></linearGradient>
<linearGradient id="chip" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${t.purple}" stop-opacity=".52"/><stop offset=".55" stop-color="${t.panel}"/><stop offset="1" stop-color="${t.blue}" stop-opacity=".32"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${t.gold}" stop-opacity=".6"/><stop offset=".48" stop-color="${t.grid}"/><stop offset="1" stop-color="${t.gold}" stop-opacity=".3"/></linearGradient>
<linearGradient id="edge"><stop stop-color="${t.purple}"/><stop offset=".48" stop-color="${t.blue}"/><stop offset="1" stop-color="${t.gold}"/></linearGradient>
<radialGradient id="ambient"><stop stop-color="${t.purple}" stop-opacity=".25"/><stop offset="1" stop-color="${t.purple}" stop-opacity="0"/></radialGradient>
<filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" stroke="${t.purple}" stroke-opacity=".075" fill="none"/></pattern>
<style>text{font-family:${font}}.pulse{animation:pulse 2.7s ease-in-out infinite;filter:url(#glow)}.flow{stroke-dasharray:7 19;animation:flow 2.4s linear infinite;filter:url(#glow)}.slowflow{stroke-dasharray:4 20;animation:flow 5s linear infinite;filter:url(#glow)}.float{animation:float 4.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.orbit{animation:orbit 18s linear infinite;transform-origin:center;transform-box:fill-box}.twinkle{animation:twinkle 3.6s ease-in-out infinite}.runner{animation:runner 12s linear infinite}.scanner{animation:scanner 12s linear infinite}.lift{animation:float 3.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes pulse{0%,100%{opacity:.55}50%{opacity:1}}@keyframes flow{to{stroke-dashoffset:-78}}@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes orbit{to{transform:rotate(360deg)}}@keyframes twinkle{0%,100%{opacity:.2}50%{opacity:.9}}@keyframes runner{0%{transform:translateX(0)}49%{transform:translateX(780px)}51%{transform:translateX(780px)}100%{transform:translateX(0)}}@keyframes scanner{0%{transform:translateX(0)}49%{transform:translateX(780px)}51%{transform:translateX(780px)}100%{transform:translateX(0)}}@media(prefers-reduced-motion:reduce){.pulse,.flow,.slowflow,.float,.orbit,.twinkle,.runner,.scanner,.lift{animation:none}.flow,.slowflow{opacity:.7}}</style></defs>${rect(.5,.5,w-1,h-1,'url(#bg)',t.border,18)}${rect(1,1,w-2,h-2,'url(#grid)','none',18)}<ellipse cx="${w*.78}" cy="${h*.35}" rx="${w*.33}" ry="${Math.min(290,h*.75)}" fill="url(#ambient)"/><path d="M28 1H${w-28}" stroke="url(#edge)" stroke-width="2" opacity=".85"/><g>${body}</g></svg>\n`}
 const W=900;
 const chipArtwork=fs.readFileSync(path.join(assets,'neural-chip.webp')).toString('base64');
 function write(name,t,body,h,title,desc){fs.writeFileSync(path.join(assets,`neural-${name}-${t}.svg`),svg(themes[t],W,h,title,desc,body));}
 function chip(t,cx,cy,w=150,h=68){
let s=`<path d="M${cx-w-10} ${cy+7}L${cx} ${cy-h+2}L${cx+w+10} ${cy+7}L${cx} ${cy+h+15}Z" fill="${t.grid}" stroke="${t.gold}" stroke-width="1.2" opacity=".9"/>`;
for(let i=1;i<13;i++){const u=i/13;for(const flip of [-1,1]){const x=cx+flip*w*u,y=cy+h*(1-u);s+=`<path d="M${x} ${y+5}l${flip*8} 4v8" fill="none" stroke="${t.gold}" stroke-width="2" opacity=".75"/>`;}}
s+=`<path d="M${cx-w} ${cy}L${cx} ${cy-h}L${cx+w} ${cy}L${cx} ${cy+h}Z" fill="${t.panel}" stroke="${t.purple}" stroke-width="2"/><path d="M${cx-w} ${cy}v14l${w} ${h} ${w} -${h}v-14L${cx} ${cy+h}Z" fill="url(#metal)" stroke="${t.gold}" stroke-width="1.5"/><path d="M${cx-w+8} ${cy}L${cx} ${cy-h+5}L${cx+w-8} ${cy}L${cx} ${cy+h-5}Z" fill="url(#chip)" stroke="url(#edge)" stroke-width="2.3" filter="url(#glow)"/><path d="M${cx-w+20} ${cy}L${cx} ${cy-h+13}L${cx+w-20} ${cy}L${cx} ${cy+h-13}Z" fill="none" stroke="${t.blue}" stroke-width=".8" opacity=".6"/><path d="M${cx-w+8} ${cy}L${cx} ${cy-h+5}L${cx+w-8} ${cy}L${cx} ${cy+h-5}Z" stroke="${t.blue}" fill="none" stroke-width="2" class="flow"/>`;
for(const [x,y] of [[cx-w+10,cy],[cx,cy-h+7],[cx+w-10,cy],[cx,cy+h-7]])s+=circle(x,y,3,t.gold,'filter="url(#glow)"')+circle(x,y,1.2,t.bg);
return s;}
 function network(t,cx,cy,scale=1){const pts=[[-72,-8],[-43,-30],[-30,20],[0,-43],[0,1],[26,24],[35,-23],[69,-2]].map(([x,y])=>[cx+x*scale,cy+y*scale]);const links=[[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[3,4],[3,6],[4,5],[4,6],[4,7],[5,7],[6,7]];return links.map(([a,b],i)=>line(...pts[a],...pts[b],t.purple,'opacity=".72"')+line(...pts[a],...pts[b],i%2?t.blue:t.gold,`class="slowflow" style="animation-delay:-${i*.21}s"`)).join('')+pts.map(([x,y],i)=>circle(x,y,(i===4?7:4.6)*scale,i===4?t.gold:t.purple,`class="pulse" style="animation-delay:-${i*.32}s"`)+circle(x,y,(i===4?2.8:1.8)*scale,t.text)).join('');}
 function hero(k,t){
let b='';for(let i=0;i<13;i++){const y=32+i*17,dy=(i%2?24:-24),d=`M${480+i%3*20} ${y}h${32+i*6}l${22+i%5*3} ${dy}h${101-i*4}`;b+=`<path d="${d}" stroke="${i%3===0?t.gold:t.purple}" opacity=".43" fill="none" stroke-width="1.2"/><path d="${d}" stroke="${i%3===0?t.gold:t.blue}" class="flow" style="animation-delay:-${i*.2}s" fill="none" stroke-width="2"/>`;}
for(let j=0;j<7;j++){const rad=114+j*8;b+=`<ellipse cx="704" cy="122" rx="${rad}" ry="${rad*.44}" stroke="${j%2?t.blue:t.purple}" stroke-opacity=".13" fill="none" transform="rotate(-12 704 122)"/>`;}
b+=`<g class="orbit"><circle cx="712" cy="130" r="126" fill="none" stroke="${t.purple}" stroke-opacity=".24" stroke-dasharray="2 16"/><circle cx="712" cy="4" r="4" fill="${t.blue}" filter="url(#glow)"/><circle cx="838" cy="130" r="3" fill="${t.gold}" filter="url(#glow)"/></g>`;
b+=`<g class="float"><image x="478" y="-12" width="415" height="277" href="data:image/webp;base64,${chipArtwork}" preserveAspectRatio="xMidYMid meet"/>${rect(663,203,100,25,t.bg,t.gold,7)+T(713,220,'RR / NEURAL',t.gold,12,750,'text-anchor="middle"')}</g>`;
for(let j=0;j<5;j++)for(let i=0;i<100;i++){const x=22+i*8.7,y=248+Math.sin(i*.11+j*.4)*9-j*3;b+=circle(x,y,1.15,j%3?t.purple:t.blue,`opacity="${.18+j*.075}" class="twinkle" style="animation-delay:-${(i*.055+j*.18).toFixed(2)}s"`);}
b+=T(37,39,'RAVISHA.EXE  /  NEURAL CORE',t.gold,14,750,'letter-spacing="2"')+T(34,101,'Ravisha Rathod',t.text,49,750)+T(37,136,'B.Tech CSE · Artificial Intelligence & Machine Learning',t.muted,17,500)+`<rect x="37" y="157" width="3" height="40" rx="1" fill="url(#edge)" class="pulse"/>`+T(51,181,'Learning systems. Building real tools.',t.text,19,570)+T(37,220,'RESEARCH  /  ALGORITHMS  /  ENGINEERING',t.blue,11,700,'letter-spacing="2"');write('hero',k,b,272,'Ravisha Rathod — Neural Core','AI and ML engineering student. Animated neural chip, traveling circuit signals and data wave.');}
 function architecture(k,t){
   let b=T(30,39,'01 / NEURAL ARCHITECTURE',t.purple,23,730)+T(31,66,'A map of the areas I work with and continue to explore.',t.muted,15);
   const layers=[{y:126,label:'AI & ML',detail:'Intelligent systems',color:t.purple},{y:184,label:'Data & NLP',detail:'Data and language',color:t.blue},{y:242,label:'Algorithms & DSA',detail:'Problem solving',color:t.gold},{y:300,label:'Cloud & APIs',detail:'Integration and deployment',color:t.purple}];
   for(const [i,l] of layers.entries()){
    b+=`<g class="float" style="animation-delay:-${i*.62}s">`+chip(t,313,l.y,115,43);
    if(i===0)b+=network(t,313,l.y-2,.75);
    if(i===1)for(let q=0;q<5;q++){const xx=270+q*18,yy=l.y+(q%2?4:-9);b+=rect(xx,yy,10,10,t.blue,'none',2);}
    if(i===2)for(let q=0;q<4;q++)b+=`<path d="M${268+q*10} ${l.y-9+q*5}h35l12 8h24" stroke="${t.gold}" stroke-width="2" fill="none"/>`;
    if(i===3)b+=`<path d="M278 ${l.y}q0 -12 12 -12q8 -20 23 -8q19 -4 23 10q17 1 17 14q0 12 -12 12h-52q-11 0 -11 -16Z" stroke="${t.blue}" fill="none" stroke-width="1.8"/>`;
    b+='</g>'+`<path d="M428 ${l.y}h35l18 -12h23" stroke="${l.color}" stroke-width="1.5" fill="none"/><path d="M428 ${l.y}h35l18 -12h23" stroke="${l.color}" stroke-width="2.5" fill="none" class="flow" style="animation-delay:-${i*.5}s"/>`+circle(428,l.y,3,l.color,'class="pulse"')+rect(504,l.y-23,353,47,t.panel,t.border,8)+T(518,l.y-3,l.label,t.text,16,700)+T(518,l.y+15,l.detail,t.muted,12,500);
   }
   b+=line(313,349,313,371,t.gold)+line(313,371,504,371,t.gold)+circle(504,371,3,t.gold)+T(518,375,'Cybersecurity · privacy-aware design',t.muted,14,600);
   write('architecture',k,b,405,'Neural architecture','AI/ML, Data/NLP, Algorithms/DSA, Cloud/APIs, and cybersecurity learning areas.');
 }
 function project(k,t){
   let b=T(30,37,'03 / RESEARCH & ENGINEERING',t.purple,23,730)+T(30,62,'Selected work: applied AI research and developer infrastructure.',t.muted,15);
   b+=rect(30,84,408,166,t.panel,t.border)+rect(462,84,408,166,t.panel,t.border);
   const box=(x,y,s,c)=>rect(x,y,102,42,t.bg,c,7)+T(x+51,y+26,s,t.text,13,650,'text-anchor="middle"');
   b+=box(46,105,'arXiv',t.purple)+T(156,132,'→',t.gold,20,700,'class="pulse"')+box(177,105,'IBM Granite',t.gold)+T(288,132,'→',t.gold,20,700,'class="pulse"')+box(310,105,'Review',t.purple);
   b+=T(46,186,'IBM Granite Research Agent',t.text,19,700)+T(46,213,'Research papers → LLM → literature review',t.muted,13)+T(46,234,'Python · Flask · arXiv · watsonx.ai',t.gold,12,600);
   b+=rect(483,104,365,43,t.bg,t.border,7)+T(497,131,'Public profile lookup',t.muted,14)+circle(827,126,8,t.purple,'class="pulse"');
   for(let i=0;i<9;i++)b+=rect(660+i*20,160-(i%4)*3,12,8+(i%4)*3,i%2?t.purple:t.blue,'none',2);
   b+=T(478,186,'Developer API Suite',t.text,19,700)+T(478,213,'Profile analytics, dashboards and API tooling',t.muted,13)+T(478,234,'REST · Cloudflare Workers · Postman',t.gold,12,600);
   write('projects',k,b,273,'Research and engineering projects','IBM Granite Research Agent and developer API suite. Project links are listed beneath this visual.');
 }
 function apiMap(k,t){
   let b=T(30,38,'04 / API CONSTELLATION',t.purple,23,730)+T(30,63,'10 independently deployed projects · 8 direct lookups · 2 import tools',t.muted,15);
   const groups=[{x:30,w:315,title:'CODING & DEVELOPMENT',names:['GitHub','LeetCode','CodeChef','Codeforces','Codewars','AtCoder'],c:t.purple},{x:365,w:242,title:'AI ECOSYSTEM',names:['Kaggle','Hugging Face'],c:t.blue},{x:627,w:243,title:'IMPORT TOOLS',names:['HackerRank','GeeksforGeeks'],c:t.gold}];
   for(const g of groups){b+=rect(g.x,87,g.w,124,t.panel,t.border,12)+T(g.x+13,112,g.title,g.c,13,700,'letter-spacing=".6"');const cols=g.names.length>2?2:1,cw=(g.w-30)/cols;g.names.forEach((s,i)=>{const x=g.x+13+(i%cols)*cw,y=126+Math.floor(i/cols)*25;b+=circle(x+4,y+7,3,g.c,`class="pulse" style="animation-delay:-${i*.4}s"`)+T(x+12,y+12,s,t.text,13,500);});const center=g.x+g.w/2;b+=`<path d="M${center} 211V232H450V255" fill="none" stroke="${g.c}" stroke-width="1.4" opacity=".7"/><path d="M${center} 211V232H450V255" fill="none" stroke="${g.c}" stroke-width="2.4" class="flow"/>`;}
   b+=`<g class="float">`+chip(t,450,266,45,20)+T(450,270,'API',t.text,12,700,'text-anchor="middle"')+'</g>';
   write('api-map',k,b,310,'API constellation','Six coding/development dashboards, two AI ecosystem dashboards, and two local import tools.');
 }
 function verifyCalendar(d){
  assert(d&&Array.isArray(d.days)&&[365,366].includes(d.days.length),'Incomplete calendar');
  for(let i=0;i<d.days.length;i++){const a=d.days[i];assert(/^\d{4}-\d\d-\d\d$/.test(a.date)&&Number.isSafeInteger(a.count)&&a.count>=0&&Number.isInteger(a.level)&&a.level>=0&&a.level<=4);if(i)assert(Date.parse(a.date)-Date.parse(d.days[i-1].date)===86400000);}
  assert.equal(d.days.reduce((s,a)=>s+a.count,0),d.total_contributions);
  return d;
 }
 function verifyLC(d){assert(d.username.toLowerCase()==='ravisha3110');assert(Number.isInteger(d.solved)&&d.solved>=0&&Number.isInteger(d.activity.totalActiveDays)&&Number.isInteger(d.activity.currentStreak));assert(d.breakdown.length===3);return d;}
 async function json(url){let e;for(let i=0;i<3;i++)try{const r=await fetch(url,{signal:AbortSignal.timeout(22000),headers:{accept:'application/json'}});if(!r.ok)throw Error(`${r.status} ${url}`);return await r.json();}catch(err){e=err;if(i<2)await new Promise(r=>setTimeout(r,1200*(i+1)));}throw e;}
 function stats(k,t,gh,lc){
  const dates=gh.days;const active=dates.filter(x=>x.count>0).length;const sum=dates.reduce((s,x)=>s+x.count,0);let b=T(30,38,'05 / LEARNING DNA',t.purple,23,730)+T(30,63,'Daily public GitHub contributions · weekly DNA · LeetCode progress',t.muted,14);
  const stats=[['GitHub contributions',String(sum)],['GitHub active days',String(active)],['LeetCode solved',String(lc.solved)],['LeetCode streak',`${lc.activity.currentStreak} days`]];
  stats.forEach(([label,val],i)=>{const x=30+210*i;b+=rect(x,78,202,83,t.panel,t.border,10)+T(x+12,102,label,t.muted,13,550)+T(x+12,142,val,t.text,30,710);});
  // Weekly DNA: intensity corresponds to actual contribution sum, not activity animation.
  const weekly=Array.from({length:Math.ceil(dates.length/7)},(_,i)=>dates.slice(i*7,(i+1)*7).reduce((s,a)=>s+a.count,0));const max=Math.max(1,...weekly);
  b+=T(31,190,'CONTRIBUTION DNA  /  WEEKLY TOTALS',t.gold,12,700,'letter-spacing="1"');
  for(let i=0;i<weekly.length;i++){const x=35+i*15.7,y1=230+18*Math.sin(i*.35),y2=230-18*Math.sin(i*.35),op=weekly[i]?(.55+.45*weekly[i]/max):.32;b+=`<g opacity="${op}"><title>Week ${i+1}: ${weekly[i]} contributions</title>`+line(x,y1,x,y2,t.border)+circle(x,y1,weekly[i]?4.3:2.4,t.purple,weekly[i]?`class="pulse" style="animation-delay:-${i*.17}s"`:'')+circle(x,y2,weekly[i]?4.3:2.4,t.blue,weekly[i]?`class="pulse" style="animation-delay:-${i*.17+.6}s"`:'')+'</g>';}
  b+=`<path d="M35 230H865" stroke="${t.blue}" stroke-opacity=".4" stroke-width="1.1" class="slowflow" fill="none"/>`;b+=T(31,283,'GITHUB CITY  /  LAST 12 MONTHS',t.gold,12,700,'letter-spacing="1"');
  // Draw the seven rows back to front, keeping the isometric base and actual daily GitHub level.
  const offsets=[0,5,10,15,20,25,30];
  for(let row=6;row>=0;row--){for(let col=0;col<Math.ceil(dates.length/7);col++){const index=col*7+row,a=dates[index];if(!a)continue;const x=36+col*14.6+offsets[row],y=312+row*8.6,hh=a.level?4+a.level*7:0;const c=t.levels[a.level];b+=`<g ${a.level?`class="pulse" style="animation-delay:-${(col*.13+row*.23).toFixed(2)}s"`:''}><title>${a.date}: ${a.count} contributions</title><path d="M${x} ${y-hh}l6 -3 6 3 -6 3Z" fill="${c}" stroke="${t.bg}" stroke-width=".3"/>${hh?`<path d="M${x} ${y-hh}v${hh}l6 3v-${hh}Z" fill="${c}" opacity=".7"/><path d="M${x+6} ${y-hh+3}v${hh}l6 -3v-${hh}Z" fill="${c}" opacity=".48"/>`:''}</g>`;}}
  b+=T(31,391,`${dates[0].date}  →  ${dates.at(-1).date}`,t.muted,12)+T(862,391,'height = GitHub activity level',t.muted,12,500,'text-anchor="end"');
  const diff=lc.breakdown.map(x=>`${x.difficulty} ${x.solved}`).join('   ·   ');b+=line(30,405,870,405,t.border)+T(30,430,diff,t.text,14,600)+T(870,430,`LeetCode active days: ${lc.activity.totalActiveDays}`,t.muted,13,550,'text-anchor="end"');
  if(gh.reported_total_contributions!==sum)b+=T(30,449,`GitHub headline: ${gh.reported_total_contributions}; shown figure is the verified sum of daily cells.`,t.muted,11);
  b+=T(30,473,`Snapshot: ${new Date().toISOString().slice(0,10)} UTC · Sources: public profile calendars / Ravisha's APIs`,t.muted,11);
  write('learning-dna',k,b,491,'Learning DNA and real coding statistics',`GitHub daily sum ${sum}, ${active} active days; LeetCode ${lc.solved} solved and current ${lc.activity.currentStreak} day streak. Snapshot date in graphic.`);
 }
 function toolkit(k,t){
 let b=T(30,39,'02 / TECH GALAXY',t.purple,24,750)+T(30,63,'Tools I have used across research, web development and deployed APIs.',t.muted,14);
 // Original, branded-in-style but text-only technology tokens; not third-party logo art.
 const data=[['PY','Python','#4ba9e9'],['JS','JavaScript','#ead44c'],['TS','TypeScript','#529dff'],['R','React','#5bdfff'],['N','Node.js','#93db67'],['FL','Flask','#d5c7ee'],['ML','IBM Granite','#b892fe'],['DB','MongoDB','#55d889'],['SQL','SQLite','#52bde4'],['API','Cloudflare','#ffae50'],['PM','Postman','#ff825c'],['GIT','Git','#ff8e80']];
 b+=`<ellipse cx="450" cy="210" rx="339" ry="112" fill="none" stroke="${t.blue}" stroke-opacity=".45" stroke-width="1.2"/><ellipse cx="450" cy="210" rx="282" ry="95" fill="none" stroke="${t.purple}" stroke-opacity=".7" stroke-width="2" class="flow"/><ellipse cx="450" cy="210" rx="188" ry="75" fill="none" stroke="${t.gold}" stroke-opacity=".55" stroke-width="1.5" class="slowflow"/>`;
 for(let i=0;i<data.length;i++){const [glyph,label,color]=data[i],row=i<6?0:1,c=i%6,x=94+c*142,y=row?300:105;
 b+=`<path d="M${x} ${y+(row?-14:44)} Q${x} 210 450 210" stroke="${color}" fill="none" opacity=".22"/><path d="M${x} ${y+(row?-14:44)} Q${x} 210 450 210" stroke="${color}" fill="none" stroke-width="1.2" opacity=".5" class="slowflow" style="animation-delay:-${i*.44}s"/>`;
 b+=`<g class="lift" style="animation-delay:-${i*.54}s">`+rect(x-46,y+6,92,59,'url(#metal)',color,9)+rect(x-46,y,92,59,'url(#chip)',color,9)+`<rect x="${x-41}" y="${y+4}" width="82" height="13" rx="4" fill="${color}" opacity=".22"/>`+T(x,y+27,glyph,color,glyph.length>2?18:23,800,'text-anchor="middle" filter="url(#glow)"')+T(x,y+47,label,t.text,11.5,650,'text-anchor="middle"')+circle(x-39,y+7,2,color)+circle(x+39,y+7,2,color)+'</g>';}
 b+=`<g class="float"><image x="330" y="145" width="240" height="160" href="data:image/webp;base64,${chipArtwork}" preserveAspectRatio="xMidYMid meet"/>`+rect(386,264,128,25,t.bg,t.gold,8)+T(450,281,'NEURAL TOOLKIT',t.gold,12,700,'text-anchor="middle"')+'</g>';
 b+=T(30,391,'LANGUAGES · AI RESEARCH · WEB · DATA · CLOUD · DEVELOPER TOOLS',t.muted,11.5,700,'letter-spacing="1"');
 write('toolkit',k,b,411,'Tech galaxy','Animated technology tokens representing Python, JavaScript, TypeScript, React, Node.js, Flask, IBM Granite, MongoDB, SQLite, Cloudflare, Postman and Git.');
}
function runner(k,t,gh){
 let b=T(30,38,'06 / NEURAL RUNNER',t.purple,24,750)+T(30,64,'A tiny AI explorer scans your real GitHub contribution year.',t.muted,14);
 const dates=gh.days;const x0=39,dx=15.25,y0=120,dy=16.5;
 const names=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];let lastMonth='';
 for(let col=0;col<Math.ceil(dates.length/7);col++){for(let row=0;row<7;row++){const a=dates[col*7+row];if(!a)continue;const x=x0+col*dx,y=y0+row*dy;const color=t.levels[a.level];b+=`<g><title>${a.date}: ${a.count} contributions</title><rect x="${x}" y="${y}" width="12.3" height="12.3" rx="2.8" fill="${color}" ${a.level?'stroke="'+t.purple+'" stroke-width=".35"':''}/></g>`;if(a.date.slice(5,7)!==lastMonth){lastMonth=a.date.slice(5,7);if(col>0&&col<52)b+=T(x,108,names[Number(lastMonth)-1],t.muted,10,600);}}}
 b+=`<path d="M40 95H844" stroke="${t.gold}" stroke-width="1.3" stroke-dasharray="3 7" fill="none" opacity=".65"/><g class="scanner"><rect x="40" y="115" width="9" height="120" fill="${t.blue}" opacity=".19"/><path d="M44.5 116V233" stroke="${t.blue}" stroke-width="1.2" filter="url(#glow)"/></g>`;
 // Small original hovering rover; scan does not alter contribution tile intensity.
 b+=`<g class="runner"><path d="M39 77l-9 9h33l-9-9Z" fill="url(#metal)" stroke="${t.gold}" stroke-width="1.1"/><rect x="32" y="71" width="28" height="17" rx="6" fill="url(#chip)" stroke="${t.blue}" stroke-width="1.5"/><path d="M46 71v-5" stroke="${t.purple}" stroke-width="1.5"/><circle cx="46" cy="65" r="2.4" fill="${t.purple}" class="pulse"/><circle cx="40" cy="79" r="2.6" fill="${t.blue}" class="pulse"/><circle cx="52" cy="79" r="2.6" fill="${t.blue}" class="pulse"/><path d="M38 89l4 5 4-5 4 5 4-5" stroke="${t.gold}" fill="none" class="pulse"/></g>`;
 b+=T(30,259,`${dates[0].date}  →  ${dates.at(-1).date}`,t.muted,12);
 b+=T(500,259,'Less',t.muted,11);for(let i=0;i<5;i++)b+=rect(538+i*19,248,15,15,t.levels[i],'none',3);b+=T(640,259,'More',t.muted,11)+T(868,285,'Decorative explorer · fixed actual contribution data',t.muted,11,500,'text-anchor="end"');
 write('runner',k,b,306,'Neural runner contribution calendar','Original animated AI rover scans the actual 365-day public GitHub contribution calendar. Color represents actual GitHub level.');
}
function telemetry(k,t,repos,profile){
 const mapped=repos.reduce((m,r)=>{if(r.language)m[r.language]=(m[r.language]||0)+1;return m;},{});
 const ranks=Object.entries(mapped).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,6);const top=Math.max(1,...ranks.map(x=>x[1]));
 const stars=repos.reduce((s,r)=>s+r.stargazers_count,0),forks=repos.reduce((s,r)=>s+r.forks_count,0);
 let b=T(30,40,'07 / REPOSITORY TELEMETRY',t.purple,24,750)+T(30,65,'Verified public repository metadata · automatically refreshed',t.muted,14);
 const values=[['Public repos',profile.public_repos],['Stars on public repos',stars],['Forks on public repos',forks],['Primary languages',Object.keys(mapped).length]];
 values.forEach(([label,value],i)=>{const x=30+i*210;b+=rect(x,82,202,86,t.panel,t.border,10)+T(x+14,108,label,t.muted,13,600)+T(x+14,148,String(value),i%2?t.blue:t.gold,30,760,'filter="url(#glow)"')});
 b+=T(30,201,'TOP PRIMARY LANGUAGES  /  PUBLIC REPOSITORY COUNTS',t.gold,12,700,'letter-spacing=".7"');
 ranks.forEach(([lang,count],i)=>{const y=224+i*29;b+=T(30,y+11,lang,t.text,14,600)+rect(162,y,598,14,t.grid,t.border,7)+rect(162,y,598*count/top,14,i%3===0?t.purple:i%3===1?t.blue:t.gold,'none',7)+T(779,y+12,String(count),t.text,14,650)});
 b+=T(30,411,`Snapshot: ${new Date().toISOString().slice(0,10)} UTC · ${repos.length} public repositories inspected · language counts are not percentages of code`,t.muted,11);
 write('telemetry',k,b,432,'Real repository telemetry','Public repositories, total stars and forks across public repositories, primary language counts.');
}
async function getRepos(){const base='https://githubapi.devhubx.workers.dev/api/v1/users/ravisha-exe/repos';const rows=[];for(let p=1;p<=10;p++){const res=await json(`${base}?per_page=50&page=${p}`);assert(Array.isArray(res.data?.items));for(const item of res.data.items){assert(Number.isInteger(item.stargazers_count)&&Number.isInteger(item.forks_count)); if(item.visibility==='private')throw Error('Unexpected private repository');rows.push(item);}if(!res.data.has_next)return rows;}throw Error('Too many repo pages to verify');}
 function connect(){const links=[['linkedin','LinkedIn','in','#55b7ff'],['github','GitHub','GH','#bd92ff'],['leetcode','LeetCode','LC','#ffc86b'],['portfolio','Portfolio code','↗','#50e5ff']];for(const [key,label,icon,c] of links){const t=themes.dark;const b=rect(6,8,29,28,t.bg,c,7)+T(20.5,27,icon,c,12,800,'text-anchor="middle"')+T(44,27,label,t.text,13,700);fs.writeFileSync(path.join(assets,`connect-${key}.svg`),svg(t,150,44,label,`Link to Ravisha ${label}`,b));}}
 const [gh,lc,repos,profile]=await Promise.all([json('https://githubapi.devhubx.workers.dev/api/v1/users/ravisha-exe/contributions').then(x=>verifyCalendar(x.data)),json('https://leetcodeapi.devhubx.workers.dev/api/v1/insights/Ravisha3110').then(verifyLC),getRepos(),json('https://githubapi.devhubx.workers.dev/api/v1/users/ravisha-exe').then(x=>{assert(x.data.login==='ravisha-exe'&&Number.isInteger(x.data.public_repos));return x.data;})]);
 for(const [k,t] of Object.entries(themes)){hero(k,t);architecture(k,t);toolkit(k,t);project(k,t);apiMap(k,t);stats(k,t,gh,lc);runner(k,t,gh);telemetry(k,t,repos,profile);}
 connect();
 console.log(JSON.stringify({github:gh.total_contributions,activeDays:gh.active_days,leetcode:lc.solved,leetcodeStreak:lc.activity.currentStreak,assets:fs.readdirSync(assets).length}));
})().catch(e=>{console.error(e);process.exitCode=1;});
