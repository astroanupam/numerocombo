/* NUMEROSUTRAS – THE HUMAN CODE · Launch Academy
 * Application: state, rendering, routing, quizzes
 */
/* ================= STATE ================= */
const KEY='numerosutras-human-code-academy-v1';
let _stored='{}';try{_stored=localStorage.getItem(KEY)||'{}'}catch(e){}
const S=Object.assign({done:{},quiz:{},persist:{}},JSON.parse(_stored));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
window._timers=[];
MODULES.forEach((m,i)=>m.lessons.forEach((l,j)=>l.id=`m${i+1}-l${j+1}`));
const ALL=MODULES.flatMap((m,i)=>m.lessons.map(l=>({...l,mi:i})));

function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function toast(t){const e=document.getElementById('toast');e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),1500)}
function copyText(t){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Copied to clipboard')).catch(()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();toast('Copied to clipboard')})}
function tzOff(date,tz){const p=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(date);const g=t=>+p.find(x=>x.type===t).value;return(Date.UTC(g('year'),g('month')-1,g('day'),g('hour')%24,g('minute'),g('second'))-date.getTime())/60000}
function zonedToUtc(y,m,d,h,mi,tz){const guess=Date.UTC(y,m-1,d,h,mi);let off=tzOff(new Date(guess),tz);off=tzOff(new Date(guess-off*60000),tz);return new Date(guess-off*60000)}

function bindPersist(root){root.querySelectorAll('[data-persist]').forEach(el=>{const k=el.dataset.persist;
 if(el.type==='checkbox'){el.checked=!!S.persist[k];const lab=el.closest('.chk');if(lab)lab.classList.toggle('on',el.checked);el.addEventListener('change',()=>{S.persist[k]=el.checked;if(lab)lab.classList.toggle('on',el.checked);save()})}
 else if(el.type==='radio'){el.checked=S.persist[k]===el.value;el.addEventListener('change',()=>{if(el.checked){S.persist[k]=el.value;save()}})}
 else{if(S.persist[k]!==undefined&&S.persist[k]!=='')el.value=S.persist[k];el.addEventListener('input',()=>{S.persist[k]=el.value;save()})}})}

/* ================= RENDER ================= */
function pct(){return Math.round(Object.keys(S.done).filter(k=>S.done[k]).length/ALL.length*100)}
function modPct(i){const ls=MODULES[i].lessons;return Math.round(ls.filter(l=>S.done[l.id]).length/ls.length*100)}

function renderSide(cur){
 const side=document.getElementById('side');
 side.innerHTML=`<a class="navHome ${cur==='home'?'active':''}" href="#home">◆ Course overview</a>`+MODULES.map((m,i)=>{
  const open=cur.startsWith(`m${i+1}-`);const comp=modPct(i)===100;
  return `<div class="modNav ${open?'open':''} ${comp?'complete':''}"><div class="modHead" data-m="${i}"><div class="modNum">${comp?'✓':i+1}</div><div class="modTitle">${m.t}<small>${m.lessons.filter(l=>S.done[l.id]).length}/${m.lessons.length} lessons</small></div></div>
  <div class="lessonList">${m.lessons.map(l=>`<a href="#${l.id}" class="${S.done[l.id]?'done':''} ${cur===l.id?'active':''}"><span class="tick">${S.done[l.id]?'✓':''}</span><span>${l.quiz?'✎ ':''}${l.t}</span></a>`).join('')}</div></div>`}).join('');
 side.querySelectorAll('.modHead').forEach(h=>h.onclick=()=>h.parentElement.classList.toggle('open'));
 const p=pct();document.getElementById('progBar').style.width=p+'%';document.getElementById('progTxt').textContent=p+'%';
}

function renderHome(){
 const p=pct();const mins=ALL.reduce((a,l)=>a+(l.min||5),0);
 return `<div class="hero"><div class="nums">1 2 3<br>4 5 6<br>7 8 9</div>
 <div class="eyebrow">Comprehensive Course Launch Strategy</div>
 <h1>THE HUMAN CODE<br><span style="color:var(--gold2)">Launch Academy</span></h1>
 <p class="lead" style="max-width:640px">A 10-module interactive programme for selling the two NUMEROSUTRAS advanced courses as one <b>Advanced Combo</b> in the US market. The <b>free Foundation Course</b> is the freemium entry point. The course takes you from positioning to paid enrollment.</p>
 <div class="btnrow"><a class="btn" href="#${firstUndone()}" style="text-decoration:none">${p?'Continue learning →':'Start Module 1 →'}</a><a class="btn ghost" href="${URL_F}" target="_blank" rel="noopener" style="text-decoration:none">Foundation Course ↗</a></div>
 <div class="statrow"><div class="stat"><b>10</b><span>Modules</span></div><div class="stat"><b>${ALL.length}</b><span>Lessons</span></div><div class="stat"><b>~${Math.round(mins/60*10)/10}h</b><span>Study time</span></div><div class="stat"><b>${p}%</b><span>Complete</span></div></div></div>
 <div class="mantra" style="font-size:24px">UNDERSTAND THE NUMBERS · UNDERSTAND THE PERSON · UNDERSTAND THE RELATIONSHIP</div>
 <h2>Course modules</h2>
 <div class="grid g3">${MODULES.map((m,i)=>`<div class="modCard" onclick="go('m${i+1}-l1')"><div class="n">${String(i+1).padStart(2,'0')}</div><h4>${m.t}</h4><p>${m.s}</p><div class="bar mbar"><i style="width:${modPct(i)}%"></i></div></div>`).join('')}</div>
 <h2>The courses being launched</h2>
 <div class="grid g3"><div class="card"><span class="pill">LEVEL 1</span><h3 style="margin:.4em 0">Foundation Course on Numerology</h3><a href="${URL_F}" target="_blank" rel="noopener">View page ↗</a></div>
 <div class="card"><span class="pill">ADVANCED 01</span><h3 style="margin:.4em 0">Personality Archetypes</h3><a href="${URL_P}" target="_blank" rel="noopener">View page ↗</a></div>
 <div class="card"><span class="pill">ADVANCED 02</span><h3 style="margin:.4em 0">Numerology for Stressed Relationship Management</h3><a href="${URL_R}" target="_blank" rel="noopener">View page ↗</a></div></div>
 ${p===100?certificate():''}
 <hr><div class="btnrow"><button class="btn ghost sm" onclick="if(confirm('Reset all progress, quiz scores and saved inputs?')){try{localStorage.removeItem(KEY)}catch(e){};location.hash='home';location.reload()}">Reset progress</button><button class="btn ghost sm" onclick="window.print()">Print / save as PDF</button></div>`;
}
function certificate(){return `<h2>Your certificate</h2><div class="cert"><div class="eyebrow">NUMEROSUTRAS · THE HUMAN CODE LAUNCH ACADEMY</div><p class="muted" style="margin-top:20px">This certifies that</p><input data-persist="cert-name" placeholder="Type your name" style="max-width:360px;text-align:center;font-family:var(--serif);font-size:26px;background:transparent;border:none;border-bottom:1px solid var(--brown);border-radius:0;margin:0 auto;display:block"><p class="muted">has completed all 10 modules of the</p><h2>Comprehensive Course Launch Strategy</h2><p class="muted">${new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}</p></div>`}
function firstUndone(){const l=ALL.find(l=>!S.done[l.id]);return l?l.id:ALL[0].id}

function renderLesson(id){
 const idx=ALL.findIndex(l=>l.id===id);const l=ALL[idx];const m=MODULES[l.mi];const li=m.lessons.indexOf(m.lessons.find(x=>x.id===id));
 const prev=ALL[idx-1],next=ALL[idx+1];
 let body=l.quiz?renderQuiz(l):l.html;
 if(l.quiz&&idx===ALL.length-1&&pct()===100)body+=certificate();
 return `<div class="eyebrow">Module ${l.mi+1} · Lesson ${li+1} of ${m.lessons.length}</div>
 <h1>${l.t}</h1><div class="lessonMeta"><span>${m.t}</span><span>·</span><span>${l.quiz?l.quiz.length+' questions':'~'+l.min+' min'}</span>${S.done[id]?'<span class="pill" style="border-color:var(--ok);color:var(--ok)">✓ Completed</span>':''}</div><hr>
 ${body}
 <div class="pager">${prev?`<a class="btn ghost" href="#${prev.id}" style="text-decoration:none">← ${prev.t.length>34?'Previous':prev.t}</a>`:'<span></span>'}
 ${l.quiz?(next?`<a class="btn" href="#${next.id}" style="text-decoration:none">Next module →</a>`:`<a class="btn" href="#home" style="text-decoration:none">Back to overview</a>`):`<button class="btn" id="completeBtn">${S.done[id]?'Continue':'Mark complete'} →</button>`}</div>`;
}
function renderQuiz(l){
 const best=S.quiz[l.id];
 return `<p class="lead">Check your understanding. Score 70% or more to complete this module.${best!=null?` <span class="pill">Best: ${best}%</span>`:''}</p>`+
 l.quiz.map((q,i)=>`<div class="q" data-q="${i}"><h4>${i+1}. ${q.q}</h4>${q.o.map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"><span>${o}</span></label>`).join('')}<div class="expl">💡 ${q.e}</div></div>`).join('')+
 `<div class="btnrow"><button class="btn" id="quizBtn">Check answers</button><button class="btn ghost" id="quizRetry" style="display:none">Try again</button></div><div id="quizRes"></div>`;
}

function go(h){location.hash=h}
function route(){
 window._timers.forEach(t=>clearInterval(t));window._timers=[];
 const h=location.hash.slice(1)||'home';const main=document.getElementById('main');
 const l=ALL.find(x=>x.id===h);
 if(!l){main.innerHTML=renderHome();renderSide('home');bindPersist(main);window.scrollTo(0,0);return}
 main.innerHTML=renderLesson(h);renderSide(h);bindPersist(main);
 if(l.init)l.init();
 const cb=document.getElementById('completeBtn');
 if(cb)cb.onclick=()=>{S.done[h]=true;save();const i=ALL.findIndex(x=>x.id===h);go(ALL[i+1]?ALL[i+1].id:'home')};
 if(l.quiz)bindQuiz(l);
 document.getElementById('side').classList.remove('open');window.scrollTo(0,0);
}
function bindQuiz(l){
 quizBtn.onclick=()=>{let right=0,ans=0;l.quiz.forEach((q,i)=>{const box=document.querySelector(`.q[data-q="${i}"]`);const sel=box.querySelector('input:checked');box.querySelectorAll('.opt').forEach((o,j)=>{o.classList.remove('right','wrong');if(j===q.a)o.classList.add('right')});if(sel){ans++;if(+sel.value===q.a)right++;else sel.closest('.opt').classList.add('wrong')}box.classList.add('checked')});
  const sc=Math.round(right/l.quiz.length*100);S.quiz[l.id]=Math.max(S.quiz[l.id]||0,sc);
  const pass=sc>=70;if(pass)S.done[l.id]=true;save();renderSide(l.id);
  quizRes.innerHTML=`<div class="card ${pass?'gold':''}"><div class="score">${right} / ${l.quiz.length} · ${sc}%</div><p>${pass?'✓ Module complete. Well done!':'Review the highlighted explanations and try again — 70% needed.'}${ans<l.quiz.length?' (Some questions were unanswered.)':''}</p></div>`;
  quizBtn.style.display='none';quizRetry.style.display='';
  if(pass&&pct()===100&&!document.querySelector('.cert')){quizRes.insertAdjacentHTML('beforeend',certificate());bindPersist(quizRes)}};
 quizRetry.onclick=()=>route();
}

document.addEventListener('click',e=>{const b=e.target.closest('.copy-btn');if(b)copyText(b.parentElement.querySelector('pre').innerText)});
document.getElementById('menuBtn').onclick=()=>document.getElementById('side').classList.toggle('open');
window.addEventListener('hashchange',route);route();
