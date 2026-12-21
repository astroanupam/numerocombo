/* NUMEROSUTRAS – THE HUMAN CODE · Launch Academy
 * Course modules 6–10
 */
MODULES.push(
/* ---------------- MODULE 6 ---------------- */
{t:'Video, Reels & Trust Content',s:'Scripts, case series, instructor videos',lessons:[
{t:'Three Video Lengths',min:4,html:`
<div class="grid g3">
<div class="card"><div class="clock">15s</div><h3 style="margin:.3em 0">Attention</h3><p class="muted">Curiosity and scroll-stopping hooks.</p></div>
<div class="card"><div class="clock">30s</div><h3 style="margin:.3em 0">Education</h3><p class="muted">Emotional connection plus a teaching point.</p></div>
<div class="card"><div class="clock">45–60s</div><h3 style="margin:.3em 0">Conversion</h3><p class="muted">Course explanation and registration.</p></div></div>
<div class="callout">The first <b>3 seconds</b> decide everything. Open with a question on screen, in large serif type, before any logo.</div>`},
{t:'Four Video Scripts + Rehearsal Mode',min:12,html:`
<p class="lead">Press <b>Rehearse</b> to read along against the target duration.</p>
<div id="vids"></div>`,init(){
 const V=[['Video 1 – The personality hook',15,`OPENING TEXT (0–3s):
"WHY DO TWO PEOPLE REACT SO DIFFERENTLY?"

VOICE-OVER (3–10s):
"One person seeks independence. Another seeks reassurance. One responds with logic, another with emotion. Understanding personality differences is the first step towards understanding people."

CLOSING (10–15s):
"Explore the Human Code through NUMEROSUTRAS Numerology."

CTA: Register for the 75-minute master class.`],
 ['Video 2 – Positive and negative dimensions',30,`"Can the same personality trait be a strength in one situation and a challenge in another?

Confidence can inspire leadership, but excessive confidence can become dominance.

Sensitivity can create empathy, but it may also create emotional vulnerability.

Independence can encourage growth, but it may sometimes create distance.

In NUMEROSUTRAS Personality Archetypes, explore the positive and challenging dimensions of personality through numerological interpretation.

Join our Human Code master class."

CTA: Explore the Foundation Course and Advanced Programme.`],
 ['Video 3 – Relationship differences',30,`"Why do small disagreements sometimes become recurring relationship conflicts?

Why does one person need space while another needs reassurance?

Why do some people express emotions differently?

Perhaps understanding personality differences can change the way we interpret these situations.

NUMEROSUTRAS introduces Numerology for Stressed Relationship Management – a structured learning programme exploring personality and relationship dynamics.

Join our introductory master class."

CTA: Register now.`],
 ['Video 4 – Professional numerologist',45,`"If you are an astrologer, numerologist or student of traditional knowledge, ask yourself one question.

Are you merely interpreting numbers, or are you developing a structured understanding of personality?

Basic numerology introduces you to the language of numbers.

Advanced interpretation takes you further – into personality archetypes, their positive and challenging dimensions, and the dynamics of human relationships.

NUMEROSUTRAS brings you two advanced programmes designed to expand your understanding.

Join our 75-minute Human Code master class and explore the learning pathway."

CTA: Visit NUMEROSUTRAS.`]];
 vids.innerHTML=V.map((v,i)=>`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h3 style="margin:0">${v[0]}</h3><span class="pill">${v[1]} seconds</span></div>${copy('',v[2])}<div class="btnrow"><button class="btn sm" data-rh="${i}">Rehearse (${v[1]}s)</button><span class="muted" id="rhT${i}"></span></div><div class="bar"><i id="rhB${i}"></i></div></div>`).join('');
 vids.querySelectorAll('[data-rh]').forEach(b=>b.onclick=()=>{const i=+b.dataset.rh,d=V[i][1];let t=0;const bar=document.getElementById('rhB'+i),lab=document.getElementById('rhT'+i);bar.style.transition='none';
  const iv=setInterval(()=>{t+=.1;bar.style.width=Math.min(100,t/d*100)+'%';lab.textContent=t>=d?'Time! ✓':Math.ceil(d-t)+'s left';if(t>=d)clearInterval(iv)},100);window._timers.push(iv)});
}},
{t:'Six-Part Case-Study Series',min:5,html:`
<p class="lead">Fictional situations are often more persuasive than repeatedly advertising course names.</p>
<div class="tblwrap"><table><tr><th>Case</th><th>Subject</th><th>Course connection</th><th>Produced</th></tr>
${[['Independence versus emotional reassurance','Relationships'],['Confidence versus dominance','Personality'],['Sensitivity versus emotional reactivity','Personality'],['Different parenting expectations','Relationships'],['Communication differences between partners','Relationships'],['Understanding the same trait in two contexts','Both']].map((c,i)=>`<tr><td>${i+1}</td><td>${c[0]}</td><td><span class="pill">${c[1]}</span></td><td><input type="checkbox" data-persist="case-${i}"></td></tr>`).join('')}
</table></div>`},
{t:'Instructor-Led Trust Campaign',min:5,html:`
<p class="lead">The campaign should not depend entirely on graphics. Your own teaching presence distinguishes an expert-led programme from generic numerology content.</p>
${chk('tv-1','Video 1 — Why I developed these two advanced courses')}
${chk('tv-2','Video 2 — Why basic number meanings are not sufficient for advanced interpretation')}
${chk('tv-3','Video 3 — How I approach personality analysis')}
${chk('tv-4','Video 4 — Why relationship differences deserve a systematic approach')}
<h3>Platform repurposing</h3>
<table><tr><th>Platform</th><th>Adapt</th></tr><tr><td>Instagram Reels</td><td>Short punchy caption, 3–5 hashtags, link in bio / story link</td></tr><tr><td>Facebook Reels</td><td>Slightly longer caption, direct link in comments/post</td></tr><tr><td>YouTube Shorts</td><td>Searchable title, description with UTM link, pinned comment</td></tr></table>
`},
{t:'Knowledge Check',quiz:[
{q:'What is the job of a 15-second video?',o:['Full course explanation','Attention and curiosity','Pricing details','Live Q&A'],a:1,e:'15s = attention; 30s = education; 45–60s = conversion.'},
{q:'Why use a fictional case-study series?',o:['It avoids teaching','It demonstrates the method and is more persuasive than repeating course names','It replaces the master class','It allows guaranteed claims'],a:1,e:'Cases show the method in action.'},
{q:'How many personal instructor videos are recommended at minimum?',o:['None','One','Four','Twenty'],a:2,e:'At least four trust-building videos.'}]}
]},
/* ---------------- MODULE 7 ---------------- */
{t:'Conversion Funnel & Landing Page',s:'Two routes from viewer to student',lessons:[
{t:'The Two-Route Funnel',min:6,html:`
<p class="lead">A beginner and an experienced numerologist are not at the same stage. Choose a route to highlight it.</p>
<div class="btnrow"><button class="btn sm" data-route="b">Beginner route</button><button class="btn sm ghost" data-route="e">Experienced learner route</button><button class="btn sm ghost" data-route="">Show all</button></div>
<div class="funnel">
<div class="fstep" style="width:100%;max-width:640px"><b>SOCIAL MEDIA DISCOVERY</b><br><span class="muted" style="font-size:13px">Instagram · Facebook · YouTube · WhatsApp</span></div><div class="arrow">▼</div>
<div class="fstep" style="width:88%;max-width:560px"><b>INTEREST &amp; EDUCATION</b><br><span class="muted" style="font-size:13px">Reels · Posters · Case studies · Teacher videos</span></div><div class="arrow">▼</div>
<div class="fstep" style="width:76%;max-width:480px;border-color:var(--gold)"><b>75-MINUTE HUMAN CODE MASTER CLASS</b><br><span class="muted" style="font-size:13px">Registration · Email · WhatsApp consent · Attendance</span></div><div class="arrow">▼</div>
<div class="fsplit">
<div class="fstep" data-r="b"><span class="pill">BEGINNER</span><br><b>FREE Foundation Course</b><br><span class="muted" style="font-size:13px">14 modules · nurture emails · then upgrade</span><div class="arrow">▼</div><b>Advanced Combo</b></div>
<div class="fstep" data-r="e"><span class="pill">EXPERIENCED</span><br><b>Straight to the paid Combo</b><br><span class="muted" style="font-size:13px">Free Foundation offered as a refresher</span><div class="arrow">▼</div><b>Advanced Combo</b></div></div>
<div class="arrow">▼</div><div class="fstep" style="width:100%;max-width:640px"><b>ENROLLMENT → STUDENT ONBOARDING → COURSE EXPERIENCE</b></div></div>
`,init(){document.querySelectorAll('[data-route]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-route]').forEach(x=>x.classList.toggle('ghost',x!==b));document.querySelectorAll('.fstep[data-r]').forEach(s=>{s.classList.toggle('pnode',false);s.style.opacity=(!b.dataset.route||s.dataset.r===b.dataset.route)?1:.3;s.style.borderColor=s.dataset.r===b.dataset.route?'var(--gold2)':''})})}},
{t:'Landing Page Blueprint',min:8,html:`
<p class="lead">Recommended dedicated page: <code>numerosutras.com/human-code-masterclass/</code> — tick each section as it is built.</p>
<div class="grid g2"><div>
${['Striking hero banner','Master class title and 75-minute duration','Date, time and US time zones (ET/CT/PT)','Short instructor introduction video','What participants will learn','Two practical demonstration previews','Who should attend','Foundation Course details + CTA','Advanced Course 01 & 02 details','Advanced Combo offer','Frequently asked questions','Registration form'].map((s,i)=>chk('lp-'+i,(i+1)+'. '+s)).join('')}
</div>
<div class="card" style="margin-top:6px"><div class="eyebrow">Wireframe (mobile)</div>
<div style="border:1px solid var(--line);border-radius:14px;padding:12px;max-width:260px;margin:12px auto;font-size:11px;color:var(--muted)">
<div style="background:#2a241c;border-radius:6px;padding:14px;text-align:center;color:var(--gold2);font-family:var(--serif);font-size:16px">THE HUMAN CODE<br><span style="font-size:10px;color:var(--muted)">Hero · 75 min · Register</span></div>
${['Date & time ET/CT/PT','Instructor video ▶','What you will learn','Demo previews','Who should attend','Foundation CTA','Advanced 01 · 02','Combo CTA','FAQ','Registration form'].map(x=>`<div style="background:var(--char2);border-radius:5px;padding:7px;margin-top:6px">${x}</div>`).join('')}
</div></div></div>
<div class="callout">The Foundation Course and Advanced Combo must have <b>separate CTAs</b>.</div>`},
{t:'Registration Form & Confirmation (Live Mock-up)',min:6,html:`
<p class="lead">Try the form — nothing is sent anywhere; it only previews the confirmation page. Keep registration short.</p>
<div class="grid g2"><form class="card" id="regForm" style="margin:0">
<label class="f">Full name *</label><input required id="rgName">
<label class="f">Email address *</label><input required type="email" id="rgEmail">
<div class="grid g2" style="gap:10px"><div><label class="f">Country *</label><input required value="United States" id="rgCountry"></div><div><label class="f">State *</label><select id="rgState"><option>New Jersey</option><option>New York</option><option>California</option><option>Texas</option><option>Illinois</option><option>Georgia</option><option>Virginia</option><option>Washington</option><option>Other</option></select></div></div>
<label class="f">WhatsApp number (optional)</label><input id="rgWa">
<label class="f">Current knowledge</label><select id="rgLvl"><option>Beginner</option><option>Student</option><option>Practising Astrologer</option><option>Practising Numerologist</option></select>
<label class="f">Area of interest</label><select id="rgInt"><option>Personal Learning</option><option>Personality</option><option>Relationships</option><option>Professional Development</option></select>
<label class="chk" style="margin-top:12px"><input type="checkbox" required><span style="font-size:13px">I agree to receive master class emails and (if provided) WhatsApp messages. I can opt out anytime.</span></label>
<button class="btn" style="margin-top:12px;width:100%">Reserve my free seat</button></form>
<div class="card gold" id="regOut" style="margin:0"><div class="eyebrow">Confirmation page preview</div><p class="muted">Submit the form to preview.</p></div></div>
`,init(){regForm.onsubmit=e=>{e.preventDefault();const route=/Beginner|Student/.test(rgLvl.value)?'Foundation Course':'Advanced Combo';
 regOut.innerHTML=`<div class="eyebrow">You're registered ✓</div><h3 style="margin:.3em 0">Thank you, ${esc(rgName.value.split(' ')[0])}!</h3><p>Your seat for <b>THE HUMAN CODE</b> master class is confirmed.</p><table><tr><th>Date</th><td>[DATE]</td></tr><tr><th>Time</th><td>[TIME] ET · CT · PT</td></tr><tr><th>Access</th><td>Joining link sent to ${esc(rgEmail.value)}</td></tr></table><div class="btnrow"><button class="btn sm" type="button">Add to calendar</button><button class="btn sm ghost" type="button">Share with a friend</button></div><div class="callout" style="font-size:13px"><b>Internal routing:</b> ${esc(rgLvl.value)} · ${esc(rgInt.value)} → follow-up focus: <b>${route}</b></div>`}}},
{t:'Knowledge Check',quiz:[
{q:'Which route suits an experienced practitioner?',o:['Foundation only','Advanced Courses or Combo (with foundation knowledge)','No course','Private readings'],a:1,e:'Path B goes to the advanced courses, subject to foundation knowledge.'},
{q:'How long should the registration form be?',o:['As long as possible','Short — 6–7 essential fields','Only email','30-question survey'],a:1,e:'Keep it short to maximize registrations.'},
{q:'What should the confirmation page include?',o:['Nothing','Date/time, add-to-calendar, access instructions, share invite','Only a discount code','A payment form'],a:1,e:'All four reduce drop-off and spread word of mouth.'}]}
]},
/* ---------------- MODULE 8 ---------------- */
{t:'Email & WhatsApp Follow-up',s:'Nurture registrants into students',lessons:[
{t:'The Nine-Touch Follow-up Sequence',min:5,html:`
<p class="lead">A prospect should never disappear after registration.</p>
<div class="tblwrap"><table><tr><th>Timing</th><th>Communication</th><th>Objective</th></tr>
<tr><td>Immediately</td><td>Registration confirmation</td><td>Establish trust</td></tr>
<tr><td>Day before</td><td>Master class reminder</td><td>Reduce drop-offs</td></tr>
<tr><td>3 hours before</td><td>Reminder with joining link</td><td>Increase attendance</td></tr>
<tr><td>15 minutes before</td><td>Final reminder</td><td>Attendance</td></tr>
<tr><td>Immediately after</td><td>Thank-you + course links</td><td>Conversion</td></tr>
<tr><td>Next day</td><td>Lesson highlights + Combo CTA (free Foundation for beginners)</td><td>Combo conversion + free sign-ups</td></tr>
<tr><td>Day 2</td><td>Advanced Combo deep-dive</td><td>Combo conversion</td></tr>
<tr><td>Day 4</td><td>FAQ and objection handling</td><td>Remove hesitation</td></tr>
<tr><td>Day 6</td><td>Final offer reminder — only if a real deadline exists</td><td>Close enrollment</td></tr></table></div>`},
{t:'Message Template Builder',min:12,html:`
<p class="lead">Fill in your details once — every template below updates instantly and is ready to copy.</p>
<div class="card grid g4">
<div><label class="f">Recipient first name</label><input id="tbName" value="Priya" data-persist="tb-name"></div>
<div><label class="f">Master class date</label><input id="tbDate" value="[DATE]" data-persist="tb-date"></div>
<div><label class="f">Time (ET)</label><input id="tbTime" value="[TIME] ET" data-persist="tb-time"></div>
<div><label class="f">Joining link</label><input id="tbLink" value="[JOINING LINK]" data-persist="tb-link"></div></div>
<div class="tabs" id="tbTabs"></div><div class="tabpanel" id="tbOut"></div>
`,init(){
 const T=[
 ['WA · Registration',`Hi {n}, thank you for registering for THE HUMAN CODE – A 75-Minute Introduction to Numerology, Personality & Relationships by NUMEROSUTRAS.

Discover how numerological principles can help us explore personality tendencies, behavioral differences and relationship dynamics.

📅 {d} · ⏰ {t}
Your joining instructions will be shared with you shortly.

We look forward to welcoming you!
Reply STOP to opt out.`],
 ['Email · Day before',`Subject: Tomorrow: THE HUMAN CODE master class

Hi {n},

A quick reminder — THE HUMAN CODE master class is tomorrow.

📅 {d}
⏰ {t} (that's 1 hour earlier CT and 3 hours earlier PT)

In 75 minutes we'll explore the foundation of numerology, personality archetypes and relationship dynamics — with live case demonstrations.

Add it to your calendar so you don't miss it.

See you there,
NUMEROSUTRAS

Unsubscribe: [UNSUBSCRIBE LINK]`],
 ['WA · 3 hours',`Hi {n}, THE HUMAN CODE master class begins in 3 hours ⏰ {t}.

Your joining link: {l}

Keep a pen and notebook ready — we'll work through live examples.
Reply STOP to opt out.`],
 ['WA · 15 minutes',`{n}, we go live in 15 minutes! 🔢
Join here: {l}
See you inside — NUMEROSUTRAS`],
 ['WA · Thank-you',`Thank you for being part of THE HUMAN CODE master class, {n}.

Today, we explored the foundation of numerology, personality archetypes and the role of personality differences in relationships.

The next step is the NUMEROSUTRAS Advanced Combo, our two advanced programmes studied together:

1. Personality Archetypes – The Positive & Negative Dimensions
${URL_P}
2. Numerology for Stressed Relationship Management
${URL_R}

Combo enrollment: [COMBO LINK] · $499 USD

New to numerology? Start our FREE Foundation Course today. It will prepare you for the Combo:
${URL_F}

Discover the numbers. Understand the person. Explore the human code.
Reply STOP to opt out.`],
 ['Email · Next day (highlights)',`Subject: Your Human Code highlights + your next step

Hi {n},

Three ideas from yesterday's master class:
1. The same number can express itself positively or challengingly.
2. Many conflicts come from different expectations, not a lack of care.
3. Interpretation is a process — not a single number.

Each of these ideas is studied in depth in the NUMEROSUTRAS Advanced Combo. Idea 1 is covered in Personality Archetypes, and idea 2 in Stressed Relationship Management.

Explore the Advanced Combo → [COMBO LINK]

Just starting out? The Foundation Course is free. It has 14 modules, about 8 hours and five practice tools, and it builds the base you need for the advanced courses.
Start free → ${URL_F}

Warmly,
NUMEROSUTRAS
Unsubscribe: [UNSUBSCRIBE LINK]`],
 ['Email · Day 2 (Combo)',`Subject: Personality + Relationships: the Advanced Combo explained

Hi {n},

Our two advanced programmes are designed to be studied together. They build directly on the free Foundation Course (especially "The Nine Numbers and Their Grahas" and "Friendly, Neutral and Adverse Numbers"):

• Personality Archetypes – The Positive & Negative Dimensions
  ${URL_P}
• Numerology for Stressed Relationship Management
  ${URL_R}

The Advanced Combo brings both into one 20-day learning pathway:

Days 1–10 · Understand the person: the nine archetypes, their positive, negative and shadow dimensions, emotional needs and triggers, communication styles, and the 81 Archetype Interaction Matrix.

Days 11–20 · Manage the relationship: compatibility and stress identification, root causes, communication and conflict, and our signature framework (Accept · Ignore · Adjust · Work Upon), ending with a practical 30-day improvement plan.

Both courses are self-paced, about 120 minutes a day, in English and Hindi, with quizzes, flashcards, worksheets and a professional capstone.

Combo price: $499 USD · Enroll: [COMBO LINK]

NUMEROSUTRAS
Unsubscribe: [UNSUBSCRIBE LINK]`],
 ['Email · Day 4 (FAQ)',`Subject: Your questions, answered

Hi {n}, here are the questions we hear most:

Q: I'm a complete beginner. Where do I start?
A: The Foundation Course — it is the recommended prerequisite for the advanced programmes.

Q: I already practise astrology/numerology. Can I go straight to advanced?
A: Yes. The advanced courses need basic familiarity with numbers 1–9, an interest in behavior and relationships, and willingness to do case exercises. The free Foundation Course is a great refresher.

Q: How is it delivered?
A: Self-paced online. Each course has 10 days of about 120 minutes, in English and Hindi, with quizzes, flashcards, worksheets and a calculator. Study in as many sittings as you need.

Q: Is there a certificate?
A: Relationship Management awards a certificate for 80% attendance, daily assignments, a couple assessment, the final capstone and at least 60% overall.

Q: Will numerology fix my relationship?
A: No method can guarantee that. The course teaches a structured interpretive framework for understanding personality differences.

Questions? Just reply to this email.
NUMEROSUTRAS · Unsubscribe: [UNSUBSCRIBE LINK]`],
 ['Email · Day 6 (Final)',`Subject: Enrollment closes [REAL DEADLINE]

Hi {n},

Only send this message if a genuine deadline exists.

Enrollment for the current NUMEROSUTRAS batch closes on [REAL DEADLINE].

• Beginners → Foundation Course: ${URL_F}
• Foundation completed → Advanced Combo: [COMBO LINK]

Understand the numbers. Understand the person. Understand the relationship.
NUMEROSUTRAS · Unsubscribe: [UNSUBSCRIBE LINK]`]];
 let cur=0;const render=()=>{const f=s=>s.replace(/{n}/g,tbName.value||'there').replace(/{d}/g,tbDate.value).replace(/{t}/g,tbTime.value).replace(/{l}/g,tbLink.value);
  [...tbTabs.children].forEach((b,j)=>b.classList.toggle('on',j===cur));tbOut.innerHTML=copy('',esc(f(T[cur][1])))};
 T.forEach((t,i)=>{const b=document.createElement('button');b.className='tab';b.textContent=t[0];b.onclick=()=>{cur=i;render()};tbTabs.appendChild(b)});
 [tbName,tbDate,tbTime,tbLink].forEach(e=>e.addEventListener('input',render));render();
}},
{t:'Permission, Consent & Opt-out',min:4,html:`
<div class="callout warn">WhatsApp and email messages go <b>only to opted-in prospects</b>. Every message carries an opt-out mechanism ("Reply STOP" / unsubscribe link).</div>
<ul class="clean"><li>Collect explicit consent on the registration form (separate checkbox for WhatsApp is best practice).</li><li>Use a business email platform with automatic unsubscribe handling and a physical mailing address in the footer (US CAN-SPAM).</li><li>Use the WhatsApp Business Platform with approved templates for broadcasts.</li><li>Never invent deadlines, discounts or scarcity.</li></ul>
${chk('m8-a1','Set up the email automation for all 9 touches.')}
${chk('m8-a2','Get WhatsApp templates approved.')}
${chk('m8-a3','Test every link with UTM parameters.')}`},
{t:'Knowledge Check',quiz:[
{q:'When should the "final offer reminder" be sent?',o:['Always, to create urgency','Only if an actual deadline exists','Every day','Never send any follow-up'],a:1,e:'No fake scarcity.'},
{q:'What must every broadcast message include?',o:['An emoji','An opt-out mechanism','A discount','A prediction'],a:1,e:'Permission-based messaging with opt-out.'},
{q:'What is the objective of the Day 2 message?',o:['Beginner conversion','Advanced Combo conversion','Attendance','Registration'],a:1,e:'Day 2 explains the Advanced Combo.'}]}
]},
/* ---------------- MODULE 9 ---------------- */
{t:'Paid Ads, Scheduling & Tracking',s:'Budget, campaigns, time zones, UTMs',lessons:[
{t:'Budget Allocator',min:8,html:`
<p class="lead">Start with a controlled test budget. These are <b>illustrative scenarios, not forecasts</b>.</p>
<div class="btnrow"><button class="btn sm ghost" data-bs="500">$500</button><button class="btn sm" data-bs="1500">$1,500</button><button class="btn sm ghost" data-bs="3000">$3,000</button></div>
<div class="grid g2"><div class="card" style="margin:0">
<label class="f">Total 30-day budget (USD)</label><input type="number" id="bTot" value="1500" min="0">
<div id="bSl"></div><div id="bSum" class="muted" style="margin-top:8px"></div></div>
<div class="card gold" style="margin:0"><div class="eyebrow">Allocation</div><div id="bBars"></div><p class="muted" style="font-size:13px" id="bNote"></p></div></div>
`,init(){
 const ch=['Instagram/Facebook prospecting','Retargeting','YouTube promotion','Creative testing'];
 const PRE={500:[70,30,0,0],1500:[50,20,15,15],3000:[45,20,20,15]};
 const NOTE={500:'Concentrate on Meta advertising. Scale only after you identify which creative and audience generate qualified registrations.',1500:'The blueprint\'s recommended starting scenario: $750 / $300 / $225 / $225.',3000:'Add YouTube reach and more creative variants once Meta data proves which hooks work.'};
 let pc=[...PRE[1500]];
 bSl.innerHTML=ch.map((c,i)=>`<label class="f">${c}: <b id="bp${i}"></b></label><input type="range" min="0" max="100" step="5" id="bs${i}">`).join('');
 const draw=()=>{const tot=+bTot.value||0,sum=pc.reduce((a,b)=>a+b,0);ch.forEach((c,i)=>{document.getElementById('bs'+i).value=pc[i];document.getElementById('bp'+i).textContent=pc[i]+'%'});
  bSum.innerHTML=sum===100?'✓ Allocation totals 100%':`<span style="color:var(--bad)">Allocation totals ${sum}% — adjust to 100%</span>`;
  bBars.innerHTML=ch.map((c,i)=>`<div class="hbar"><span class="nm">${c}</span><span class="tr"><i style="width:${pc[i]}%"></i></span><span class="vl">$${Math.round(tot*pc[i]/100).toLocaleString()}</span></div>`).join('')+`<div class="hbar"><span class="nm"><b>Total</b></span><span class="tr" style="background:none;border:none"></span><span class="vl">$${Math.round(tot*sum/100).toLocaleString()}</span></div>`};
 ch.forEach((c,i)=>document.getElementById('bs'+i).oninput=e=>{pc[i]=+e.target.value;draw()});bTot.oninput=draw;
 document.querySelectorAll('[data-bs]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-bs]').forEach(x=>x.classList.toggle('ghost',x!==b));bTot.value=b.dataset.bs;pc=[...PRE[b.dataset.bs]];bNote.textContent=NOTE[b.dataset.bs];draw()});
 bNote.textContent=NOTE[1500];draw();
}},
{t:'Campaign Structure (A · B · C)',min:6,html:`
<div class="gantt"><div class="grow"><span class="gl muted">Day →</span><span class="gt" style="background:none;border:none;display:flex;justify-content:space-between;font-size:11px;color:var(--muted)"><span>1</span><span>8</span><span>15</span><span>22</span><span>30</span></span></div>
<div class="grow"><span class="gl"><b>A · Awareness</b></span><span class="gt"><i style="left:0;width:46.6%">Days 1–14</i></span></div>
<div class="grow"><span class="gl"><b>B · Registration</b></span><span class="gt"><i style="left:46.6%;width:53.4%">Days 15–30</i></span></div>
<div class="grow"><span class="gl"><b>C · Retargeting</b></span><span class="gt"><i style="left:63.3%;width:36.7%">Days 20–30</i></span></div></div>
<div class="grid g3">
<div class="card"><h3 style="margin-top:0">A · Awareness</h3><p><b>Objective:</b> Video views / awareness</p><p><b>Audience:</b> Relevant US adult audiences</p><p><b>Creative:</b> Personality &amp; relationship videos</p></div>
<div class="card"><h3 style="margin-top:0">B · Registration</h3><p><b>Objective:</b> Leads or website conversions (depending on tracking)</p><p><b>Audience:</b> Broad relevant US + Campaign A engagers</p><p><b>Creative:</b> Master class posters, teacher video, case demos</p></div>
<div class="card"><h3 style="margin-top:0">C · Retargeting</h3><p><b>Audience:</b> Website visitors, video viewers, engagers (where consent permits)</p><p><b>Creative:</b> Course benefits, FAQs, instructor intro, event reminders</p></div></div>`},
{t:'US Scheduling & Time-Zone Converter',min:7,html:`
<p class="lead">Schedule for the American audience, not only the Indian teaching schedule. Pick a date and an Eastern Time slot — the converter applies the correct daylight-saving offsets for that exact date.</p>
<div class="grid g2"><div class="card" style="margin:0">
<label class="f">Date</label><input type="date" id="tzDate">
<label class="f">Start time (Eastern Time)</label><input type="time" id="tzTime" value="10:00">
<div class="btnrow"><button class="btn sm ghost" data-tz="10:00">Sat 10 AM ET</button><button class="btn sm ghost" data-tz="19:30">Sat 7:30 PM ET</button></div></div>
<div class="card gold" style="margin:0" id="tzOut"></div></div>
<h3>Suggested testing windows</h3>
<table><tr><th>US audience</th><th>Local window</th></tr><tr><td>East Coast</td><td>7–9 PM ET</td></tr><tr><td>Central</td><td>7–9 PM CT</td></tr><tr><td>West Coast</td><td>6–8 PM PT</td></tr><tr><td>Weekend</td><td>10 AM–12 PM local</td></tr></table>
<div class="callout">One event can't suit every zone. Test <b>Saturday morning ET</b> vs <b>Saturday evening ET</b>, and always display ET, CT and PT.</div>`,init(){
 const d=new Date();d.setDate(d.getDate()+((6-d.getDay()+7)%7||7));tzDate.value=d.toISOString().slice(0,10);
 const Z=[['Eastern (ET)','America/New_York'],['Central (CT)','America/Chicago'],['Mountain (MT)','America/Denver'],['Pacific (PT)','America/Los_Angeles'],['India (IST) — instructor','Asia/Kolkata']];
 const draw=()=>{if(!tzDate.value||!tzTime.value)return;const [y,m,dd]=tzDate.value.split('-').map(Number),[h,mi]=tzTime.value.split(':').map(Number);const utc=zonedToUtc(y,m,dd,h,mi,'America/New_York');const end=new Date(utc.getTime()+75*60000);
  const fmt=(dt,tz)=>new Intl.DateTimeFormat('en-US',{timeZone:tz,weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(dt);
  const fe=(dt,tz)=>new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit',timeZoneName:'short'}).format(dt);
  tzOut.innerHTML='<div class="eyebrow">75-minute master class</div><table>'+Z.map(z=>`<tr><th style="width:42%">${z[0]}</th><td>${fmt(utc,z[1])} – ${fe(end,z[1])}</td></tr>`).join('')+'</table>'};
 tzDate.oninput=tzTime.oninput=draw;document.querySelectorAll('[data-tz]').forEach(b=>b.onclick=()=>{tzTime.value=b.dataset.tz;draw()});draw();
}},
{t:'Tracking: UTM Link Builder',min:6,html:`
<p class="lead">Every link in every post, ad and message should carry UTM tags so you know which source produces students — not just clicks.</p>
<div class="card grid g2">
<div><label class="f">Destination</label><select id="uBase"><option value="${URL_F}">Foundation Course</option><option value="${URL_P}">Personality Archetypes</option><option value="${URL_R}">Relationship Management</option><option value="https://numerosutras.com/human-code-masterclass/">Master class landing page (proposed)</option></select></div>
<div><label class="f">Source</label><select id="uSrc"><option>instagram</option><option>facebook</option><option>youtube</option><option>whatsapp</option><option>email</option></select></div>
<div><label class="f">Medium</label><select id="uMed"><option>paid_social</option><option>organic_social</option><option>video</option><option>message</option><option>email</option></select></div>
<div><label class="f">Campaign</label><input id="uCmp" value="human_code_launch"></div>
<div><label class="f">Content (creative ID)</label><input id="uCnt" value="poster03_relationships"></div></div>
<div id="uOut"></div>
<h3>Tracking stack</h3>
<ul class="clean"><li><b>Meta Pixel + Conversions API</b> — events: PageView, Lead (registration), CompleteRegistration, Purchase.</li><li><b>Google Analytics 4</b> — mark registration and purchase as key events; compare by source/medium.</li><li>Display suitable privacy disclosures and consent where required.</li></ul>`,init(){
 const draw=()=>{try{const u=new URL(uBase.value);u.searchParams.set('utm_source',uSrc.value);u.searchParams.set('utm_medium',uMed.value);u.searchParams.set('utm_campaign',uCmp.value.trim().replace(/\s+/g,'_').toLowerCase());if(uCnt.value.trim())u.searchParams.set('utm_content',uCnt.value.trim().replace(/\s+/g,'_').toLowerCase());uOut.innerHTML=copy('Tagged link',esc(u.toString()))}catch(e){}};
 [uBase,uSrc,uMed,uCmp,uCnt].forEach(e=>e.oninput=e.onchange=draw);draw();
}},
{t:'Knowledge Check',quiz:[
{q:'In the $1,500 scenario, how much goes to Instagram/Facebook prospecting?',o:['$225','$300','$750','$1,500'],a:2,e:'$750 prospecting, $300 retargeting, $225 YouTube, $225 testing.'},
{q:'With a smaller budget ($500–$750), what should you do?',o:['Spread across every platform','Concentrate on Meta advertising','Spend it all on YouTube','Skip ads entirely'],a:1,e:'Concentrate on Meta, scale after learning.'},
{q:'Why use UTM links?',o:['To shorten links','To attribute registrations and sales to specific sources and creatives','To improve SEO','They are required by WhatsApp'],a:1,e:'UTMs connect each creative to results.'}]}
]},
/* ---------------- MODULE 10 ---------------- */
{t:'Measurement, Optimization & Launch',s:'Dashboard, boosters, final setup',lessons:[
{t:'Funnel Dashboard & Revenue Calculator',min:10,html:`
<p class="lead">Measure the whole journey from ad to paid enrollment — not likes and followers. Defaults show the blueprint's <b>hypothetical</b> planning scenario; enter your real prices to see revenue.</p>
<div class="grid g2"><div class="card" style="margin:0"><div class="grid g2" style="gap:10px">
<div><label class="f">Landing page visitors</label><input type="number" id="fV" value="1000"></div>
<div><label class="f">Registration rate %</label><input type="number" id="fR" value="20"></div>
<div><label class="f">Attendance rate %</label><input type="number" id="fA" value="50"></div>
<div><label class="f">Free Foundation sign-ups % of attendees</label><input type="number" id="fF" value="30"></div>
<div><label class="f">Combo purchase % of attendees</label><input type="number" id="fC" value="8"></div>
<div><label class="f">Ad spend $</label><input type="number" id="fS" value="1500"></div>
<div><label class="f">Foundation → Combo upgrade % (later)</label><input type="number" id="fPF" value="10"></div>
<div><label class="f">Combo price (USD)</label><input type="number" id="fPC" value="499" data-persist="price-c"></div></div></div>
<div><div class="grid g3" id="fK"></div><div id="fBars" style="margin-top:12px"></div></div></div>
<h3>Track separately</h3><p><span class="pill">Cost per registration</span><span class="pill">Registration → attendance</span><span class="pill">Attendance → purchase</span><span class="pill">Foundation → Advanced upgrade</span><span class="pill">Revenue per lead</span><span class="pill">Revenue per ad dollar</span></p>
<h3>Weekly questions to answer</h3><ul class="clean"><li>Best-performing video and poster (by registrations, not likes)?</li><li>Best audience and registration source?</li><li>Best converting audience and most profitable course offer?</li></ul>`,init(){
 const draw=()=>{const v=+fV.value,reg=v*fR.value/100,att=reg*fA.value/100,f=att*fF.value/100,c0=att*fC.value/100,up=f*fPF.value/100,c=c0+up,s=+fS.value,rev=c*fPC.value;
  const k=[['Registrations',Math.round(reg)],['Attendees',Math.round(att)],['Free Foundation sign-ups',Math.round(f)],['Combo sales (direct)',Math.round(c0)],['Combo sales (via Foundation)',Math.round(up)],['Total Combo sales',Math.round(c)],['Cost / registration',reg?'$'+(s/reg).toFixed(2):'–'],['Cost / Combo sale',c?'$'+(s/c).toFixed(0):'–'],['Combo revenue',+fPC.value?'$'+Math.round(rev).toLocaleString():'Enter Combo price'],['ROAS',(rev&&s)?(rev/s).toFixed(2)+'×':'–'],['Revenue / lead',(rev&&reg)?'$'+(rev/reg).toFixed(2):'–']];
  fK.innerHTML=k.map(x=>`<div class="kpi"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('');
  const st=[['Visitors',v],['Registrations',reg],['Attendees',att],['Free sign-ups',f],['Combo buyers',c]];fBars.innerHTML=st.map(x=>`<div class="hbar"><span class="nm" style="width:110px">${x[0]}</span><span class="tr"><i style="width:${v?x[1]/v*100:0}%"></i></span><span class="vl">${Math.round(x[1]).toLocaleString()}</span></div>`).join('')};
 [fV,fR,fA,fF,fC,fS,fPF,fPC].forEach(e=>e.addEventListener('input',draw));draw();
}},
{t:'Conversion Booster: Personality Discovery Prototype',min:7,html:`
<p class="lead"><b>DISCOVER YOUR NUMEROLOGICAL PERSONALITY ARCHETYPE</b> — a short website experience that demonstrates the method and invites visitors to the master class.</p>
<div class="callout warn">Prototype only. It uses a basic birth-date reduction and <b>placeholder sample text</b>. Replace the calculation and interpretations with the NUMEROSUTRAS methodology before publishing. Don't give away the advanced interpretation.</div>
<div class="grid g2"><div class="card" style="margin:0"><label class="f">Date of birth</label><input type="date" id="lpD"><button class="btn" id="lpB" style="margin-top:12px">Reveal my number</button></div>
<div class="card gold" style="margin:0" id="lpOut"><span class="muted">Your educational preview appears here.</span></div></div>
<h3>Certificate pathway (only if assessment is established)</h3>
<p><span class="pill">Foundation Certificate – Numerology</span><span class="pill">Advanced Certificate – Personality Archetypes</span><span class="pill">Advanced Certificate – Relationship Management</span><span class="pill">NUMEROSUTRAS Advanced Numerology Learning Pathway</span></p>`,init(){
 const I={1:['Initiative, independence, leadership','Can become dominance or impatience'],2:['Cooperation, sensitivity, diplomacy','Can become over-dependence or overreaction'],3:['Expression, creativity, optimism','Can become scattered energy'],4:['Structure, discipline, reliability','Can become rigidity'],5:['Freedom, adaptability, curiosity','Can become restlessness'],6:['Care, responsibility, harmony','Can become over-control or worry'],7:['Reflection, analysis, depth','Can become emotional distance'],8:['Ambition, organization, authority','Can become power struggles'],9:['Compassion, idealism, generosity','Can become emotional overwhelm'],11:['Intuition, inspiration','Can become nervous tension'],22:['Vision with practical building','Can become pressure of expectations'],33:['Service, nurturing guidance','Can become self-sacrifice']};
 lpB.onclick=()=>{if(!lpD.value){lpOut.innerHTML='<span class="muted">Please choose a date.</span>';return}let n=lpD.value.replace(/\D/g,'').split('').reduce((a,b)=>a+ +b,0);while(n>9&&![11,22,33].includes(n))n=String(n).split('').reduce((a,b)=>a+ +b,0);
  lpOut.innerHTML=`<div class="eyebrow">Educational preview · sample text</div><div class="lp">${n}</div><p><b>Positive dimension:</b> ${I[n][0]}</p><p><b>Challenging dimension:</b> ${I[n][1]}</p><p class="muted" style="font-size:13px">Every number has two dimensions. How they combine with your other indicators is what the master class explores.</p><div class="btnrow"><button class="btn sm">Join THE HUMAN CODE master class →</button><a class="btn sm ghost" style="text-decoration:none" href="${URL_F}" target="_blank" rel="noopener">Try the free Numerology Lens ↗</a></div>`};
}},
{t:'Launch Configuration',min:6,html:`
<p class="lead">Finalize these commercial details before going live. Selections are saved; generate a brief to share with your team or paste into Claude.</p>
<div class="grid g2" id="cfg"></div>
<div class="btnrow"><button class="btn" id="cfgGen">Generate launch brief</button></div><div id="cfgOut"></div>`,init(){
 const Q=[['Advanced Combo pricing','text','e.g. $499 USD','$499 USD (Foundation Course: FREE)'],['Course duration','text','e.g. 20 days','Archetypes 10 days + Relationships 10 days (~120 min/day each); Foundation 14 modules (~8 h)'],['Teaching format','radio',['Recorded + live sessions','Live online classes','Recorded courses','Hybrid']],['Primary language','radio',['English','English + Hindi','English + Hindi + Hinglish']],['Master class format','radio',['One live master class','Two live master classes for different US time zones','Live master class + recorded replay']],['Initial advertising budget','radio',['$500','$1,500','$3,000','Organic launch initially']],['Instructor identity','text','Instructor name and credentials','Shweta Vijayvarrgiya — Numerologist, Author, Vastu Consultant, Researcher'],['Website setup','radio',['Existing website + dedicated landing page','Existing course page only','New dedicated campaign website']]];
 cfg.innerHTML=Q.map((q,i)=>`<div class="card" style="margin:0"><div class="eyebrow">${i+1}. ${q[0]}</div>${q[1]==='text'?`<input data-persist="cfg-${i}" placeholder="${q[2]}" value="${q[3]||''}" style="margin-top:8px">`:q[2].map(o=>`<label class="chk" style="margin:6px 0"><input type="radio" name="cfg${i}" value="${o}" data-persist="cfg-${i}"><span>${o}</span></label>`).join('')}</div>`).join('');
 bindPersist(cfg);
 cfgGen.onclick=()=>{const P=k=>S.persist[k]||'[TO BE PROVIDED]';const t='NUMEROSUTRAS – THE HUMAN CODE · LAUNCH CONFIGURATION\n\nBusiness model: FREE Foundation Course (freemium) → PAID Advanced Combo\n\n'+Q.map((q,i)=>`${i+1}. ${q[0]}: ${S.persist['cfg-'+i]||q[3]||'[TO BE DECIDED]'}`).join('\n')+`\n\nFoundation (free): ${URL_F}\n\nAdvanced 01 – Personality Archetypes: ${URL_P}\n10 days · 120 min/day · self-paced · EN/Hindi · Price: ${P('adv1-price')}\n${ARCH.map((d,i)=>`Day ${i+1}: ${d[0]}`).join('\n')}\n\nAdvanced 02 – Stressed Relationship Management: ${URL_R}\n10 days · 20 hours · self-paced · EN/Hindi · Price: ${P('adv2-price')}\n${REL.map((d,i)=>`Day ${i+1}: ${d[0]}`).join('\n')}\n\nAdvanced Combo price: ${S.persist['combo-price']||'$499 USD'}`;cfgOut.innerHTML=copy('Launch brief',esc(t))};
}},
{t:'The Master Claude Prompt',min:8,html:`
<p class="lead">Use this prompt in Claude to produce all 11 production packages (A–K) as a multidisciplinary agency would. Fill your launch configuration first and paste it below the prompt.</p>
<div class="grid g4" style="margin-bottom:10px">${['A Strategy & Positioning','B 30-Day Calendar','C 23 Poster Briefs','D 20 Video Scripts','E 12 Carousels','F Master Class Deck','G Landing Page & Funnel','H Email & WhatsApp','I US Paid Ads','J Dashboard & Reporting','K Sales & Conversion'].map(p=>`<div class="kpi" style="padding:10px 12px"><b style="font-size:20px">${p[0]}</b><span>${p.slice(2)}</span></div>`).join('')}</div>
<div id="mpHost"></div>`,init(){mpHost.innerHTML=copy('Master project prompt',esc(MASTER_PROMPT))}},
{t:'Final Assessment & Certificate',quiz:[
{q:'What is the single most important principle of the launch?',o:['Post every day regardless of sequence','Use the master class to sell the value of learning; Foundation welcomes beginners; Advanced Combo attracts serious students','Sell only the combo','Promise relationship results'],a:1,e:'This creates a repeatable launch model for future courses.'},
{q:'Which metric best shows campaign success?',o:['Follower count','Likes','Paid enrollments and revenue per ad dollar','Story views'],a:2,e:'Measure the full journey to paid enrollment.'},
{q:'What must the personality discovery activity avoid?',o:['Showing any number','Giving away the entire advanced interpretation','Inviting people to the master class','Being labelled educational'],a:1,e:'It should demonstrate the method and generate interest only.'},
{q:'Which of these should never be invented?',o:['Hooks and headlines','Instructor credentials, testimonials, prices and deadlines','Story poll questions','Fictional case studies clearly labelled as fictional'],a:1,e:'Use clearly marked placeholders until confirmed.'}]}
]}
);
