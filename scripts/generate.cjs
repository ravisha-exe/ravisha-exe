'use strict';
(async function main() {
 const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
 const root=path.join(__dirname,'..');const assets=path.join(root,'assets');fs.mkdirSync(assets,{recursive:true});
 const themes={dark:{bg:'#14141d',panel:'#1b1c28',border:'#39384a',text:'#f0eff5',muted:'#b1afc3',purple:'#c3a7e6',gold:'#d4b681',blue:'#86c3d4',grid:'#202231',levels:['#282937','#514567','#79658f','#aa8cc6','#d6bbf3']},light:{bg:'#f7f5fa',panel:'#ffffff',border:'#ded6e8',text:'#252337',muted:'#625d75',purple:'#7250a2',gold:'#8f692d',blue:'#297589',grid:'#eeebf2',levels:['#e7e2ec','#cebee0','#aa90c7','#8865aa','#694091']}};
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const font='-apple-system,BlinkMacSystemFont,Segoe UI,Arial,sans-serif';
 const T=(x,y,s,c,size=18,weight=500,more='')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${weight}" ${more}>${esc(s)}</text>`;
 const line=(x,y,X,Y,c,more='')=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" fill="none" stroke-width="1.3" ${more}/>`;
 const rect=(x,y,w,h,c,b='none',r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${b}"/>`;
 const circle=(x,y,r,c,more='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${more}/>`;
 function svg(t,w,h,title,desc,body){return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">${esc(desc)}</desc><defs><linearGradient id="chip" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${t.purple}" stop-opacity=".21"/><stop offset="1" stop-color="${t.blue}" stop-opacity=".08"/></linearGradient><style>.pulse{animation:pulse 5s ease-in-out infinite}@keyframes pulse{0%,100%{opacity:.55}50%{opacity:1}}@media(prefers-reduced-motion:reduce){.pulse{animation:none}} text{font-family:${font}}</style></defs>${rect(.5,.5,w-1,h-1,t.bg,t.border,18)}<g>${body}</g></svg>\n`;}
 const W=900;
 function write(name,t,body,h,title,desc){fs.writeFileSync(path.join(assets,`${name}-${t}.svg`),svg(themes[t],W,h,title,desc,body));}
 function chip(t,cx,cy,w=150,h=68){
   return `<path d="M${cx-w} ${cy} L${cx} ${cy-h} L${cx+w} ${cy} L${cx} ${cy+h} Z" fill="${t.panel}" stroke="${t.border}" stroke-width="2"/><path d="M${cx-w} ${cy}v12l${w} ${h} ${w} -${h}v-12L${cx} ${cy+h}Z" fill="${t.grid}" stroke="${t.gold}" stroke-width="1.2"/><path d="M${cx-w+9} ${cy}L${cx} ${cy-h+6}L${cx+w-9} ${cy}L${cx} ${cy+h-6}Z" fill="url(#chip)" stroke="${t.purple}" stroke-width="1.6"/>`;
 }
 function network(t,cx,cy,scale=1){
   const pts=[[-72,-8],[-43,-30],[-30,20],[0,-43],[0,1],[26,24],[35,-23],[69,-2]].map(([x,y])=>[cx+x*scale,cy+y*scale]);
   const links=[[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[3,4],[3,6],[4,5],[4,6],[4,7],[5,7],[6,7]];
   return links.map(([a,b])=>line(...pts[a],...pts[b],t.purple,'opacity=".65"')).join('')+pts.map(([x,y],i)=>circle(x,y,(i===4?5:3.5)*scale,i===4?t.gold:t.purple,i===4?'class="pulse"':'')).join('');
 }
 function hero(k,t){
  let b='';
  for(let i=0;i<8;i++){const y=48+i*25;b+=`<path d="M500 ${y}h${25+i*8}l${25+i*2} ${i%2?24:-24}h${55-i*3}" stroke="${i%3===0?t.gold:t.purple}" opacity=".3" fill="none"/>`;}
  b+=chip(t,703,137,142,67)+chip(t,703,114,113,53)+network(t,703,105,1.02);
  b+=rect(662,157,82,26,t.bg,t.gold,6)+T(703,175,'RR / AI',t.gold,13,700,'text-anchor="middle"');
  b+=T(37,42,'RAVISHA.EXE  /  NEURAL CORE',t.purple,14,700,'letter-spacing="2"');
  b+=T(34,104,'Ravisha Rathod',t.text,49,750)+T(37,140,'B.Tech CSE · Artificial Intelligence & Machine Learning',t.muted,17,500);
  b+=rect(37,161,3,40,t.gold,'none',1)+T(50,184,'Learning systems. Building real tools.',t.text,19,550);
  b+=T(37,233,'RESEARCH  /  ALGORITHMS  /  ENGINEERING',t.muted,11,600,'letter-spacing="2"');
  write('hero',k,b,264,'Ravisha Rathod — Neural Core','AI and ML engineering student. A layered chip with a gentle neural network visual.');
 }
 function architecture(k,t){
   let b=T(30,39,'01 / NEURAL ARCHITECTURE',t.purple,23,730)+T(31,66,'A map of the areas I work with and continue to explore.',t.muted,15);
   const layers=[{y:126,label:'AI & ML',detail:'Intelligent systems',color:t.purple},{y:184,label:'Data & NLP',detail:'Data and language',color:t.blue},{y:242,label:'Algorithms & DSA',detail:'Problem solving',color:t.gold},{y:300,label:'Cloud & APIs',detail:'Integration and deployment',color:t.purple}];
   for(const [i,l] of layers.entries()){
    b+=chip(t,313,l.y,115,43);
    if(i===0)b+=network(t,313,l.y-2,.75);
    if(i===1)for(let q=0;q<5;q++){const xx=270+q*18,yy=l.y+(q%2?4:-9);b+=rect(xx,yy,10,10,t.blue,'none',2);}
    if(i===2)for(let q=0;q<4;q++)b+=`<path d="M${268+q*10} ${l.y-9+q*5}h35l12 8h24" stroke="${t.gold}" stroke-width="2" fill="none"/>`;
    if(i===3)b+=`<path d="M278 ${l.y}q0 -12 12 -12q8 -20 23 -8q19 -4 23 10q17 1 17 14q0 12 -12 12h-52q-11 0 -11 -16Z" stroke="${t.blue}" fill="none" stroke-width="1.8"/>`;
    b+=`<path d="M428 ${l.y}h35l18 -12h23" stroke="${l.color}" stroke-width="1.5" fill="none"/>`+circle(428,l.y,3,l.color)+rect(504,l.y-23,353,47,t.panel,t.border,8)+T(518,l.y-3,l.label,t.text,16,700)+T(518,l.y+15,l.detail,t.muted,12,500);
   }
   b+=line(313,349,313,371,t.gold)+line(313,371,504,371,t.gold)+circle(504,371,3,t.gold)+T(518,375,'Cybersecurity · privacy-aware design',t.muted,14,600);
   write('architecture',k,b,405,'Neural architecture','AI/ML, Data/NLP, Algorithms/DSA, Cloud/APIs, and cybersecurity learning areas.');
 }
 function project(k,t){
   let b=T(30,37,'02 / RESEARCH & ENGINEERING',t.purple,23,730)+T(30,62,'Selected work: applied AI research and developer infrastructure.',t.muted,15);
   b+=rect(30,84,408,166,t.panel,t.border)+rect(462,84,408,166,t.panel,t.border);
   const box=(x,y,s,c)=>rect(x,y,102,42,t.bg,c,7)+T(x+51,y+26,s,t.text,13,650,'text-anchor="middle"');
   b+=box(46,105,'arXiv',t.purple)+T(156,132,'→',t.gold,20)+box(177,105,'IBM Granite',t.gold)+T(288,132,'→',t.gold,20)+box(310,105,'Review',t.purple);
   b+=T(46,186,'IBM Granite Research Agent',t.text,19,700)+T(46,213,'Research papers → LLM → literature review',t.muted,13)+T(46,234,'Python · Flask · arXiv · watsonx.ai',t.gold,12,600);
   b+=rect(483,104,365,43,t.bg,t.border,7)+T(497,131,'Public profile lookup',t.muted,14)+circle(827,126,8,t.purple);
   for(let i=0;i<9;i++)b+=rect(660+i*20,160-(i%4)*3,12,8+(i%4)*3,i%2?t.purple:t.blue,'none',2);
   b+=T(478,186,'Developer API Suite',t.text,19,700)+T(478,213,'Profile analytics, dashboards and API tooling',t.muted,13)+T(478,234,'REST · Cloudflare Workers · Postman',t.gold,12,600);
   write('projects',k,b,273,'Research and engineering projects','IBM Granite Research Agent and developer API suite. Project links are listed beneath this visual.');
 }
 function apiMap(k,t){
   let b=T(30,38,'03 / API CONSTELLATION',t.purple,23,730)+T(30,63,'10 independently deployed projects · 8 direct lookups · 2 import tools',t.muted,15);
   const groups=[{x:30,w:315,title:'CODING & DEVELOPMENT',names:['GitHub','LeetCode','CodeChef','Codeforces','Codewars','AtCoder'],c:t.purple},{x:365,w:242,title:'AI ECOSYSTEM',names:['Kaggle','Hugging Face'],c:t.blue},{x:627,w:243,title:'IMPORT TOOLS',names:['HackerRank','GeeksforGeeks'],c:t.gold}];
   for(const g of groups){b+=rect(g.x,87,g.w,124,t.panel,t.border,12)+T(g.x+13,112,g.title,g.c,13,700,'letter-spacing=".6"');const cols=g.names.length>2?2:1,cw=(g.w-30)/cols;g.names.forEach((s,i)=>{const x=g.x+13+(i%cols)*cw,y=126+Math.floor(i/cols)*25;b+=circle(x+4,y+7,3,g.c)+T(x+12,y+12,s,t.text,13,500);});const center=g.x+g.w/2;b+=`<path d="M${center} 211V232H450V255" fill="none" stroke="${g.c}" stroke-width="1.4" opacity=".7"/>`;}
   b+=chip(t,450,266,45,20)+T(450,270,'API',t.text,12,700,'text-anchor="middle"');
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
  const dates=gh.days;const active=dates.filter(x=>x.count>0).length;const sum=dates.reduce((s,x)=>s+x.count,0);let b=T(30,38,'04 / LEARNING DNA',t.purple,23,730)+T(30,63,'Daily public GitHub contributions · weekly DNA · LeetCode progress',t.muted,14);
  const stats=[['GitHub contributions',String(sum)],['GitHub active days',String(active)],['LeetCode solved',String(lc.solved)],['LeetCode streak',`${lc.activity.currentStreak} days`]];
  stats.forEach(([label,val],i)=>{const x=30+210*i;b+=rect(x,78,202,83,t.panel,t.border,10)+T(x+12,102,label,t.muted,13,550)+T(x+12,142,val,t.text,30,710);});
  // Weekly DNA: intensity corresponds to actual contribution sum, not activity animation.
  const weekly=Array.from({length:Math.ceil(dates.length/7)},(_,i)=>dates.slice(i*7,(i+1)*7).reduce((s,a)=>s+a.count,0));const max=Math.max(1,...weekly);
  b+=T(31,190,'CONTRIBUTION DNA  /  WEEKLY TOTALS',t.gold,12,700,'letter-spacing="1"');
  for(let i=0;i<weekly.length;i++){const x=35+i*15.7,y1=230+18*Math.sin(i*.35),y2=230-18*Math.sin(i*.35),op=weekly[i]?(.55+.45*weekly[i]/max):.32;b+=`<g opacity="${op}"><title>Week ${i+1}: ${weekly[i]} contributions</title>`+line(x,y1,x,y2,t.border)+circle(x,y1,weekly[i]?3.4:2.4,t.purple,weekly[i]?'class="pulse"':'')+circle(x,y2,weekly[i]?3.4:2.4,t.blue)+'</g>';}
  b+=T(31,283,'GITHUB CITY  /  LAST 12 MONTHS',t.gold,12,700,'letter-spacing="1"');
  // Draw the seven rows back to front, keeping the isometric base and actual daily GitHub level.
  const offsets=[0,5,10,15,20,25,30];
  for(let row=6;row>=0;row--){for(let col=0;col<Math.ceil(dates.length/7);col++){const index=col*7+row,a=dates[index];if(!a)continue;const x=36+col*14.6+offsets[row],y=312+row*8.6,hh=a.level?4+a.level*7:0;const c=t.levels[a.level];b+=`<g><title>${a.date}: ${a.count} contributions</title><path d="M${x} ${y-hh}l6 -3 6 3 -6 3Z" fill="${c}" stroke="${t.bg}" stroke-width=".3"/>${hh?`<path d="M${x} ${y-hh}v${hh}l6 3v-${hh}Z" fill="${c}" opacity=".7"/><path d="M${x+6} ${y-hh+3}v${hh}l6 -3v-${hh}Z" fill="${c}" opacity=".48"/>`:''}</g>`;}}
  b+=T(31,391,`${dates[0].date}  →  ${dates.at(-1).date}`,t.muted,12)+T(862,391,'height = GitHub activity level',t.muted,12,500,'text-anchor="end"');
  const diff=lc.breakdown.map(x=>`${x.difficulty} ${x.solved}`).join('   ·   ');b+=line(30,405,870,405,t.border)+T(30,430,diff,t.text,14,600)+T(870,430,`LeetCode active days: ${lc.activity.totalActiveDays}`,t.muted,13,550,'text-anchor="end"');
  if(gh.reported_total_contributions!==sum)b+=T(30,449,`GitHub headline: ${gh.reported_total_contributions}; shown figure is the verified sum of daily cells.`,t.muted,11);
  b+=T(30,473,`Snapshot: ${new Date().toISOString().slice(0,10)} UTC · Sources: public profile calendars / Ravisha's APIs`,t.muted,11);
  write('learning-dna',k,b,491,'Learning DNA and real coding statistics',`GitHub daily sum ${sum}, ${active} active days; LeetCode ${lc.solved} solved and current ${lc.activity.currentStreak} day streak. Snapshot date in graphic.`);
 }
 const [gh,lc]=await Promise.all([json('https://githubapi.devhubx.workers.dev/api/v1/users/ravisha-exe/contributions').then(x=>verifyCalendar(x.data)),json('https://leetcodeapi.devhubx.workers.dev/api/v1/insights/Ravisha3110').then(verifyLC)]);
 for(const [k,t] of Object.entries(themes)){hero(k,t);architecture(k,t);project(k,t);apiMap(k,t);stats(k,t,gh,lc);}
 console.log(JSON.stringify({github:gh.total_contributions,activeDays:gh.active_days,leetcode:lc.solved,leetcodeStreak:lc.activity.currentStreak,assets:fs.readdirSync(assets).length}));
})().catch(e=>{console.error(e);process.exitCode=1;});
