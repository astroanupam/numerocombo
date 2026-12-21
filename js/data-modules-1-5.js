/* NUMEROSUTRAS – THE HUMAN CODE · Launch Academy
 * Course modules 1–5
 */
const MODULES=[];
MODULES.push(
/* ---------------- MODULE 1 ---------------- */
{t:'Brand Positioning & Course Architecture',s:'One integrated programme, three levels',lessons:[
{t:'The Core Idea: Sell Understanding, Not Numbers',min:6,html:`
<p class="lead">Launch the two advanced courses as <b>one integrated learning programme under the NUMEROSUTRAS brand</b>, using a Foundation-to-Advanced learning journey.</p>
<p>The campaign does not sell numerology as "a subject involving numbers". It sells the ability to understand:</p>
<div class="grid g2">
<div class="card"><span class="pill">01</span> Why people have different personality patterns.</div>
<div class="card"><span class="pill">02</span> Why the same situation produces different reactions in different individuals.</div>
<div class="card"><span class="pill">03</span> Why relationships experience recurring misunderstandings and conflicts.</div>
<div class="card"><span class="pill">04</span> How numerological principles help identify personality tendencies, strengths, challenges and relationship dynamics.</div>
<div class="card"><span class="pill">05</span> How students can use this knowledge in personal life — or develop it into a professional consultation skill.</div>
</div>
<div class="mantra">UNDERSTAND THE NUMBERS.<br>UNDERSTAND THE PERSON.<br>UNDERSTAND THE RELATIONSHIP.</div>
<div class="callout warn"><b>Positioning guardrail.</b> Present numerology as a <i>traditional interpretive knowledge system</i> — not as a scientifically validated psychological diagnostic, and never as a guaranteed method of resolving relationship problems.</div>
<h3>Your action</h3>
${chk('m1-a1','Write the central message on a card and pin it where your creative team can see it.')}
${chk('m1-a2','Review existing NUMEROSUTRAS copy and remove any guaranteed-outcome or "scientifically proven" language.')}
`},
{t:'The Three-Level Learning Architecture',min:8,html:`
<p class="lead">Click each level to see who it is for, its role in the launch, and its call to action.</p>
<div class="path" id="archPath">
 <div class="pnode" data-k="f"><div class="lv">LEVEL 1 · FREE ENTRY (FREEMIUM)</div><h4>Foundation Course on Numerology</h4><div class="muted" style="font-size:13px">Systematic understanding of numbers and their interpretation.</div></div>
 <div class="pnode" data-k="p"><div class="lv">LEVEL 2A · ADVANCED 01</div><h4>Personality Archetypes</h4><div class="muted" style="font-size:13px">The Positive &amp; Negative Dimensions.</div></div>
 <div class="pnode" data-k="r"><div class="lv">LEVEL 2B · ADVANCED 02</div><h4>Numerology for Stressed Relationship Management</h4><div class="muted" style="font-size:13px">Personality differences &amp; relationship friction.</div></div>
 <div class="pnode" data-k="c"><div class="lv">PREMIUM COMBINATION</div><h4>Advanced Numerology Combo</h4><div class="muted" style="font-size:13px">Personality + Relationships, one pathway.</div></div>
</div>
<div class="card gold" id="archDetail"><span class="muted">Select a level above.</span></div>
<div class="callout"><b>Rule:</b> Never invent prices, durations, certificates, syllabus details or instructor credentials. Use clearly marked placeholders like <span class="pill">[PRICE]</span> <span class="pill">[DURATION]</span> until confirmed.</div>
`,init(){
 const D={
  f:{h:'Foundation Course on Numerology',u:URL_F,who:'Beginners and anyone new to structured numerology.',role:'<b>Free freemium entry point.</b> It builds trust and the knowledge needed for the advanced courses, then hands students to the paid Advanced Combo. <i>"From your first number to your first reading"</i> — 14 modules, 72 short lessons (~8 hours), a case study, a scored knowledge check, flashcards and five practice tools (Numerology Lens, Life &amp; Destiny Number calculator, Relationship in Number calculator, Numerology Lab, Scorecard). Bilingual English/Hindi.',cta:'Start the Foundation Course free'},
  p:{h:'Personality Archetypes: The Positive & Negative Dimensions',u:URL_P,who:'Numerology beginners and intermediate learners, practising numerologists, relationship consultants, personality-analysis students, numerology teachers and NUMEROSUTRAS software users.',role:'<i>"Decode the Numbers. Understand the Personality. Transform the Relationship."</i> A 10-day intermediate-to-advanced master course. It covers the nine archetypes, their positive, negative and shadow dimensions, emotional needs and triggers, communication styles, the <b>81 Archetype Interaction Matrix</b> and a professional capstone. Outcomes include a positive-negative personality matrix, an emotional needs profile and a two-person relationship assessment.',cta:'Explore Personality Archetypes',dur:'10 days · 120 min/day',fmt:'Self-paced · EN/हिन्दी'},
  r:{h:'Numerology for Stressed Relationship Management',u:URL_R,who:'Numerology students and practitioners, marriage and relationship consultants, family counsellors and educators, couples and individuals seeking mutual understanding, and NUMEROSUTRAS software users.',role:'<i>"Understand Yourself. Understand Your Partner. Strengthen Your Relationship."</i> Students learn <b>what to accept, what to ignore, what to adjust and what to work upon</b>. The 10 days cover compatibility and stress identification, emotional needs and root causes, communication and conflict, relationship repair and a capstone. Outcomes include a compatibility matrix and a practical 30-day improvement plan. Certificate: 80% attendance, daily assignments, couple assessment, final capstone and at least 60% overall.',cta:'Explore Relationship Management',dur:'10 days · 20 hours',fmt:'Self-paced · EN/हिन्दी'},
  c:{h:'The NUMEROSUTRAS Advanced Numerology Combo',u:null,who:'Serious students and professional practitioners (Foundation recommended as prerequisite).',role:'<b>The paid core product that the whole campaign sells.</b> Both advanced courses as one unified pathway: first understand the person (Archetypes), then the relationship (Stressed Relationship Management). The <b>primary CTA</b> of the master class and of every conversion message.',cta:'Enroll in the Advanced Combo — $499 USD'}};
 const nodes=document.querySelectorAll('#archPath .pnode');
 nodes.forEach(n=>n.onclick=()=>{nodes.forEach(x=>x.classList.remove('on'));n.classList.add('on');const d=D[n.dataset.k];
  document.getElementById('archDetail').innerHTML=`<h3 style="margin-top:0">${d.h}</h3><p><b>Who it is for:</b> ${d.who}</p><p><b>Role in the launch:</b> ${d.role}</p><p><b>CTA:</b> ${d.cta}</p><p><b>Price:</b> <span class="pill">${{f:'FREE',c:'$499 USD'}[n.dataset.k]||'Sold in the Combo'}</span> <b>Duration:</b> <span class="pill">${{f:'14 modules · ~8 hours',p:'10 days · 120 min/day',r:'10 days · 20 hours',c:'20 days · ~40 hours'}[n.dataset.k]}</span> <b>Format:</b> <span class="pill">${n.dataset.k==='f'?'Self-paced · FREE':'Self-paced · EN/हिन्दी'}</span></p>${d.u?`<a class="btn" href="${d.u}" target="_blank" rel="noopener" style="text-decoration:none;display:inline-block">Open course page ↗</a>`:'<span class="muted">Combo page: create on numerosutras.com, or link both advanced pages.</span>'}`;});
 nodes[0].click();
}},
{t:'Your Course Portfolio: Foundation → Advanced Bridges',min:10,html:`
<div class="card gold" style="text-align:center"><div class="eyebrow">The business model</div><div style="display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;margin-top:10px;font-weight:600"><span class="pill" style="font-size:13px">FREE · Foundation Course</span>→<span class="pill" style="font-size:13px">FREE · Human Code Master Class</span>→<span class="pill" style="font-size:13px;background:var(--gold);color:#111">PAID · Advanced Combo</span></div><p class="muted" style="margin:10px 0 0;font-size:13.5px">The Foundation Course is free. It builds trust and prepares students. Revenue comes from the two advanced courses sold together as one combo.</p></div>
<p class="lead">This launch is <b>focused on your two advanced courses</b>. The Foundation Course feeds them. Every promise in the campaign should point to a real bridge between what a student learns in the Foundation and what they go on to study in the advanced courses.</p>
<div class="card gold"><div class="eyebrow">Instructor (as stated on numerosutras.com)</div><h3 style="margin:.3em 0">Shweta Vijayvarrgiya</h3><p style="margin:0">Numerologist · Author · Vastu Consultant · Researcher. A postgraduate in Applied Mathematics with over 15 years of professional experience as a practising Numerologist and Author, serving clients across the globe. The Foundation Course was developed by ASTROSUTRAS with Shweta Vijayvarrgiya. Both advanced courses were developed by Anoopam Shukla (AstroSutras) with Shweta Vijayvarrgiya (NumeroSutras).</p></div>
<h3>Foundation Course: 14 modules and their bridges</h3>
<p class="muted" style="font-size:13px">Click a row to see how to use that Foundation module in marketing for the advanced courses.</p>
<div class="tblwrap"><table id="bridgeTbl"><tr><th>#</th><th>Foundation module</th><th>Bridges to</th></tr></table></div>
<div class="card" id="bridgeOut"></div>
`,init(){
 const F=[['Welcome to Numerology','Both','Entry hook: "numbers as a language for understanding people".'],
 ['The Systems: A First Map','Both','Shows students that serious interpretation needs one method applied consistently. That is the base for structured advanced study.'],
 ['Reducing Numbers: Root, Compound and Master','Personality','Compound and master numbers add depth. Use this for "a number is more than its basic meaning".'],
 ['The Nine Numbers and Their Grahas','Both','The direct seed of <b>Archetypes Days 2–4</b> (Leadership, Sensitivity, Expression … Humanitarianism) and <b>Relationship Days 2–4</b> (Numbers 1–9 in relationships). The Foundation teaches what each number means. The advanced courses teach how it behaves, what it needs and where it clashes.'],
 ['Birth-Date Numbers: Mulank, Bhagyank and Life Path','Personality','Powers the free "Discover your archetype" lead magnet and Master Class Demo 1. Archetypes Day 1 then teaches students to "read the whole profile, not one number in isolation".'],
 ['Namank: the Chaldean Table and Indian Names','Personality','The name and expression layer of personality. Relevant to the diaspora audience and to Indian names.'],
 ['Pythagorean and Western Name Numbers','Both','Speaks to Western-trained learners and the secondary US audience.'],
 ['The Systems Side by Side','Both','Content for practitioners (Persona B): "Are you interpreting numbers, or building a framework?"'],
 ['The Lo Shu Grid','Personality','Missing and repeated numbers show tendencies. Good visual for carousels.'],
 ['Friendly, Neutral and Adverse Numbers','Relationships','The direct seed of <b>Relationship Day 5 (Compatibility and stress identification)</b> and <b>Archetypes Day 8 (81 Archetype Interaction Matrix)</b>. Marketing angle: "A compatibility result alone does not explain why a relationship feels repeated stress."'],
 ['Personal Year Cycles','Relationships','Timing context. Explains why friction can be stronger in some periods. Use it carefully, with no predictions.'],
 ['Traditional Aids and Name-Correction Ideas','Both','Practitioners ask about this. Use it for FAQ and objection handling.'],
 ['Responsible Use: Limits, Privacy and Conduct','Both','The brand\'s trust anchor. Its message, "A result is a signpost, not a sentence", fits every ad.'],
 ['Capstone: Your First Complete Reading','Both','The natural upsell moment: "You can read one chart. Now understand the person and the relationship." The Foundation capstone leads into two advanced capstones: a complete personality and relationship analysis, and a professional relationship consultation.']];
 const t=document.getElementById('bridgeTbl');
 F.forEach((f,i)=>{const r=t.insertRow();r.style.cursor='pointer';r.innerHTML=`<td>${i+1}</td><td>${f[0]}</td><td><span class="pill">${f[1]}</span></td>`;r.onclick=()=>{bridgeOut.innerHTML=`<div class="eyebrow">Foundation Module ${i+1} → ${f[1]==='Both'?'Both advanced courses':f[1]==='Personality'?'Advanced 01 · Personality Archetypes':'Advanced 02 · Stressed Relationship Management'}</div><h3 style="margin:.3em 0">${f[0]}</h3><p>${f[2]}</p>`}});
 t.rows[1].onclick();
}},
{t:'Inside the Advanced Combo: Your 20-Day Journey',min:12,html:`
<p class="lead">This is what the campaign sells. Both courses are <b>10 days each, about 120 minutes a day, self-paced, in English and Hindi</b>, with quizzes, flashcards, worksheets, a calculator and a capstone. Together they make one 20-day pathway: <b>understand the person, then manage the relationship</b>.</p>
<div class="grid g2">
<div class="card gold" style="margin:0"><div class="eyebrow">Advanced 01 · Understand the person</div><h3 style="margin:.2em 0">Personality Archetypes</h3><p class="muted" style="margin:0;font-style:italic">Decode the Numbers. Understand the Personality. Transform the Relationship.</p></div>
<div class="card gold" style="margin:0"><div class="eyebrow">Advanced 02 · Manage the relationship</div><h3 style="margin:.2em 0">Stressed Relationship Management</h3><p class="muted" style="margin:0;font-style:italic">Know what to accept, what to ignore, and what to work upon.</p></div></div>
<h3>Click any day to see what it teaches and how to market it</h3>
<div class="tabs" id="cbTabs"><button class="tab on" data-c="a">Archetypes · Days 1–10</button><button class="tab" data-c="r">Relationships · Days 11–20</button></div>
<div class="tabpanel"><div class="cal" id="cbDays"></div><div class="card gold" id="cbOut" style="margin-bottom:0"></div></div>
<h3>Why the Combo, not one course?</h3>
<div class="tblwrap"><table><tr><th>Student need</th><th>Archetypes gives</th><th>Relationship Mgmt gives</th></tr>
<tr><td>Know the person</td><td>All 9 archetypes, positive-negative-shadow matrix, emotional needs profile</td><td>Two individual profiles</td></tr>
<tr><td>Know the pair</td><td>81 Archetype Interaction Matrix, two-person assessment</td><td>Compatibility matrix, stress identification, root causes</td></tr>
<tr><td>Act on it</td><td>Behavioral improvement plan</td><td>Accept · Ignore · Adjust · Work Upon, plus a 30-day improvement plan</td></tr>
<tr><td>Go professional</td><td>Personality &amp; relationship report capstone</td><td>Consultation method, couple-assessment capstone and certificate</td></tr></table></div>
<h3>Ten relationship problems = ten ready-made Reels</h3>
<p class="muted" style="font-size:13px">These come straight from the Relationship course introduction. Each one is a 15-second hook. Click a card to flip it.</p>
<div class="grid g4" id="probs"></div>
<h3>Prices (not stated on the course pages)</h3>
<div class="grid g3"><div><label class="f">Personality Archetypes price</label><input data-persist="adv1-price" placeholder="$___"></div><div><label class="f">Relationship Management price</label><input data-persist="adv2-price" placeholder="$___"></div><div><label class="f">Advanced Combo price</label><input data-persist="combo-price" value="$499 USD"></div></div>
<div class="callout">Both courses use the same responsible framing: <i>a traditional interpretive system for reflection, not a psychological diagnosis or a guaranteed prediction; no number decides whether a relationship succeeds, and no number excuses harm.</i> Every ad should match this framing.</div>
`,init(){
 const draw=c=>{const D=c==='a'?ARCH:REL;cbTabs.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b.dataset.c===c));cbDays.innerHTML='';
  D.forEach((d,i)=>{const el=document.createElement('div');el.className='day '+(c==='a'?'ph2':'ph4');el.innerHTML=`<div class="dn">${c==='a'?i+1:i+11}</div><div class="df">${d[0].length>38?d[0].slice(0,36)+'…':d[0]}</div>`;
   el.onclick=()=>{cbDays.querySelectorAll('.day').forEach(x=>x.classList.remove('on'));el.classList.add('on');cbOut.innerHTML=`<div class="eyebrow">${c==='a'?'Personality Archetypes':'Stressed Relationship Management'} · Day ${i+1} of 10 (Combo day ${c==='a'?i+1:i+11})</div><h3 style="margin:.3em 0">${d[0]}</h3><p>${d[1]}</p><p><b>Use it in the campaign:</b> ${d[2]}</p>`};cbDays.appendChild(el)});cbDays.firstChild.click()};
 cbTabs.querySelectorAll('.tab').forEach(b=>b.onclick=()=>draw(b.dataset.c));draw('a');
 probs.innerHTML=REL_PROBLEMS.map(p=>`<div class="pnode" style="min-height:92px"><div class="lv">PROBLEM</div><h4 style="font-size:18px">${p[0]}</h4></div>`).join('');
 probs.querySelectorAll('.pnode').forEach((el,i)=>el.onclick=()=>{const f=el.classList.toggle('on');el.innerHTML=f?`<div class="lv">UNDERSTANDING REQUIRED</div><h4 style="font-size:17px">${REL_PROBLEMS[i][1]}</h4><div class="muted" style="font-size:12px">Hook: "${REL_PROBLEMS[i][0]}? It may not be what you think."</div>`:`<div class="lv">PROBLEM</div><h4 style="font-size:18px">${REL_PROBLEMS[i][0]}</h4>`});
}},
{t:'Campaign Identity: THE HUMAN CODE',min:5,html:`
<p class="lead">Recommended umbrella name: <b>NUMEROSUTRAS – THE HUMAN CODE</b>, while retaining the exact academic names of the two courses.</p>
<p>Use the lockup builder to compare names and taglines before you commit.</p>
<div class="grid g2">
<div>
<label class="f">Campaign name</label>
<select id="lkName"><option>THE HUMAN CODE</option><option>The Science of Numbers &amp; Human Behavior</option><option>Decode the Personality Within</option><option>The Numerology of Human Relationships</option><option>Beyond Numbers: Understanding Human Nature</option><option>The Human Relationship Code</option></select>
<label class="f">Tagline</label>
<select id="lkTag"><option>Decode Personality. Understand Relationships. Discover the Language of Numbers.</option><option>Personality. Numbers. Relationships.</option><option>Learn the Foundation. Explore the Advanced Dimensions.</option><option>Learn the Numbers. Explore the Human Code.</option></select>
</div>
<div class="card gold" style="text-align:center;margin:0">
<div class="eyebrow">NUMEROSUTRAS PRESENTS</div>
<div id="lkOutN" style="font-family:var(--serif);font-size:38px;font-weight:700;color:var(--gold2);margin:10px 0;line-height:1.1"></div>
<div id="lkOutT" style="font-style:italic;color:#e3d7c2"></div>
<div class="muted" style="font-size:11px;letter-spacing:.2em;margin-top:14px">ADVANCED NUMEROLOGY EDUCATION</div>
</div></div>
`,init(){const f=()=>{lkOutN.textContent=lkName.value;lkOutT.textContent=lkTag.value};lkName.onchange=lkTag.onchange=f;f();}},
{t:'Knowledge Check',quiz:[
{q:'What is the central marketing idea of the campaign?',o:['Predict your future with numbers','Understand the numbers. Understand the person. Understand the relationship.','Fix any relationship in 30 days','Learn numerology in one weekend'],a:1,e:'The campaign sells understanding of people and relationships through numbers.'},
{q:'How should the two advanced courses be launched?',o:['As two separate, competing launches','As one integrated programme with a Foundation-to-Advanced journey','Only as a combo, hiding the individual courses','Without mentioning the Foundation Course'],a:1,e:'One integrated programme; the Foundation Course is the recommended prerequisite.'},
{q:'How should numerology be positioned?',o:['As a scientifically validated diagnostic','As a guaranteed relationship cure','As a traditional interpretive knowledge system','As fortune-telling'],a:2,e:'Avoid scientific or guaranteed claims.'},
{q:'What is the signature framework of Numerology for Stressed Relationship Management?',o:['Love · Marry · Leave','Accept · Ignore · Adjust · Work Upon','Predict · Prevent · Repair','Match · Mismatch'],a:1,e:'Day 8 of the course. It is the strongest hook in the whole campaign.'},
{q:'What does the paid Advanced Combo contain?',o:['The Foundation Course only','Personality Archetypes (10 days) + Stressed Relationship Management (10 days)','Private consultations','A single 75-minute class'],a:1,e:'A 20-day pathway: understand the person, then manage the relationship. The Foundation Course is free.'}]}
]},
/* ---------------- MODULE 2 ---------------- */
{t:'Audience Segmentation & US Market',s:'Four personas, priority states, language',lessons:[
{t:'Four Audience Personas',min:9,html:`
<p class="lead">Never run one generic ad for everybody. Each segment has a different emotional motivation.</p>
<div class="tabs" id="perTabs"></div><div class="tabpanel" id="perPanel"></div>
<p class="muted" style="font-size:13px">Objections and formats are suggested starting points — validate with your registration data.</p>
`,init(){
 const P=[
 {n:'A · Personal Knowledge Seekers',m:'Understand yourself before trying to understand others.',mot:'Understanding themselves, family members, children and partners; personal development.',exp:'Practical examples rather than abstract theory.',tr:'Self-discovery, "why do I react this way?", understanding loved ones.',ob:'"Is this too complex for me?" · "Will I actually use it?" · Time and cost.',fmt:'Reels, curiosity posters, story polls, the personality discovery activity.',cta:'Register for the free master class → Foundation Course'},
 {n:'B · Professional Astrologers & Numerologists',m:'Upgrade your interpretation skills with a structured numerological framework.',mot:'Expand consultation capabilities; add structured personality and relationship analysis.',exp:'A structured, repeatable interpretive framework and case practice.',tr:'Professional credibility, depth beyond basic number meanings, new consultation dimension.',ob:'"I already know number meanings." · "Is this different from what I learned?" · Prerequisite fit.',fmt:'Teacher videos, case demonstrations, comparison carousels, 45–60s course videos.',cta:'Explore the Advanced Combo'},
 {n:'C · Relationship & Family Observers',m:'Different personalities. Different expectations. Different ways of responding.',mot:'Understanding marital differences, parent–child dynamics, communication gaps, recurring conflicts.',exp:'Relatable fictional scenarios and practical interpretation.',tr:'"Is it a lack of love or a difference in personality?" — empathy, not fear.',ob:'"Can numbers really explain relationships?" · Skepticism · Privacy.',fmt:'Relationship case reels, carousels on communication differences, story questions.',cta:'Register for the master class'},
 {n:'D · Traditional Knowledge Enthusiasts',m:'Explore the deeper dimensions of numerology beyond basic number meanings.',mot:'Interest in Vedic and Indian knowledge systems; systematic study with an experienced teacher.',exp:'Depth, lineage of ideas, systematic structure.',tr:'Heritage, depth, learning from an expert teacher.',ob:'"Is this authentic and serious?" · Teacher credibility.',fmt:'Teacher authority videos, educational carousels, Hindi-narrated selected videos.',cta:'Explore the Foundation Course'}];
 const tabs=document.getElementById('perTabs'),pan=document.getElementById('perPanel');
 const show=i=>{[...tabs.children].forEach((b,j)=>b.classList.toggle('on',i===j));const p=P[i];
  pan.innerHTML=`<h3 style="margin-top:0">${p.n}</h3><div class="callout"><b>Message:</b> ${p.m}</div><table><tr><th>Main motivation</th><td>${p.mot}</td></tr><tr><th>Learning expectations</th><td>${p.exp}</td></tr><tr><th>Emotional triggers</th><td>${p.tr}</td></tr><tr><th>Purchase objections</th><td>${p.ob}</td></tr><tr><th>Best formats</th><td>${p.fmt}</td></tr><tr><th>Best CTA</th><td>${p.cta}</td></tr></table>`;};
 P.forEach((p,i)=>{const b=document.createElement('button');b.className='tab';b.textContent=p.n.split(' · ')[0]+' · '+p.n.split(' · ')[1].split(' ')[0];b.onclick=()=>show(i);tabs.appendChild(b)});show(0);
}},
{t:'Geographic Targeting & Language Strategy',min:7,html:`
<p class="lead">Primary market: Indian-origin adults living in the US. Secondary: English-speaking numerology and astrology enthusiasts.</p>
<p>Click a tier to see the metros to test.</p>
<div class="grid g3" id="tiers"></div>
<div class="card" id="tierOut"></div>
<div class="callout">These are <b>testing markets</b>, not assumptions that every Indian-origin prospect is interested in numerology.</div>
<h3>Language strategy</h3>
<table><tr><th>Element</th><th>Approach</th></tr>
<tr><td>Primary</td><td>English (American spelling: <i>behavior, analyze, personalized</i>)</td></tr>
<tr><td>Secondary</td><td>Hindi</td></tr><tr><td>Optional</td><td>Hinglish</td></tr>
<tr><td>Videos</td><td>English narration + English subtitles</td></tr>
<tr><td>Selected videos</td><td>Hindi narration + English subtitles</td></tr></table>
<div class="callout warn">Don't make every ad look like a traditional religious poster. The diaspora audience should see a <b>contemporary educational programme rooted in Indian knowledge</b>.</div>
`,init(){
 const T=[{n:'Tier 1',s:'New Jersey · New York · California',c:['NJ: Edison, Jersey City, Iselin','NY: New York City, Long Island','CA: Fremont, San Jose, Sunnyvale']},
 {n:'Tier 2',s:'Texas · Illinois · Georgia',c:['TX: Dallas, Houston, Austin','IL: Chicago suburbs','GA: Atlanta suburbs']},
 {n:'Tier 3',s:'Virginia · Washington · Massachusetts · North Carolina',c:['Test after Tier 1–2 data shows which creatives convert','Use broad + interest-based ad sets']}];
 const w=document.getElementById('tiers');
 T.forEach((t,i)=>{const d=document.createElement('div');d.className='pnode';d.innerHTML=`<div class="lv">${t.n.toUpperCase()}</div><h4>${t.s}</h4>`;d.onclick=()=>{w.querySelectorAll('.pnode').forEach(x=>x.classList.remove('on'));d.classList.add('on');tierOut.innerHTML=`<b>${t.n} metros to test:</b><ul class="clean">${t.c.map(x=>`<li>${x}</li>`).join('')}</ul>`};w.appendChild(d)});w.firstChild.click();
}},
{t:'Responsible & Compliant Targeting',min:4,html:`
<div class="callout warn"><b>Do not</b> stereotype Indian-American audiences or assume ethnicity, marital status, relationships or religious beliefs from someone's personal circumstances.</div>
<ul class="clean">
<li>Target by <b>location, adult age ranges and relevant learning interests</b>.</li>
<li>Test <b>broad audiences against interest-based audiences</b> rather than relying on narrow stereotypes.</li>
<li>Retarget only where consent and platform eligibility permit.</li>
<li>Collect leads with clear privacy disclosures and permission-based messaging.</li>
</ul>
<h3>Your action</h3>
${chk('m2-a1','Draft one ad message per persona (A, B, C, D).')}
${chk('m2-a2','List Tier 1 metros as separate ad sets for testing.')}
${chk('m2-a3','Decide which 2–3 videos will get Hindi narration.')}
`},
{t:'Knowledge Check',quiz:[
{q:'Which persona responds best to "Upgrade your interpretation skills with a structured numerological framework"?',o:['Personal knowledge seekers','Professional astrologers & numerologists','Relationship observers','Traditional knowledge enthusiasts'],a:1,e:'Practitioners want structured frameworks to expand consultations.'},
{q:'Which states are Tier 1 test markets?',o:['Texas, Illinois, Georgia','New Jersey, New York, California','Virginia, Washington, Massachusetts','Florida, Ohio, Arizona'],a:1,e:'Tier 1: NJ, NY, CA.'},
{q:'What is the recommended primary ad language?',o:['Hindi','Hinglish','English with American spelling','Sanskrit'],a:2,e:'Primary English; Hindi secondary; Hinglish optional.'}]}
]},
/* ---------------- MODULE 3 ---------------- */
{t:'The 75-Minute Master Class',s:'Your primary sales conversion event',lessons:[
{t:'Title, Positioning & Purpose',min:5,html:`
<div class="card gold" style="text-align:center"><div class="eyebrow">75-MINUTE INTRODUCTORY MASTER CLASS</div><h1 style="margin:.2em 0">THE HUMAN CODE</h1><p class="lead" style="margin:0">An Introduction to Numerology, Personality &amp; Relationships</p><p class="muted"><i>Discover how the language of numbers can help us explore personality differences and relationship dynamics.</i></p></div>
<p class="lead">The master class is not just a free lecture — it is your <b>primary sales conversion event</b>. Its five jobs:</p>
<ol><li>Generate interest in numerology.</li><li>Demonstrate the Foundation Course.</li><li>Introduce the two advanced subjects.</li><li>Make participants realize the value of systematic learning.</li><li>Convert qualified prospects into Foundation and Advanced Combo students.</li></ol>
<p>Structure: <span class="pill">55 min teaching</span><span class="pill">10 min course presentation</span><span class="pill">10 min Q&amp;A + conversion</span></p>
`},
{t:'Run-of-Show & Rehearsal Timer',min:10,html:`
<p class="lead">Click any segment for its teaching notes. Use the rehearsal timer to practise pacing — the active segment highlights as time passes.</p>
<div class="tl" id="tl"></div><div class="tlscale"><span>0</span><span>15</span><span>30</span><span>45</span><span>60</span><span>75 min</span></div>
<div class="card gold" id="tlOut"></div>
<div class="card"><div class="grid g2" style="align-items:center">
<div><div class="eyebrow">Rehearsal timer</div><div class="clock" id="clk">00:00</div><div class="muted" id="clkSeg">Ready</div></div>
<div><div class="btnrow"><button class="btn" id="tStart">Start</button><button class="btn ghost" id="tReset">Reset</button></div>
<label class="f">Speed</label><select id="tSpeed"><option value="1">Real time (1×)</option><option value="10">Fast practice (10×)</option><option value="60">Preview (60×)</option></select></div></div></div>
`,init(){
 const S=[[0,5,'Opening – The Human Code','Start with a powerful question: <i>Why can two people experience the same situation but react in completely different ways?</i> Introduce the concept of personality differences.','#6c8fae'],
 [5,15,'Foundation of Numerology','Introduce the core numerical framework, birth-date-based calculations, basic number meanings and the distinction between numerical indicators. Show how basic numerology is the foundation for advanced study.','#7f9e8a'],
 [15,27,'Personality Archetypes','Introduce selected archetypes and their positive and challenging dimensions. Show how the same characteristic manifests differently. <b>Connect to Advanced Course 01</b>: nine archetypes (Leadership, Sensitivity, Expression, Stability, Freedom, Nurturing, Introspection, Ambition, Humanitarianism), the shadow dimensions and the 81 Archetype Interaction Matrix.','#8fae6c'],
 [27,40,'Relationship Dynamics','Use illustrative partner, parent–child or friendship examples to explore expectations, communication and reactions. <b>Connect to Advanced Course 02</b>: "A compatibility result alone does not explain repeated stress." Introduce Accept · Ignore · Adjust · Work Upon.','#b4a85c'],
 [40,50,'Live Case Demonstrations','Demonstrate two or three anonymized or fictional cases. Explain the <b>interpretive process</b>, not just the final number.','#c9a45c'],
 [50,55,'Why Basic Knowledge Is Not Enough','Contrast knowing individual number meanings with building a systematic interpretive framework. Transition toward structured courses.','#c98d5c'],
 [55,65,'Course Presentation','Introduce Foundation Course, Personality Archetypes, Relationship Management and the Advanced Combo: outcomes, format, prerequisites, pricing, enrollment.','#c9765c'],
 [65,75,'Q&A, CTA & Enrollment','Answer key questions, repeat the website link, explain next steps. Convert interested participants.','#b05f52']];
 const tl=document.getElementById('tl');
 S.forEach((s,i)=>{const d=document.createElement('div');d.style.flex=(s[1]-s[0]);d.style.background=s[4];d.textContent=(s[1]-s[0])>=10?s[2]:(s[1]-s[0])+'m';d.title=s[2];d.onclick=()=>sel(i);tl.appendChild(d)});
 function sel(i){[...tl.children].forEach((c,j)=>c.classList.toggle('on',i===j));const s=S[i];tlOut.innerHTML=`<div class="eyebrow">${String(s[0]).padStart(2,'0')}–${s[1]} min · ${s[1]-s[0]} minutes</div><h3 style="margin:.3em 0">${s[2]}</h3><p>${s[3]}</p>`}
 sel(0);
 let sec=0,timer=null;
 const draw=()=>{const m=Math.floor(sec/60),ss=Math.floor(sec%60);clk.textContent=String(m).padStart(2,'0')+':'+String(ss).padStart(2,'0');const mm=sec/60;const i=S.findIndex(s=>mm>=s[0]&&mm<s[1]);[...tl.children].forEach((c,j)=>c.classList.toggle('live',j===i&&!!timer));clkSeg.textContent=i>=0?'Now: '+S[i][2]+' (ends at '+S[i][1]+' min)':(sec>=4500?'Session complete — 75:00':'Ready');if(i>=0&&timer)sel(i)};
 tStart.onclick=()=>{if(timer){clearInterval(timer);timer=null;tStart.textContent='Resume';draw();return}tStart.textContent='Pause';timer=setInterval(()=>{sec+=+tSpeed.value;if(sec>=4500){sec=4500;clearInterval(timer);timer=null;tStart.textContent='Start'}draw()},1000);window._timers.push(timer)};
 tReset.onclick=()=>{clearInterval(timer);timer=null;sec=0;tStart.textContent='Start';draw()};draw();
}},
{t:'Three Live Teaching Demonstrations',min:8,html:`
<p class="lead">Prospects should <b>experience</b> the teaching method before purchasing. Use fictional or anonymized cases only.</p>
<details class="acc" open><summary>Demonstration 1 — Same number, different expression</summary><div>
<p>This is a preview of Personality Archetypes Day 5 (the positive, negative and shadow dimensions). Present one numerical archetype through four lenses:</p><ul class="clean"><li>Positive expression</li><li>Challenging expression</li><li>Behavior under pressure</li><li>Behavior in relationships</li></ul>
<div class="callout"><b>Audience interaction:</b> "Which of these expressions have you observed in people around you? Type A, B, C or D in the chat."</div></div></details>
<details class="acc"><summary>Demonstration 2 — Two personalities, one relationship</summary><div>
<table><tr><th>Person A</th><th>Person B</th></tr><tr><td>Strong need for independence and personal space</td><td>Strong need for reassurance and emotional involvement</td></tr></table>
<p>Explain how these contrasting preferences may create misunderstandings, then introduce the numerological framework you teach for examining these differences.</p>
<p><b>Close the demo with your signature framework</b> from Relationship Management Day 8. Sort the friction into four groups: what to <b>Accept</b>, what to <b>Ignore</b>, what to <b>Adjust</b> and what to <b>Work Upon</b>. Show only the first step live. The full method is in the course.</p>
<div class="callout"><b>Audience interaction:</b> "Have you seen one person ask for space while the other asks for closeness? How did each interpret the other?"</div></div></details>
<details class="acc"><summary>Demonstration 3 — Understanding a recurring conflict (parent–child)</summary><div>
<ul class="clean"><li>Parent expects discipline and structure.</li><li>Child prefers flexibility and independence.</li><li>Both interpret the other's behavior negatively.</li></ul>
<p>Show how understanding personality tendencies may improve communication.</p>
<div class="callout"><b>Audience interaction:</b> "If you could reframe the parent's message in the child's language, what would you say?"</div></div></details>
<div class="callout warn">Do not claim that a number alone explains or predicts an entire relationship. Demonstrate a <b>nuanced interpretive process</b>.</div>
`},
{t:'Closing Sales Script & CTAs',min:5,html:`
<p class="lead">Rehearse this transition until it feels like natural teaching, not a hard sell.</p>
${copy('Master class closing script',`Today we have explored only a small part of what numerology can reveal about personality and relationship dynamics.

Understanding the basic meanings of numbers is the beginning. The real learning starts when we study how these numbers combine, how their positive and challenging dimensions manifest, and how we interpret them in practical situations.

That is why NUMEROSUTRAS has developed two advanced learning programmes.

The first is Personality Archetypes: The Positive & Negative Dimensions.

The second is Numerology for Stressed Relationship Management.

Together, they form the NUMEROSUTRAS Advanced Combo: first understand the person, then understand the relationship. That is the pathway I recommend to everyone who is serious about numerology.

If you are completely new, you don't need to wait. Our Foundation Course is free. Start it today, and it will prepare you for the Advanced Combo.

Visit numerosutras.com and take the next step in your learning journey.`)}
<div class="grid g2"><div class="card gold"><div class="eyebrow">Primary CTA · paid</div><h3 style="margin:.2em 0">Enroll in the Advanced Combo</h3><a href="${URL_P}" target="_blank" rel="noopener">Personality Archetypes ↗</a><br><a href="${URL_R}" target="_blank" rel="noopener">Relationship Management ↗</a></div>
<div class="card"><div class="eyebrow">Fallback CTA · free</div><h3 style="margin:.2em 0">Start the free Foundation Course</h3><p class="muted" style="font-size:13px;margin:0 0 6px">For beginners who aren't ready yet. It keeps them in your funnel.</p><a href="${URL_F}" target="_blank" rel="noopener">${URL_F}</a></div></div>
${chk('m3-a1','Build master class slides following the 8-segment run-of-show.')}
${chk('m3-a2','Prepare 3 fictional case studies with full interpretive walk-throughs.')}
${chk('m3-a3','Do one full timed rehearsal with the timer.')}
`},
{t:'Knowledge Check',quiz:[
{q:'How are the 75 minutes split?',o:['75 min teaching','55 teaching + 10 course presentation + 10 Q&A/conversion','30 teaching + 45 sales','60 Q&A + 15 teaching'],a:1,e:'55 + 10 + 10.'},
{q:'In live case demonstrations, what should you emphasize?',o:['The final number only','The interpretive process','Predictions about the future','Real client names for credibility'],a:1,e:'Show the process using fictional or anonymized cases.'},
{q:'What is the primary CTA at the end of the master class?',o:['Book a private reading','Enroll in the Advanced Combo (free Foundation Course as fallback)','Follow on Instagram','Buy a gemstone'],a:1,e:'The Combo is the paid product. The free Foundation Course catches beginners who aren\'t ready yet.'}]}
]},
/* ---------------- MODULE 4 ---------------- */
{t:'30-Day Social Media Campaign',s:'Phases, calendar, frequency, pillars',lessons:[
{t:'The Four-Phase Psychological Journey',min:5,html:`
<p class="lead">A 30-day campaign followed by a 7-day conversion and follow-up window. Every post moves the audience one step along a defined journey — no random daily posters.</p>
<div class="grid g4">
<div class="card ph1"><div class="eyebrow">Days 1–7</div><h3 style="margin:.2em 0">Awareness</h3><p class="muted" style="font-size:13px">Curiosity. Introduce the Human Code, personality questions, curiosity posters, teacher &amp; brand intro.</p></div>
<div class="card ph2"><div class="eyebrow">Days 8–14</div><h3 style="margin:.2em 0">Interest</h3><p class="muted" style="font-size:13px">Education. Basic concepts, positive/negative expressions, relationship differences, short cases, Foundation Course intro.</p></div>
<div class="card ph3"><div class="eyebrow">Days 15–23</div><h3 style="margin:.2em 0">Consideration</h3><p class="muted" style="font-size:13px">Registration. Announce the master class, teacher intro, learning outcomes, course comparisons, paid ads.</p></div>
<div class="card ph4"><div class="eyebrow">Days 24–30</div><h3 style="margin:.2em 0">Enrollment</h3><p class="muted" style="font-size:13px">Conversion. Final reminders, live master class, replay/highlights, Foundation CTA, Advanced Combo, follow-ups.</p></div>
</div>`},
{t:'Interactive 30-Day Content Calendar',min:12,html:`
<p class="lead">Click any day to see its brief. Tick <b>Published</b> as you go — your progress is saved in this browser.</p>
<div class="legend"><span><i style="background:#6c8fae"></i>Awareness</span><span><i style="background:#8fae6c"></i>Interest</span><span><i style="background:#c9a45c"></i>Consideration</span><span><i style="background:#c9765c"></i>Enrollment</span></div>
<p class="muted" style="font-size:13px">Days 1–14 follow the blueprint exactly. Days 15–30 are a suggested sequence assuming the live master class on <b>Day 27</b> — adjust to your real date.</p>
<div class="cal" id="cal"></div>
<div class="card gold" id="calOut"></div>
<div class="muted" id="calCount"></div>
`,init(){
 const C=[
 ['Poster','The Human Code – Understand People Through Numbers','Discover NUMEROSUTRAS','Launch identity',1],
 ['Reel','Why do people react differently?','Follow','Stop the scroll',1],
 ['Carousel','Five dimensions of personality','Learn more','Educate & save',1],
 ['Reel','Can a strength become a weakness?','Explore numerology','Curiosity',1],
 ['Poster','Personality has positive and challenging dimensions','Follow','Interest',1],
 ['Teacher video','Why I developed these two advanced programmes','Learn more','Teacher authority',1],
 ['Story poll','What interests you most: personality or relationships?','Engage','Segment the audience',1],
 ['Reel','Independence vs emotional reassurance','Follow','Relationship curiosity',2],
 ['Carousel','Five common relationship differences','Save / share','Shareable education',2],
 ['Poster','Beyond basic numerology','Explore Foundation','Foundation awareness',2],
 ['Reel','A fictional relationship case demonstration','Master class','Demonstrate method',2],
 ['Teacher video','Who should study advanced numerology?','Register','Qualify practitioners',2],
 ['Poster','The Human Code – Master Class Announcement','Register','First registrations',2],
 ['Story series','What will you learn in 75 minutes?','Register','Registration',2],
 ['Poster','75-Minute Master Class — date, time (ET/CT/PT)','Register','Registration (Campaign B ads start)',3],
 ['Reel','Same number, different expression (demo teaser)','Register','Registration',3],
 ['Carousel','The Foundation Course learning journey','Explore Foundation','Beginner pathway',3],
 ['Teacher video','How I approach personality analysis','Register','Trust',3],
 ['Reel','Confidence vs dominance (case 2)','Register','Personality interest',3],
 ['Poster','Who should attend — learners & practitioners','Register','Retargeting begins (Campaign C)',3],
 ['Carousel','Personality Archetypes course preview','Learn more','Advanced 01 interest',3],
 ['Reel + countdown','Different parenting expectations (case 4) · 5 days to go','Register','Registration',3],
 ['Carousel + countdown','Relationship Management course preview · 4 days to go','Register','Advanced 02 interest',3],
 ['Poster + countdown','Registration reminder · 3 days to go','Register','Reduce drop-off',4],
 ['Teacher video + countdown','Why relationship differences deserve a systematic approach · 2 days','Register','Trust & urgency (no false scarcity)',4],
 ['Poster + countdown','Tomorrow: THE HUMAN CODE — final registration reminder','Register','Final registrations',4],
 ['LIVE','Master class live announcement + 3-hour & 15-minute reminders','Join live','Attendance',4],
 ['Poster + Reel','Thank-you poster + master class highlights','Enroll in Combo · free Foundation for beginners','Combo conversion',4],
 ['Carousel','The complete NUMEROSUTRAS learning pathway / Advanced Combo','Enroll in Combo','Advanced conversion',4],
 ['Teacher video','FAQ & objection handling + course enrollment announcement','Enroll','Close enrollment',4]];
 const cal=document.getElementById('cal');
 const count=()=>{const n=C.filter((_,i)=>S.persist['cal-d'+(i+1)]).length;calCount.textContent=n+' of 30 days published';cal.querySelectorAll('.day').forEach((d,i)=>d.classList.toggle('pub',!!S.persist['cal-d'+(i+1)]))};
 C.forEach((c,i)=>{const d=document.createElement('div');d.className='day ph'+c[4];d.innerHTML=`<div class="dn">${i+1}</div><div class="df">${c[0]}</div>`;d.onclick=()=>{cal.querySelectorAll('.day').forEach(x=>x.classList.remove('on'));d.classList.add('on');
  calOut.innerHTML=`<div class="eyebrow">Day ${i+1} · ${['','Awareness','Interest','Consideration','Enrollment'][c[4]]}</div><h3 style="margin:.3em 0">${c[1]}</h3><table><tr><th>Format</th><td>${c[0]}</td></tr><tr><th>CTA</th><td>${c[2]}</td></tr><tr><th>Objective</th><td>${c[3]}</td></tr><tr><th>Stories</th><td>3–5 stories supporting this post</td></tr></table><label class="chk"><input type="checkbox" data-persist="cal-d${i+1}"><span>Published</span></label>`;bindPersist(calOut);calOut.querySelector('input').addEventListener('change',count)};cal.appendChild(d)});
 cal.firstChild.click();count();
}},
{t:'Publishing Frequency',min:4,html:`
<div class="tblwrap"><table><tr><th>Content</th><th>Frequency</th><th>Platform</th></tr>
<tr><td>Reels / Shorts</td><td>4 per week</td><td>Instagram, Facebook, YouTube</td></tr>
<tr><td>Educational carousel</td><td>2 per week</td><td>Instagram, Facebook</td></tr>
<tr><td>Promotional poster</td><td>3 per week</td><td>All social platforms</td></tr>
<tr><td>Stories</td><td>3–5 per day</td><td>Instagram, Facebook</td></tr>
<tr><td>Teacher video</td><td>1 per week</td><td>All platforms</td></tr>
<tr><td>Master class countdown</td><td>Daily in final 5 days</td><td>Instagram, Facebook</td></tr>
<tr><td>WhatsApp broadcast</td><td>2–3 per week</td><td>Opted-in prospects</td></tr>
<tr><td>Email</td><td>2 per week</td><td>Registered leads</td></tr></table></div>
<div class="callout ok"><b>Repurpose smartly:</b> one vertical video → Instagram Reels, Facebook Reels and YouTube Shorts. Adapt the opening caption, title, description and CTA for each. Never repost identical content without changing the hook.</div>
<div class="grid g4"><div class="kpi"><b>~40</b><span>feed assets / 30 days</span></div><div class="kpi"><b>~17</b><span>Reels/Shorts</span></div><div class="kpi"><b>~9</b><span>Carousels</span></div><div class="kpi"><b>90–150</b><span>Stories</span></div></div>
`},
{t:'Seven Content Pillars + Idea Generator',min:6,html:`
<div class="grid g3" id="pillars"></div>
<div class="card gold"><div class="eyebrow">Content idea generator</div><p id="idea" class="lead" style="margin:.5em 0">Press the button for a post idea.</p><button class="btn" id="ideaBtn">Generate idea</button></div>
`,init(){
 const P=[['Number Psychology',['What makes each number distinctive?','Different expressions of the same number','Strengths and challenges','Personality tendencies']],
 ['Positive vs Negative Dimensions',['Strength can become rigidity','Independence can become emotional distance','Confidence can become dominance','Sensitivity can become overreaction']],
 ['Relationship Dynamics',['Different expectations','Communication differences','Emotional expression','Recurring misunderstandings']],
 ['Professional Numerology',['Going beyond basic number meanings','Structured analysis','Practical case interpretation','A new dimension to consultations']],
 ['Foundation Learning',['Why study numerology?','Fundamental calculations','Basic interpretation','Foundation-to-advanced progression']],
 ['Teacher Authority',['Teaching philosophy','Research methodology','Why the two advanced courses were developed','Sample lessons']],
 ['Master Class Promotion',['What you will learn','Who should attend','Registration reminders','Final invitation and course offers']]];
 pillars.innerHTML=P.map((p,i)=>`<div class="card" style="margin:0"><div class="eyebrow">Pillar ${i+1}</div><h3 style="margin:.2em 0 .4em;font-size:19px">${p[0]}</h3><ul class="clean" style="font-size:13.5px;margin:0">${p[1].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
 const F=['15s Reel','30s Reel','Carousel (6 slides)','Feed poster','Story poll','Teacher video'];
 const H=['Do you understand your own personality?','Why do good intentions sometimes create conflicts?','Every strength has a challenging dimension.','Numbers are more than their basic meanings.','Why do two people see the same situation differently?','Understanding personality is the beginning of understanding relationships.','Can numerology help you explore human behavior?','From basic numerology to advanced interpretation.','Are you ready to go beyond basic number analysis?','Learn the numbers. Explore the Human Code.'];
 const r=a=>a[Math.floor(Math.random()*a.length)];
 ideaBtn.onclick=()=>{const p=r(P);idea.innerHTML=`<b>${r(F)}</b> · Pillar: <b>${p[0]}</b><br>Hook: "${r(H)}"<br>Angle: ${r(p[1])}`};
}},
{t:'Knowledge Check',quiz:[
{q:'Which phase runs Days 15–23?',o:['Awareness','Interest','Consideration (registration)','Enrollment'],a:2,e:'Phase 3 pushes master class registrations.'},
{q:'How often should Reels/Shorts be published?',o:['Once a month','4 per week','10 per day','Only during the final week'],a:1,e:'Minimum 4 per week.'},
{q:'When repurposing one video across platforms you should…',o:['Post it identically everywhere','Change the hook, caption, title and CTA per platform','Only use it on YouTube','Remove subtitles'],a:1,e:'Adapt each platform version.'}]}
]},
/* ---------------- MODULE 5 ---------------- */
{t:'Posters & Visual Identity',s:'Design system and poster studio',lessons:[
{t:'Visual Identity System',min:5,html:`
<p class="lead">Your posters should feel like <b>premium educational programmes</b>, not low-cost fortune-telling ads. Click a swatch to copy its hex code.</p>
<div class="grid g4">
<div class="swatch" data-hex="#0D0C0B" style="background:#0d0c0b">Deep black<br>#0D0C0B</div>
<div class="swatch" data-hex="#211E1B" style="background:#211e1b">Charcoal<br>#211E1B</div>
<div class="swatch" data-hex="#8A6A3F" style="background:#8a6a3f">Golden brown<br>#8A6A3F</div>
<div class="swatch" data-hex="#C9A45C" style="background:#c9a45c;color:#111">Antique gold<br>#C9A45C</div>
<div class="swatch" data-hex="#F4ECDD" style="background:#f4ecdd;color:#111">Ivory<br>#F4ECDD</div></div>
<div class="grid g2" style="margin-top:14px">
<div class="card"><div class="eyebrow">Typography</div><p style="font-family:var(--serif);font-size:28px;margin:.2em 0">Elegant serif headlines</p><p>Clean sans-serif for details, dates and CTAs.</p></div>
<div class="card"><div class="eyebrow">Motifs</div><p>Numbers, geometric forms, subtle numerical diagrams, modern human personality imagery.</p><div class="eyebrow" style="color:var(--bad);margin-top:10px">Avoid</div><p>Excessive zodiac symbols, generic temple imagery, crowded text, overused mystical backgrounds.</p></div></div>
`,init(){document.querySelectorAll('.swatch').forEach(s=>s.onclick=()=>copyText(s.dataset.hex))}},
{t:'Poster Series & Recurring Headlines',min:6,html:`
<div class="tblwrap"><table><tr><th>#</th><th>Poster</th><th>Headline</th><th>Objective</th></tr>
<tr><td>01</td><td>Curiosity</td><td>WHY DO PEOPLE THINK, FEEL AND REACT DIFFERENTLY?</td><td>Stop scrolling</td></tr>
<tr><td>02</td><td>Personality</td><td>EVERY PERSONALITY HAS TWO DIMENSIONS.</td><td>Create interest</td></tr>
<tr><td>03</td><td>Relationships</td><td>IS IT A LACK OF LOVE OR A DIFFERENCE IN PERSONALITY?</td><td>Emotional connection</td></tr>
<tr><td>04</td><td>Master Class</td><td>THE HUMAN CODE – 75-MINUTE MASTER CLASS</td><td>Registration</td></tr>
<tr><td>05</td><td>Advanced Combo</td><td>TWO ADVANCED COURSES. ONE DEEPER UNDERSTANDING.</td><td>Course sales</td></tr>
<tr><td>06</td><td>Instructor</td><td>LEARN THE METHOD. UNDERSTAND THE APPLICATION.</td><td>Build credibility</td></tr></table></div>
<h3>Ten recurring headlines</h3>
<ol style="font-family:var(--serif);font-size:19px;line-height:1.5">
<li>DO YOU UNDERSTAND YOUR OWN PERSONALITY?</li><li>WHY DO GOOD INTENTIONS SOMETIMES CREATE CONFLICTS?</li><li>EVERY STRENGTH HAS A CHALLENGING DIMENSION.</li><li>NUMBERS ARE MORE THAN THEIR BASIC MEANINGS.</li><li>WHY DO TWO PEOPLE SEE THE SAME SITUATION DIFFERENTLY?</li><li>UNDERSTANDING PERSONALITY IS THE BEGINNING OF UNDERSTANDING RELATIONSHIPS.</li><li>CAN NUMEROLOGY HELP YOU EXPLORE HUMAN BEHAVIOR?</li><li>FROM BASIC NUMEROLOGY TO ADVANCED INTERPRETATION.</li><li>ARE YOU READY TO GO BEYOND BASIC NUMBER ANALYSIS?</li><li>LEARN THE NUMBERS. EXPLORE THE HUMAN CODE.</li></ol>
`},
{t:'Poster Preview Studio',min:10,html:`
<p class="lead">Mock up any poster at the exact platform ratio, then hand the layout to your designer. Toggle the safe zone to keep text away from mobile interface edges.</p>
<div class="studio">
<div>
<label class="f">Format</label>
<select id="psSize"><option value="1080x1350">Instagram / Facebook / WhatsApp feed · 1080×1350</option><option value="1080x1080">Instagram square · 1080×1080</option><option value="1080x1920">Story / Reel · 1080×1920</option><option value="1280x720">YouTube thumbnail · 1280×720</option></select>
<label class="f">Preset</label>
<select id="psPreset"></select>
<label class="f">Top line</label><input id="psTop" value="NUMEROSUTRAS PRESENTS">
<label class="f">Headline</label><textarea id="psHead" rows="3"></textarea>
<label class="f">Supporting copy</label><textarea id="psSub" rows="2"></textarea>
<label class="f">CTA</label><input id="psCta">
<label class="f">Background number</label><input id="psNum" value="7" maxlength="2">
<label class="chk" style="margin-top:12px"><input type="checkbox" id="psSafe"><span>Show mobile safe zones</span></label>
</div>
<div class="posterStage"><div class="poster" id="poster">
<div class="geo"></div><div class="bgnum" id="pvNum"></div>
<div class="safe" id="safeT" style="top:0">UI safe zone</div><div class="safe" id="safeB" style="bottom:0">UI safe zone</div>
<div><div class="pt" id="pvTop"></div></div>
<div><div class="ph" id="pvHead"></div><div class="ps" id="pvSub"></div></div>
<div><div class="pc" id="pvCta"></div><div class="pw">NUMEROSUTRAS.COM</div></div>
</div></div></div>
`,init(){
 const PR=[['Curiosity','WHY DO PEOPLE THINK, FEEL AND REACT DIFFERENTLY?','Explore the Human Code — personality through the language of numbers.','FOLLOW THE SERIES'],
 ['Personality','EVERY PERSONALITY HAS TWO DIMENSIONS.','Discover the positive and challenging sides of every archetype.','LEARN MORE'],
 ['Relationships','IS IT A LACK OF LOVE OR A DIFFERENCE IN PERSONALITY?','Explore relationship dynamics through numerology.','JOIN THE MASTER CLASS'],
 ['Master Class','THE HUMAN CODE','75-Minute Master Class · [DATE] · [TIME] ET / CT / PT','REGISTER FREE'],
 ['Advanced Combo','TWO ADVANCED COURSES. ONE DEEPER UNDERSTANDING.','Personality Archetypes + Stressed Relationship Management · $499 USD','ENROLL NOW'],
 ['Instructor','LEARN THE METHOD. UNDERSTAND THE APPLICATION.','With Shweta Vijayvarrgiya · Numerologist · Author · Researcher','MEET YOUR TEACHER'],
 ['Archetypes course','DECODE THE NUMBERS. UNDERSTAND THE PERSONALITY.','Personality Archetypes · 10 days · 9 archetypes · 81 interaction matrix','EXPLORE THE COURSE'],
 ['Relationship course','KNOW WHAT TO ACCEPT, WHAT TO IGNORE, AND WHAT TO WORK UPON.','Numerology for Stressed Relationship Management · 10 days · 20 hours','EXPLORE THE COURSE'],
 ['Combo journey','UNDERSTAND THE PERSON. THEN THE RELATIONSHIP.','The Advanced Combo · 20 days · two capstones · $499 USD','ENROLL IN THE COMBO'],
 ['Free Foundation','FROM YOUR FIRST NUMBER TO YOUR FIRST READING.','Foundation Course on Numerology · 14 modules · FREE','START FREE']];
 psPreset.innerHTML=PR.map((p,i)=>`<option value="${i}">${String(i+1).padStart(2,'0')} · ${p[0]}</option>`).join('');
 const load=()=>{const p=PR[psPreset.value];psHead.value=p[1];psSub.value=p[2];psCta.value=p[3];draw()};
 const draw=()=>{const [w,h]=psSize.value.split('x').map(Number);const maxW=h>w?(h/w>1.5?250:320):(w>h?440:340);poster.style.width=maxW+'px';poster.style.height=(maxW*h/w)+'px';
  pvTop.textContent=psTop.value;pvHead.textContent=psHead.value;pvSub.textContent=psSub.value;pvCta.textContent=psCta.value;pvNum.textContent=psNum.value;
  const story=h/w>1.5;safeT.style.height=safeB.style.height=(story?13:5)+'%';poster.classList.toggle('showsafe',psSafe.checked);
  poster.querySelector('.ph').style.fontSize=(w>h?6.4:8.6)+'cqw'};
 psPreset.onchange=load;[psSize,psTop,psHead,psSub,psCta,psNum,psSafe].forEach(e=>e.oninput=e.onchange=draw);load();
}},
{t:'Design Specifications',min:4,html:`
<div class="tblwrap"><table><tr><th>Asset</th><th>Dimensions</th><th>Purpose</th></tr>
<tr><td>Instagram feed poster</td><td>1080 × 1350</td><td>Primary promotion</td></tr>
<tr><td>Instagram square</td><td>1080 × 1080</td><td>Flexible feed</td></tr>
<tr><td>Instagram story</td><td>1080 × 1920</td><td>CTA and countdown</td></tr>
<tr><td>Reel / Short</td><td>1080 × 1920</td><td>Video promotion</td></tr>
<tr><td>Facebook feed</td><td>1080 × 1350</td><td>Lead generation</td></tr>
<tr><td>YouTube thumbnail</td><td>1280 × 720</td><td>Master class promotion</td></tr>
<tr><td>WhatsApp poster</td><td>1080 × 1350</td><td>Direct sharing</td></tr></table></div>
<h3>Production checklist</h3>
${chk('m5-a1','Create a master template in each of the 4 ratios.')}
${chk('m5-a2','Keep text ~250 px from top/bottom on 1080×1920 stories.')}
${chk('m5-a3','Produce posters 01–06 in feed + story formats.')}
${chk('m5-a4','Test readability on a phone at arm\'s length.')}
`},
{t:'Knowledge Check',quiz:[
{q:'Which color palette defines the brand?',o:['Neon purple & pink','Deep black/charcoal, golden brown, antique gold, ivory','Saffron & green','Blue & white'],a:1,e:'Premium black-and-gold editorial look.'},
{q:'What size is the primary Instagram feed poster?',o:['1080 × 1080','1080 × 1350','1280 × 720','1920 × 1080'],a:1,e:'1080 × 1350 (4:5).'},
{q:'Which visual should be avoided?',o:['Elegant serif headlines','Subtle numerical diagrams','Excessive zodiac symbols & generic temple imagery','High contrast'],a:2,e:'They make the brand look like fortune-telling ads.'}]}
]}
);
