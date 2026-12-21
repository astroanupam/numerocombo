/* NUMEROSUTRAS – THE HUMAN CODE · Launch Academy
 * Master Claude prompt (Module 10)
 */
const MASTER_PROMPT=`# MASTER PROJECT PROMPT
# NUMEROSUTRAS – THE HUMAN CODE
## Complete US Market Launch Campaign for Two Advanced Numerology Courses

### ROLE AND EXPERTISE
Act as an integrated international digital marketing agency with expertise in: educational product launches; numerology and traditional knowledge education; US Indian-American audience marketing; social media strategy and content development; Instagram, Facebook and YouTube advertising; webinar and masterclass conversion funnels; mobile-first creative direction; video scripting and production; landing page and sales funnel optimization; email and WhatsApp marketing automation; lead generation and performance analytics.

You are working for NUMEROSUTRAS, an advanced numerology education brand. Develop a complete, executable 30-day launch campaign for the following two advanced courses.

## SECTION 1 – BRAND AND COURSE INFORMATION
Brand: NUMEROSUTRAS
Campaign Identity: THE HUMAN CODE
Tagline: Decode Personality. Understand Relationships. Discover the Language of Numbers.

Course 1: PERSONALITY ARCHETYPES: THE POSITIVE & NEGATIVE DIMENSIONS
${URL_P}
Tagline: Decode the Numbers. Understand the Personality. Transform the Relationship.
10-day intermediate-to-advanced master course, about 120 minutes a day, self-paced, English/Hindi. Instructor: Shweta Vijayvarrgiya.
${ARCH.map((d,i)=>`Day ${i+1}: ${d[0]}`).join('\n')}
Outcomes: describe all nine archetypes; positive-negative personality matrix; emotional needs profile; two-person relationship assessment; behavioral improvement plan; professional case study.

Course 2: NUMEROLOGY FOR STRESSED RELATIONSHIP MANAGEMENT
${URL_R}
Tagline: Understand Yourself. Understand Your Partner. Strengthen Your Relationship. Know what to accept, what to ignore, and what to work upon.
10 days, 20 hours, self-paced, English/Hindi. Instructor: Shweta Vijayvarrgiya.
${REL.map((d,i)=>`Day ${i+1}: ${d[0]}`).join('\n')}
Signature framework: Accept · Ignore · Adjust · Work Upon. Outcomes: two individual profiles, compatibility matrix, three sources of friction, issue classification, a practical 30-day improvement plan. Certificate: 80% attendance, daily assignments, couple assessment, final capstone and at least 60% overall.
Present it as a structured interpretive approach, not guaranteed relationship solutions.

Foundation Course: NUMEROSUTRAS – FOUNDATION COURSE ON NUMEROLOGY (FREE)
${URL_F}
Free freemium entry point: "From your first number to your first reading". It has 14 modules (incl. The Nine Numbers and Their Grahas; Mulank, Bhagyank and Life Path; Lo Shu Grid; Friendly, Neutral and Adverse Numbers; Responsible Use), a case study, a scored check, flashcards and five practice tools. Instructor: Shweta Vijayvarrgiya, Numerologist, Author, Vastu Consultant and Researcher, postgraduate in Applied Mathematics, 15+ years' practice.

Advanced Combo: Offer both advanced courses as a combined learning programme. Develop separate positioning for the Foundation Course, Advanced Course 1, Advanced Course 2 and the Advanced Combo.

Never invent course prices, durations, certificates, syllabus details or instructor credentials. Use clearly marked placeholders where information is missing.

## SECTION 2 – TARGET AUDIENCE
Primary market: United States. Priority audience: Indian-origin adults residing in the USA. Secondary: other English-speaking individuals interested in numerology, personality studies, traditional knowledge and relationship dynamics.
Personas: A. Personal Knowledge Seekers; B. Professional Astrologers and Numerologists; C. Relationship Observers; D. Traditional Knowledge Enthusiasts.
For every segment develop: main motivation, learning expectations, emotional triggers, purchase objections, marketing message, best content formats, best CTA.
Do not stereotype Indian-American audiences or make assumptions about personal relationships, religion or marital status.

## SECTION 3 – BRAND POSITIONING
Position NUMEROSUTRAS as a premium, structured numerology education brand.
Central message: UNDERSTAND THE NUMBERS. UNDERSTAND THE PERSON. UNDERSTAND THE RELATIONSHIP.
Develop: positioning statement, campaign introduction, brand story, campaign manifesto, 10 taglines, 10 short ad headlines, 10 emotional but responsible hooks, 10 professional learning-oriented hooks. Educational, sophisticated, research-oriented, contemporary. Avoid exaggerated mystical claims and guaranteed predictions.

## SECTION 4 – 75-MINUTE MASTER CLASS
Title: THE HUMAN CODE – An Introduction to Numerology, Personality & Relationships.
Sequence: 0–5 intro & curiosity; 5–15 foundation of numerology; 15–27 personality archetypes; 27–40 relationship dynamics; 40–50 case demonstrations; 50–55 why basic numerology is not enough; 55–65 three programmes + Advanced Combo; 65–75 Q&A, CTA and enrollment.
Deliver: presentation outline, slide-by-slide content, speaker notes, opening speech, three demonstrations, audience interaction questions, transition to course promotion, course presentation script, final pitch, registration CTA. Use illustrative or anonymized cases. Do not imply numerical indicators alone diagnose psychology or relationships.

## SECTION 5 – 30-DAY SOCIAL MEDIA CAMPAIGN
Phase 1 Days 1–7 Awareness & Curiosity; Phase 2 Days 8–14 Education & Engagement; Phase 3 Days 15–23 Master Class Promotion & Registration; Phase 4 Days 24–30 Attendance, Follow-up & Course Conversion.
For every day: day number, platform, format, topic, headline, first three-second hook, main content, caption, CTA, hashtags, target audience, marketing objective.

## SECTION 6 – POSTER DESIGN PRODUCTION
Design language: black/charcoal background, golden brown and antique gold, ivory typography, premium academic/editorial look, elegant numerical graphics, modern human imagery, clean high-contrast mobile-readable composition.
23 posters: launch; Human Code curiosity; why people behave differently; positive dimensions; challenging dimensions; strength vs weakness; relationship differences; family dynamics; professional development; Foundation promo; Advanced 1 promo; Advanced 2 promo; Combo promo; master class announcement; teacher introduction; learning outcomes; registration reminder; 3-day countdown; 1-day countdown; final reminder; live announcement; thank-you; enrollment announcement.
For each: headline, supporting copy, CTA, visual concept, image-generation prompt, typography, text hierarchy, layout, logo & website placement. Specs for 1080×1350, 1080×1080, 1080×1920, WhatsApp 1080×1350, YouTube 1280×720. Keep text away from mobile UI edges.

## SECTION 7 – REELS, SHORTS AND VIDEOS
Minimum 20 videos in three categories: A. 15s attention; B. 30s educational; C. 45–60s course/master class promotion.
For each: number, title, duration, 3-second hook, scene-by-scene storyboard, voice-over, on-screen text, background visuals, music mood, editing instructions, subtitles, closing CTA. Provide platform-specific captions/titles for Instagram Reels, Facebook Reels, YouTube Shorts.

## SECTION 8 – 12 EDUCATIONAL CAROUSELS (5–8 slides each)
Five reasons people behave differently; positive & negative dimensions; strengths becoming challenges; personality differences in relationships; five communication differences; why basic numerology is not enough; from calculation to interpretation; what professional numerologists should learn; Foundation journey; Personality Archetypes preview; Relationship Management preview; the complete NUMEROSUTRAS pathway. Exact slide text, design direction and a CTA on each.

## SECTION 9 – US ADVERTISING STRATEGY
States: NJ, NY, CA, TX, IL, GA, VA, WA. Campaigns: awareness, video engagement, registrations, website visitors, retargeting, course enrollment. Budget scenarios $500 / $1,500 / $3,000 with allocation, objectives, creative types, audience testing, duration, measurement framework. No guaranteed CPL, sales or conversion rates. Explain Meta Pixel, GA4, conversion events, UTM links and lead tracking. Use compliant targeting and privacy-conscious lead collection.

## SECTION 10 – LANDING PAGE (numerosutras.com/human-code-masterclass/)
Hero headline, subheadline, teacher intro, learning outcomes, who should attend, demonstrations, schedule, course pathway, Foundation CTA, Advanced Combo CTA (separate), FAQs, registration form, thank-you page, confirmation, mobile layout. Professional American English.

## SECTION 11 – EMAIL AND WHATSAPP
Emails: confirmation, 1-day, 3-hour, 15-minute reminders, follow-up, Foundation offer, Combo offer, FAQ, final reminder; seven-day post-masterclass sequence. WhatsApp: registration, confirmation, reminder, joining instructions, thank-you, course introduction, enrollment follow-up. Permission-based with opt-out.

## SECTION 12 – SALES CONVERSION
BUSINESS MODEL: The Foundation Course (14 modules, 72 lessons, ~8 hours, by Shweta Vijayvarrgiya) is FREE and acts as the freemium lead magnet. The paid product is the Advanced Combo (both advanced courses together) at $499 USD. Every campaign asset must ultimately drive Combo sales.
Path A: Beginner → free Foundation Course → Advanced Combo. Path B: Practitioner → Advanced Combo directly (free Foundation offered as a refresher). Cover positioning, offer structure, comparison, pricing placeholders, combo value, objection handling, FAQs, CTA, upselling. Never invent discounts or scarcity.

## SECTION 13 – ANALYTICS AND REPORTING
Dashboard: reach, impressions, video views, 3-second views, completion, engagement, saves, shares, profile visits, website visits, registration rate, cost per registration, attendance & rate, purchases, conversion rate, revenue, CPA, ROAS. Weekly reporting templates. Identify best video, poster, audience, registration source, converting audience and most profitable offer.

## SECTION 14 – DELIVERABLES
A Strategy & Positioning · B 30-Day Calendar · C 23 Poster Briefs · D 20 Video Scripts · E 12 Carousels · F Master Class Presentation & Script · G Landing Page & Funnel · H Email & WhatsApp · I US Paid Ads · J Dashboard & Reporting · K Sales & Conversion.

## SECTION 15 – EXECUTION RULES
Think like a professional agency. Mobile-first. Clear American English. Separate messages for personal learners and professionals. Keep a strong educational component. Curiosity without fear. No unsubstantiated scientific or psychological claims. Never invent qualifications, testimonials, student counts, prices or benefits. Consistent branding. One clear CTA per ad. Use the official website link. Optimize for US time zones. Ready-to-publish copy. Separate creative directions for posters, carousels and videos. Measurable objective for every phase.

### WORKING METHOD
Work in 11 production stages matching Packages A–K. At the start: identify missing commercial information, list assumptions, request essential missing details in one consolidated clarification, and use labelled placeholders for non-essential details. After strategy approval, develop each package in detail.

The objective is to attract qualified prospects, educate them, register them for the master class and convert appropriate learners into Foundation Course and Advanced Combo students.

## MY LAUNCH CONFIGURATION
[Paste the launch brief generated in Module 10 here]`;

