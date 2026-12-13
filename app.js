/* English Quest 1 – Lern-App Englisch 1. Klasse AHS (Lionel, MORE! 1) */
'use strict';
const VERSION='1.2.1';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uniq=a=>[...new Set(a)];

/* ================= Daten aufbereiten ================= */
const W=[];
UNITS.forEach(u=>{u.words=u.v.trim().split('\n').map((l,i)=>{const p=l.split(' | ');const w={k:`b${u.id}.${i}`,u:u.id,en:p[0].trim(),de:(p[1]||'').trim()};W.push(w);return w});
  const h=Math.ceil(u.words.length/2);u.halves=[u.words.slice(0,h),u.words.slice(h)]});
const WK=Object.fromEntries(W.map(w=>[w.k,w]));
const V=VERBS.trim().split('\n').map((l,i)=>{const p=l.split(' | ').map(s=>s.trim());return{k:'iv'+i,b:p[0],p:p[1],pp:'',de:p[2],u:+p[3],i}});
const VK=Object.fromEntries(V.map(v=>[v.k,v]));
const unitVerbs=id=>V.filter(v=>v.u===id);
const GI={};const GK={};
for(const t in GRAMMAR){GI[t]=GRAMMAR[t].q.trim().split('\n').map((l,i)=>{l=l.trim();const k=`g.${t}.${i}`;let it;
  if(l.startsWith('o:'))it={k,t,type:'order',ans:l.slice(2).trim()};
  else{const [main,tip]=l.split(' # ');const p=main.split(' | ').map(s=>s.trim());it={k,t,type:'gap',s:p[0],ans:p[1],wrong:p.slice(2),tip:(tip||'').trim()}}
  GK[k]=it;return it})}
const RK={};for(const u in READS){READS[u].qs=READS[u].q.trim().split('\n').map((l,i)=>{const p=l.split(' | ').map(s=>s.trim());const it={k:`r${u}.${i}`,u:+u,q:p[0],ans:p[1],wrong:p.slice(2)};RK[it.k]=it;return it})}
const STN=[{id:'w1',n:'Wörter, Teil 1',i:'📖'},{id:'gr',n:'Grammatik',i:'🧩'},{id:'w2',n:'Wörter, Teil 2',i:'📗'},{id:'vb',n:'Irregular Verbs',i:'⚡'},{id:'game',n:'Mini-Spiel',i:'🎮'},{id:'read',n:'Lesen & Hören',i:'🎧'},{id:'check',n:'Unit-Check',i:'🏆'}];
// Stationen einer Unit: „Irregular Verbs“ nur in Units mit Verben (ab Unit 12, past simple)
const stOf=u=>STN.filter(s=>s.id!=='vb'||unitVerbs(u).length);
const GAME_OF=u=>['bubbles','memory','runner','rocket'][(u-1)%4];
const GNAME={bubbles:'Bubble Pop',memory:'Memory',rocket:'Wort-Rakete',blitz:'Verb-Blitz',runner:'Word Runner',jumper:'Verb Jump'};

/* ================= Antworten vergleichen ================= */
function norm(s){return String(s).toLowerCase().replace(/[’`´‘]/g,"'").replace(/\(.*?\)/g,' ').replace(/\b(sb|sth)\b/g,' ').replace(/[.,!?;:"]/g,' ').replace(/-/g,' ').replace(/\s+/g,' ').trim().replace(/^(to|a|an|the) /,'').trim()}
const alts=en=>en.split(' / ').map(norm).filter(Boolean);
const typeable=w=>alts(w.en).every(a=>a.length<=24&&a.split(' ').length<=3);
const core=en=>alts(en)[0];
const sayable=t=>String(t).replace(/\(.*?\)/g,'').replace(/\bsb\b/g,'somebody').replace(/\bsth\b/g,'something').replace(/ \/ /g,', ').trim();
function lev(a,b){const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;const d=Array.from({length:m+1},(_,i)=>[i]);for(let j=1;j<=n;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
// 2 = richtig, 1 = fast (ein Tippfehler), 0 = falsch
function checkTyped(inp,answers){if(inp.includes('/')){const ps=inp.split('/').map(x=>checkTyped(x,answers));return ps.every(Boolean)?Math.min(...ps):0}const x=norm(inp);if(!x)return 0;if(answers.includes(x))return 2;if(answers.some(a=>a.length>=5&&lev(a,x)===1))return 1;return 0}

// Deutsche Antworten (Vokabeltest Englisch -> Deutsch): Artikel, Klammern und Umlaut-Schreibweise egal, ein Tippfehler erlaubt
function normDe(s){return String(s).toLowerCase().replace(/\(.*?\)/g,' ').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/\b(etw|jdn|jdm|jds|jd|sb|sth)\b\.?/g,' ').replace(/[.,!?;:"'’]/g,' ').replace(/-/g,' ').replace(/\s+/g,' ').trim().replace(/^(der|die|das|den|dem|ein|eine|einen|sich|zu) /,'').trim()}
const deAlts=de=>uniq(de.split(/[;,\/]/).map(normDe).filter(Boolean));
function checkDe(inp,answers){const x=normDe(inp);if(!x)return 0;if(answers.includes(x))return 2;if(answers.some(a=>a.length>=5&&lev(a,x)<=1))return 2;return 0}
// Zeigt die richtige Lösung und markiert die Buchstaben rot, die fehlen oder falsch sind
function diffMark(inp,answers){const x=norm(inp);let best=answers[0],bd=1e9;for(const a of answers){const d0=lev(a,x);if(d0<bd){bd=d0;best=a}}
  const m=best.length,n=x.length;const L=Array.from({length:m+1},()=>new Array(n+1).fill(0));
  for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)L[i][j]=best[i]===x[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  if(L[0][0]<m*.5)return esc(best); // ganz anderes Wort: keine Buchstaben-Markierung
  let i=0,j=0,out='';while(i<m){if(j<n&&best[i]===x[j]){out+=esc(best[i]);i++;j++}else if(j<n&&L[i][j+1]>=L[i+1][j])j++;else{out+=`<span class="dm">${best[i]===' '?'␣':esc(best[i])}</span>`;i++}}return out}
// Lange Wendungen: das wichtigste Wort wird als Lücke abgefragt
const STOPW=new Set(['to','the','a','an','of','in','on','at','for','with','and','or','sb','sth','be','is','it','you','your','one','up','out','off','not','no']);
function clozeOf(w){const raw=w.en.split(' / ')[0];const toks=raw.split(/(\s+)/);let bi=-1,bl=0;
  toks.forEach((t,i)=>{const c=t.replace(/[^A-Za-z'-]/g,'');if(c.length>bl&&!STOPW.has(c.toLowerCase())&&/^[A-Za-z][A-Za-z-]*$/.test(c)){bl=c.length;bi=i}});
  if(bi<0||bl<3)return null;const word=toks[bi].replace(/[^A-Za-z'-]/g,'');return{word,shown:toks.map((t,i)=>i===bi?t.replace(word,'_____'):t).join('')}}

// Praxis-Werkstatt Present simple
function normS(t){return String(t).toLowerCase().replace(/[’`´‘]/g,"'").replace(/\bdoesn't\b/g,'does not').replace(/\bdon't\b/g,'do not').replace(/\bisn't\b/g,'is not').replace(/\baren't\b/g,'are not').replace(/\bi'm\b/g,'i am').replace(/[.,!?;:"]/g,' ').replace(/\s+/g,' ').trim()}
const PS=[];for(const typ of ['form','neg','q','day','order']){PRACTICE[typ].trim().split('\n').forEach((l,i)=>{const [main,tip]=l.split(' # ');const p=main.split(' | ').map(x=>x.trim());PS.push({k:`ps.${typ}.${i}`,typ,q:p[0],ans:p[1]||p[0],tip:(tip||'').trim()})})}
function qPractice(it){const lbl={form:'Setz das Verb in der richtigen Form ein',neg:'Schreib den verneinten Satz',q:'Schreib die Frage',day:'Schreib einen ganzen Satz über Lisas Tag'};
  if(it.typ==='order')return{qt:'order',kind:'p',key:it.k,label:'Bring die Wörter in die richtige Reihenfolge',ans:it.ans,sayAns:it.ans};
  if(it.typ==='form'){const full=it.q.replace(/___ \([^)]*\)/,it.ans);return{qt:'type',kind:'p',key:it.k,label:lbl.form,prompt:esc(it.q).replace('___','<span class="gap">&nbsp;?&nbsp;</span>'),sent:true,answers:[norm(it.ans)],show:full,sayAns:full,tip:it.tip}}
  return{qt:'type',kind:'p',key:it.k,sx:true,label:lbl[it.typ],prompt:esc(it.q),sent:true,answers:it.ans.split(' / ').map(normS),show:it.ans,sayAns:it.ans,tip:it.tip}}
function startPractice(){const pick=(t,n)=>{const a=PS.filter(x=>x.typ===t);return [...sh(a.filter(x=>!mastered(x.k))),...sh(a.filter(x=>mastered(x.k)))].slice(0,n)};
  const st=[{t:'psintro'},...[...pick('form',4),...pick('neg',2),...pick('q',2),...pick('day',3),...pick('order',1)].map(qPractice)];
  startRun({title:'Present simple – Praxis',steps:st,restart:startPractice})}

/* ================= Speicher ================= */
const KEY='lionel-englisch-v1',CN='lionel-englisch-state',CU='./lionel-englisch-state.json',IDB='lionel-englisch';
const DEF={v:3,vt:[],wr:{},app:'lionel-more1',name:'Lionel',xp:0,c:{},st:{},days:{},badges:{},hi:{},gp:0,accent:'GB',voice:'auto',rate:.9,auto:true,snd:true,goal:100,unlock:false,exams:[],gs:{},t:0,bk:0};
let S=JSON.parse(JSON.stringify(DEF));
function adopt(o){if(!o||typeof o!=='object'||typeof o.xp!=='number'||typeof o.c!=='object')return false;S=Object.assign(JSON.parse(JSON.stringify(DEF)),o);migrate();return true}
function migrate(){if((S.v||1)<2){S.st={};for(const k of Object.keys(S.c))if(/^v\d/.test(k))delete S.c[k];S.v=2}
  // v3: Schreib-Training – bereits sichere Wörter brauchen noch eine richtige Schreibantwort für das Häkchen
  if(S.v<3){for(const k of Object.keys(S.c)){const c=S.c[k];if(!WK[k]||!Array.isArray(c))continue;while(c.length<7)c.push(0);if(c[0]>=3){c[0]=2;c[4]=1}}S.v=3}
  if(!Array.isArray(S.vt))S.vt=[];if(!S.wr||typeof S.wr!=='object')S.wr={}}
try{adopt(JSON.parse(localStorage.getItem(KEY)||'null'))}catch(e){}
function idbOpen(){return new Promise((res,rej)=>{const r=indexedDB.open(IDB,1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function idbPut(j){try{const d=await idbOpen();d.transaction('s','readwrite').objectStore('s').put(j,'state')}catch(e){}}
async function idbGet(){try{const d=await idbOpen();return await new Promise(res=>{const q=d.transaction('s').objectStore('s').get('state');q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}catch(e){return null}}
async function cacheGet(){try{if(!('caches' in window))return null;const c=await caches.open(CN);const r=await c.match(CU);return r?await r.text():null}catch(e){return null}}
function cachePut(j){try{if('caches' in window)caches.open(CN).then(c=>c.put(CU,new Response(j,{headers:{'Content-Type':'application/json'}}))).catch(()=>{})}catch(e){}}
let saveT;
function save(){S.t=Date.now();const j=JSON.stringify(S);try{localStorage.setItem(KEY,j)}catch(e){}clearTimeout(saveT);saveT=setTimeout(()=>{idbPut(j);cachePut(j)},300)}
function saveNow(){const j=JSON.stringify(S);try{localStorage.setItem(KEY,j)}catch(e){}idbPut(j);cachePut(j)}
// Beim Start: den neuesten der drei Speicherorte nehmen (falls einer gelöscht wurde)
(async()=>{const cand=[await idbGet(),await cacheGet()];let best=null;
  for(const j of cand){if(!j)continue;try{const o=JSON.parse(j);if(o&&typeof o.t==='number'&&o.t>(best?best.t:S.t))best=o}catch(e){}}
  if(best&&adopt(best)){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}refreshAll()}
  else if(S.t)saveNow();
})();
async function askPersist(){try{if(navigator.storage&&navigator.storage.persist&&!(await navigator.storage.persisted()))await navigator.storage.persist()}catch(e){}storeInfo()}
async function storeInfo(){const el=$('#storeInfo');if(!el)return;let p=false;try{p=navigator.storage&&navigator.storage.persisted&&await navigator.storage.persisted()}catch(e){}
  const inst=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  el.innerHTML=p?'✅ Dein Lernstand wird dauerhaft auf diesem Handy gespeichert (an drei Stellen gleichzeitig).':'Dein Lernstand wird automatisch auf diesem Handy gespeichert (an drei Stellen gleichzeitig).'+(inst?'':' <b>Tipp:</b> Füge die App zum Home-Bildschirm hinzu, dann bleibt der Speicher besonders sicher.')}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveNow()});
addEventListener('pagehide',saveNow);

/* ================= Zeit, XP, Wiederholung ================= */
const pad=n=>String(n).padStart(2,'0');
const dkey=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dn=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
const today=()=>S.days[dkey()]||(S.days[dkey()]={xp:0,q:0,ok:0,ms:0});
const GAPS=[0,1,2,4,7,14,30];
// c = [Stufe, fällig am, gesehen, falsch, Tage richtig geschrieben, letzter Schreibtag, Schreibfehler]
// Vokabeln: Stufe 3 (= sicher gelernt) erst nach zwei fehlerfreien Schreibantworten an verschiedenen Tagen
function rec(k,ok,soft,wrote){const c=S.c[k]||[0,0,0,0];c[2]++;const v=!!WK[k];if(v)while(c.length<7)c.push(0);
  if(ok){if(!soft)c[0]=Math.min(6,c[0]+1);if(v&&wrote&&c[5]!==dn()){c[4]++;c[5]=dn()}if(v&&c[4]<2)c[0]=Math.min(c[0],2);c[1]=dn()+GAPS[c[0]]}
  else{c[0]=v?Math.max(0,c[0]-1):0;c[1]=dn();c[3]++;if(v&&wrote)c[6]++}S.c[k]=c}
const box=k=>(S.c[k]||[0])[0];
const seen=k=>!!S.c[k];
const mastered=k=>box(k)>=3;
const validKey=k=>WK[k]||VK[k]||GK[k]||RK[k];
const dueKeys=()=>Object.keys(S.c).filter(k=>validKey(k)&&!RK[k]&&S.c[k][1]<=dn());
function addXp(n){S.xp+=n;today().xp+=n}
const level=xp=>Math.floor(Math.sqrt(xp/60))+1;
const lvlXp=l=>60*(l-1)*(l-1);
const LTITLE=['Beginner','Explorer','Traveller','Adventurer','Detective','Reporter','Expert','Champion','Master','Legend'];
function streak(){let n=0;const d=new Date();if(!(S.days[dkey(d)]&&S.days[dkey(d)].xp>0))d.setDate(d.getDate()-1);
  while(S.days[dkey(d)]&&S.days[dkey(d)].xp>0){n++;d.setDate(d.getDate()-1)}return n}
const stKey=(u,s)=>u+'.'+s;
const stars=(u,s)=>S.st[stKey(u,s)]||0;
const unlocked=(u,si)=>S.unlock||si===0||stars(u,stOf(u)[si-1].id)>0;

/* ================= Vorlesen & Töne ================= */
const hasSynth='speechSynthesis' in window;
function enVoices(){try{return speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang||''))}catch(e){return []}}
function vScore(v){const n=v.name||'';let p=0;
  if(/premium/i.test(n))p+=50;if(/natural|neural/i.test(n))p+=45;if(/enhanced|erweitert|verbessert/i.test(n))p+=40;if(/siri/i.test(n))p+=30;if(/google/i.test(n))p+=20;if(/online/i.test(n))p+=10;if(/microsoft/i.test(n))p+=8;
  if(/compact|eloquence|espeak|grandma|grandpa|rocko|shelley|sandy|flo\b|eddy|reed|bad news|bells|boing|bubbles|cellos|jester|organ|trinoids|whisper|wobble|zarvox|albert|bahh|fred|junior|ralph|superstar|kathy/i.test(n))p-=40;
  const L=(v.lang||'').replace('_','-');if(S.accent==='GB'&&/en-GB/i.test(L))p+=30;if(S.accent==='US'&&/en-US/i.test(L))p+=30;if(/en-(IE|AU)/i.test(L))p+=5;return p}
function pickVoice(){const vs=enVoices();if(S.voice&&S.voice!=='auto'){const v=vs.find(v=>v.voiceURI===S.voice);if(v)return v}return vs.sort((a,b)=>vScore(b)-vScore(a))[0]}
function speak(t,rate){if(!t)return;if(!hasSynth){toast('Vorlesen ist auf diesem Gerät nicht verfügbar.');return}
  t=sayable(t);try{const go=()=>{const u=new SpeechSynthesisUtterance(t),v=pickVoice();u.lang=v?v.lang:(S.accent==='US'?'en-US':'en-GB');if(v)u.voice=v;u.rate=rate||S.rate||.9;speechSynthesis.speak(u)};
    if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();setTimeout(go,80)}else go()}catch(e){toast('Vorlesen geht gerade nicht.')}}
const stopSpeak=()=>{try{hasSynth&&speechSynthesis.cancel()}catch(e){}};
if(hasSynth)try{speechSynthesis.addEventListener('voiceschanged',buildVoices)}catch(e){}
function buildVoices(){const sel=$('#voiceSel');if(!sel)return;const vs=enVoices().sort((a,b)=>vScore(b)-vScore(a));
  sel.innerHTML='<option value="auto">Automatisch (beste Stimme)</option>'+vs.map(v=>`<option value="${esc(v.voiceURI)}">${esc(v.name)} (${esc(v.lang)})</option>`).join('');
  sel.value=S.voice||'auto';if(sel.selectedIndex<0)sel.value='auto';
  $('#voiceInfo').textContent=!hasSynth?'Vorlesen ist auf diesem Gerät nicht verfügbar.':vs.length?`${vs.length} englische Stimmen gefunden. Automatisch nimmt: ${vs[0].name}.`:'Noch keine englische Stimme gefunden. Eventuell in den Handy-Einstellungen eine englische Stimme laden.'}
let AC;
function beep(kind){if(!S.snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t0=AC.currentTime;
  const seq=kind==='ok'?[[660,0],[990,.09]]:kind==='no'?[[220,0],[180,.12]]:[[523,0],[659,.1],[784,.2],[1047,.3]];
  for(const [f,dt] of seq){const o=AC.createOscillator(),g=AC.createGain();o.type=kind==='no'?'square':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t0+dt);g.gain.exponentialRampToValueAtTime(.18,t0+dt+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+dt+.2);o.connect(g).connect(AC.destination);o.start(t0+dt);o.stop(t0+dt+.22)}}catch(e){}}
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,3500)}
function confetti(){const c=$('#fx'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const col=['#0b7fa8','#ff3d8b','#ff8a00','#ffc400','#1fbf6a','#1a9bff'];const P=Array.from({length:140},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.5,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,r:Math.random()*6.28,s:6+Math.random()*7,c:col[Math.random()*6|0]}));
  let f=0;(function tick(){x.clearRect(0,0,c.width,c.height);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.r+=.1;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()}if(++f<150)requestAnimationFrame(tick);else x.clearRect(0,0,c.width,c.height)})()}
const spkBtn=(t,slow)=>`<button type="button" class="speak${slow?' slow':''}" data-say="${esc(t)}"${slow?' data-slow="1"':''} aria-label="${slow?'Langsam vorlesen':'Vorlesen'}">${slow?'🐢':'🔊'}</button>`;

/* ================= Fragen bauen ================= */
function distract(pool,ans,n,f){const seenN=new Set([norm(ans)]),out=[];for(const x of sh(pool.map(f))){const k=norm(x);if(seenN.has(k))continue;seenN.add(k);out.push(x);if(out.length>=n)break}return out}
function poolFor(w){const p=UNITS[w.u-1].words.filter(x=>x!==w);return p.length>=6?p:W.filter(x=>x!==w)}
function qVocab(w,type){const pool=poolFor(w);
  if(type==='letters'&&!/^[a-z]{3,11}$/.test(core(w.en)))type='type';
  if((type==='type'||type==='dict')&&!typeable(w))type='cloze';if(type==='letters'&&!typeable(w))type='de2en';
  switch(type){
    case 'en2de':return{qt:'mc',kind:'v',key:w.k,label:'Was bedeutet das?',prompt:esc(w.en),say:w.en,opts:sh([w.de,...distract(pool,w.de,3,x=>x.de)]),ans:w.de};
    case 'de2en':return{qt:'mc',kind:'v',key:w.k,label:'Wie heißt das auf Englisch?',prompt:esc(w.de),opts:sh([w.en,...distract(pool,w.en,3,x=>x.en)]),ans:w.en,sayAns:w.en};
    case 'listen':return{qt:'mc',kind:'v',key:w.k,label:'Hör gut zu! Welches Wort war das?',listen:true,say:w.en,opts:sh([w.en,...distract(pool,w.en,3,x=>x.en)]),ans:w.en,extra:w.de};
    case 'dict':return{qt:'type',kind:'v',key:w.k,label:'Hör zu und schreib das Wort auf Englisch',listen:true,say:w.en,answers:alts(w.en),show:w.en,extra:w.de};
    case 'letters':return{qt:'letters',kind:'v',key:w.k,label:'Bau das englische Wort',prompt:esc(w.de),word:core(w.en),show:w.en,sayAns:w.en};
    case 'cloze':{const c=clozeOf(w);if(!c)return qVocab(w,'de2en');return{qt:'type',kind:'v',key:w.k,label:'Ergänze das fehlende Wort',prompt:esc(w.de)+`<div class="cloze">${esc(c.shown)}</div>`,answers:[norm(c.word)],show:w.en,sayAns:w.en}}
    case 'deType':return{qt:'type',kind:'v',key:w.k,de:true,label:'Schreib auf Deutsch',prompt:esc(w.en),say:w.en,answers:deAlts(w.de),show:w.de};
    default:return{qt:'type',kind:'v',key:w.k,label:'Schreib auf Englisch',prompt:esc(w.de),answers:alts(w.en),show:w.en,sayAns:w.en};
  }}
function vocabTypeFor(w,round){const b=box(w.k);
  // Neue Wörter: einmal antippen, ab der ersten Wiederholung wird geschrieben
  if(round===0&&b===0)return Math.random()<.7?'en2de':'listen';
  return b>=2&&Math.random()<.3?'dict':'type'}
function qVerbMc(v){const ans=v.p;const other=sh(V.filter(x=>x!==v)).slice(0,6).map(x=>x.p);
  const fake=[v.b];if(v.b!=='be')fake.unshift(v.b+(v.b.endsWith('e')?'d':'ed'));
  const opts=sh([ans,...sh(uniq([...fake,...other].filter(x=>x!==ans&&!ans.split(' / ').includes(x)))).slice(0,3)]);
  return{qt:'mc',kind:'iv',key:v.k,label:'Past simple',prompt:`<b>${esc(v.b)}</b> <span class="hint">(${esc(v.de)})</span>`,say:v.b,opts,ans,sayAns:`${v.b}, ${v.p}`,show:`${v.b} – ${v.p}`}}
function qVerbType(v){return{qt:'type',kind:'iv',key:v.k,label:'Schreib die Past-simple-Form',prompt:`<b>${esc(v.b)}</b> <span class="hint">(${esc(v.de)})</span>`,say:v.b,answers:v.p.split(' / ').map(norm),show:`${v.b} – ${v.p}`,sayAns:`${v.b}, ${v.p}`}}
function qGram(it){const g=GRAMMAR[it.t];
  if(it.type==='order')return{qt:'order',kind:'g',key:it.k,label:'Bring die Wörter in die richtige Reihenfolge',ans:it.ans,sayAns:it.ans,topic:g.t};
  const full=it.s.replace('___',it.ans);
  return{qt:'mc',kind:'g',key:it.k,label:g.t,prompt:esc(it.s).replace('___','<span class="gap">&nbsp;?&nbsp;</span>'),sent:true,opts:sh([it.ans,...it.wrong]),ans:it.ans,tip:it.tip,sayAns:full.replace(/^"[^"]*" → /,''),show:full}}
function qRead(it,listen,text){return{qt:'mc',kind:'r',key:it.k,label:listen?'Hörverstehen':'Leseverstehen',prompt:esc(it.q),sent:true,opts:sh([it.ans,...it.wrong]),ans:it.ans,replay:listen?text:null}}

/* ---- Sitzungen ---- */
function pickWords(list,n){const un=list.filter(w=>!seen(w.k)),sn=list.filter(w=>seen(w.k)&&!mastered(w.k)).sort((a,b)=>box(a.k)-box(b.k)),ms=sh(list.filter(w=>mastered(w.k)));return [...un,...sh(sn),...ms].slice(0,n)}
function vocabSteps(words){const st=[];const r1=[];
  for(const w of words){if(!seen(w.k))st.push({t:'intro',w});st.push(qVocab(w,vocabTypeFor(w,0)))}
  for(const w of sh(words))r1.push(qVocab(w,vocabTypeFor(w,1)));return [...st,...r1]}
function gramSteps(topics,n,withExpl){const st=[];if(withExpl)topics.forEach(t=>st.push({t:'explain',topic:t}));
  let items=topics.flatMap(t=>GI[t]);items=[...sh(items.filter(i=>!mastered(i.k))),...sh(items.filter(i=>mastered(i.k)))].slice(0,n);
  const ord=sh(items).sort((a,b)=>(a.type==='order')-(b.type==='order'));return [...st,...ord.map(qGram)]}
function verbSteps(vs,intro){const st=[];if(intro)st.push({t:'verbs',vs});
  sh(vs).forEach(v=>st.push(box(v.k)<2?qVerbMc(v):qVerbType(v)));
  sh(vs).sort((a,b)=>box(a.k)-box(b.k)).slice(0,Math.min(5,vs.length)).forEach(v=>st.push(qVerbType(v)));return st}
function readSteps(u,listen){const r=READS[u];return [{t:'read',u,listen},...r.qs.map(it=>qRead(it,listen,r.x))]}
function checkSteps(u){const U=UNITS[u-1];const ws=sh(U.words);const st=[];
  ws.slice(0,4).forEach(w=>st.push(qVocab(w,'type')));ws.slice(4,6).forEach(w=>st.push(qVocab(w,'en2de')));
  ws.slice(6,8).forEach(w=>st.push(qVocab(w,typeable(w)?'dict':'listen')));
  sh(U.g.flatMap(t=>GI[t].filter(i=>i.type==='gap'))).slice(0,4).forEach(i=>st.push(qGram(i)));
  sh(unitVerbs(u)).slice(0,3).forEach(v=>st.push(qVerbType(v)));return sh(st)}

function startStation(u,si){const s=stOf(u)[si],U=UNITS[u-1];const meta={station:stKey(u,s.id),title:`${U.t} · ${s.n}`,uc:U.c,u,restart:()=>startStation(u,si)};
  if(s.id==='w1'||s.id==='w2'){const half=U.halves[s.id==='w1'?0:1];return startRun({...meta,steps:vocabSteps(pickWords(half,8))})}
  if(s.id==='gr')return startRun({...meta,steps:gramSteps(U.g,10,true)});
  if(s.id==='vb')return startRun({...meta,steps:verbSteps(unitVerbs(u),true)});
  if(s.id==='read')return startRun({...meta,steps:readSteps(u,false)});
  if(s.id==='check')return startRun({...meta,steps:checkSteps(u),check:true});
  if(s.id==='game')return startGame(GAME_OF(u),U.words,unitVerbs(u),meta)}

/* ================= Durchlauf (Lern-Session) ================= */
let R=null,popIgnore=false;
function openRun(){$('#run').hidden=false;document.body.style.overflow='hidden';try{history.pushState({run:1},'')}catch(e){}askPersist()}
function closeRun(fromPop){stopSpeak();try{const c=$('#fx');c.getContext('2d').clearRect(0,0,c.width,c.height)}catch(e){}if(G)endGameTimers();R=null;G=null;$('#run').hidden=true;document.body.style.overflow='';$('#rfoot').className='rfoot';
  if(!fromPop){try{if(history.state&&history.state.run){popIgnore=true;history.back()}}catch(e){}}refreshAll()}
addEventListener('popstate',()=>{if(popIgnore){popIgnore=false;return}if(!$('#run').hidden)closeRun(true)});
function startRun(cfg){R=Object.assign({i:0,ok:0,n:0,xp:0,combo:0,best:0,lastT:Date.now(),cat:{}},cfg);if(!R.steps.length){toast('Hier gibt es gerade nichts zu üben.');return}
  openRun();$('#run').style.setProperty('--uc',cfg.uc||'#0b7fa8');renderStep()}
function setBar(){$('#runBar').style.width=Math.round(100*R.i/R.steps.length)+'%';$('#combo').textContent=R.combo>=3?'🔥'+R.combo:''}
function renderStep(){setBar();const s=R.steps[R.i];const b=$('#rbody'),f=$('#rfoot');f.className='rfoot';b.scrollTop=0;R.answered=false;
  if(!s)return finishRun();
  if(s.t==='intro'){const w=s.w;b.innerHTML=`<div class="qk"><span class="newtag">NEU</span> Neues Wort</div><div class="wcard"><div class="en">${esc(w.en)}</div><div class="de">${esc(w.de)}</div><div class="row">${spkBtn(w.en)}${spkBtn(w.en,1)}${micBtn(w.en)}</div></div><p class="hint" style="text-align:center">Hör dir das Wort an und sprich es laut nach.</p><p class="hint" id="micRes" style="text-align:center"></p>`;
    f.innerHTML='<button class="btn go wide" id="next" type="button">Weiter</button>';if(S.auto)speak(w.en);return}
  if(s.t==='psintro'){b.innerHTML=`<div class="qk">Praxis-Werkstatt</div><h2 style="margin-top:4px">Present simple 🛠️</h2><p class="hint">Hier schreibst du echte Sätze: Verbformen, Verneinungen, Fragen und einen Tagesablauf.</p><div class="card expl">${PRACTICE.intro}</div>`;
    f.innerHTML='<button class="btn go wide" id="next" type="button">Los geht\'s!</button>';return}
  if(s.t==='explain'){const g=GRAMMAR[s.topic];b.innerHTML=`<div class="qk">Grammatik</div><h2 style="margin-top:4px">${esc(g.t)}</h2><p class="hint">${esc(g.de)}</p><div class="card expl">${g.ex}</div>`;
    f.innerHTML='<button class="btn go wide" id="next" type="button">Verstanden, los geht\'s!</button>';return}
  if(s.t==='verbs'){b.innerHTML=`<div class="qk">Irregular Verbs</div><h2 style="margin-top:4px">Diese Verben lernst du jetzt</h2><p class="hint">Tipp auf 🔊 und sprich beide Formen laut mit.</p><table class="tbl"><tr><th>Grundform</th><th>Past simple</th><th></th></tr>${s.vs.map(v=>`<tr><td><b>${esc(v.b)}</b><br><span class="hint">${esc(v.de)}</span></td><td>${esc(v.p)}</td><td>${spkBtn(`${v.b}, ${v.p}`,1)}</td></tr>`).join('')}</table>`;
    f.innerHTML='<button class="btn go wide" id="next" type="button">Ich bin bereit</button>';return}
  if(s.t==='read'){const r=READS[s.u];
    b.innerHTML=`<div class="qk">${s.listen?'Hören':'Lesen'}</div><h2 style="margin-top:4px">${esc(r.t)}</h2>`+(s.listen?`<p class="hint">Hör dir die Geschichte an (gern zweimal). Danach kommen Fragen. Du kannst sie bei den Fragen nochmals anhören.</p><div class="bigspk">${spkBtn(r.x)}${spkBtn(r.x,1)}</div><button class="btn small" id="showTxt" type="button">Text anzeigen</button><div class="rtext" id="rtx" hidden style="margin-top:10px">${esc(r.x)}</div>`
      :`<div style="display:flex;gap:10px;align-items:center;margin:10px 0">${spkBtn(r.x)}${spkBtn(r.x,1)}<span class="hint">Vorlesen lassen</span></div><div class="rtext">${esc(r.x)}</div>`);
    f.innerHTML='<button class="btn go wide" id="next" type="button">Zu den Fragen</button>';return}
  // Frage
  let h=`<div class="qk">${esc(s.label)}</div>`;
  if(s.listen)h+=`<div class="bigspk">${spkBtn(s.say)}${spkBtn(s.say,1)}</div>`;
  else if(s.prompt)h+=`<div style="display:flex;gap:12px;align-items:center"><div class="qp${s.sent?' sent':''}" style="flex:1">${s.prompt}</div>${s.say?spkBtn(s.say):''}</div>`;
  if(s.replay)h+=`<div style="display:flex;gap:8px;align-items:center;margin-bottom:10px">${spkBtn(s.replay)}${spkBtn(s.replay,1)}<span class="hint">Geschichte nochmal hören</span></div>`;
  if(s.qt==='mc'){h+=`<div class="opts">${s.opts.map((o,i)=>`<button class="opt" type="button" data-o="${i}">${esc(o)}</button>`).join('')}</div>`;f.innerHTML='<p class="hint" style="text-align:center;margin:6px 0">Tippe auf die richtige Antwort.</p>'}
  if(s.qt==='type'){h+=`<input class="txt" id="ans" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" placeholder="${s.de?'auf Deutsch':'auf Englisch'} …">`;f.innerHTML='<button class="btn go wide" id="chk" type="button">Prüfen</button>'}
  if(s.qt==='verb2'){h+=`<div class="vgrid"><label for="a1">Past simple</label><input class="txt" id="a1" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="next"><label for="a2">Participle</label><input class="txt" id="a2" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done"></div>`;f.innerHTML='<button class="btn go wide" id="chk" type="button">Prüfen</button>'}
  if(s.qt==='order'||s.qt==='letters'){const parts=s.qt==='order'?s.ans.split(' '):s.word.split('');let mix=sh(parts.map((p,i)=>({p,i})));if(mix.map(m=>m.p).join()===parts.join()&&parts.length>1)mix=mix.reverse();
    s.mix=mix;s.pick=[];h+=`<div class="tilesw" id="dst"></div><div class="tilesw src" id="src">${mix.map((m,j)=>`<button class="wt" type="button" data-j="${j}">${esc(m.p)}</button>`).join('')}</div>`;f.innerHTML='<button class="btn go wide" id="chk" type="button" disabled>Prüfen</button>'}
  b.innerHTML=h;
  const inp=$('#ans')||$('#a1');if(inp)setTimeout(()=>inp.focus(),60);
  if(S.auto&&s.say&&(s.listen||s.kind==='v'||s.kind==='iv'))speak(s.say);
}
function orderRender(s){$('#dst').innerHTML=s.pick.map((j,x)=>`<button class="wt" type="button" data-x="${x}">${esc(s.mix[j].p)}</button>`).join('');
  $$('#src .wt').forEach(el=>el.classList.toggle('used',s.pick.includes(+el.dataset.j)));$('#chk').disabled=s.pick.length!==s.mix.length}
function judge(ok,soft,given){const s=R.steps[R.i];if(R.answered)return;R.answered=true;const now=Date.now();today().ms+=Math.min(now-R.lastT,60000);R.lastT=now;
  if(!s.retry){R.n++;today().q++;const c=R.cat[s.kind]||(R.cat[s.kind]=[0,0]);c[1]++;
    if(ok){R.ok++;today().ok++;c[0]++;R.combo++;R.best=Math.max(R.best,R.combo);const g=10+(R.combo%5===0?5:0);R.xp+=g;addXp(g)}else R.combo=0;
    if(s.kind==='g'){const t=GK[s.key].t,gs=S.gs[t]||(S.gs[t]=[0,0]);gs[1]++;if(ok)gs[0]++}
    const wrote=s.kind==='v'&&s.qt==='type'&&!s.de;
    rec(s.key,ok,soft,wrote);
    if(wrote){const u=WK[s.key].u,x=S.wr[u]||(S.wr[u]=[0,0]);x[1]++;if(ok)x[0]++}
    if(R.test)R.log.push({s,given,ok});
    if(!ok&&s.kind!=='r'&&!R.noRetry){const cp=Object.assign({},s,{retry:true,opts:s.opts?sh(s.opts):s.opts});
      // Vokabeln kommen nach drei anderen Aufgaben noch einmal dran
      if(s.kind==='v')R.steps.splice(Math.min(R.steps.length,R.i+4),0,cp);else R.steps.push(cp)}}
  else if(ok){R.xp+=2;addXp(2)}
  beep(ok?'ok':'no');save();setBar();
  const f=$('#rfoot');f.className='rfoot '+(ok?'ok':'no');
  const praise=sh(['Super!','Genau!','Perfekt!','Stark!','Yes! 🎉','Richtig!','Klasse!','Well done!'])[0];
  let x='';if(soft)x='Fast perfekt! Achte auf die Schreibweise: <b>'+esc(s.show)+'</b>';
  else if(!ok&&s.qt==='type'&&s.kind==='v'&&given!=null&&!s.de){x=`Du: <s>${esc(given)}</s><br>Richtig: <b class="dmw">${diffMark(given,s.answers)}</b>`+(norm(s.show)!==s.answers[0]?`<br><span class="hint">${esc(s.show)}</span>`:'')}
  else if(!ok){x='Richtig ist: <b>'+esc(s.show||s.ans)+'</b>';if(s.tip)x+='<br>💡 '+esc(s.tip)}
  else if(ok&&s.kind==='p'&&s.show&&s.qt!=='order')x='<b>'+esc(s.show)+'</b>';
  else if(s.show&&s.qt!=='mc')x='<b>'+esc(s.show)+'</b>';else if(s.tip)x='💡 '+esc(s.tip);
  if(s.extra)x+=(x?'<br>':'')+esc(s.extra);
  // Falsch geschriebene Vokabel: einmal richtig abschreiben, dann geht es weiter
  const copy=!ok&&s.qt==='type'&&s.kind==='v'&&!s.de&&!R.test;
  f.innerHTML=`<div class="fb">${ok?(soft?'Fast! 👍':praise):'Nicht ganz 💪'}</div>${x?`<div class="fbx">${x}</div>`:''}${copy?`<input class="txt" id="cp" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" placeholder="Schreib es einmal richtig ab …" style="margin:8px 0">`:''}<button class="btn ${ok?'green':'red'} wide" id="next" type="button"${copy?' disabled':''}>Weiter</button>`;
  if(S.auto&&s.sayAns)speak(s.sayAns);setTimeout(()=>{const n=copy?$('#cp'):$('#next');n&&n.focus({preventScroll:true})},50)}
$('#run').addEventListener('input',e=>{if(e.target.id!=='cp'||!R)return;const s=R.steps[R.i];if(!s)return;const ok=checkTyped(e.target.value,s.answers)===2;
  const n=$('#next');if(ok&&n.disabled){n.disabled=false;e.target.classList.add('ok');beep('ok')}})
function checkCurrent(){const s=R.steps[R.i];
  if(s.qt==='type'){const v=$('#ans').value;if(!v.trim())return;const r=s.de?checkDe(v,s.answers):s.sx?(s.answers.includes(normS(v))?2:0):checkTyped(v,s.answers);
    // Vokabeln: Rechtschreibung streng (Tippfehler = falsch); Verben wie bisher
    const strict=s.kind==='v';const ok=strict?r===2:r>0;$('#ans').classList.add(ok?'ok':'no');$('#ans').readOnly=true;judge(ok,!strict&&r===1,v)}
  else if(s.qt==='verb2'){const a=$('#a1').value,b=$('#a2').value;if(!a.trim()||!b.trim())return;
    const pa=s.v.p.split(' / ').map(norm),pb=s.v.pp.split(' / ').map(norm);const ra=checkTyped(a,pa),rb=checkTyped(b,pb);
    $('#a1').classList.add(ra?'ok':'no');$('#a2').classList.add(rb?'ok':'no');$('#a1').readOnly=$('#a2').readOnly=true;judge(ra>0&&rb>0,(ra===1||rb===1)&&ra>0&&rb>0)}
  else if(s.qt==='order'||s.qt==='letters'){const got=s.pick.map(j=>s.mix[j].p).join(s.qt==='order'?' ':'');const want=s.qt==='order'?s.ans:s.word;
    const ok=norm(got)===norm(want);if(!s.show)s.show=want;judge(ok)}}
function startVocabTest(){const u=+$('#vtU').value,dir=$('#vtD').value,mode=$('#vtM').value;let pool=u?UNITS[u-1].words:W.filter(w=>seen(w.k));
  if(pool.length<10){toast('Du hast noch zu wenige Wörter gesehen. Wähl bitte eine Unit.');return}
  const ws=sh(pool).slice(0,20);
  startRun({title:(mode==='mc'?'Auswahltest ':'Vokabeltest ')+(u?'Unit '+u:'gemischt'),uc:u?UNITS[u-1].c:null,test:true,noRetry:true,log:[],vt:{u,dir,m:mode},steps:ws.map(w=>qVocab(w,mode==='mc'?(dir==='en'?'en2de':'de2en'):(dir==='en'?'deType':'type'))),restart:startVocabTest})}
const NOTEN=[[90,1,'Sehr gut'],[80,2,'Gut'],[65,3,'Befriedigend'],[50,4,'Genügend'],[0,5,'Nicht genügend']];
function finishTest(){const n=R.log.length,ok=R.log.filter(l=>l.ok).length,p=n?Math.round(100*ok/n):0;const nt=NOTEN.find(x=>p>=x[0]);
  S.vt.unshift({d:dkey(),u:R.vt.u,dir:R.vt.dir,m:R.vt.m,p,ok,n,note:nt[1]});S.vt=S.vt.slice(0,15);
  const bad=R.log.filter(l=>!l.ok);R.vtWrong=bad.map(l=>WK[l.s.key]);const nb=checkBadges();save();beep('done');if(p>=90)confetti();
  $('#runBar').style.width='100%';
  $('#rbody').innerHTML=`<div class="res"><h2>${R.vt.m==='mc'?'Auswahltest 👆':'Vokabeltest ✍️'}</h2><div class="num">${ok} / ${n}</div><p class="hint">${p} % richtig</p>
   <div class="card"><b style="font:800 26px var(--display)">Note ${nt[1]}</b><div class="hint">${nt[2]} · Schlüssel: ab 90 % Sehr gut, ab 80 % Gut, ab 65 % Befriedigend, ab 50 % Genügend</div></div>
   ${bad.length?`<div class="card" style="text-align:left"><h3>Fehlerwörter</h3><ul class="list">${bad.map(l=>{const w=WK[l.s.key],toDe=l.s.de||l.s.ans===w.de;return `<li><span>${esc(toDe?w.en:w.de)}<br><s class="hint">${esc(l.given||'–')}</s></span><b class="dmw">${l.s.qt==='mc'||l.s.de?esc(toDe?w.de:w.en):diffMark(l.given||'',l.s.answers)}</b></li>`}).join('')}</ul>
   <button class="btn go wide" id="vtFix" type="button">Fehlerwörter jetzt üben</button></div>`:'<p>Alles richtig! 🏆</p>'}
   <p><span class="pill">+${R.xp} XP</span></p>${nb.map(b=>`<div class="card"><div style="font-size:40px">${b.i}</div><b>Neues Abzeichen: ${esc(b.n)}</b></div>`).join('')}</div>`;
  $('#rfoot').innerHTML=`<div style="display:flex;gap:10px"><button class="btn wide" id="again" type="button">Neuer Test</button><button class="btn go wide" id="done" type="button">Fertig</button></div>`;
  R.finished=true}
function finishRun(){if(R.test)return finishTest();const pct=R.n?R.ok/R.n:0;const st=pct>=.9?3:pct>=.75?2:pct>=.5?1:0;let bonus=0;
  if(R.station){const old=S.st[R.station]||0;if(st>old)S.st[R.station]=st;if(st>0){bonus=10+st*10;if(old===0)bonus+=20}}
  else if(R.exam){S.exams.unshift({d:dkey(),p:Math.round(pct*100),cat:R.cat,units:R.units});S.exams=S.exams.slice(0,10)}
  R.xp+=bonus;addXp(bonus);const nb=checkBadges();save();beep('done');if(st>=2)confetti();
  const cats={v:'Vokabeln',iv:'Irregular Verbs',g:'Grammatik',r:'Lesen & Hören'};
  let det='';if(R.exam||R.check){det='<div class="card" style="text-align:left"><h3>Auswertung</h3><ul class="list">'+Object.entries(R.cat).map(([k,[o,n]])=>`<li><span>${cats[k]}</span><b>${o} / ${n} (${Math.round(100*o/n)} %)</b></li>`).join('')+'</ul>'+
    (Object.entries(R.cat).filter(([k,[o,n]])=>o/n<.75).map(([k])=>`<p class="hint">👉 ${cats[k]} solltest du noch üben.</p>`).join(''))+'</div>'}
  $('#runBar').style.width='100%';
  $('#rbody').innerHTML=`<div class="res"><h2>${st===3?'Fantastisch! 🏆':st===2?'Sehr gut! 🎉':st===1?'Geschafft! 👍':'Nicht aufgeben! 💪'}</h2>
   ${R.station||R.check?`<div class="bigstars">${[1,2,3].map(i=>`<span class="${i<=st?'':'off'}">⭐</span>`).join('')}</div>`:''}
   <div class="num">${R.ok} / ${R.n}</div><p class="hint">richtig beim ersten Versuch · ${Math.round(pct*100)} %</p>
   <p><span class="pill">+${R.xp} XP</span> ${R.best>=3?`<span class="pill">🔥 beste Serie ${R.best}</span>`:''}</p>
   ${st===0&&R.station?'<p class="hint">Ab 50 % gibt es einen Stern und die nächste Station wird frei. Versuch es gleich nochmal!</p>':''}
   ${det}${nb.map(b=>`<div class="card"><div style="font-size:40px">${b.i}</div><b>Neues Abzeichen: ${esc(b.n)}</b><p class="hint">${esc(b.d)}</p></div>`).join('')}</div>`;
  const again=R.again;$('#rfoot').innerHTML=`<div style="display:flex;gap:10px"><button class="btn wide" id="again" type="button">Nochmal</button><button class="btn go wide" id="done" type="button">Weiter</button></div>`;
  R.finished=true}
$('#run').addEventListener('click',e=>{const t=e.target;
  const mic=t.closest('.mic');if(mic){listenMic(mic.dataset.w,$('#micRes'));return}
  const sp=t.closest('.speak');if(sp){speak(sp.dataset.say,sp.dataset.slow?Math.max(.5,(S.rate||.9)-.3):null);return}
  if(t.closest('#runX')){closeRun();return}
  if(!R&&!G)return;
  if(G){gameClick(e);return}
  if(t.closest('#done')){closeRun();return}
  if(t.closest('#vtFix')){const ws=R.vtWrong||[];closeRun();setTimeout(()=>startRun({title:'Fehlerwörter üben',steps:[...ws.map(w=>({t:'intro',w})),...sh(ws).map(w=>qVocab(w,'type'))]}),150);return}
  if(t.closest('#again')){const r=R;closeRun();setTimeout(()=>r.restart?r.restart():null,150);return}
  if(t.closest('#next')){if(R.finished)return closeRun();R.i++;renderStep();return}
  if(t.closest('#showTxt')){$('#rtx').hidden=!$('#rtx').hidden;return}
  if(t.closest('#chk')){checkCurrent();return}
  const o=t.closest('.opt');if(o&&!R.answered){const s=R.steps[R.i];const ok=s.opts[+o.dataset.o]===s.ans;
    $$('.opt').forEach(el=>{const v=s.opts[+el.dataset.o];if(v===s.ans)el.classList.add('ok');else if(el===o)el.classList.add('no');else el.classList.add('dim')});judge(ok,false,s.opts[+o.dataset.o]);return}
  const wt=t.closest('.wt');if(wt&&!R.answered){const s=R.steps[R.i];if(wt.dataset.j!=null&&!wt.classList.contains('used'))s.pick.push(+wt.dataset.j);else if(wt.dataset.x!=null)s.pick.splice(+wt.dataset.x,1);orderRender(s);return}
});
$('#run').addEventListener('keydown',e=>{if(e.key!=='Enter'||!R)return;e.preventDefault();
  if(R.answered||$('#next')){const n=$('#next');if(n){n.click();return}}
  if(e.target.id==='a1'){$('#a2').focus();return}
  const c=$('#chk');if(c&&!c.disabled)c.click()});

/* ================= Aussprache (Spracherkennung) ================= */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const micBtn=w=>SR?`<button type="button" class="speak mic" data-w="${esc(w)}" aria-label="Nachsprechen" style="background:#ff3d8b;box-shadow:0 4px 0 #c21d63">🎤</button>`:'';
let recog;
function listenMic(word,out){if(!SR){toast('Spracherkennung ist auf diesem Gerät nicht verfügbar.');return}stopSpeak();
  // iPhone: laufende Töne (AudioContext) belegen sonst das Audio-System, dann kommt beim Mikrofon nichts an
  try{AC&&AC.state==='running'&&AC.suspend()}catch(e){}
  try{recog&&recog.abort()}catch(e){}const me=new SR();recog=me;me.lang=S.accent==='US'?'en-US':'en-GB';me.maxAlternatives=5;me.continuous=false;
  me.interimResults=true; // iPhone liefert oft nur Zwischenergebnisse und kein Endergebnis
  const want=alts(word);let done=false,heard=[],err='';
  const isHit=al=>al.some(a=>{const n=norm(a);return n&&want.some(w=>n===w||n.includes(w)||lev(n,w)<=1)});
  const NOHEAR='Ich habe nichts gehört. Tippe nochmal auf 🎤 und sprich gleich danach.';
  const finish=(why)=>{if(done)return;done=true;clearTimeout(listenMic.t1);clearTimeout(listenMic.t2);try{AC&&AC.state==='suspended'&&AC.resume()}catch(e){}
    if(recog!==me||!out)return;const hit=isHit(heard);
    if(hit){out.innerHTML='✅ <b>Super ausgesprochen!</b>';beep('ok');addXp(2);save()}
    else if(heard.length&&heard[0])out.innerHTML='🤔 Ich habe „'+esc(heard[0])+'“ verstanden. Hör nochmal zu und versuch es noch einmal.';
    else if(err&&MSG[err]!==undefined){if(MSG[err])out.textContent=MSG[err]}
    else out.innerHTML=esc(NOHEAR)+'<br><span style="font-size:11px;opacity:.6">('+esc(err||why)+')</span>'};
  const MSG={'not-allowed':'Bitte erlaube der App den Zugriff auf das Mikrofon (Handy-Einstellungen).','service-not-allowed':'Die Spracherkennung ist hier gesperrt. Am iPhone: Einstellungen › Allgemein › Tastatur › „Diktierfunktion“ und unter Einstellungen › Siri die Siri-Funktion einschalten.','audio-capture':'Kein Mikrofon gefunden.','network':'Die Spracherkennung braucht Internet. Bitte prüfe die Verbindung.','language-not-supported':'Englisch ist für die Spracherkennung am Handy nicht eingerichtet. Am iPhone eine englische Tastatur hinzufügen (Einstellungen › Allgemein › Tastatur › Tastaturen).','aborted':''};
  if(out)out.textContent='🎙️ Ich höre zu … sprich jetzt!';
  me.onresult=ev=>{const all=[];for(let i=0;i<ev.results.length;i++){const r=ev.results[i];for(let j=0;j<r.length;j++)if(r[j]&&r[j].transcript)all.push(r[j].transcript.trim())}
    if(all.length)heard=all;if(isHit(heard)){try{me.stop()}catch(e){}finish('ok')}
    else if(ev.results.length&&ev.results[ev.results.length-1].isFinal)finish('final')};
  me.onerror=ev=>{err=ev.error||'error';if(err!=='no-speech'||!heard.length)finish(err)};
  me.onend=()=>finish('end');
  // Sicherheitsnetz, falls das iPhone hängen bleibt
  clearTimeout(listenMic.t1);clearTimeout(listenMic.t2);
  listenMic.t1=setTimeout(()=>{if(!done)try{me.stop()}catch(e){}},7000);
  listenMic.t2=setTimeout(()=>{if(!done){try{me.abort()}catch(e){}finish('timeout')}},10000);
  try{me.start()}catch(e){done=true;if(out)out.textContent='Das Mikrofon konnte nicht starten. Tippe nochmal auf 🎤.'}}

/* ================= Mini-Spiele ================= */
let G=null;
function endGameTimers(){if(!G)return;clearInterval(G.timer);clearTimeout(G.to);if(G.key)removeEventListener('keydown',G.key);G.dead=true}
function startGame(type,words,verbs,meta){G={type,words:words.filter(w=>w.de&&w.en),verbs,meta:meta||null,score:0,lives:3};R=null;openRun();
  $('#run').style.setProperty('--uc',(meta&&meta.uc)||'#0b7fa8');$('#rfoot').innerHTML='';$('#rfoot').className='rfoot';$('#runBar').style.width='0%';$('#combo').textContent='';
  ({bubbles:gBubbles,memory:gMemory,rocket:gRocket,blitz:gBlitz,runner:gRunner,jumper:gRunner})[type]()}
function gameOver(){if(!G||G.over)return;endGameTimers();G.over=true;const g=G;const th={bubbles:[4,8,12],memory:null,rocket:[1,3,4],blitz:[5,10,15],runner:[3,6,10],jumper:[3,6,10]}[g.type];
  let st;if(g.type==='memory')st=g.moves<=9?3:g.moves<=13?2:1;else st=g.score>=th[2]?3:g.score>=th[1]?2:g.score>=th[0]?1:0;
  const sc=g.type==='memory'?Math.max(1,20-g.moves):g.score;const xp=g.type==='memory'?30:g.score*5;addXp(xp);S.gp++;
  const rec=g.type!=='memory'&&g.score>(S.hi[g.type]||0);if(g.type!=='memory')S.hi[g.type]=Math.max(S.hi[g.type]||0,g.score);else S.hi.memory=Math.min(S.hi.memory||99,g.moves);
  if(g.meta&&st>0){const k=g.meta.station;if(st>(S.st[k]||0))S.st[k]=st}
  const nb=checkBadges();save();beep('done');if(st>=2)confetti();
  $('#runBar').style.width='100%';
  $('#rbody').innerHTML=`<div class="res"><h2>${GNAME[g.type]}</h2><div class="bigstars">${[1,2,3].map(i=>`<span class="${i<=st?'':'off'}">⭐</span>`).join('')}</div>
    <div class="num">${g.type==='memory'?g.moves+' Züge':g.score+' Punkte'}</div>${rec?'<p><span class="pill">🏅 Neuer Rekord!</span></p>':''}<p><span class="pill">+${xp} XP</span></p>
    ${st===0&&g.meta?'<p class="hint">Für einen Stern brauchst du etwas mehr Punkte. Nochmal?</p>':''}
    ${g.missed&&g.missed.length?`<div class="card" style="text-align:left"><h3>Diese Wörter üben wir noch</h3><ul class="list">${uniq(g.missed).slice(0,8).map(k=>{const w=WK[k];return w?`<li><span><b>${esc(w.en)}</b> – ${esc(w.de)}</span>${spkBtn(w.en)}</li>`:''}).join('')}</ul></div>`:''}
    ${nb.map(b=>`<div class="card"><div style="font-size:40px">${b.i}</div><b>Neues Abzeichen: ${esc(b.n)}</b></div>`).join('')}</div>`;
  $('#rfoot').innerHTML='<div style="display:flex;gap:10px"><button class="btn wide" id="gAgain" type="button">Nochmal</button><button class="btn go wide" id="gDone" type="button">Weiter</button></div>'}
function gameClick(e){const t=e.target;
  if(t.closest('#gDone')){closeRun();return}
  if(t.closest('#gAgain')){const g=G;closeRun();setTimeout(()=>startGame(g.type,g.words,g.verbs,g.meta),150);return}
  if(G.onClick)G.onClick(e)}
function gTop(extra){return `<div class="gtop"><span>${GNAME[G.type]}</span><span>${extra}</span></div>`}
// Bubble Pop
function gBubbles(){const g=G;g.time=60;g.missed=[];
  $('#rbody').innerHTML=`${gTop('<span id="gL">❤️❤️❤️</span> · ⏱ <span id="gT">60</span>')}<div class="card" style="margin:0 0 10px;text-align:center"><span class="hint">Welche Blase heißt …</span><div class="qp" id="gQ" style="margin:2px 0;font-size:24px"></div><b>Punkte: <span id="gS">0</span></b></div><div class="arena" id="arena"></div>`;
  g.timer=setInterval(()=>{g.time--;$('#gT').textContent=g.time;$('#runBar').style.width=(100*(60-g.time)/60)+'%';if(g.time<=0)gameOver()},1000);
  const round=()=>{if(g.dead)return;const w=sh(g.words)[0];g.cur=w;const pool=poolFor(w);const opts=sh([w,...sh(pool.filter(x=>norm(x.en)!==norm(w.en))).slice(0,3)]);
    $('#gQ').textContent=w.de;const a=$('#arena');a.innerHTML='';const dur=Math.max(3.6,6.5-g.score*.15);
    sh([0,1,2,3]).forEach((lane,j)=>{const o=opts[j];const b=document.createElement('button');b.className='bub';b.type='button';b.textContent=o.en;b.dataset.k=o.k;
      b.style.left=(2+lane*24.5)+'%';b.style.width='23%';b.style.whiteSpace='normal';b.style.fontSize=o.en.length>14?'13px':'16px';b.style.padding='12px 4px';
      b.style.animationDuration=dur+'s';b.style.animationDelay=(j*.35)+'s';
      if(o===w)b.addEventListener('animationend',()=>{if(g.cur===w&&!g.dead){g.missed.push(w.k);rec(w.k,false);lose()}});a.appendChild(b)})};
  const lose=()=>{g.lives--;$('#gL').textContent='❤️'.repeat(Math.max(0,g.lives))+'🤍'.repeat(3-Math.max(0,g.lives));beep('no');if(g.lives<=0)gameOver();else{g.cur=null;g.to=setTimeout(round,500)}};
  g.onClick=e=>{const b=e.target.closest('.bub');if(!b||!g.cur||g.dead)return;
    if(b.dataset.k===g.cur.k){b.classList.add('pop');g.score++;$('#gS').textContent=g.score;beep('ok');if(S.auto)speak(g.cur.en);rec(g.cur.k,true,true);g.cur=null;g.to=setTimeout(round,450)}
    else{b.classList.add('wrong');g.missed.push(g.cur.k);const w=g.cur;g.cur=null;$$('.bub').forEach(x=>{if(x.dataset.k===w.k)x.style.outline='4px solid #1fbf6a'});lose()}};
  round()}
// Memory
function gMemory(){const g=G;g.moves=0;g.open=[];g.found=0;const ws=sh(uniq(g.words.filter(w=>w.en.length<=18&&w.de.length<=24).map(w=>w.k))).slice(0,6).map(k=>WK[k]);g.n=ws.length;
  const cards=sh(ws.flatMap(w=>[{k:w.k,t:w.en,l:'en'},{k:w.k,t:w.de,l:'de'}]));g.cards=cards;
  $('#rbody').innerHTML=`${gTop('Züge: <span id="gM">0</span>')}<p class="hint">Finde immer das englische Wort und seine deutsche Bedeutung.</p><div class="mem">${cards.map((c,i)=>`<button type="button" class="mc ${c.l}" data-i="${i}">?</button>`).join('')}</div>`;
  g.onClick=e=>{const b=e.target.closest('.mc');if(!b||g.lock||b.classList.contains('open')||b.classList.contains('done'))return;const c=cards[+b.dataset.i];b.classList.add('open');b.textContent=c.t;if(c.l==='en'&&S.auto)speak(c.t);g.open.push(b);
    if(g.open.length===2){g.moves++;$('#gM').textContent=g.moves;const [x,y]=g.open.map(el=>cards[+el.dataset.i]);
      if(x.k===y.k&&x.l!==y.l){g.open.forEach(el=>el.classList.add('done'));g.open=[];g.found++;beep('ok');rec(x.k,true,true);$('#runBar').style.width=(100*g.found/g.n)+'%';if(g.found===g.n)g.to=setTimeout(gameOver,700)}
      else{g.lock=true;g.to=setTimeout(()=>{g.open.forEach(el=>{el.classList.remove('open');el.textContent='?'});g.open=[];g.lock=false},1000)}}}}
// Wort-Rakete
function gRocket(){const g=G;g.missed=[];let list=sh(g.words.filter(w=>/^[a-z' -]{3,14}$/.test(core(w.en))));if(list.length<5)list=sh(W.filter(w=>/^[a-z]{3,10}$/.test(core(w.en))));g.list=list.slice(0,5);g.idx=0;
  const kb='qwertzuiopasdfghjklyxcvbnm'.split('');
  const show=()=>{const w=g.list[g.idx];g.w=w;g.word=core(w.en);g.got=new Set([...g.word].filter(c=>!/[a-z]/.test(c)));g.fuel=6;g.wrong=new Set();draw()};
  const draw=()=>{const done=[...g.word].every(c=>g.got.has(c));
    $('#rbody').innerHTML=`${gTop(`Wort ${g.idx+1} / ${g.list.length} · ✅ ${g.score}`)}<div class="card" style="margin:0;text-align:center"><span class="hint">Auf Deutsch:</span><div class="qp" style="font-size:22px;margin:2px 0">${esc(g.w.de)}</div></div>
     <div class="rocket" id="rk">🚀</div><div class="fuel">${'🟧'.repeat(g.fuel)}${'⬜'.repeat(6-g.fuel)}</div>
     <div class="slots">${[...g.word].map(c=>c===' '?'<span class="sp">&nbsp;</span>':`<span>${g.got.has(c)?esc(c):'&nbsp;'}</span>`).join('')}</div>
     <div class="kb">${kb.map(c=>`<button type="button" data-c="${c}" class="${g.got.has(c)?'hit':g.wrong.has(c)?'miss':''}" ${g.got.has(c)||g.wrong.has(c)||done||g.fuel<=0?'disabled':''}>${c}</button>`).join('')}</div>`;
    $('#runBar').style.width=(100*g.idx/g.list.length)+'%'};
  const next=()=>{g.idx++;if(g.idx>=g.list.length)gameOver();else show()};
  g.onClick=e=>{const b=e.target.closest('.kb button');if(!b||g.busy)return;const c=b.dataset.c;
    if(g.word.includes(c)){g.got.add(c);beep('ok')}else{g.wrong.add(c);g.fuel--;beep('no')}draw();
    const solved=[...g.word].every(x=>g.got.has(x));
    if(solved){g.score++;rec(g.w.k,true,true);g.busy=true;speak(g.w.en);$('#rk').style.transform='translateY(-120px) rotate(-10deg)';g.to=setTimeout(()=>{g.busy=false;next()},1300)}
    else if(g.fuel<=0){g.missed.push(g.w.k);rec(g.w.k,false);g.busy=true;g.got=new Set(g.word);draw();$('#rk').textContent='💥';speak(g.w.en);g.to=setTimeout(()=>{g.busy=false;next()},1800)}};
  show()}
// Verb-Blitz
function gBlitz(){const g=G;g.time=45;const vs=g.verbs&&g.verbs.length>=4?g.verbs:V;
  $('#rbody').innerHTML=`${gTop('⏱ <span id="gT">45</span> · ✅ <span id="gS">0</span>')}<div class="card" style="text-align:center;margin:0 0 12px"><div class="qk" id="gF"></div><div class="qp" id="gQ" style="margin:4px 0"></div><span class="hint" id="gD"></span></div><div class="opts" id="gO"></div>`;
  g.timer=setInterval(()=>{g.time--;$('#gT').textContent=g.time;$('#runBar').style.width=(100*(45-g.time)/45)+'%';if(g.time<=0)gameOver()},1000);
  const round=()=>{if(g.dead)return;const v=sh(vs)[0];const form=Math.random()<.5?'p':'pp';const q=qVerbMc(v,form);g.q=q;g.v=v;
    $('#gF').textContent=q.label;$('#gQ').textContent=v.b;$('#gD').textContent=v.de;$('#gO').innerHTML=q.opts.map((o,i)=>`<button class="opt" type="button" data-o="${i}">${esc(o)}</button>`).join('')};
  g.onClick=e=>{const o=e.target.closest('.opt');if(!o||g.wait||g.dead)return;const ok=g.q.opts[+o.dataset.o]===g.q.ans;o.classList.add(ok?'ok':'no');
    if(ok){g.score++;$('#gS').textContent=g.score;beep('ok');rec(g.v.k,true,true)}else{beep('no');g.time=Math.max(0,g.time-3);$$('#gO .opt').forEach(x=>{if(g.q.opts[+x.dataset.o]===g.q.ans)x.classList.add('ok')})}
    g.wait=true;g.to=setTimeout(()=>{g.wait=false;round()},ok?250:900)};
  round()}

// Jump & Run (Word Runner / Verb Jump): Tippen = springen, nochmal tippen = Doppelsprung
function gRunner(){const g=G;const verbMode=g.type==='jumper';const vs=g.verbs&&g.verbs.length>=4?g.verbs:V;g.missed=[];g.hearts=5;g.time=75;
  $('#rbody').innerHTML=`${gTop('<span id="gL">❤️❤️❤️❤️❤️</span> · ⏱ <span id="gT">75</span> · ✅ <span id="gS">0</span>')}
   <div class="card" style="margin:0 0 8px;text-align:center;padding:10px"><span class="hint" id="gH">${verbMode?'Spring zur richtigen Verbform!':'Sammle das richtige englische Wort!'}</span><div class="qp" id="gQ" style="margin:2px 0;font-size:22px">Los geht's!</div></div>
   <canvas id="rc" style="width:100%;height:340px;border-radius:20px;display:block;touch-action:manipulation"></canvas>
   <p class="hint" style="text-align:center;margin-top:8px">Tippe zum Springen. Nochmal tippen = Doppelsprung. Weich den Hindernissen aus!</p>`;
  const cv=$('#rc'),dpr=Math.min(2,devicePixelRatio||1),W0=cv.clientWidth,H=340;cv.width=W0*dpr;cv.height=H*dpr;const x=cv.getContext('2d');x.scale(dpr,dpr);
  const GY=H-56,P={x:56,y:GY-40,w:34,h:40,vy:0,jumps:0},GR=.0024,JV=-.78;let spd=.2,last=performance.now(),dist=0,nextQ=900,nextO=600,inv=0,ents=[],flash=null,run=0;
  const hills=[...Array(6)].map((_,i)=>({x:i*140,h:40+Math.random()*50}));const stars=[...Array(40)].map(()=>({x:Math.random()*W0,y:Math.random()*(GY-60),r:Math.random()*1.6+.4}));
  const ask=()=>{let q,opts,ans,key;
    if(verbMode){const v=sh(vs)[0];const m=qVerbMc(v);ans=m.ans;opts=sh([ans,m.opts.find(o=>o!==ans)]);q=`${v.b} → past simple`;key=v.k}
    else{const w=sh(g.words)[0];const d=distract(poolFor(w),w.en,1,y=>y.en)[0]||'—';ans=w.en;opts=sh([w.en,d]);q=w.de;key=w.k}
    g.cur={ans,key,done:false};$('#gQ').textContent=q;const X=W0+40;
    ents.push({t:'orb',x:X,y:GY-26,txt:opts[0],q:g.cur},{t:'orb',x:X,y:GY-150,txt:opts[1],q:g.cur})};
  const jump=()=>{if(g.dead)return;if(P.jumps<2){P.vy=JV*(P.jumps?0.85:1);P.jumps++}};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();jump()});
  g.key=e=>{if(e.code==='Space'||e.key===' '||e.key==='ArrowUp'){e.preventDefault();jump()}};addEventListener('keydown',g.key);
  g.timer=setInterval(()=>{g.time--;const t=$('#gT');if(t)t.textContent=g.time;$('#runBar').style.width=(100*(75-g.time)/75)+'%';if(g.time<=0)gameOver()},1000);
  const hurt=()=>{if(inv>0)return;g.hearts--;inv=1200;beep('no');$('#gL').textContent='❤️'.repeat(Math.max(0,g.hearts))+'🤍'.repeat(5-Math.max(0,g.hearts));if(g.hearts<=0)gameOver()};
  const rr=(a,b,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h);x.fill()};
  // Hindernisse: [Art, Breite, Höhe]
  const OBS=[['box',30,30],['cone',26,34],['rock',46,22],['tire',32,32],['bush',40,28],['log',54,20],['hydrant',22,36]];
  const circ=(cx,cy,r)=>{x.beginPath();x.arc(cx,cy,r,0,7);x.fill()};
  function drawOb(e){const X=e.x,Y=e.y,w=e.w,h=e.h;x.lineWidth=2;
    if(e.k==='cone'){x.fillStyle='#ff7a00';x.beginPath();x.moveTo(X+w/2,Y);x.lineTo(X+w,Y+h);x.lineTo(X,Y+h);x.closePath();x.fill();x.fillStyle='#fff';x.fillRect(X+w*.3,Y+h*.45,w*.4,5);x.fillStyle='#c25500';x.fillRect(X-3,Y+h-4,w+6,4)}
    else if(e.k==='rock'){x.fillStyle='#8a8f98';x.beginPath();x.ellipse(X+w/2,Y+h,w/2,h,0,Math.PI,0);x.fill();x.fillStyle='#b3b8c0';circ(X+w*.35,Y+h*.45,4)}
    else if(e.k==='tire'){x.fillStyle='#2b2b2b';circ(X+w/2,Y+h/2,h/2);x.fillStyle='#777';circ(X+w/2,Y+h/2,h/4)}
    else if(e.k==='bush'){x.fillStyle='#2e9e48';circ(X+w*.25,Y+h*.6,h*.42);circ(X+w*.75,Y+h*.6,h*.42);circ(X+w*.5,Y+h*.4,h*.5);x.fillStyle='#e8233f';circ(X+w*.4,Y+h*.4,2.5);circ(X+w*.7,Y+h*.6,2.5)}
    else if(e.k==='log'){x.fillStyle='#8b5a2b';rr(X,Y,w,h,8);x.fillStyle='#c48a4a';circ(X+w-8,Y+h/2,h/2-3);x.fillStyle='#8b5a2b';circ(X+w-8,Y+h/2,3)}
    else if(e.k==='hydrant'){x.fillStyle='#e8233f';rr(X+3,Y+6,w-6,h-6,4);rr(X,Y+14,w,7,3);x.fillStyle='#b3122a';rr(X+5,Y,w-10,9,4)}
    else{x.fillStyle=verbMode?'#ff3d8b':'#a0522d';rr(X,Y,w,h,6);x.strokeStyle='#0003';x.strokeRect(X+5,Y+5,w-10,h-10)}}
  function frame(now){if(g.dead)return;const dt=Math.min(40,now-last);last=now;run+=dt;spd=verbMode?.2+Math.min(.16,run/300000):.14+Math.min(.07,run/400000);dist+=spd*dt;
    P.vy+=GR*dt;P.y+=P.vy*dt;if(P.y>=GY-P.h){P.y=GY-P.h;P.vy=0;P.jumps=0}inv=Math.max(0,inv-dt);
    nextQ-=spd*dt;nextO-=spd*dt;
    if(nextQ<=0&&!ents.some(e=>e.t==='orb')){ask();nextQ=(verbMode?620:500)+Math.random()*120;nextO=Math.min(nextO,320)}
    if(nextO<=0){if(!ents.some(e=>e.t==='orb'&&Math.abs(e.x-(W0+40))<170)){const o=sh(OBS)[0];ents.push({t:'box',k:o[0],x:W0+20,y:GY-o[2],w:o[1],h:o[2]})}nextO=(verbMode?260:300)+Math.random()*260}
    for(const e of ents)e.x-=spd*dt;
    for(const e of ents){if(e.gone)continue;
      if(e.t==='box'&&P.x+P.w-6>e.x&&P.x+6<e.x+e.w&&P.y+P.h-4>e.y){hurt();e.gone=true}
      if(e.t==='orb'&&!e.q.done){x.font='800 16px Nunito, system-ui';e.w=Math.max(70,x.measureText(e.txt).width+24);const ox=e.x-e.w/2;
        if(P.x+P.w>ox&&P.x<ox+e.w&&P.y<e.y+20&&P.y+P.h>e.y-20){e.q.done=true;const ok=e.txt===e.q.ans;
          ents.filter(o=>o.t==='orb'&&o.q===e.q).forEach(o=>{o.gone=o===e;o.res=o.txt===o.q.ans?'ok':'no'});
          if(ok){g.score++;$('#gS').textContent=g.score;beep('ok');rec(e.q.key,true,true);if(!verbMode&&S.auto)speak(e.q.ans);flash={c:'rgba(31,191,106,.25)',t:250}}
          else{g.missed.push(e.q.key);rec(e.q.key,false);hurt();flash={c:'rgba(255,71,87,.25)',t:300};$('#gQ').textContent='Richtig: '+e.q.ans}}}
      if(e.t==='orb'&&!e.q.done&&e.x<P.x-60){e.q.done=true;g.missed.push(e.q.key);$('#gQ').textContent='Verpasst! Richtig: '+e.q.ans}}
    ents=ents.filter(e=>e.x>-160&&!(e.gone&&e.t==='box'));
    // Zeichnen
    const sky=x.createLinearGradient(0,0,0,H);if(verbMode){sky.addColorStop(0,'#120b3d');sky.addColorStop(1,'#3d22a8')}else{sky.addColorStop(0,'#7fd3ff');sky.addColorStop(1,'#d4f1ee')}
    x.fillStyle=sky;x.fillRect(0,0,W0,H);
    if(verbMode){x.fillStyle='#fff';for(const s of stars){x.globalAlpha=.5+.5*Math.sin((now/400)+s.x);x.beginPath();x.arc(((s.x-dist*.05)%W0+W0)%W0,s.y,s.r,0,7);x.fill()}x.globalAlpha=1;x.fillStyle='#ffd34d';x.beginPath();x.arc(W0-60,50,22,0,7);x.fill()}
    else{x.fillStyle='#fff8';for(let i=0;i<3;i++){const cx=((i*170-dist*.1)%(W0+120)+W0+120)%(W0+120)-60;x.beginPath();x.arc(cx,50+i*18,18,0,7);x.arc(cx+20,44+i*18,22,0,7);x.arc(cx+42,52+i*18,16,0,7);x.fill()}}
    x.fillStyle=verbMode?'#2a1a7a':'#8fd694';for(const h of hills){const hx=((h.x-dist*.3)%(W0+280)+W0+280)%(W0+280)-140;x.beginPath();x.ellipse(hx,GY,110,h.h,0,Math.PI,0);x.fill()}
    x.fillStyle=verbMode?'#0b7fa8':'#ffb000';x.fillRect(0,GY,W0,H-GY);x.fillStyle=verbMode?'#086a8c':'#ff8a00';for(let i=-1;i<W0/24+1;i++){x.fillRect(i*24-(dist%24),GY,12,8)}
    for(const e of ents){if(e.t==='box')drawOb(e)
      if(e.t==='orb'&&!e.gone){x.font='800 16px Nunito, system-ui';e.w=Math.max(70,x.measureText(e.txt).width+24);const ox=e.x-e.w/2;
        x.fillStyle=e.res==='ok'?'#1fbf6a':e.res==='no'?'#ff4757':'#ffffff';x.shadowColor='#0003';x.shadowBlur=8;rr(ox,e.y-18,e.w,36,18);x.shadowBlur=0;
        x.fillStyle=e.res?'#fff':'#1d1840';x.textAlign='center';x.textBaseline='middle';x.fillText(e.txt,e.x,e.y+1)}}
    // Spielfigur
    if(!(inv>0&&Math.floor(now/100)%2)){const px=P.x,py=P.y;x.fillStyle=verbMode?'#dff4f8':'#0b7fa8';rr(px,py,P.w,P.h,12);
      x.fillStyle=verbMode?'#7cc6ff':'#fff';rr(px+6,py+8,P.w-12,14,7);x.fillStyle='#1d1840';x.beginPath();x.arc(px+13,py+15,3,0,7);x.arc(px+23,py+15,3,0,7);x.fill();
      x.fillStyle=verbMode?'#ff3d8b':'#ff3d8b';const leg=P.y<GY-P.h-1?0:Math.sin(now/70)*4;rr(px+5,py+P.h-6+leg*.2,10,8,3);rr(px+P.w-15,py+P.h-6-leg*.2,10,8,3)}
    if(flash){x.fillStyle=flash.c;x.fillRect(0,0,W0,H);flash.t-=dt;if(flash.t<=0)flash=null}
    requestAnimationFrame(frame)}
  requestAnimationFrame(frame)}

/* ================= Abzeichen ================= */
const BADGES=[
{id:'first',i:'🌱',n:'Erste Station',d:'Die erste Station im Lernpfad geschafft.',f:()=>Object.values(S.st).some(x=>x>0)},
{id:'unit1',i:'🗺️',n:'Unit komplett',d:'Alle Stationen einer Unit geschafft.',f:()=>unitsDone()>=1},
{id:'unit5',i:'🧭',n:'Weltenbummler',d:'5 Units komplett geschafft.',f:()=>unitsDone()>=5},
{id:'unit13',i:'👑',n:'English Legend',d:'Alle 15 Units komplett geschafft.',f:()=>unitsDone()>=UNITS.length},
{id:'perfect',i:'💯',n:'Perfekter Check',d:'3 Sterne in einem Unit-Check.',f:()=>STN&&UNITS.some(u=>stars(u.id,'check')===3)},
{id:'s3',i:'🔥',n:'3 Tage am Stück',d:'3 Tage hintereinander gelernt.',f:()=>streak()>=3},
{id:'s7',i:'⚡',n:'Wochen-Held',d:'7 Tage hintereinander gelernt.',f:()=>streak()>=7},
{id:'s30',i:'🌟',n:'Monats-Champion',d:'30 Tage hintereinander gelernt.',f:()=>streak()>=30},
{id:'w100',i:'📘',n:'100 Wörter',d:'100 Wörter sicher gelernt.',f:()=>countM(W)>=100},
{id:'w300',i:'📚',n:'300 Wörter',d:'300 Wörter sicher gelernt.',f:()=>countM(W)>=300},
{id:'w600',i:'🏛️',n:'Wörter-Meister',d:'600 Wörter sicher gelernt.',f:()=>countM(W)>=600},
{id:'v50',i:'⚙️',n:'Verb-Profi',d:'25 Irregular Verbs sicher gelernt.',f:()=>countM(V)>=25},
{id:'vall',i:'🦾',n:'Verb-König',d:'Alle Irregular Verbs sicher gelernt.',f:()=>countM(V)>=V.length},
{id:'games',i:'🎮',n:'Spielefan',d:'10 Mini-Spiele gespielt.',f:()=>S.gp>=10},
{id:'exam',i:'📝',n:'Schularbeit-ready',d:'Mindestens 90 % im Schularbeit-Check.',f:()=>S.exams.some(x=>x.p>=90)},
{id:'xp1000',i:'💎',n:'1000 XP',d:'1000 Erfahrungspunkte gesammelt.',f:()=>S.xp>=1000}];
const countM=list=>list.filter(x=>mastered(x.k)).length;
const unitsDone=()=>UNITS.filter(u=>stOf(u.id).every(s=>stars(u.id,s.id)>0)).length;
function checkBadges(){const nb=[];for(const b of BADGES){if(!S.badges[b.id]&&b.f()){S.badges[b.id]=dkey();nb.push(b)}}return nb}

/* ================= Ansichten ================= */
function renderHeader(){$('#hiName').textContent=`Hi ${S.name||'Lionel'}! 👋`;$('#stStreak').textContent=streak();$('#stXp').textContent=S.xp;$('#stLvl').textContent=level(S.xp);
  const t=(S.days[dkey()]||{xp:0}).xp;$('#goalTxt').textContent=`${Math.min(t,S.goal)} / ${S.goal} XP${t>=S.goal?' ✅':''}`;$('#goalBar').style.width=Math.min(100,100*t/S.goal)+'%';
  const d=dueKeys().length;$('#dueN').textContent=d;$('#dueGo').disabled=!d;$('#dueHint').textContent=d?'Wörter, Verben und Grammatik, die heute fällig sind. So bleibt alles im Kopf!':'Alles erledigt! Lerne im Pfad neue Wörter.'}
function renderPath(){let next=null;
  $('#pathList').innerHTML=UNITS.map(u=>{const SU=stOf(u.id),mx=SU.length*3;const tot=SU.reduce((a,s)=>a+stars(u.id,s.id),0);const wm=countM(u.words);
    return `<div class="unit" style="--uc:${u.c}"><div class="ubanner" style="background:linear-gradient(120deg,${u.c},${u.c}cc)"><div class="em">${u.e}</div><div><small>Unit ${u.id}</small><b>${esc(u.t)}</b><div class="ud">${esc(u.de)}</div></div></div>
    <div class="path">${SU.map((s,si)=>{const st=stars(u.id,s.id),un=unlocked(u.id,si);const isNext=un&&!st&&!next?(next=1):false;
      let sub='';if(s.id==='w1'||s.id==='w2'){const h=u.halves[s.id==='w1'?0:1];sub=`${countM(h)} / ${h.length} Wörter sicher`}
      else if(s.id==='gr')sub=u.g.map(t=>GRAMMAR[t].t).join(' · ');else if(s.id==='vb')sub=unitVerbs(u.id).map(v=>v.b).slice(0,4).join(', ')+' …';
      else if(s.id==='game')sub=GNAME[GAME_OF(u.id)];else if(s.id==='read')sub=READS[u.id].t;else sub='Gemischter Test zur Unit';
      return `<button type="button" class="node${un?'':' locked'}${isNext?' next':''}" data-u="${u.id}" data-s="${si}"><span class="dot">${un?s.i:'🔒'}</span><span class="lbl"><b>${s.n}</b><span>${esc(sub)}</span><div class="stars">${[1,2,3].map(i=>`<span class="${i<=st?'':'off'}">★</span>`).join('')}</div></span></button>`}).join('')}</div>
    <div class="uprog"><i style="width:${Math.round(100*tot/mx)}%"></i></div><div class="hint" style="margin-top:4px">${tot} / ${mx} Sterne · ${wm} / ${u.words.length} Wörter sicher</div></div>`}).join('')}
$('#pathList').addEventListener('click',e=>{const n=e.target.closest('.node');if(!n)return;const u=+n.dataset.u,si=+n.dataset.s;
  if(!unlocked(u,si)){toast('Schaff zuerst die Station davor. Oder schalte unter „Ich“ alle Stationen frei.');return}startStation(u,si)});
$('#dueGo').addEventListener('click',()=>startMistakes(true));

function startMistakes(dueOnly){let keys=dueKeys();if(!dueOnly){const wrong=Object.keys(S.c).filter(k=>validKey(k)&&!RK[k]&&S.c[k][3]>0&&S.c[k][0]<4).sort((a,b)=>S.c[b][3]-S.c[a][3]);keys=uniq([...keys,...wrong])}
  keys=sh(keys).sort((a,b)=>box(a)-box(b)).slice(0,15);
  const steps=keys.map(k=>WK[k]?qVocab(WK[k],sh(['type','type','dict'])[0]):VK[k]?qVerbType(VK[k]):qGram(GK[k]));
  if(!steps.length){toast('Super, gerade gibt es nichts zu wiederholen!');return}
  startRun({title:'Wiederholen',steps,restart:()=>startMistakes(dueOnly)})}

/* ---- Üben ---- */
let examSel=new Set();
function trainBack(){return '<button class="btn small" type="button" data-go="back" style="margin-top:16px">← Zurück</button>'}
function showTrain(sub){const T=$('#v-train .tiles'),B=$('#trainSub');if(!sub||sub==='back'){T.hidden=false;B.innerHTML='';$('#mistCount').textContent=dueKeys().length+' fällig';return}
  T.hidden=true;let h=trainBack();
  if(sub==='vocab'){h+=`<h2>Vokabeln 📖</h2><button class="btn go wide" type="button" data-act="vmix">Gemischt aus allen Units üben</button>`+UNITS.map(u=>`<div class="card" style="border-left:8px solid ${u.c}"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><div><b>${u.e} Unit ${u.id}: ${esc(u.t)}</b><div class="hint">${countM(u.words)} / ${u.words.length} sicher · ${u.words.filter(w=>seen(w.k)).length} gesehen</div></div></div><div style="display:flex;gap:8px;margin-top:8px"><button class="btn small" type="button" data-act="vu" data-u="${u.id}">Üben</button><button class="btn small" type="button" data-act="vl" data-u="${u.id}">Wortliste</button></div></div>`).join('')}
  if(sub==='vtest'){h+=`<h2>Vokabeltest ✍️</h2><p class="hint">Wie eine Vokabelüberprüfung in der Schule: 20 Wörter, nach jeder Antwort siehst du, ob sie stimmt. Am Ende gibt es eine Note.</p>
    <div class="field"><select id="vtM"><option value="write">✍️ Schreibtest: Wörter selbst schreiben</option><option value="mc">👆 Auswahltest: richtiges Wort antippen</option></select></div>
    <div class="field"><select id="vtU"><option value="0">Alle Wörter, die ich schon gesehen habe</option>${UNITS.map(u=>`<option value="${u.id}">Unit ${u.id}: ${esc(u.t)}</option>`).join('')}</select></div>
    <div class="field"><select id="vtD"><option value="de">Deutsch → Englisch schreiben</option><option value="en">Englisch → Deutsch schreiben</option></select></div>
    <button class="btn go wide" type="button" data-act="vtest">Test starten</button>
    ${S.vt.length?`<div class="card"><h3>Letzte Tests</h3><ul class="list">${S.vt.map(x=>`<li><span>${x.d.split('-').reverse().join('.')} · ${x.m==='mc'?'Auswahl':'Schreiben'} · ${x.u?'Unit '+x.u:'gemischt'} · ${x.dir==='en'?'EN → DE':'DE → EN'}</span><b>${x.ok}/${x.n} · Note ${x.note}</b></li>`).join('')}</ul></div>`:''}`}
  if(sub==='verbs'){h+=`<h2>Irregular Verbs ⚡</h2><p class="hint">${countM(V)} von ${V.length} Verben sicher gelernt. ✅ = sicher</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn go" type="button" data-act="vtrain">10 Verben trainieren</button><button class="btn" type="button" data-act="vblitz">⚡ Verb-Blitz</button></div>
    <div class="card"><p class="hint">Das past simple kommt in MORE! 1 ab Unit 12. Im Lernpfad gibt es die Verb-Station deshalb in Unit 12 bis 15.</p><table class="tbl"><tr><th>Grundform</th><th>Past simple</th><th></th></tr>${V.map(v=>`<tr><td><b>${esc(v.b)}</b> ${mastered(v.k)?'✅':''}<br><span class="hint">${esc(v.de)}</span></td><td>${esc(v.p)}</td><td>${spkBtn(`${v.b}, ${v.p}`,1)}</td></tr>`).join('')}</table></div>`}
  if(sub==='grammar'){h+=`<h2>Grammatik 🧩</h2><div class="card" style="border-left:8px solid #1fbf6a"><b>🛠️ Present simple – Praxis-Werkstatt</b><div class="hint">Ganze Sätze schreiben: Verbformen, Verneinung, Fragen, Tagesablauf · ${PS.filter(x=>mastered(x.k)).length} / ${PS.length} sicher</div><button class="btn small go" type="button" data-act="psw" style="margin-top:8px">Üben</button></div>`+Object.keys(GRAMMAR).map(t=>{const g=GRAMMAR[t],gs=S.gs[t];const us=UNITS.filter(u=>u.g.includes(t)).map(u=>u.id);return `<div class="card"><b>${esc(g.t)}</b><div class="hint">${esc(g.de)} · ${us.length?'Unit '+us.join(', '):'Zusatzthema'}${gs?` · ${Math.round(100*gs[0]/gs[1])} % richtig`:''}</div><div style="display:flex;gap:8px;margin-top:8px"><button class="btn small" type="button" data-act="gex" data-t="${t}">Erklärung</button><button class="btn small go" type="button" data-act="gq" data-t="${t}">Üben</button></div><div class="expl" id="ex-${t}" hidden style="margin-top:10px">${g.ex}</div></div>`}).join('')}
  if(sub==='reading'){h+=`<h2>Lesen & Hören 🎧</h2><p class="hint">Bei „Hören“ wird die Geschichte vorgelesen, ohne dass du den Text siehst. Das ist gutes Training für Listening-Tests.</p>`+UNITS.map(u=>`<div class="card"><b>${u.e} ${esc(READS[u.id].t)}</b><div class="hint">Unit ${u.id}</div><div style="display:flex;gap:8px;margin-top:8px"><button class="btn small" type="button" data-act="rr" data-u="${u.id}">📖 Lesen</button><button class="btn small go" type="button" data-act="rl" data-u="${u.id}">🎧 Hören</button></div></div>`).join('')}
  if(sub==='mistakes'){const d=dueKeys().length;const wr=Object.keys(S.c).filter(k=>validKey(k)&&!RK[k]&&S.c[k][3]>0).sort((a,b)=>S.c[b][3]-S.c[a][3]).slice(0,12);
    h+=`<h2>Fehlertrainer 🩹</h2><p>Hier kommen Wörter, Verben und Grammatik, die heute fällig sind oder bei denen du Fehler gemacht hast. Je öfter du etwas richtig hast, desto seltener kommt es wieder (Wiederholung mit Abständen).</p><button class="btn go wide" type="button" data-act="mist">${d} fällige + Problemfälle üben</button>
    <div class="card"><h3>Deine häufigsten Fehler</h3>${wr.length?`<ul class="list">${wr.map(k=>{const x=WK[k]||VK[k]||GK[k];const t=WK[k]?`<b>${esc(x.en)}</b> – ${esc(x.de)}`:VK[k]?`<b>${esc(x.b)} – ${esc(x.p)}</b>`:esc(GRAMMAR[x.t].t);return `<li><span>${t}</span><span class="pill">${S.c[k][3]}×</span></li>`}).join('')}</ul>`:'<p class="hint">Noch keine Fehler gespeichert. 👍</p>'}</div>`}
  if(sub==='exam'){h+=`<h2>Schularbeit-Check 📝</h2><p>Wähle die Units, die zur Schularbeit kommen. Du bekommst 20 gemischte Aufgaben: Vokabeln, Irregular Verbs, Grammatik und Hören, ähnlich wie bei einer Schularbeit.</p><div class="sel" id="exSel">${UNITS.map(u=>`<button type="button" data-eu="${u.id}" class="${examSel.has(u.id)?'on':''}">${u.e} ${u.id}</button>`).join('')}</div><button class="btn go wide" type="button" data-act="exam">Check starten</button>
    ${S.exams.length?`<div class="card"><h3>Letzte Ergebnisse</h3><ul class="list">${S.exams.map(x=>`<li><span>${x.d.split('-').reverse().join('.')} · Unit ${(x.units||[]).join(', ')}</span><b>${x.p} %</b></li>`).join('')}</ul></div>`:''}`}
  if(sub==='dict'){h+=`<h2>Wörterbuch 🔎</h2><input class="txt" id="dq" placeholder="Englisch oder Deutsch suchen …" autocomplete="off"><ul class="list" id="dres"></ul>`}
  if(sub==='speakTrain'){h+=`<h2>Aussprache 🎤</h2>`+(SR?`<p>Hör dir das Wort an, tippe auf 🎤 und sprich es nach. Die App sagt dir, ob sie dich verstanden hat.</p><div class="field"><select id="spU"><option value="0">Gelernte Wörter</option>${UNITS.map(u=>`<option value="${u.id}">Unit ${u.id}: ${esc(u.t)}</option>`).join('')}</select></div><div id="spBox"></div><button class="btn go wide" type="button" data-act="spNext">Nächstes Wort</button>`
    :`<div class="card"><p>Auf diesem Gerät bzw. in diesem Browser ist die Spracherkennung leider nicht verfügbar.</p><p class="hint">Du kannst trotzdem bei jedem Wort auf 🔊 tippen und laut nachsprechen.</p></div>`)}
  B.innerHTML=h+trainBack();scrollTo(0,0);
  if(sub==='dict'){const q=$('#dq');q.addEventListener('input',()=>dict(q.value));dict('')}
  if(sub==='speakTrain'&&SR)spNext()}
function dict(q){q=q.trim().toLowerCase();const r=(q?W.filter(w=>w.en.toLowerCase().includes(q)||w.de.toLowerCase().includes(q)):W.slice(0,0)).slice(0,60);
  const vr=q?V.filter(v=>[v.b,v.p,v.de].some(x=>x.toLowerCase().includes(q))).slice(0,10):[];
  $('#dres').innerHTML=!q?'<li class="hint">Tippe ein Wort ein, z. B. „pencil“ oder „Bleistift“.</li>':(r.map(w=>`<li><span><b>${esc(w.en)}</b> – ${esc(w.de)} <span class="pill">U${w.u}</span></span>${spkBtn(w.en)}</li>`).join('')+vr.map(v=>`<li><span><b>${esc(v.b)} – ${esc(v.p)}</b> – ${esc(v.de)} <span class="pill">Verb</span></span>${spkBtn(`${v.b}, ${v.p}`)}</li>`).join(''))||'<li class="hint">Nichts gefunden.</li>'}
function spNext(){const u=+($('#spU')||{value:0}).value;let pool=u?UNITS[u-1].words:W.filter(w=>seen(w.k));if(pool.length<3)pool=UNITS[0].words;const w=sh(pool)[0];
  $('#spBox').innerHTML=`<div class="wcard" style="--uc:#0aa5c0"><div class="en">${esc(w.en)}</div><div class="de">${esc(w.de)}</div><div class="row">${spkBtn(w.en)}${spkBtn(w.en,1)}${micBtn(w.en)}</div></div><p class="hint" id="micRes2" style="text-align:center;font-size:17px"></p>`;speak(w.en)}
function showWordList(u){const U=UNITS[u-1];$('#trainSub').innerHTML=trainBack()+`<h2>${U.e} Unit ${u}: ${esc(U.t)}</h2><p class="hint">✅ = sicher gelernt</p><div class="card"><ul class="list">${U.words.map(w=>`<li><span><b>${esc(w.en)}</b> ${mastered(w.k)?'✅':''}<br><span class="hint">${esc(w.de)}</span></span>${spkBtn(w.en)}</li>`).join('')}</ul></div>`+trainBack();scrollTo(0,0)}
function startExam(){const us=[...examSel].sort((a,b)=>a-b);if(!us.length){toast('Bitte zuerst mindestens eine Unit wählen.');return}
  const Us=us.map(i=>UNITS[i-1]);const ws=sh(Us.flatMap(u=>u.words));const st=[];
  ws.slice(0,5).forEach(w=>st.push(qVocab(w,'type')));ws.slice(5,8).forEach(w=>st.push(qVocab(w,'en2de')));
  ws.slice(8,10).forEach(w=>st.push(qVocab(w,typeable(w)?'dict':'listen')));
  sh(uniq(Us.flatMap(u=>u.g)).flatMap(t=>GI[t])).slice(0,6).forEach(i=>st.push(qGram(i)));
  sh(us.flatMap(unitVerbs)).slice(0,4).forEach(v=>st.push(qVerbType(v)));
  startRun({title:'Schularbeit-Check',steps:sh(st),exam:true,units:us,noRetry:true,restart:startExam})}
$('#v-train').addEventListener('click',e=>{const t=e.target;const mic=t.closest('.mic');if(mic){listenMic(mic.dataset.w,$('#micRes2'));return}
  const sp=t.closest('.speak');if(sp){speak(sp.dataset.say,sp.dataset.slow?Math.max(.5,(S.rate||.9)-.3):null);return}
  const g=t.closest('[data-go]');if(g){showTrain(g.dataset.go);return}
  const eu=t.closest('[data-eu]');if(eu){const id=+eu.dataset.eu;examSel.has(id)?examSel.delete(id):examSel.add(id);eu.classList.toggle('on');return}
  const a=t.closest('[data-act]');if(!a)return;const act=a.dataset.act,u=+a.dataset.u,tp=a.dataset.t;
  if(act==='vtest'){startVocabTest();return}
  if(act==='psw'){startPractice();return}
  if(act==='vmix'){const a1=sh(W.filter(w=>seen(w.k)&&!mastered(w.k))),a2=sh(W.filter(w=>mastered(w.k))),a3=sh(W.filter(w=>!seen(w.k)));startRun({title:'Vokabeln gemischt',steps:vocabSteps([...a1,...a2,...a3].slice(0,8)),restart:()=>a.click()})}
  if(act==='vu'){startRun({title:'Vokabeln Unit '+u,uc:UNITS[u-1].c,steps:vocabSteps(pickWords(UNITS[u-1].words,10)),restart:()=>a.click()})}
  if(act==='vl')showWordList(u);
  if(act==='vtrain'){const vs=[...V].sort((x,y)=>box(x.k)-box(y.k)||(seen(y.k)-seen(x.k))).slice(0,10);startRun({title:'Irregular Verbs',steps:verbSteps(vs,vs.some(v=>!seen(v.k))),restart:()=>a.click()})}
  if(act==='vblitz')startGame('blitz',W,V,null);
  if(act==='gex'){const x=$('#ex-'+tp);x.hidden=!x.hidden}
  if(act==='gq')startRun({title:GRAMMAR[tp].t,steps:gramSteps([tp],10,false),restart:()=>a.click()});
  if(act==='rr'||act==='rl')startRun({title:READS[u].t,steps:readSteps(u,act==='rl'),restart:()=>a.click()});
  if(act==='mist')startMistakes(false);
  if(act==='exam')startExam();
  if(act==='spNext')spNext()});

/* ---- Spiele ---- */
function renderGames(){const s=$('#gameSrc');const v=s.value;s.innerHTML=`<option value="0">Alle Wörter, die ich schon gesehen habe</option>`+UNITS.map(u=>`<option value="${u.id}">Unit ${u.id}: ${esc(u.t)}</option>`).join('');s.value=v||'0';
  $('#hiscores').innerHTML=`<h3>Deine Rekorde</h3><ul class="list"><li><span>🫧 Bubble Pop</span><b>${S.hi.bubbles||0} Punkte</b></li><li><span>🃏 Memory</span><b>${S.hi.memory?S.hi.memory+' Züge':'–'}</b></li><li><span>🚀 Wort-Rakete</span><b>${S.hi.rocket||0} / 5 Wörter</b></li><li><span>⚡ Verb-Blitz</span><b>${S.hi.blitz||0} Punkte</b></li><li><span>🏃 Word Runner</span><b>${S.hi.runner||0} Punkte</b></li><li><span>🌙 Verb Jump</span><b>${S.hi.jumper||0} Punkte</b></li></ul>`}
$('#v-games').addEventListener('click',e=>{const b=e.target.closest('[data-game]');if(!b)return;const u=+$('#gameSrc').value;
  let ws=u?UNITS[u-1].words:W.filter(w=>seen(w.k));if(ws.length<8)ws=UNITS[0].words.concat(ws);const vs=u&&unitVerbs(u).length?unitVerbs(u):V.filter(v=>seen(v.k)).length>=8?V.filter(v=>seen(v.k)):V;
  startGame(b.dataset.game,ws,vs,null)});

/* ---- Ich ---- */
function renderMe(){const l=level(S.xp),a=lvlXp(l),b=lvlXp(l+1);
  $('#meCard').innerHTML=`<div style="display:flex;gap:14px;align-items:center"><div style="font-size:54px">🏅</div><div style="flex:1"><b style="font:800 24px var(--display)">Level ${l} · ${LTITLE[Math.min(LTITLE.length-1,l-1)]}</b><div class="uprog"><i style="width:${Math.round(100*(S.xp-a)/(b-a))}%;background:var(--violet)"></i></div><div class="hint">${S.xp} XP · noch ${b-S.xp} XP bis Level ${l+1}</div></div></div>
   <ul class="list" style="margin-top:10px"><li><span>🔥 Tage in Folge</span><b>${streak()}</b></li><li><span>📖 Wörter sicher</span><b>${countM(W)} / ${W.length}</b></li><li><span>⚡ Verben sicher</span><b>${countM(V)} / ${V.length}</b></li><li><span>⭐ Sterne im Lernpfad</span><b>${Object.values(S.st).reduce((x,y)=>x+y,0)} / ${UNITS.length*21}</b></li></ul>`;
  $('#badgeGrid').innerHTML=BADGES.map(b=>`<div class="badge${S.badges[b.id]?'':' off'}" title="${esc(b.d)}"><i>${b.i}</i>${esc(b.n)}</div>`).join('');
  // Eltern
  const days=[];const d=new Date();for(let i=13;i>=0;i--){const x=new Date(d);x.setDate(d.getDate()-i);const k=dkey(x);days.push([x,S.days[k]||{xp:0,q:0,ok:0,ms:0}])}
  const mx=Math.max(1,...days.map(([,v])=>v.ms));const all=Object.values(S.days);const tq=all.reduce((s,v)=>s+v.q,0),tok=all.reduce((s,v)=>s+v.ok,0),tms=all.reduce((s,v)=>s+v.ms,0);
  const wr=W.filter(w=>S.c[w.k]&&S.c[w.k][3]>0).sort((a,b)=>S.c[b.k][3]-S.c[a.k][3]).slice(0,8);
  $('#parentCard').innerHTML=`<p class="hint">Überblick für Eltern: Lernzeit, Fortschritt und Schwachstellen.</p>
   <h3>Lernzeit der letzten 14 Tage</h3><div class="bars">${days.map(([x,v])=>`<div class="${v.ms?'':'z'}" style="height:${Math.max(3,Math.round(100*v.ms/mx))}%" title="${dkey(x)}: ${Math.round(v.ms/6e4)} min"></div>`).join('')}</div><div class="blabels">${days.map(([x])=>`<span>${x.getDate()}.</span>`).join('')}</div>
   <ul class="list" style="margin-top:10px"><li><span>Lerntage gesamt</span><b>${all.filter(v=>v.xp>0).length}</b></li><li><span>Lernzeit gesamt</span><b>${Math.round(tms/6e4)} min</b></li><li><span>Diese Woche</span><b>${Math.round(days.slice(7).reduce((s,[,v])=>s+v.ms,0)/6e4)} min</b></li><li><span>Beantwortete Aufgaben</span><b>${tq}</b></li><li><span>Richtig beim ersten Versuch</span><b>${tq?Math.round(100*tok/tq):0} %</b></li></ul>
   <h3 style="margin-top:14px">Units</h3><table class="tbl"><tr><th>Unit</th><th>Sterne</th><th>Wörter sicher</th></tr>${UNITS.map(u=>`<tr><td>${u.e} ${u.id} ${esc(u.t)}</td><td>${stOf(u.id).reduce((a,s)=>a+stars(u.id,s.id),0)}/${stOf(u.id).length*3}</td><td>${countM(u.words)}/${u.words.length}</td></tr>`).join('')}</table>
   <h3 style="margin-top:14px">Grammatik</h3><table class="tbl">${Object.keys(GRAMMAR).map(t=>{const g=S.gs[t];return `<tr><td>${esc(GRAMMAR[t].t)}</td><td>${g?Math.round(100*g[0]/g[1])+' % ('+g[1]+')':'<span class="hint">noch nicht geübt</span>'}</td></tr>`}).join('')}</table>
   ${wr.length?`<h3 style="margin-top:14px">Schwierige Wörter</h3><ul class="list">${wr.map(w=>`<li><span><b>${esc(w.en)}</b> – ${esc(w.de)}</span><span class="pill">${S.c[w.k][3]}× falsch</span></li>`).join('')}</ul>`:''}
   <h3 style="margin-top:14px">Rechtschreibung (Vokabeln geschrieben)</h3>${UNITS.some(u=>S.wr[u.id])?`<table class="tbl"><tr><th>Unit</th><th>richtig geschrieben</th></tr>${UNITS.filter(u=>S.wr[u.id]).map(u=>{const x=S.wr[u.id];return `<tr><td>${u.e} ${u.id} ${esc(u.t)}</td><td>${Math.round(100*x[0]/x[1])} % (${x[1]})</td></tr>`}).join('')}</table>`:'<p class="hint">Noch keine Schreibaufgaben gemacht.</p>'}
   ${(()=>{const sw=W.filter(w=>S.c[w.k]&&S.c[w.k][6]>0).sort((a,b)=>S.c[b.k][6]-S.c[a.k][6]).slice(0,10);return sw.length?`<h3 style="margin-top:14px">Häufigste Schreibfehler</h3><ul class="list">${sw.map(w=>`<li><span><b>${esc(w.en)}</b> – ${esc(w.de)}</span><span class="pill">${S.c[w.k][6]}× falsch geschrieben</span></li>`).join('')}</ul>`:''})()}
   ${S.vt.length?`<h3 style="margin-top:14px">Vokabeltests</h3><ul class="list">${S.vt.map(x=>`<li><span>${x.d.split('-').reverse().join('.')} · ${x.m==='mc'?'Auswahl':'Schreiben'} · ${x.u?'Unit '+x.u:'gemischt'} · ${x.dir==='en'?'EN → DE':'DE → EN'}</span><b>${x.p} % · Note ${x.note}</b></li>`).join('')}</ul>`:''}
   ${S.exams.length?`<h3 style="margin-top:14px">Schularbeit-Checks</h3><ul class="list">${S.exams.map(x=>`<li><span>${x.d.split('-').reverse().join('.')} · Unit ${(x.units||[]).join(', ')}</span><b>${x.p} %</b></li>`).join('')}</ul>`:''}`;
  $('#nameIn').value=S.name||'';$('#accentSel').value=S.accent;$('#rateSel').value=String(S.rate);if($('#rateSel').selectedIndex<0)$('#rateSel').value='0.9';
  $('#autoSpk').checked=!!S.auto;$('#sndOn').checked=!!S.snd;$('#goalSel').value=String(S.goal);$('#unlockAll').checked=!!S.unlock;buildVoices();storeInfo()}
$('#nameIn').addEventListener('change',e=>{S.name=e.target.value.trim()||'Lionel';save();renderHeader()});
$('#accentSel').addEventListener('change',e=>{S.accent=e.target.value;save();buildVoices()});
$('#voiceSel').addEventListener('change',e=>{S.voice=e.target.value;save()});
$('#rateSel').addEventListener('change',e=>{S.rate=+e.target.value;save()});
$('#voiceTest').addEventListener('click',()=>speak('Hello '+(S.name||'Lionel')+'! Welcome to English Quest. Let\'s learn some English today.'));
$('#autoSpk').addEventListener('change',e=>{S.auto=e.target.checked;save()});
$('#sndOn').addEventListener('change',e=>{S.snd=e.target.checked;save()});
$('#goalSel').addEventListener('change',e=>{S.goal=+e.target.value;save();renderHeader()});
$('#unlockAll').addEventListener('change',e=>{S.unlock=e.target.checked;save();renderPath()});

/* ---- Sicherung ---- */
const b64e=u8=>{let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)};
const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function makeCode(){const j=JSON.stringify(S);try{if('CompressionStream' in window){const st=new Blob([j]).stream().pipeThrough(new CompressionStream('deflate-raw'));return 'EQ1-'+b64e(new Uint8Array(await new Response(st).arrayBuffer()))}}catch(e){}return 'EQ0-'+b64e(new TextEncoder().encode(j))}
async function readCode(str){str=str.trim().replace(/\s+/g,'');if(str.startsWith('{'))return JSON.parse(str);const p=str.slice(0,4),d=b64d(str.slice(4));
  if(p==='EQ1-'){const st=new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return JSON.parse(await new Response(st).text())}
  if(p==='EQ0-')return JSON.parse(new TextDecoder().decode(d));throw new Error('format')}
let pendingLoad=null;
async function loadState(o){if(!o||typeof o.xp!=='number'){$('#bkMsg').textContent='Das ist kein gültiger Sicherungscode.';return}
  if(o.app!=='lionel-more1'){$('#bkMsg').textContent='Dieser Code gehört zu einer anderen App (z. B. English Quest 4) und kann hier nicht geladen werden.';return}
  if(pendingLoad!==o){pendingLoad=o;$('#bkMsg').innerHTML=`Gefunden: Lernstand mit <b>${o.xp} XP</b>. Der aktuelle Stand auf diesem Handy wird ersetzt. Zum Bestätigen bitte <b>nochmal tippen</b>.`;return}
  pendingLoad=null;adopt(o);S.t=Date.now();saveNow();$('#bkMsg').textContent='✅ Lernstand wurde geladen.';refreshAll()}
$('#bkMake').addEventListener('click',async()=>{const c=await makeCode();$('#bkOut').value=c;$('#bkOutWrap').hidden=false;S.bk=Date.now();save()});
$('#bkCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#bkOut').value);toast('Code kopiert. Schick ihn dir z. B. als Nachricht.')}catch(e){$('#bkOut').select();toast('Bitte markieren und kopieren.')}});
$('#bkFile').addEventListener('click',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download=`english-quest-lionel-${dkey()}.json`;document.body.appendChild(a);a.click();a.remove();S.bk=Date.now();save()});
let lastCodeObj=null;
$('#bkLoad').addEventListener('click',async()=>{try{const txt=$('#bkIn').value;if(!txt.trim()){$('#bkMsg').textContent='Bitte zuerst den Code einfügen.';return}
  const o=(lastCodeObj&&lastCodeObj.src===txt)?lastCodeObj.o:await readCode(txt);lastCodeObj={src:txt,o};loadState(o)}catch(e){$('#bkMsg').textContent='Der Code konnte nicht gelesen werden. Bitte vollständig einfügen.'}});
$('#bkFileLoad').addEventListener('click',()=>$('#bkFileIn').click());
$('#bkFileIn').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const o=JSON.parse(await f.text());pendingLoad=null;await loadState(o);pendingLoad=o;$('#bkMsg').innerHTML+=' <button class="btn small" id="bkConfirm" type="button">Ja, laden</button>';$('#bkConfirm').onclick=()=>loadState(o)}catch(err){$('#bkMsg').textContent='Die Datei konnte nicht gelesen werden.'}e.target.value=''});
$('#v-me').addEventListener('click',e=>{const sp=e.target.closest('.speak');if(sp)speak(sp.dataset.say)});

/* ---- Tabs & Start ---- */
let tab='path';
function setTab(t){tab=t;$$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+t));$$('nav.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));scrollTo(0,0);refreshAll()}
$('nav.tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setTab(b.dataset.tab)});
function refreshAll(){renderHeader();if(tab==='path')renderPath();if(tab==='train'){if(!$('#trainSub').innerHTML)showTrain();else $('#mistCount').textContent=dueKeys().length+' fällig'}if(tab==='games')renderGames();if(tab==='me')renderMe()}
$('#ver').textContent=VERSION;
// Update-Knopf: neue Version laden. Der Lernstand (eigener Speicher) wird dabei NICHT gelöscht, nur die App-Dateien.
$('#updBtn').addEventListener('click',async()=>{$('#updMsg').textContent='Suche nach Updates …';saveNow();
  try{const r=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(r)await r.update()}catch(e){}
  try{const ks=await caches.keys();await Promise.all(ks.filter(k=>/-quest-v\d+$/.test(k)).map(k=>caches.delete(k)))}catch(e){}
  setTimeout(()=>location.reload(),400)});$('#wCount').textContent=W.length+' Wörter';$('#verbCount').textContent=V.length+' Verben';
renderHeader();renderPath();showTrain();renderGames();
document.addEventListener('click',()=>askPersist(),{once:true});
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
