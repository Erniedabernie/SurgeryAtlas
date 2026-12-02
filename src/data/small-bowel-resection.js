P.push({
id:'small-bowel-resection', team:'GEN', name:'Small bowel resection and anastomosis', aka:'small bowel resection enterectomy jejunum ileum anastomosis hand-sewn stapled gist neuroendocrine carcinoid crohn stricture strictureplasty mesenteric ischaemia strangulated non-viable short bowel meckel trauma',
system:'Colorectal and small bowel', list:'both', approach:'Open, or laparoscopic-assisted',
aim:'Remove the diseased segment with the right margin for its pathology, join healthy, well-perfused ends without tension, and leave the patient enough bowel.',
status:'Draft 0.1 · 01/12/2026 · sourced, not yet tested by you in theatre',
houseTitle:'Practice and evidence', houseLead:'No senior template for this yet. The open right hemicolectomy template includes a small bowel resection, but the photo ends before that part. The middle column is common practice: correct it to your consultant’s.', houseHead:['Step','Common practice','Guideline and trials'],

steps:[
{t:'Checks and set-up', how:'WHO checklist. Rapid-sequence induction and a nasogastric tube if obstructed. Antibiotics within 60 minutes. Urinary catheter. Supine, arms out.', why:'An obstructed patient aspirates at induction. An empty stomach also makes the bowel easier to handle.'},
{t:'Access', how:'Midline laparotomy; or, for a planned laparoscopic-assisted resection, exteriorise the segment through an extended umbilical port.', why:'You must be able to see every loop. An incision too small to run the bowel is false economy.'},
{t:'Run the whole bowel', how:'From the DJ flexure to the IC valve, both sides of every loop, passing it hand to hand. Note every lesion, stricture and doubtful segment before resecting anything.', why:'Small bowel neuroendocrine tumours are often multifocal, Crohn’s disease skips, and a second strangulated loop is easy to miss.', tip:'Find the DJ flexure by lifting the transverse colon and following its mesentery down to the root, just left of the spine.'},
{t:'Decide what goes', how:'Margin by pathology: dead bowel back to bleeding, healthy bowel; Crohn’s 2 cm from macroscopic disease; GIST complete with an intact capsule; adenocarcinoma or neuroendocrine tumour with a wedge of mesentery and its nodes.', why:'Each pathology has its own margin. Bowel taken beyond that is length the patient cannot get back.'},
{t:'Divide the mesentery', how:'Score the peritoneum on both sides in a V; widen the wedge towards the root for cancer. Divide the vessels in small bites between clamps and tie (common practice: 2-0 Vicryl), or seal with an energy device. Keep the arcade to each retained end.', why:'Mass ligation of thick mesentery slips and bleeds into a haematoma that can track to the root.', tip:'Hold the mesentery up to the light to see the arcades before you cut.'},
{t:'Divide the bowel', how:'Soft clamps on the retained side, crushing clamps on the specimen side, or a linear cutter. Cut slightly obliquely so the specimen takes more antimesenteric border.', why:'The antimesenteric border is furthest from the vasa recta; an oblique cut keeps its blood supply and widens the lumen.'},
{t:'Check the ends', how:'Pulsatile bleeding from the mesenteric edge, pink mucosa, no more than about 1 cm of bowel cleared of mesentery at each end.', why:'An end that does not bleed will not heal. Re-resect rather than hope.'},
{t:'Anastomose', how:'Hand-sewn end-to-end, single layer interrupted seromuscular (common practice: 3-0 PDS); or stapled side-to-side with a linear cutter and the common enterotomy closed by stapler or suture.', why:'Both are accepted electively. In trauma and oedematous bowel many surgeons hand-sew: one multicentre trauma series found more leaks after stapling.', tip:'For a size mismatch, a Cheatle cut along the antimesenteric border of the narrow end evens the lumens.'},
{t:'Close the mesenteric defect', how:'Continuous absorbable suture through the peritoneal edges only.', why:'Prevents an internal hernia. A deep bite catches the vessels feeding the anastomosis.'},
{t:'Measure what is left', how:'Measure the remaining small bowel along the antimesenteric border without stretching. Record the length and whether the IC valve and colon remain.', why:'Remaining length and anatomy predict short bowel and the need for parenteral support. The operation note is the only record.'},
{t:'Wash and close', how:'Warm saline washout. Mass closure with small bites. Skin staples and dressing.', why:'See the closure principle: small bites lower incisional hernia.'}
],
house:[
['Anastomosis, elective','Hand-sewn or stapled, surgeon’s choice','No consistent difference for small bowel to small bowel. Ileocolic: no difference in a 2026 meta-analysis of 13 RCTs.'],
['Anastomosis, trauma or oedematous bowel','Hand-sewn','Multicentre trauma series: more leaks and abscesses after stapled anastomoses. Observational, not randomised.'],
['Crohn’s disease margin','2 cm from macroscopic disease','Fazio RCT: 2 cm against 12 cm margins, reoperation for recurrence 25% against 18%, not significant. Microscopic disease at the margin did not increase recurrence.'],
['GIST','Segmental resection, capsule intact, no lymphadenectomy','ESMO 2022: complete excision without rupture; lymph node metastases are rare.'],
['Neuroendocrine tumour','Segmental resection with mesenteric nodes; palpate all small bowel','Surgical review (2023): look for multifocal tumours, clear mesenteric nodal masses with a mesentery-sparing technique, and accept an R1 margin rather than create a short bowel. ENETS 2024 guidance.'],
['Doubtful viability','Relook at 24–48 hours','WSES 2022 acute mesenteric ischaemia: second look when viability is in doubt.'],
['Remaining length','Measure and record','BSG 2006: with a jejunostomy, under 100 cm of jejunum usually needs parenteral saline and under 75 cm parenteral nutrition too; with colon in continuity, under 50 cm may need parenteral nutrition.'],
['Mesenteric defect','Closed','No trial for small bowel; common practice to prevent internal hernia.']
],

anatomy:{
points:[
'DJ flexure: left of L2, held by the suspensory ligament of Treitz. The inferior mesenteric vein runs just lateral to it.',
'Root of the mesentery: runs from the DJ flexure to the right sacroiliac joint, crossing D3, aorta, IVC, right ureter and right gonadal vessels. The SMA and SMV run in it.',
'Vasa recta: end arteries from the last arcade to the bowel. They do not join on the bowel wall, so the antimesenteric border is the least perfused.',
'Jejunum and ileum differ in calibre, arcades, fat and mucosa (table).',
'Meckel’s diverticulum: on the antimesenteric border of the ileum, usually within about 60 cm of the IC valve.',
'Small bowel length varies widely between people. Measure what remains rather than estimate it.'
],
table:{title:'Jejunum or ileum', head:['Feature','Jejunum','Ileum'], rows:[
['Calibre and wall','Wider, thicker','Narrower, thinner'],
['Arcades','1–2, long vasa recta','3–5, short vasa recta'],
['Mesenteric fat','Less; clear windows','More; reaches the bowel wall'],
['Mucosa','Prominent circular folds','Flatter; Peyer’s patches'],
['Position','Upper left','Lower right and pelvis']
]},
danger:[
'SMA and SMV at the root: never clamp deep in the root to control bleeding.',
'Duodenum and inferior mesenteric vein at the DJ flexure.',
'Right ureter and gonadal vessels under the root of the mesentery.',
'The arcade to each retained end: divided too far, the anastomosis is ischaemic.'
]
},

pitfalls:[
{t:'Missed second lesion', a:'Run the whole bowel before resecting.', r:'Found after the anastomosis: resect it too if the patient allows, and record it.'},
{t:'Ischaemic end', a:'Keep the arcade to each end; clear no more than about 1 cm of mesentery.', r:'Dusky or not bleeding: re-resect back to bleeding bowel.'},
{t:'Mesenteric haematoma', a:'Divide vessels in small bites between clamps.', r:'Open the peritoneum over it, find and tie the vessel. Near the root: pressure and call; do not clamp blindly.'},
{t:'Size mismatch', a:'Expect it after obstruction.', r:'Cheatle cut on the narrow limb, or a side-to-side anastomosis.'},
{t:'Twisted anastomosis', a:'Line up the cut edges of the mesentery before the first stitch.', r:'Take it down and redo it.'},
{t:'Not enough bowel left', a:'Measure; resect only what is dead; leave doubtful bowel for a relook.', r:'Stoma and relook rather than resect more now; involve the intestinal failure team early. Call.'},
{t:'Anastomotic leak', a:'Healthy, tension-free, well-perfused ends; no anastomosis in a shocked, acidotic patient.', r:'Day 3–7 sepsis or peritonitis: CT. Laparotomy; resect and bring out stomas if contaminated or unstable.'}
],
call:['Unstable or acidotic patient','Long segment of doubtful viability','Less than about 200 cm of small bowel would remain','Bleeding or injury near the mesenteric root','Unexpected tumour'],

setup:{
theatre:['Supine, arms out','Urinary catheter; nasogastric tube if obstructed','Surgeon on the patient’s right, assistant opposite'],
kit:['Laparotomy set with self-retaining retractor','Soft (Doyen) and crushing clamps','Linear cutter and reloads; linear stapler for the enterotomy','3-0 PDS for a hand-sewn anastomosis; 2-0 Vicryl ties','Sterile tape or ruler to measure the bowel','Warm packs and warm saline','Loop suture for mass closure, skin stapler'],
standby:['Negative pressure dressing for temporary closure','Fluorescence angiography (ICG), where available','Stoma appliances']
},

consent:{
note:`Consent for laparotomy and small bowel resection, possible stoma
Diagnosis and indication explained: [[strangulated small bowel / small bowel tumour / Crohn's stricture]]
Nature of operation explained: operation under general anaesthesia to remove the affected part of the small bowel and join the ends; [[possible temporary stoma]]; [[possible planned second look]]
Alternatives discussed: [[non-operative treatment, not appropriate in view of __]]
Benefits: [[removal of dead bowel / removal of tumour / relief of obstruction]]
General risks: bleeding, wound infection, chest infection, deep vein thrombosis and pulmonary embolism, cardiac events
Anaesthetic risks in brief, including possible admission to intensive care; anaesthetist to discuss in detail
Specific risks: anastomotic leak needing further operation and possible stoma, injury to other bowel or blood vessels, prolonged ileus, intra-abdominal collection, wound dehiscence, incisional hernia, adhesions; if a long length is removed, diarrhoea and need for intravenous nutrition
Risk of death explained
Risks as charted in consent form acknowledged
Patient showed good understanding, questions answered
Consent signed`,
figures:[
['In-hospital death after bowel resection for adhesive obstruction','5.9%','New York State cohort'],
['Reoperation for Crohn’s recurrence, 2 cm against 12 cm margins','25% against 18% (not significant)','Fazio RCT, median follow-up 56 months']
],
versus:'There is no good single leak figure for small bowel anastomosis: it depends on why you are resecting. Quote your unit’s figure if you have one, and be clear that a leak may mean a stoma.'
},

notes:{
findings:`[[Strangulated loop of ileum __ cm long, __ cm from IC valve, non-viable after release and warming]]
[[Remaining small bowel viable]]
[[No other lesion on running the bowel from DJ flexure to IC valve]]`,
procedure:`Supine, general anaesthesia, skin prepped and draped
[[Midline laparotomy]], peritoneal cavity entered
Findings as above
Small bowel run from DJ flexure to IC valve
Mesentery divided in a V between [[2-0 Vicryl]] ties
[[__ cm]] of [[ileum]] resected between [[soft clamps / linear cutter]]
{{Both ends well perfused, pulsatile mesenteric bleeding}}
[[End-to-end hand-sewn anastomosis, single layer interrupted 3-0 PDS]]
{{Anastomosis patent, tension-free and correctly orientated}}
Mesenteric defect closed with [[3-0 Vicryl]]
{{Remaining small bowel measured: __ cm; IC valve and colon intact}}
Washout with warm normal saline
Mass closure with [[PDS loop]], small bites
Skin closed with staples, dressing
{{Swab, needle and instrument counts correct}}`,
decisions:[
['Stapled anastomosis','Side-to-side anastomosis with [[linear cutter 75 mm]], common enterotomy closed with [[linear stapler 60 mm]], {{staple line checked for bleeding}}'],
['Tumour','Segmental resection with [[a wedge of mesentery and regional nodes]], [[tumour capsule intact, no rupture]], small bowel palpated throughout for further lesions'],
['Crohn’s disease','Resection with [[2 cm]] macroscopic margins; [[strictureplasty at __ cm from IC valve]]']
],
deviations:[
['Relook planned',`Viability of [[__ cm]] of [[jejunum]] uncertain after release and warming
Senior kindly scrubbed in
[[Ends stapled and left in discontinuity]], temporary abdominal closure with [[negative pressure dressing]], relook in [[24 to 48 h]]`],
['Stoma instead of anastomosis',`Patient [[haemodynamically unstable / gross contamination]]
Senior kindly scrubbed in
[[End ileostomy at RIF]] [[and mucous fistula]]`],
['Senior called',`Senior kindly scrubbed in at [[__:__]]
[[Dr __]] continued as chief surgeon`]
],
postop:`NPO, [[Ryle's tube on free drainage]]
IVF
[[IV Abx __, if contaminated]]
Analgesics regular and PRN
[[BP/P Q1H x4 then Q4H if stable]]
Strict I/O, inform if UO < 0.5 ml/kg/h
[[Sips D1, diet as tolerated when passing flatus]]
Chest physio, early mobilisation, DVT prophylaxis as assessed
Inform if T > 38, P > 100, abdominal distension or increasing pain`,
discharge:`Home when DAT, BO, pain controlled, [[D5 to D7]]
FU surgical clinic [[2 to 4 weeks]], trace histology
[[Dietitian review if short bowel]]
To return if fever, abdominal pain, vomiting or wound discharge`
},

viva:[
['How do you tell jejunum from ileum at laparotomy?','Jejunum: wider and thicker, one or two arcades with long vasa recta, less fat with clear windows, prominent folds. Ileum: narrower, three to five arcades with short vasa recta, fat up to the wall, Peyer’s patches.'],
['Crohn’s stricture: resect or strictureplasty, and what margin?','Resect with 2 cm from macroscopic disease: the Fazio RCT found no benefit from 12 cm margins, and microscopic disease at the margin did not raise recurrence. Strictureplasty preserves length for short fibrotic strictures without abscess, fistula or suspicion of cancer.'],
['GIST found at laparotomy?','Segmental resection with clear margins and an intact capsule; avoid rupture, which worsens prognosis. No lymphadenectomy: nodal spread is rare (ESMO 2022). Adjuvant imatinib depends on the risk assessment from histology.'],
['What is different about a small bowel neuroendocrine tumour?','Often multifocal, so palpate all the small bowel. The mesenteric nodal mass is often bigger than the primary and can encase the vessels: clear the nodes with a mesentery-sparing technique and accept an R1 margin rather than create a short bowel. Check the liver.'],
['How much small bowel does a patient need?','It depends on what is left with it. BSG 2006: with a jejunostomy, under 100 cm of jejunum usually needs parenteral saline and under 75 cm parenteral nutrition too; with colon in continuity, under 50 cm may need parenteral nutrition. The colon and IC valve buy a lot.'],
['Stapled or hand-sewn?','For small bowel to small bowel, no consistent difference. In trauma, one multicentre series found more leaks and abscesses after stapling, so many hand-sew oedematous bowel. For ileocolic, a 2026 meta-analysis of RCTs found no difference.']
],

sources:{
steps:[
'No senior template yet. Running the bowel, mesenteric division and oblique transection are standard technique with no single trial behind them.',
'Brundage SI et al. Stapled versus sutured gastrointestinal anastomoses in the trauma patient: a multicenter trial. J Trauma 2001;51:1054–1061.',
'Tips marked with a lamp are craft points. Treat them as unverified until you have tried them.'],
anatomy:['Standard texts. Meckel’s “rule of twos” is teaching, not measurement: the distance varies.'],
pitfalls:['<a href="https://doi.org/10.1186/s13017-022-00443-x">Bala M et al. Acute mesenteric ischemia: updated guidelines of the World Society of Emergency Surgery. World J Emerg Surg 2022;17:54</a>.'],
setup:['Common practice; correct to your unit’s.'],
consent:[
'Symer MM et al. Contemporary assessment of adhesiolysis and resection for adhesive small bowel obstruction in the State of New York. Surg Innov 2024;31:245–255.',
'<a href="https://doi.org/10.1097/00000658-199610000-00014">Fazio VW et al. Effect of resection margins on the recurrence of Crohn’s disease in the small bowel: an RCT. Ann Surg 1996;224:563–571</a>.'],
notes:['Wording is common practice for you to correct: no senior template yet. Orders and discharge use common HA short forms.'],
viva:[
'Casali PG et al. Gastrointestinal stromal tumours: ESMO–EURACAN–GENTURIS Clinical Practice Guidelines. Ann Oncol 2022;33:20–33.',
'<a href="https://doi.org/10.1245/s10434-023-14610-0">Søreide K et al. Surgery as a principle and technical consideration for primary tumor resection of small bowel neuroendocrine tumors. Ann Surg Oncol 2024;31:1125–1137</a>.',
'<a href="https://doi.org/10.1111/jne.13423">Lamarca A et al. ENETS 2024 guidance paper for well-differentiated small intestine neuroendocrine tumours. J Neuroendocrinol 2024</a>.',
'Nightingale J, Woodward JM. Guidelines for management of patients with a short bowel. Gut 2006;55 Suppl 4:iv1–12.',
'Fazio 1996 and Brundage 2001, as above; ileocolic evidence on the anastomosis principle page (Kessler 2026).']
},

dg:{
setup:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Theatre layout and midline laparotomy for small bowel resection">
<g fill="none" stroke="var(--muted-text)" stroke-width="1.5"><circle cx="170" cy="24" r="14"/><path d="M122 44H218Q226 44 226 52V188Q226 196 218 196H122Q114 196 114 188V52Q114 44 122 44Z"/><path d="M136 196L108 288M204 196L232 288"/><circle cx="170" cy="118" r="2.5"/></g>
<path d="M170 66V172" stroke="var(--accent-text)" stroke-width="3" stroke-linecap="round"/>
<g fill="var(--surface-high)" stroke="var(--border)" stroke-width="1"><rect x="12" y="104" width="84" height="30" rx="4"/><rect x="244" y="104" width="84" height="30" rx="4"/><rect x="244" y="232" width="84" height="30" rx="4"/></g>
<text class="b" x="54" y="123" text-anchor="middle">Surgeon</text><text class="b" x="286" y="123" text-anchor="middle">Assistant</text><text class="b" x="286" y="251" text-anchor="middle">Scrub nurse</text>
<path d="M174 78L242 58" fill="none" stroke="var(--muted-text)" stroke-width="1"/>
<text class="b" x="244" y="48">Midline</text><text x="244" y="62">laparotomy</text>
</svg><figcaption>Supine, arms out. Surgeon on the patient’s right, assistant opposite. A midline laparotomy lets you run the whole small bowel; for a laparoscopic-assisted resection the segment comes out through an extended umbilical port. Common practice.</figcaption></figure>`,
anat:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Small bowel segment with mesenteric arcades, a V-shaped mesenteric excision and oblique transection lines">
<g fill="none" stroke-linecap="round"><path d="M14 64H326" stroke="var(--muted-text)" stroke-width="24"/><path d="M14 64H326" stroke="var(--surface)" stroke-width="20"/></g>
<g fill="none" stroke="var(--text)" stroke-width="1.25" stroke-linecap="round">
<path d="M170 286L40 130M170 286L100 124M170 286L150 120M170 286L200 120M170 286L250 124M170 286L300 130"/>
<path d="M28 136Q34 128 40 130Q70 108 100 124Q125 106 150 120Q175 106 200 120Q225 106 250 124Q275 108 300 130Q308 128 314 136"/>
</g>
<g stroke="var(--muted-text)" stroke-width="1"><path d="M30 116V78M46 114V78M62 112V78M78 110V78M94 116V78M132 112V78M150 116V78M168 110V78M186 110V78M204 116V78M222 112V78M262 112V78M278 112V78M294 116V78M310 118V78"/></g>
<path d="M118 80L170 200L232 80" fill="none" stroke="var(--accent-text)" stroke-width="1.5" stroke-dasharray="2 3"/>
<path d="M110 44L118 82M240 44L232 82" stroke="var(--accent-text)" stroke-width="2.5" stroke-dasharray="5 3"/>
<text class="b" x="175" y="40" text-anchor="middle">Specimen</text>
<path d="M186 172L234 226" fill="none" stroke="var(--muted-text)" stroke-width="1"/>
<text class="b" x="12" y="12">Cut obliquely:</text><text x="12" y="26">take more</text><text x="12" y="40">antimesenteric border</text>
<text class="b" x="236" y="238">V-shaped wedge;</text><text x="236" y="252">wider for cancer</text>
<text class="b" x="12" y="160">Arcade</text>
<text class="b" x="182" y="292">Root: SMA and SMV</text>
</svg><figcaption>The mesentery is divided in a V so that each end keeps its arcade; for cancer the wedge widens towards the root to take the nodes. Each end is cut obliquely so the specimen takes more antimesenteric border, which the vasa recta (end arteries) reach least well. Measure what remains along the antimesenteric border, without stretching.</figcaption></figure>`}
});
