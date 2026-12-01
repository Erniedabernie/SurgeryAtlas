P.push({
id:'colonoscopy-polypectomy', team:'CRS', name:'Colonoscopy and polypectomy', aka:'colonoscopy polypectomy polyp cold snare hot snare emr endoscopic mucosal resection adenoma serrated pedunculated tattoo bowel preparation boston caecal intubation adenoma detection rate withdrawal time surveillance lower gi endoscopy perforation post-polypectomy bleeding',
system:'Endoscopy', list:'elective', approach:'Endoscopic',
aim:'Reach the caecum, see all of the mucosa on the way out, and remove each polyp completely with the safest technique for its size and type.',
status:'Draft 0.1 · 01/12/2026 · sourced, not yet tested by you in the endoscopy room',
houseTitle:'Practice and evidence', houseLead:'No senior template yet: the middle column is common practice for you to correct to your unit’s.', houseHead:['Step','Common practice','Guideline'],

steps:[
{t:'Before you start', how:'Check the indication, bowel preparation, consent, allergies and antithrombotics. Polypectomy counts as a high-risk procedure for antithrombotic planning. Agree the sedation plan; monitoring on.', why:'Stopping the wrong drug risks a stroke or stent thrombosis; continuing the wrong one risks delayed bleeding.'},
{t:'Position and examine', how:'Left lateral, knees flexed. Inspect the perianal skin and do a digital rectal examination.', why:'Finds low rectal lesions the scope can pass, and lubricates the canal.'},
{t:'Insert', how:'Minimal insufflation (CO2 if available). Steer with torque and tip; withdraw to straighten the sigmoid; use position change or abdominal pressure for loops.', why:'Loops cause pain and perforation: pushing against a fixed loop transmits force to the bowel wall.', tip:'If the tip moves backwards as you push, you are forming a loop. Pull back until the tip moves one-to-one with your hand.'},
{t:'Confirm the caecum', how:'Identify the appendiceal orifice, IC valve and triradiate fold, and photograph them. Intubate the terminal ileum if indicated.', why:'Caecal intubation needs photographic proof; light in the right iliac fossa is not proof.'},
{t:'Withdraw and inspect', how:'At least 6 minutes on withdrawal in a negative procedure: flatten folds, wash and suction, change position. Score the preparation on the Boston scale.', why:'Withdrawal time and adenoma detection go together. A poorly prepared colon is not a normal colonoscopy.'},
{t:'Assess each polyp', how:'Size against the open snare or forceps, Paris shape, surface pattern. Look for signs of deep invasion: depression, non-lifting, disrupted pit or vessel pattern.', why:'A lesion that may be invasive should not be snared piecemeal: biopsy, tattoo and refer for en bloc resection or surgery.'},
{t:'Resect by size and type', how:'Up to 9 mm: cold snare with a 1–2 mm margin. Non-pedunculated adenoma 10–19 mm: hot snare, with a submucosal lift. Serrated lesion without dysplasia: cold snare or cold EMR at any size. 20 mm or more: EMR by a trained endoscopist. Pedunculated: hot snare, with a loop, clips or adrenaline first if the head is 20 mm or more or the stalk 10 mm or more.', why:'ESGE 2024. Cold biopsy forceps leave too much behind and are not recommended.'},
{t:'Check the defect and retrieve', how:'Look at the defect for residual polyp and for the target sign of muscle injury. Clip a deep injury. After EMR of a lesion of 20 mm or more in the right colon, close the defect with clips. Retrieve the polyp for histology.', why:'A target sign means the muscularis propria is cut: close it now or it perforates later. Clip closure after right-sided EMR reduces delayed bleeding.'},
{t:'Tattoo when needed', how:'For lesions that may need surgery or relocation: a saline bleb first, then ink (common practice: [[2–3 cm distal, in 2–3 quadrants]]). Record where the tattoo is in relation to the lesion.', why:'A flat lesion cannot be felt laparoscopically. Ink placed carelessly stains the field and misleads the surgeon.'},
{t:'Retroflex and finish', how:'Retroflex in the rectum. Decompress the colon on the way out. Report extent, preparation, withdrawal time, findings, therapy and the surveillance plan.', why:'Retroflexion shows the anorectal junction; decompression reduces pain after the procedure.'}
],
house:[
['Caecal intubation','Photograph the landmarks','BSG 2016: at least 90% unadjusted (aspirational 95%), with photographic proof.'],
['Adenoma detection rate','Know your own','BSG 2016: at least 15% (aspirational 20%). ESGE uses 25%.'],
['Withdrawal time','At least 6 minutes','BSG 2016: mean at least 6 minutes in negative procedures (aspirational 10).'],
['Rectal retroversion','Routine','BSG 2016: at least 90%.'],
['Polyps up to 9 mm','Cold snare','ESGE 2024: cold snare with a 1–2 mm margin (strong, high quality). Not cold biopsy forceps.'],
['Non-pedunculated adenoma 10–19 mm','Hot snare','ESGE 2024 (strong, high quality). ESGE 2017: consider a submucosal injection first.'],
['Serrated lesion without dysplasia','Cold snare or cold EMR','ESGE 2024, any size (strong, moderate quality).'],
['20 mm or more, non-pedunculated','EMR; snare-tip soft coagulation of the margins','ESGE 2024; clip closure of the defect in the right colon (strong, high quality).'],
['Pedunculated, head 20 mm or stalk 10 mm or more','Loop or clips, with or without adrenaline, before hot snare','ESGE 2017 (strong, moderate quality).'],
['Antiplatelets','Continue aspirin; stop P2Y12 inhibitors 7 days before','BSG–ESGE 2021: polypectomy is high-risk. If thrombotic risk is high, for example a recent coronary stent, discuss with the cardiologist.'],
['Anticoagulants','[[Per BSG–ESGE 2021 table]]','BSG–ESGE 2021: warfarin stopped 5 days before, bridged if thrombotic risk is high; DOAC timing depends on the drug and renal function.'],
['Surveillance','Per BSG 2020','High risk (two or more premalignant polyps including one advanced, or five or more): one colonoscopy at 3 years. After cancer resection: at 1 year, then 3 years later.']
],

anatomy:{
points:[
'Rectum: three valves of Houston. Retroflex to see the anorectal junction.',
'Sigmoid: mobile on its mesentery, where most loops form. Diverticular disease narrows and fixes it.',
'Descending colon: retroperitoneal and straight. The splenic flexure is high and acute.',
'Transverse colon: triangular lumen; mobile, and can sag into the pelvis.',
'Hepatic flexure: the blue shadow of the liver through the wall.',
'Caecum: the triradiate fold where the taeniae meet, the appendiceal orifice and the IC valve on its fold. It has the thinnest wall in the colon.'
],
table:{title:'Technique by size and type (ESGE 2024)', head:['Lesion','Technique','Note'], rows:[
['Up to 5 mm','Cold snare','1–2 mm margin; not cold forceps'],
['6–9 mm','Cold snare','1–2 mm margin'],
['10–19 mm, non-pedunculated adenoma','Hot snare','Consider a submucosal lift'],
['Serrated, no dysplasia, any size','Cold snare or cold EMR','Piecemeal acceptable'],
['20 mm or more, non-pedunculated','Hot EMR','Treat margins; clip the defect in the right colon'],
['Suspected superficial invasion','En bloc: EMR, ESD or surgery','Do not piecemeal; biopsy, tattoo, refer']
]},
danger:[
'Caecum and right colon: thin wall; deep thermal injury perforates.',
'Sigmoid with diverticular disease: narrow, fixed, easy to perforate with force.',
'Spleen: traction at the splenic flexure can tear its capsule; rare, but presents with pain and falling haemoglobin.',
'Right colon after large EMR: delayed bleeding.'
]
},

pitfalls:[
{t:'Perforation', a:'Do not push against resistance; look for the target sign after every hot resection.', r:'Seen at the time: close with clips, switch to CO2, antibiotics, surgical review. Pain, distension or free air afterwards: CT and surgical review. Call.'},
{t:'Immediate bleeding', a:'Prophylaxis for large pedunculated polyps.', r:'Snare-tip soft coagulation, clips or adrenaline injection. For a bleeding stalk, re-grasp it with the snare and hold.'},
{t:'Delayed bleeding', a:'Clip closure after right-sided EMR; a clear antithrombotic plan.', r:'Most stop. Resuscitate; repeat colonoscopy and clip if bleeding continues.'},
{t:'Post-polypectomy syndrome', a:'Submucosal lift before hot snare of flat or sessile lesions.', r:'Pain, fever and localised tenderness without free air: CT to exclude perforation, antibiotics, bowel rest.'},
{t:'Looping and pain', a:'Withdraw to straighten; position change; abdominal pressure.', r:'Stop rather than push through pain. CT colonography or a more experienced colonoscopist.'},
{t:'Incomplete resection', a:'A 1–2 mm margin of normal mucosa; inspect the defect.', r:'Snare the remnant now; mark the site; early check endoscopy.'},
{t:'Poor preparation', a:'Split-dose preparation and diet advice.', r:'Report it honestly and repeat; do not call it normal.'}
],
call:['Perforation','Bleeding you cannot control','A lesion that may be invasive','Failed caecal intubation with a significant indication','A distressed patient under sedation'],

setup:{
theatre:['Endoscopy room; patient left lateral on a trolley','Oxygen, suction, continuous saturation and blood pressure monitoring','Endoscopist behind the patient, screen across the trolley; assistant alongside for the snare and clips','CO2 insufflation if available'],
kit:['Colonoscope','Cold and hot snares','Injection needle; saline with a dye; dilute adrenaline','Clips and detachable loops','Polyp trap and specimen pots','Tattoo ink','Diathermy unit with endoscopic settings'],
standby:['Reversal agents: naloxone and flumazenil','Extra clips for defect closure']
},

consent:{
note:`Consent for colonoscopy [[and polypectomy]] under [[sedation]]
Indication explained: [[change in bowel habit / positive FIT / polyp surveillance]]
Nature of procedure explained: flexible camera passed through the back passage to examine the large bowel; biopsies and removal of polyps if found; tattoo if needed
Alternatives discussed: [[CT colonography: no biopsy or polyp removal]]
Benefits: diagnosis; removing polyps lowers bowel cancer risk
Risks: discomfort and bloating; bleeding, especially after polyp removal, which may be delayed; perforation, which may need an operation; reaction to sedation; missed lesions; incomplete examination
Risks as charted in consent form acknowledged
Patient showed good understanding, questions answered
Consent signed`,
figures:[
['Perforation, all colonoscopies','0.5 per 1,000','Meta-analysis of 21 population-based studies'],
['Perforation with polypectomy','0.8 per 1,000','Same'],
['Bleeding after polypectomy','9.8 per 1,000','Same'],
['Death','2.9 per 100,000','Same']
],
versus:'Complications were lower for screening and surveillance than for diagnostic colonoscopy. Against CT colonography: it cannot take biopsies or remove polyps, so a positive scan leads to colonoscopy anyway.'
},

notes:{
findings:`[[Bowel preparation: Boston 3-3-3]]
[[Caecum reached at __ min, confirmed by appendiceal orifice and IC valve (photographed)]]
[[TI intubated, normal]]
[[8 mm 0-Is polyp at 30 cm, sigmoid colon]]
[[Scattered sigmoid diverticula]]
[[No other lesion]]`,
procedure:`{{Identity, consent and antithrombotic status checked}}
[[Midazolam 2 mg IV, pethidine 25 mg IV]], monitored throughout
Left lateral position, DRE normal
Scope inserted to caecum, [[CO2 insufflation]]
Withdrawal time [[__ min]]
[[Polyp removed by cold snare with 1–2 mm margin, en bloc]]
{{Defect inspected: no residual polyp, no target sign}}
[[Polyp retrieved for histology]]
Retroflexion in rectum: [[normal]]
Colon decompressed on withdrawal
{{Patient stable throughout}}`,
decisions:[
['Hot snare with lift','[[15 mm]] 0-Is adenoma at [[hepatic flexure]], submucosal lift with [[saline and dye]], resected by hot snare en bloc, {{defect inspected, no target sign}}'],
['Pedunculated polyp','[[25 mm]] head, [[12 mm]] stalk at [[sigmoid]], [[detachable loop]] placed at base of stalk, resected by hot snare above the loop'],
['Tattoo','Lesion tattooed: saline bleb then ink, [[3 cm distal]], [[3 quadrants]]'],
['Biopsy only','[[25 mm]] lesion with features of deep invasion ([[depressed area, non-lifting]]); biopsies taken, tattooed, for MDT']
],
deviations:[
['Perforation',`[[Target sign / 5 mm perforation]] at [[sigmoid]] after [[hot snare]]
Closed with [[3]] clips, CO2 insufflation
IV antibiotics, surgical team informed, [[CT abdomen]]`],
['Bleeding',`Immediate bleeding after polypectomy
Controlled with [[clips / adrenaline injection / snare-tip coagulation]]`],
['Incomplete',`Caecum not reached due to [[looping / poor preparation / patient discomfort]]
Reached [[splenic flexure]]
[[CT colonography]] arranged`]
],
postop:`Obs [[Q30min x2 then Q1H]] until recovered from sedation
Resume diet when awake
[[Restart antithrombotics: __]]
Inform if abdominal pain, distension, fever or PR bleeding`,
discharge:`Home with escort after recovery from sedation; no driving for 24 h
Trace histology; surveillance per BSG 2020
To return if severe abdominal pain, fever or heavy PR bleeding`
},

viva:[
['How do you remove a 15 mm sessile adenoma in the transverse colon?','Hot snare (ESGE 2024: strong, high quality), after a submucosal lift because the colon wall is thin. Check the defect for residual polyp and the target sign.'],
['A pedunculated polyp with a 12 mm stalk?','Hot snare, after prophylaxis: a detachable loop or clips on the stalk, with or without adrenaline (ESGE 2017), because a thick stalk carries a feeding artery.'],
['Patient on clopidogrel for a stent; polypectomy planned?','Polypectomy is high-risk (BSG–ESGE 2021). Continue aspirin. Stop clopidogrel 7 days before if thrombotic risk is low; if high, such as a recent coronary stent, discuss with the cardiologist before stopping it. Diagnostic colonoscopy with biopsy is low-risk and needs no change.'],
['What are the UK colonoscopy standards?','BSG 2016: caecal intubation at least 90% (95% aspirational), adenoma detection at least 15% (20%), mean withdrawal at least 6 minutes in negative procedures (10), rectal retroversion at least 90%, adequate preparation at least 90%.'],
['Surveillance after polypectomy?','BSG 2020: one colonoscopy at 3 years for high-risk findings, which means two or more premalignant polyps including at least one advanced, or five or more premalignant polyps. After cancer resection: colonoscopy at 1 year, then 3 years later.'],
['A malignant polyp has been removed. Is that enough?','MDT decision on the pathology. Pedunculated: Haggitt level. Sessile: Kikuchi depth (sm1–sm3). Favourable: removed en bloc with a clear margin, well or moderately differentiated, no lymphovascular invasion, little budding, shallow invasion. Otherwise, consider surgery.'],
['You see a perforation during colonoscopy. What now?','Stop insufflating air; switch to CO2. Small defect: close with clips. Antibiotics, surgical review, CT. Operate for a large or unclosable defect, peritonitis, or deterioration.']
],

sources:{
steps:[
'<a href="https://doi.org/10.1055/a-2304-3219">Ferlitsch M et al. Colorectal polypectomy and EMR: ESGE Guideline, update 2024. Endoscopy 2024;56:516–545</a>.',
'<a href="https://doi.org/10.1055/s-0043-102569">Ferlitsch M et al. Colorectal polypectomy and EMR: ESGE Clinical Guideline. Endoscopy 2017;49:270–297</a>: pedunculated prophylaxis; submucosal lift for 10–19 mm.',
'<a href="https://doi.org/10.1136/gutjnl-2016-312044">Rees CJ et al. UK key performance indicators and quality assurance standards for colonoscopy. Gut 2016;65:1923–1929</a>.',
'Tattoo placement is common practice; no single trial behind the distance.',
'Tips marked with a lamp are craft points. Treat them as unverified until you have tried them.'],
anatomy:['ESGE 2024, as above, for the table. Colonic landmarks: standard texts.'],
pitfalls:['ESGE 2024, as above.','<a href="https://doi.org/10.1038/ajg.2016.234">Reumkens A et al. Post-colonoscopy complications: systematic review and meta-analysis of population-based studies. Am J Gastroenterol 2016;111:1092–1101</a>.'],
setup:['Common practice; units vary.'],
consent:['<a href="https://doi.org/10.1038/ajg.2016.234">Reumkens A et al. Am J Gastroenterol 2016</a>: 21 studies.'],
notes:['Report wording is common practice for you to correct: no senior template yet.'],
viva:[
'<a href="https://doi.org/10.1136/gutjnl-2021-325184">Veitch AM et al. BSG–ESGE guideline on antiplatelets and anticoagulants in endoscopy. Gut 2021;70:1611–1628</a>.',
'<a href="https://doi.org/10.1136/gutjnl-2019-319858">Rutter MD et al. BSG/ACPGBI/PHE post-polypectomy and post-colorectal cancer resection surveillance guidelines. Gut 2020;69:201–223</a>.',
'BSG 2016 and ESGE 2017 and 2024, as above.',
'Malignant polyp features (Haggitt, Kikuchi): standard pathology teaching; the MDT decides.']
},

dg:{
setup:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Endoscopy room layout for colonoscopy">
<rect x="116" y="58" width="108" height="214" rx="8" fill="none" stroke="var(--muted-text)" stroke-width="1.5"/>
<g fill="none" stroke="var(--muted-text)" stroke-width="1.5"><circle cx="170" cy="84" r="14"/><path d="M146 104Q140 170 150 236Q170 252 190 236Q200 170 194 104Q170 94 146 104Z"/></g>
<circle cx="190" cy="212" r="4" fill="var(--accent-text)"/>
<g fill="var(--surface-high)" stroke="var(--border)" stroke-width="1"><rect x="12" y="140" width="84" height="30" rx="4"/><rect x="244" y="182" width="84" height="30" rx="4"/><rect x="244" y="240" width="84" height="30" rx="4"/><rect x="128" y="14" width="84" height="30" rx="4"/></g>
<text class="b" x="54" y="159" text-anchor="middle">Screen</text><text class="b" x="286" y="201" text-anchor="middle">Endoscopist</text><text class="b" x="286" y="259" text-anchor="middle">Assistant</text><text class="b" x="170" y="33" text-anchor="middle">Nurse</text>
<path d="M194 212L242 198" fill="none" stroke="var(--muted-text)" stroke-width="1"/>
<text x="244" y="132">Patient left</text><text x="244" y="146">lateral, back</text><text x="244" y="160">to the endoscopist</text>
</svg><figcaption>Left lateral, back towards the endoscopist, with the screen across the trolley. A nurse watches the airway and monitoring at the head; an assistant works the snare and clips. Common practice; units vary.</figcaption></figure>`,
anat:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Colon from rectum to caecum with endoscopic landmarks">
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M170 294V258Q170 236 200 234Q252 232 256 206Q258 186 290 170V62Q290 40 268 40H74Q50 40 50 64V222Q50 250 74 250Q92 250 92 232" stroke="var(--muted-text)" stroke-width="26"/>
<path d="M170 294V258Q170 236 200 234Q252 232 256 206Q258 186 290 170V62Q290 40 268 40H74Q50 40 50 64V222Q50 250 74 250Q92 250 92 232" stroke="var(--surface)" stroke-width="22"/>
<path d="M94 226Q120 214 148 222" stroke="var(--muted-text)" stroke-width="12"/>
<path d="M94 226Q120 214 148 222" stroke="var(--surface)" stroke-width="8"/>
</g>
<circle cx="66" cy="240" r="4" fill="var(--accent-text)"/>
<text class="b" x="170" y="22" text-anchor="middle">Transverse: triangular folds; can sag</text>
<text class="b" x="78" y="76">Hepatic flexure:</text><text x="78" y="90">liver shadow</text>
<text class="b" x="272" y="76" text-anchor="end">Splenic flexure:</text><text x="272" y="90" text-anchor="end">high and acute</text>
<text class="b" x="272" y="136" text-anchor="end">Descending:</text><text x="272" y="150" text-anchor="end">fixed, straight</text>
<text class="b" x="78" y="136">Ascending</text>
<text class="b" x="120" y="186">Sigmoid: loops form;</text><text x="120" y="200">diverticula fix it</text>
<text class="b" x="8" y="282">Caecum: landmarks;</text><text x="8" y="296">thinnest wall</text>
<text class="b" x="188" y="282">Rectum: valves;</text><text x="188" y="296">retroflex</text>
</svg><figcaption>Anterior view; the patient’s right is on your left. Loops form in the mobile sigmoid and transverse colon. Confirm the caecum by its landmarks (appendiceal orifice, IC valve, triradiate fold) and photograph them; its wall is the thinnest, so take care with thermal therapy there.</figcaption></figure>`}
});
