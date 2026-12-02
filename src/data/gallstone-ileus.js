P.push({
id:'gallstone-ileus', team:'GEN', name:'Enterolithotomy for gallstone ileus', aka:'gallstone ileus enterolithotomy enterotomy stone extraction cholecystoduodenal cholecystoenteric bilioenteric fistula rigler triad pneumobilia bouveret one-stage two-stage small bowel obstruction elderly',
system:'Colorectal and small bowel', list:'emergency', approach:'Open, or laparoscopic-assisted',
aim:'Relieve the obstruction by removing the stone through healthy bowel, find any second stone, and leave the fistula alone in most patients.',
status:'Draft 0.1 · 02/12/2026 · sourced, not yet tested by you in theatre',
houseTitle:'Practice and evidence', houseLead:'No senior template for this. The steps follow the newest evidence; the middle column is common practice for you to correct to your consultant’s.', houseHead:['Step','Common practice','Evidence'],

steps:[
{t:'Resuscitate and confirm', how:'Usually an elderly, dehydrated patient: fluids, electrolytes, nasogastric tube, urinary catheter. Confirm on CT: two of the three Rigler signs (pneumobilia, small bowel obstruction, an ectopic gallstone) are diagnostic.', why:'Acute kidney injury was the commonest complication in a national series (30%). Correct what you can before induction.'},
{t:'Checks and access', how:'WHO checklist. Rapid-sequence induction. Antibiotics within 60 minutes. Midline laparotomy; or, in a stable patient, laparoscopy to find the stone and exteriorise that loop through a small periumbilical incision.', why:'Laparoscopic-assisted enterolithotomy is reported in small series in stable patients; open remains the default when distension is gross.'},
{t:'Find the stone', how:'Follow the dilated bowel to the transition point. The stone is usually in the distal ileum. Check the bowel wall at the impaction site.', why:'The stone sits where the lumen is narrowest; pressure at that point can make the wall ischaemic or perforate it.'},
{t:'Milk it back', how:'Gently milk the stone a short way proximally into healthy, non-oedematous bowel. Do not crush it or force it through the IC valve.', why:'An enterotomy in oedematous or ischaemic wall at the impaction site heals badly and leaks.'},
{t:'Enterotomy', how:'Isolate the loop with packs and soft clamps. Longitudinal enterotomy on the antimesenteric border over the stone; deliver it whole.', why:'Packing and clamping limit spill of obstructed small bowel content.'},
{t:'Close across', how:'Close the enterotomy transversely, single layer interrupted (common practice: 3-0 PDS).', why:'A longitudinal cut closed transversely does not narrow the lumen.'},
{t:'Look for another stone', how:'Run the whole small bowel from the DJ flexure to the IC valve and feel the stomach and duodenum. Remove any further stone through the same enterotomy if you can.', why:'A missed stone causes recurrent obstruction.', tip:'A faceted stone has rubbed against another: keep looking until you find it.'},
{t:'Resect only if you must', how:'Non-viable or perforated bowel at the impaction site: segmental resection and anastomosis (see small bowel resection).', why:'Bowel resection carried a higher mortality than enterotomy alone in the national series (OR 2.96), so resect only when the wall demands it.'},
{t:'Leave the fistula', how:'In most patients do not touch the gallbladder or fistula. A one-stage operation (cholecystectomy and fistula closure) only in a fit, stable patient, and as a senior decision.', why:'Adding fistula surgery was associated with higher mortality (OR 2.86); recurrence after enterolithotomy alone is under 5%.'},
{t:'Wash and close', how:'Warm saline washout of any spill. Mass closure with small bites. Skin staples and dressing.', why:'See the closure principle.'}
],
house:[
['Operation','Enterolithotomy alone','US national sample (3,268 patients): enterotomy alone in 62%. Adding cholecystectomy and fistula closure (OR 2.86) or bowel resection (OR 2.96) carried higher mortality. Review of 1,001 cases: mortality 16.9% one-stage against 11.7% enterolithotomy.'],
['Cholecystectomy at the same time','Not routine','NSQIP (127 patients): no difference in mortality (7.1% against 5.3%), but more minor complications, longer operations and longer stay. Insufficient evidence to favour it.'],
['Later cholecystectomy','Only for continuing biliary symptoms','Review of 1,001 cases: recurrent gallstone ileus under 5%; 10% needed a later operation for biliary symptoms.'],
['Approach','Open; laparoscopic-assisted in stable patients','Case series only: for example, 5 of 12 done laparoscopically without conversion.'],
['Diagnosis','CT','Two of the three Rigler signs are diagnostic; CT is the imaging of choice (review, 2017).'],
['Enterotomy','Proximal to the impaction, on healthy wall, closed transversely','Standard technique; no trial.']
],

anatomy:{
points:[
'The fistula: a gallbladder inflamed against an adjacent viscus erodes into it, most often the duodenum. The stone passes through it into the gut.',
'Where it stops: usually the distal ileum, the narrowest part of the small bowel (two thirds of cases in one recent series). Less often the jejunum, the colon at a stricture, or the duodenum.',
'Bouveret’s syndrome: a stone impacted in the duodenum or pylorus, presenting as gastric outlet obstruction.',
'Pneumobilia: air entering the biliary tree through the fistula; the radiological clue.',
'Impaction site: the wall under the stone takes the pressure and may be ischaemic or perforated.'
],
table:{title:'Rigler’s triad', head:['Sign','On imaging','Note'], rows:[
['Pneumobilia','Air in the gallbladder or bile ducts','Shows the fistula'],
['Small bowel obstruction','Dilated loops, fluid levels','Distal bowel collapsed'],
['Ectopic gallstone','A stone outside the gallbladder','Many stones do not show on a plain film; CT shows them']
]},
danger:[
'The gallbladder and fistula: dense inflammation next to the duodenum and bile duct; dissecting there in an emergency invites injury.',
'Impaction site: ischaemic or perforated wall; do not make the enterotomy there.',
'A second stone: missed, it obstructs again.',
'Spill of obstructed small bowel content when the enterotomy is made.'
]
},

pitfalls:[
{t:'Enterotomy at the impaction site', a:'Milk the stone back into healthy bowel first.', r:'Wall non-viable or perforated: resect the segment.'},
{t:'Stone will not move', a:'Do not force or crush it.', r:'Enterotomy directly over it if the wall is healthy; resect if not.'},
{t:'Missed second stone', a:'Run the whole small bowel; feel the stomach and duodenum; look for facets on the stone you removed.', r:'Recurrent obstruction: CT and re-laparotomy.'},
{t:'Narrowed lumen', a:'Close a longitudinal enterotomy transversely.', r:'Narrowing seen: reopen and close again, or resect.'},
{t:'Tempted to take down the fistula', a:'Enterolithotomy alone in most patients.', r:'If you have started and it is difficult, stop. Call.'},
{t:'Enterotomy leak', a:'Close healthy wall without tension.', r:'Day 3–7 sepsis or peritonitis: CT; re-laparotomy, resect or exteriorise.'},
{t:'Acute kidney injury', a:'Resuscitate before induction; strict fluid balance after.', r:'Monitor renal function; involve the medical team early.'}
],
call:['Unstable patient','Non-viable or perforated bowel','A fit patient in whom a one-stage operation is being considered','Stone in the duodenum (Bouveret’s syndrome)','Unexpected findings at the gallbladder'],

setup:{
theatre:['Supine, arms out','Nasogastric tube and urinary catheter','Surgeon on the patient’s right, assistant opposite'],
kit:['Laparotomy set with self-retaining retractor','Soft (Doyen) clamps; large packs to isolate the loop','Suction','3-0 PDS for the enterotomy','Loop suture for mass closure, skin stapler'],
standby:['Linear cutter and reloads, for resection','Laparoscopic stack for a laparoscopic-assisted approach','Negative pressure dressing for temporary closure']
},

consent:{
note:`Consent for laparotomy and removal of gallstone from bowel, possible bowel resection
Diagnosis and indication explained: small bowel obstruction from a gallstone that has passed from the gallbladder into the bowel
Nature of operation explained: operation under general anaesthesia to open the bowel and remove the stone; [[possible keyhole start]]; possible removal of a segment of bowel if damaged; the gallbladder is usually left alone
Alternatives discussed: [[non-operative treatment: obstruction will not resolve]]
Benefits: relief of obstruction
General risks: bleeding, wound infection, chest infection, deep vein thrombosis and pulmonary embolism, cardiac events, kidney injury
Anaesthetic risks in brief, including possible admission to intensive care; anaesthetist to discuss in detail
Specific risks: leak from the bowel repair needing further operation, prolonged ileus, intra-abdominal collection, wound dehiscence, incisional hernia, recurrence from another stone, later gallbladder symptoms
Risk of death explained
Risks as charted in consent form acknowledged
Patient showed good understanding, questions answered
Consent signed`,
figures:[
['In-hospital death','6.7%','US national sample, 3,268 patients'],
['30-day complications','35%','NSQIP, 127 patients'],
['Acute kidney injury','30%','Commonest complication, national sample'],
['Recurrent gallstone ileus','Under 5%','Review of 1,001 cases'],
['Later operation for gallbladder symptoms','10%','Review of 1,001 cases']
],
versus:'Against a one-stage operation: higher mortality (16.9% against 11.7% in the 1,001-case review; OR 2.86 in the national sample). Against waiting: the obstruction will not settle.'
},

notes:{
findings:`[[Gallstone __ cm impacted in ileum __ cm from IC valve]]
[[Proximal small bowel dilated, distal small bowel collapsed]]
[[Bowel at impaction site viable]]
[[Inflammatory mass at gallbladder and duodenum in keeping with cholecystoduodenal fistula, not disturbed]]`,
procedure:`Supine, general anaesthesia with rapid-sequence induction, skin prepped and draped
[[Midline laparotomy]], peritoneal cavity entered
Findings as above
Stone milked proximally into healthy bowel
Loop isolated with packs and soft clamps
Longitudinal enterotomy on antimesenteric border, stone delivered intact
Enterotomy closed transversely with [[3-0 PDS]] single layer interrupted, {{lumen not narrowed}}
{{Small bowel run from DJ flexure to IC valve, stomach and duodenum palpated: no further stone}}
{{Gallbladder and fistula left undisturbed}}
Washout with warm normal saline
Mass closure with [[PDS loop]], small bites
Skin closed with staples, dressing
{{Swab, needle and instrument counts correct}}`,
decisions:[
['Laparoscopic-assisted','Laparoscopy via [[subumbilical]] open port, obstructing stone identified in [[terminal ileum]], loop exteriorised via [[4 cm]] periumbilical incision with wound protector, enterolithotomy performed extracorporeally'],
['Bowel resection','Impaction site [[non-viable]], [[__ cm]] of ileum resected, [[end-to-end hand-sewn anastomosis, single layer interrupted 3-0 PDS]], {{ends well perfused}}'],
['One-stage','Patient fit and stable, senior kindly scrubbed in: cholecystectomy and closure of [[duodenal]] fistula with [[__]]']
],
deviations:[
['Second stone found',`Further [[__ cm]] stone found in [[jejunum]]
[[Milked to the enterotomy and removed / removed via second enterotomy, closed transversely]]`],
['Senior called',`Senior kindly scrubbed in at [[__:__]]
[[Dr __]] continued as chief surgeon`]
],
postop:`NPO, [[Ryle's tube on free drainage]]
IVF
Analgesics regular and PRN
[[BP/P Q1H x4 then Q4H if stable]]
Strict I/O, inform if UO < 0.5 ml/kg/h
[[RFT daily]]
[[Sips when passing flatus, diet as tolerated]]
Chest physio, early mobilisation, DVT prophylaxis as assessed
Inform if T > 38, P > 100, abdominal distension or increasing pain`,
discharge:`Home when DAT, BO, pain controlled, [[D5 to D7]]
FU surgical clinic [[4 weeks]]; [[interval cholecystectomy only if biliary symptoms]]
To return if abdominal pain, vomiting, fever, jaundice or wound discharge`
},

viva:[
['What is gallstone ileus and how do you diagnose it?','Mechanical small bowel obstruction from a gallstone that entered the gut through a bilioenteric fistula, usually cholecystoduodenal. Mostly elderly women. Two of the three Rigler signs (pneumobilia, small bowel obstruction, ectopic gallstone) are diagnostic; CT is the imaging of choice.'],
['Enterolithotomy alone or a one-stage operation?','Enterolithotomy alone for most. In the US national sample of 3,268 patients, adding cholecystectomy and fistula closure (OR 2.86) or bowel resection (OR 2.96) carried higher mortality. The review of 1,001 cases found 16.9% mortality one-stage against 11.7%. One-stage only for a fit, stable patient, as a senior decision.'],
['Where does the stone stop, and why?','Usually the distal ileum, the narrowest part of the small bowel. In the duodenum or pylorus it causes gastric outlet obstruction: Bouveret’s syndrome.'],
['Does the patient need a cholecystectomy later?','Not routinely. Recurrent gallstone ileus is under 5% and only about 10% need a later operation for biliary symptoms. Offer it for continuing symptoms in a fit patient.'],
['Why milk the stone back before opening the bowel?','The wall at the impaction site is oedematous and may be ischaemic; an enterotomy there leaks. Healthy proximal wall heals.'],
['What do you check before closing?','The whole small bowel, stomach and duodenum for another stone; a faceted stone suggests there is one. And that the transverse closure has not narrowed the lumen.']
],

sources:{
steps:[
'No senior template. Milking back, the antimesenteric enterotomy and transverse closure are standard technique with no trial behind them.',
'<a href="https://doi.org/10.1097/SLA.0b013e31827eefed">Halabi WJ et al. Surgery for gallstone ileus: a nationwide comparison of trends and outcomes. Ann Surg 2014;259:329–335</a>.',
'<a href="https://doi.org/10.1016/j.rgmx.2016.07.006">Ploneda-Valencia CF et al. Gallstone ileus: an overview of the literature. Rev Gastroenterol Mex 2017;82:248–254</a>.',
'Tips marked with a lamp are craft points. Treat them as unverified until you have tried them.'],
anatomy:['Ploneda-Valencia 2017, as above.','<a href="https://doi.org/10.3390/medicina61122174">Abdullah S et al. Surgical management of gallstone ileus: laparoscopic and open approaches. Medicina 2025;61:2174</a>: 12 patients, distal ileum in 66.7%.'],
pitfalls:['Reisner RM, Cohen JR. Gallstone ileus: a review of 1001 reported cases. Am Surg 1994;60:441–446.'],
setup:['Common practice; correct to your unit’s.'],
consent:['Halabi 2014, as above.','<a href="https://doi.org/10.1016/j.jss.2013.05.027">Mallipeddi MK et al. Gallstone ileus: revisiting surgical outcomes using NSQIP data. J Surg Res 2013;184:84–88</a>.','Reisner and Cohen 1994, as above.'],
notes:['Wording is common practice for you to correct: no senior template. Orders and discharge use common HA short forms.'],
viva:['Halabi 2014, Mallipeddi 2013, Reisner and Cohen 1994 and Ploneda-Valencia 2017, as above.']
},

dg:{
steps:`<figure class="dg"><svg viewBox="0 0 340 220" role="img" aria-label="Stone milked back into healthy bowel, longitudinal enterotomy, and transverse closure">
<g fill="none" stroke-linecap="round"><path d="M14 70H326" stroke="var(--muted-text)" stroke-width="34"/><path d="M14 70H326" stroke="var(--surface)" stroke-width="30"/></g>
<path d="M232 70H326" stroke="var(--surface-high)" stroke-width="30"/>
<circle cx="276" cy="70" r="12" fill="none" stroke="var(--muted-text)" stroke-width="1.5" stroke-dasharray="3 3"/>
<circle cx="150" cy="70" r="12" fill="var(--surface-high)" stroke="var(--text)" stroke-width="1.5"/>
<path d="M262 46Q214 30 168 48" fill="none" stroke="var(--accent-text)" stroke-width="1.5"/><path d="M168 48l8-6M168 48l9 3" fill="none" stroke="var(--accent-text)" stroke-width="1.5" stroke-linecap="round"/>
<path d="M126 56H174" stroke="var(--accent-text)" stroke-width="2.5" stroke-dasharray="5 3"/>
<text class="b" x="276" y="112" text-anchor="middle">Impaction site:</text><text x="276" y="126" text-anchor="middle">oedematous wall</text>
<text class="b" x="150" y="112" text-anchor="middle">Healthy wall:</text><text x="150" y="126" text-anchor="middle">open here (dashed)</text>
<text class="b" x="214" y="24" text-anchor="middle">Milk back</text>
<g fill="none" stroke="var(--muted-text)" stroke-width="1.5"><path d="M110 166H230"/><path d="M110 196H230"/></g>
<g stroke="var(--accent-text)" stroke-width="2" stroke-linecap="round"><path d="M154 172V190M162 172V190M170 172V190M178 172V190M186 172V190"/></g>
<text class="b" x="170" y="158" text-anchor="middle">Closed across</text>
<text x="170" y="214" text-anchor="middle">so the lumen is not narrowed</text>
</svg><figcaption>Milk the stone a short way back from where it impacted into healthy bowel, open the bowel lengthways on its antimesenteric border over the stone, then close the cut across. Common technique; no trial behind it.</figcaption></figure>`,
setup:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Theatre layout and midline laparotomy for enterolithotomy">
<g fill="none" stroke="var(--muted-text)" stroke-width="1.5"><circle cx="170" cy="24" r="14"/><path d="M122 44H218Q226 44 226 52V188Q226 196 218 196H122Q114 196 114 188V52Q114 44 122 44Z"/><path d="M136 196L108 288M204 196L232 288"/><circle cx="170" cy="118" r="2.5"/></g>
<path d="M170 80V164" stroke="var(--accent-text)" stroke-width="3" stroke-linecap="round"/>
<g fill="var(--surface-high)" stroke="var(--border)" stroke-width="1"><rect x="12" y="104" width="84" height="30" rx="4"/><rect x="244" y="104" width="84" height="30" rx="4"/><rect x="244" y="232" width="84" height="30" rx="4"/></g>
<text class="b" x="54" y="123" text-anchor="middle">Surgeon</text><text class="b" x="286" y="123" text-anchor="middle">Assistant</text><text class="b" x="286" y="251" text-anchor="middle">Scrub nurse</text>
<path d="M174 90L242 64" fill="none" stroke="var(--muted-text)" stroke-width="1"/>
<text class="b" x="244" y="54">Midline</text><text x="244" y="68">laparotomy</text>
</svg><figcaption>Supine, arms out. Surgeon on the patient’s right, assistant opposite. A midline laparotomy lets you run the whole small bowel; in a stable patient the loop can instead be found laparoscopically and brought out through a small periumbilical incision. Common practice.</figcaption></figure>`,
anat:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Gallstone passing through a cholecystoduodenal fistula and impacting in the terminal ileum">
<path d="M18 40Q80 14 176 32Q170 70 120 82Q60 90 18 64Z" fill="none" stroke="var(--muted-text)" stroke-width="1.5"/>
<ellipse cx="96" cy="96" rx="13" ry="22" transform="rotate(-20 96 96)" fill="none" stroke="var(--text)" stroke-width="1.5"/>
<g fill="none" stroke-linecap="round"><path d="M184 98Q136 98 130 128Q124 170 166 176Q204 180 222 158" stroke="var(--muted-text)" stroke-width="16"/><path d="M184 98Q136 98 130 128Q124 170 166 176Q204 180 222 158" stroke="var(--surface)" stroke-width="12"/></g>
<path d="M106 108L124 118" stroke="var(--accent-text)" stroke-width="4" stroke-linecap="round"/>
<g fill="none" stroke-linecap="round"><path d="M222 158Q290 166 288 200Q286 232 232 228Q180 224 190 252Q198 276 150 272" stroke="var(--muted-text)" stroke-width="22"/><path d="M222 158Q290 166 288 200Q286 232 232 228Q180 224 190 252Q198 276 150 272" stroke="var(--surface)" stroke-width="18"/></g>
<circle cx="138" cy="271" r="10" fill="var(--surface-high)" stroke="var(--text)" stroke-width="1.5"/>
<g fill="none" stroke-linecap="round"><path d="M126 270Q100 268 82 254" stroke="var(--muted-text)" stroke-width="8"/><path d="M126 270Q100 268 82 254" stroke="var(--surface)" stroke-width="4"/></g>
<g fill="none" stroke="var(--muted-text)" stroke-width="1.5"><circle cx="66" cy="244" r="16"/><path d="M58 228V150"/><path d="M74 228V150"/></g>
<text class="b" x="186" y="22">Liver</text>
<text class="b" x="8" y="128">Gallbladder</text>
<path d="M118 114L150 136" fill="none" stroke="var(--muted-text)" stroke-width="1"/>
<text class="b" x="150" y="146">Cholecystoduodenal</text><text x="150" y="160">fistula</text>
<text class="b" x="196" y="96">Duodenum</text>
<text class="b" x="236" y="270">Dilated small</text><text x="236" y="284">bowel</text>
<text class="b" x="8" y="292">Stone in the terminal ileum</text>
<text class="b" x="8" y="214">Caecum</text>
</svg><figcaption>Anterior view; the patient’s right is on your left. The stone leaves the gallbladder through a fistula, usually into the duodenum, and impacts at the narrowest point, usually the distal ileum. Bowel above it dilates; bowel below collapses. Pneumobilia on imaging comes from the same fistula.</figcaption></figure>`}
});
