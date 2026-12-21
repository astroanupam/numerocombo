/* NUMEROSUTRAS – THE HUMAN CODE · Launch Academy
 * Course links, advanced-course syllabi and content helpers
 */
/* ================= URLS ================= */
const URL_F='https://numerosutras.com/numerosutras_course/';
const URL_P='https://numerosutras.com/personality-archetypes-the-positive-negative-dimensions/';
const URL_R='https://numerosutras.com/numerology-for-stressed-relationship-management/';

/* real advanced-course syllabi (from the course apps linked on numerosutras.com) */
const ARCH=[
 ['Foundations of Numerological Personality Archetypes','Five principles: every number is an archetype, every archetype has several expressions, personality is multidimensional, relationships involve two people, and awareness should lead to improvement.','Carousel: "5 principles of personality archetypes"'],
 ['Archetypes 1, 2 and 3: Leadership, Sensitivity and Expression','Detailed interpretation of the first three archetypes.','Reel series "Meet the archetypes" — Part 1'],
 ['Archetypes 4, 5 and 6: Stability, Freedom and Nurturing','Detailed interpretation of archetypes 4–6.','Reel series "Meet the archetypes" — Part 2'],
 ['Archetypes 7, 8 and 9: Introspection, Ambition and Humanitarianism','Detailed interpretation of archetypes 7–9.','Reel series "Meet the archetypes" — Part 3'],
 ['The Positive, Negative and Shadow Dimensions of Personality','How strengths turn into excessive behaviors. Building the positive-negative personality matrix.','Poster "Every strength has a challenging dimension" + Video 2'],
 ['Emotional Intelligence, Emotional Needs and Behavioural Triggers','Emotional needs profile and trigger mapping.','Reel "What does each number need to feel secure?"'],
 ['Communication Styles, Behavioural Patterns and Relationship Expectations','Communication tendencies and relationship expectations by archetype.','Carousel "Five communication differences"'],
 ['Relationship Compatibility and the 81 Archetype Interaction Matrix','Every pairing of 9 × 9 archetypes. Analysing the differences between two numerical personalities.','Hook: "There are 81 ways two personalities can meet."'],
 ['Relationship Management, Conflict Resolution and Personality Transformation','Constructive relationship-management strategies and a behavioral improvement plan.','Teacher video: "Awareness should lead to improvement"'],
 ['Professional Capstone: Complete Personality and Relationship Analysis','Individual and comparative personality reports, plus a professional case study.','Practitioner ad: "Present a professional case study"']];
const REL=[
 ['Foundations','Four principles: understand yourself, understand your partner, understand the relationship, manage the relationship.','Reel: "Understand Yourself. Understand Your Partner. Strengthen Your Relationship."'],
 ['Numbers 1, 2 and 3','How numbers 1–3 behave in relationships.','Story quiz: "Which number needs the most space?"'],
 ['Numbers 4, 5 and 6','How numbers 4–6 behave in relationships.','Carousel: "Structure vs freedom"'],
 ['Numbers 7, 8 and 9','How numbers 7–9 behave in relationships.','Reel: "Why does one partner withdraw?"'],
 ['Compatibility and stress identification','A compatibility result alone does not explain repeated stress. Students find the real source of friction, and learn that difference is not the same as incompatibility.','Poster "Is it a lack of love or a difference in personality?"'],
 ['Emotional needs and root causes','Mapping both people\'s emotional expectations, and finding the root causes behind possessiveness, distance and over-sensitivity.','Reel: "Possessiveness is often insecurity"'],
 ['Communication and conflict','Behavior and communication differences behind frequent arguments and repeated misunderstandings.','Video 3: Relationship differences'],
 ['Accept · Ignore · Adjust · Work Upon','The signature framework: sorting every issue into what to accept, what to consciously ignore, what to adjust and what truly needs to change.','HERO hook for the whole campaign + Master Class Demo 2'],
 ['Relationship repair and improvement','A practical 30-day improvement plan.','Carousel: "A 30-day relationship improvement plan"'],
 ['Professional capstone','A professional consultation method and couple assessment.','Practitioner ad: "Add relationship consultation to your practice"']];
const REL_PROBLEMS=[['Frequent arguments','Behaviour and communication differences'],['Emotional distance','Emotional needs and expression'],['Possessiveness','Insecurity, boundaries and expectations'],['Lack of attention','Appreciation and emotional requirements'],['Excessive criticism','Communication and behaviour tendencies'],['Dominance','Authority and decision-making'],['Lack of commitment','Expectations and responsibility'],['Over-sensitivity','Emotional responses and triggers'],['Lack of personal space','Independence and boundaries'],['Repeated misunderstandings','Differences in interpretation']];

/* helpers for content */
const copy=(title,text)=>`<div class="copyblock"><button class="btn sm ghost copy-btn">Copy</button>${title?`<div class="ttl">${title}</div>`:''}<pre>${text.trim()}</pre></div>`;
const chk=(key,label)=>`<label class="chk"><input type="checkbox" data-persist="${key}"><span>${label}</span></label>`;

