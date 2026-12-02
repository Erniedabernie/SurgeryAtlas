P.push({
id:'right-hemicolectomy', team:'CRS', name:'Right hemicolectomy', aka:'right hemicolectomy lap laparoscopic right colectomy caecal hepatic flexure ascending colon cancer ileocolic anastomosis medial approach cme complete mesocolic excision d2 d3 central vascular ligation henle extended right hemicolectomy',
system:'Colorectal and small bowel', list:'elective', approach:'Laparoscopic, or open',
aim:'Remove the right colon with its mesentery and nodes up to the named vessels, keep the duodenum, ureter and SMV safe, and join ileum to transverse colon without tension.',
status:'Draft 0.1 · 01/12/2026 · sourced, not yet tested by you in theatre',
houseHead:['Step','House','Guideline and trials'],

steps:[
{t:'Checks and position', how:'WHO checklist. General anaesthesia, supine, then Lloyd-Davies (house). Urinary catheter. Antibiotics within 60 minutes. Check the tumour site on the colonoscopy report and CT, and whether it was tattooed.', why:'A right-sided tumour you cannot see laparoscopically has to be found by the tattoo or the report; check before you start, not after the ports are in.'},
{t:'Ports and laparoscopy', how:'10 mm subumbilical incision, Hasson port by open entry, CO2 pneumoperitoneum. House working ports: 12 mm, 5 mm and 5 mm over the LLQ, RLQ and RUQ, under vision. Look at the liver, peritoneum and tumour.', why:'Open entry avoids blind entry injuries. The look confirms the site and excludes peritoneal or liver disease before you commit.'},
{t:'Medial approach', how:'Head down, left side down. Lift the ileocolic pedicle so it bowstrings off the SMV. Open the peritoneum beneath it and develop the plane between the mesocolon and the retroperitoneum from medial to lateral.', why:'Working from medial first lets you see the duodenum, right ureter and gonadal vessels before anything is divided, and ligates the vessels before the tumour is handled.', tip:'Stay on the smooth, shiny back of the mesocolon. Yellow lobulated fat means you are behind Gerota’s fascia: come back up.'},
{t:'Safeguard the retroperitoneum', how:'As the mesocolon is lifted, keep the duodenum (D2 and D3), right ureter and right gonadal vessels down on the retroperitoneum.', why:'All three lie directly behind the plane; the duodenum is the one most often burned by an energy device working too close.'},
{t:'Ileocolic vessels', how:'Dissect the ileocolic artery and vein to their origin at the side of the SMV. House: ligate with Grena clips and divide.', why:'This is the main pedicle of the right colon and its nodes. Seeing the SMV before clipping prevents clipping it.'},
{t:'Lateral mobilisation', how:'Mobilise the ascending colon along the lateral peritoneal reflection to join the medial plane.', why:'With the medial plane already open, the lateral attachment is a thin sheet and the colon falls medially.'},
{t:'Hepatic flexure and gastrocolic ligament', how:'Take down the hepatic flexure. Divide the gastrocolic ligament towards the mid transverse colon.', why:'Frees the transverse colon for the distal division and an anastomosis without tension.', tip:'Gentle traction here: the gastrocolic trunk of Henle lies at the lower border of the pancreas and tears if the flexure is pulled hard.'},
{t:'Right colic and middle colic', how:'Ligate and divide the right colic vessels and the right branch of the middle colic vessels.', why:'Completes the vascular division for a standard right hemicolectomy. The right colic artery is variable and absent in about 1 in 11.'},
{t:'Transect inside', how:'Divide the ileum 10 cm proximal to the IC valve and the transverse colon at its mid point with an endoscopic linear stapler. Check both ends are well perfused.', why:'The margins follow the vessels divided; an end that is not perfused will not heal.'},
{t:'Anastomose inside', how:'Intracorporeal side-to-side ileocolic anastomosis with an endoscopic linear stapler; close the common enterotomy with barbed suture. Check the mesentery is not twisted before firing. House practice is extracorporeal and hand-sewn: see the table below.', why:'A 2026 meta-analysis of RCTs found fewer wound infections and a shorter stay with an intracorporeal join. Stapled and hand-sewn did no differently, so the technique of the join is your choice.', tip:'Line the cut edge of the mesentery up in one straight line from ileum to colon before you fire: a twist is the classic error of the join.'},
{t:'Extract', how:'Specimen in a bag through a Pfannenstiel incision with a wound protector.', why:'With the join done inside, the incision only has to fit the specimen and can be sited away from the midline. The protector reduces wound contamination and tumour implantation.'},
{t:'Close', how:'Haemostasis. Close the 12 mm port fascia with 2-0 Vicryl and the extraction wound in layers. Skin staples and dressing.', why:'12 mm port sites herniate if left open.'}
],
house:[
['Approach','Laparoscopic, medial to lateral; open, lateral to medial for locally advanced tumours','COST, COLOR and CLASICC: laparoscopic colectomy is oncologically equivalent to open, with faster recovery. Meta-analysis of 12 RCTs (2026): more complications with open (OR 1.79).'],
['Extent of nodes','Ileocolic, right colic and right branch of middle colic divided','RELARC: CME against D2, 3-year disease-free survival 86.1% against 81.9% (HR 0.74, p = 0.06, not significant); more intraoperative vascular injury with CME (3% against 1%). Authors advise D2 routinely.'],
['Vessel control','Grena clips (laparoscopic); doubly ligated in silk (open)','Device choice is unit preference; check the clip size fits the pedicle.'],
['Where to join','Extracorporeal, through a midline mini-laparotomy','Meta-analysis of 33 RCTs (2026): extracorporeal joins had more wound infections (OR 3.04) and a longer stay (0.6 day). The steps use an intracorporeal join.'],
['How to join','End-to-end, hand-sewn, single layer interrupted 3-0 PDS','Same meta-analysis: no difference between hand-sewn and stapled (13 RCTs, 1,385 patients), or end-to-end and side-to-side. The ESCP audit (3,041 patients) found stapled leaked more after adjustment (OR 1.43). The older Cochrane review favouring stapled is superseded. The house join is fine.'],
['Proximal margin','10 cm of ileum','ESMO 2020: at least 12 nodes for adequate staging.'],
['Locally advanced tumour','Open; en bloc with a cuff of abdominal wall; ureteric catheter by urology','Resect adherent structures en bloc rather than separating them: adhesion may be tumour.']
],

anatomy:{
points:[
'SMV: the landmark for the whole operation. The ileocolic pedicle bowstrings off its right side; the mesenteric division stays to the right of it.',
'Ileocolic artery: the constant branch of the SMA to the right colon. It may pass in front of or behind the SMV.',
'Right colic artery: variable. In a review of 1,073 cadavers it arose from the SMA in 36.8%, the ileocolic in 31.9% and the root of the middle colic in 27.7%; it was absent in 8.9%.',
'Middle colic artery: its right branch is divided in a standard right hemicolectomy; the trunk at its origin for an extended right hemicolectomy.',
'Gastrocolic trunk of Henle: venous confluence at the lower border of the pancreas draining a colic vein and the right gastroepiploic vein into the SMV. Traction on the hepatic flexure tears it.',
'Toldt’s fascia: the fused embryological plane between the mesocolon and the retroperitoneum. The duodenum, right ureter and gonadal vessels lie behind it.'
],
table:{title:'Vessels divided by operation', head:['Operation','Vessels','Distal division'], rows:[
['Ileocaecal resection (benign, Crohn’s)','Close to the bowel; no high ligation','Ascending colon'],
['Right hemicolectomy','Ileocolic, right colic, right branch of middle colic','Proximal to mid transverse colon'],
['Extended right hemicolectomy','As above, plus the middle colic trunk','Distal transverse colon or splenic flexure']
]},
danger:[
'Duodenum (D2 and D3): directly behind the mesocolon; thermal injury from an energy device.',
'SMV and the gastrocolic trunk: bleeding from the SMV side is hard to control laparoscopically.',
'Right ureter and gonadal vessels: on psoas, behind the plane.',
'Head of pancreas: at the root of the middle colic and Henle’s trunk.',
'Gallbladder and liver: at the hepatic flexure.'
]
},

pitfalls:[
{t:'Bleeding from Henle’s trunk or the SMV', a:'Gentle traction on the hepatic flexure; see the SMV before clipping near it.', r:'Pressure with a gauze through a port and wait. Call. Convert if it does not settle; repair under vision with 5-0 Prolene. Do not clip blindly near the SMV.'},
{t:'Duodenal injury', a:'Keep energy devices off the duodenum; sweep it down early.', r:'Recognised: repair in two layers, consider a drain. Call. Unrecognised thermal injury presents days later as a leak.'},
{t:'Wrong plane', a:'Smooth mesocolon above, Gerota’s fascia below; yellow lobulated fat means too deep.', r:'Come back up into the plane. A breach in the mesocolon over the tumour compromises the specimen: tell the senior and note it.'},
{t:'Ureteric or gonadal injury', a:'Identify them as you develop the medial plane.', r:'Ureter: call urology for repair over a stent. Gonadal vein bleeding: clip or tie.'},
{t:'Twisted anastomosis', a:'Line up the cut edges of the mesentery before the first stitch.', r:'Take it down and redo it.'},
{t:'Tumour cannot be found', a:'Check the tattoo and colonoscopy report before starting.', r:'On-table colonoscopy. Do not resect the wrong segment on a guess.'},
{t:'Tumour invading adjacent structures', a:'Review the CT: duodenum, pancreas, abdominal wall, Gerota’s fascia.', r:'En bloc resection of the adherent structure. Convert to open. Call.'},
{t:'Anastomotic leak', a:'Well-perfused, tension-free ends; correct orientation.', r:'Day 3–7 tachycardia, fever, ileus, rising CRP: CT with contrast. Contained: antibiotics and drainage. Peritonitis: laparotomy, take down, end ileostomy.'}
],
call:['Bleeding near the SMV or Henle’s trunk','Duodenal or ureteric injury','Tumour fixed to duodenum, pancreas or abdominal wall','Tumour not found','A dusky end after division','Unexpected metastases'],

setup:{
theatre:['Lloyd-Davies (house), both arms tucked','Urinary catheter','Surgeon and camera on the patient’s left; screen on the right','Tilt: head down, left side down for the medial approach'],
kit:['Laparoscopic stack, 10 mm Hasson port, 12 mm and two 5 mm ports','Energy device','Grena clips (house)','Endoscopic linear stapler with reloads','Barbed suture for the enterotomy','Specimen bag and wound protector','2-0 Vicryl for the 12 mm port fascia; suture for the extraction wound','Skin stapler'],
standby:['Laparotomy set','3-0 PDS for a hand-sewn join (house)','5-0 Prolene and vascular instruments','Colonoscope for on-table localisation']
},

consent:{
note:`Consent for laparoscopic right hemicolectomy, possible open operation
Diagnosis and indication explained: [[adenocarcinoma of hepatic flexure, MDT decision for surgery]]
Nature of operation explained: keyhole operation under general anaesthesia to remove the right side of the large bowel with its lymph nodes and the end of the small bowel, then join the small bowel to the large bowel; a [[5 to 7 cm]] cut [[low in the abdomen]] to remove the bowel; possible conversion to open
Alternatives discussed: [[open operation]]; [[non-operative treatment: not curative]]
Benefits: removal of the cancer; lymph node staging to guide further treatment
General risks: bleeding, wound infection, chest infection, deep vein thrombosis and pulmonary embolism, cardiac events
Anaesthetic risks in brief; anaesthetist to discuss in detail
Specific risks: anastomotic leak needing further operation and possible stoma, injury to duodenum, ureter, blood vessels or other bowel, prolonged ileus, intra-abdominal collection, incisional hernia, looser bowel motions
Risk of death explained
Risks as charted in consent form acknowledged
Patient showed good understanding, questions answered
Consent signed`,
figures:[
['Leak after right-sided resection','8.1%','ESCP audit, 3,041 anastomoses, 2015'],
['Wound infection, extracorporeal against intracorporeal join','OR 3.04','Meta-analysis of 10 RCTs, 2026'],
['Surgical complications within 30 days','20–22%','RELARC, 995 laparoscopic right colectomies'],
['Clavien-Dindo grade III–IV','1–3%','RELARC, CME against D2'],
['Leak, intracorporeal against extracorporeal','No difference','Meta-analysis, 7 RCTs, 720 patients']
],
versus:'If asked why not open: equivalent cancer outcomes with faster recovery and fewer complications. If asked about the join: an intracorporeal join has fewer wound infections; hand-sewn and stapled do equally well.'
},

notes:{
findings:`[[Tumour at hepatic flexure]]
[[No liver or peritoneal metastases]]
[[Congenital adhesions between transverse colon and D2]]
[[Specimen: 2 cm near-circumferential tumour at hepatic flexure, a few shotty lymph nodes in the mesentery, multiple diverticula in ascending colon]]`,
procedure:`Supine, general anaesthesia, Lloyd-Davies position
10 mm subumbilical incision, Hasson trocar inserted by {{open method}}, CO2 pneumoperitoneum created
[[12 mm, 5 mm and 5 mm]] working ports inserted over [[LLQ, RLQ and RUQ]] {{under vision}}
Laparoscopy performed with above findings
Medial approach
{{Right ureter, right gonadal vessels and duodenum safeguarded}}
Ileocolic vessels ligated with [[Grena clips]] and divided
Ascending colon mobilised along lateral peritoneal reflection
Hepatic flexure taken down
Gastrocolic ligament divided
Right colic and right branch of middle colic vessels ligated and divided
Ileum transected [[10 cm]] proximal to IC valve and [[mid transverse colon]] transected with [[endoscopic linear stapler]]
{{Both ends well perfused}}
Intracorporeal side-to-side ileocolic anastomosis with [[endoscopic linear stapler 60 mm]], common enterotomy closed with [[3-0 barbed suture]], {{mesentery correctly orientated, anastomosis patent and haemostatic}}
Specimen retrieved in bag via [[Pfannenstiel]] incision with wound protector
Haemostasis secured
[[12 mm]] port fascia closed with [[2-0 Vicryl]]
Extraction wound closed [[in layers]]
Skin closed with skin stapler
Dressing
{{Swab, needle and instrument counts correct}}`,
decisions:[
['Extracorporeal, hand-sewn (house)',`Midline mini-laparotomy incision [[joining epigastric port]], peritoneal cavity entered
Entire right colon delivered to skin within wound protector
Proximal transection [[10 cm]] proximal to IC valve, distal transection at [[mid transverse colon]]
End-to-end ileocolic anastomosis with [[3-0 PDS]] single layer interrupted, {{mesentery correctly orientated}}
Midline mini-laparotomy wound closed with [[PDS 1]]`],
['Extended right hemicolectomy','Middle colic [[trunk]] ligated at origin, distal transection at [[distal transverse colon]]'],
['Mesenteric defect closed','Mesenteric defect closed with [[3-0 Vicryl]] continuous']
],
deviations:[
['Open, locally advanced',`[[Ureteric catheter and Foley inserted by urology]]
Supine, Ryle's tube inserted, midline incision, peritoneum entered
[[Adhesiolysis]]
Lateral to medial approach
Gastrocolic ligament dissected, lesser sac entered, hepatic flexure taken down
Right colon and terminal ileum mobilised [[with a cuff of lateral abdominal wall]] en bloc
{{Duodenum and right ureter safeguarded}}
Dissection laterally to mid transverse colon
Right branch of middle colic, right colic and ileocolic vessels doubly ligated with [[silk]] ties and divided
Mesentery controlled in between ligatures
Right hemicolectomy performed
[[Anastomosis and closure: not in the template photo, add from your senior]]`],
['Converted to open',`Converted to open in view of [[__]]
[[Midline]] laparotomy
Senior kindly scrubbed in`],
['Bleeding from Henle’s trunk',`Bleeding from [[gastrocolic trunk of Henle]] during [[hepatic flexure mobilisation]]
Pressure applied, senior kindly scrubbed in
[[Controlled with 5-0 Prolene]], {{SMV intact}}`],
['Senior called',`Senior kindly scrubbed in at [[__:__]]
[[Dr __]] continued as chief surgeon`]
],
postop:`[[Free fluids D1, diet as tolerated]]
IVF until tolerating
Analgesics regular and PRN
[[BP/P Q1H x4 then Q4H if stable]]
Strict I/O, inform if UO < 0.5 ml/kg/h
Remove urinary catheter [[D1]]
Chest physio, early mobilisation, DVT prophylaxis as assessed
Inform if T > 38, P > 100, abdominal distension or increasing pain`,
discharge:`Home when DAT, BO, pain controlled on oral analgesia, [[D4 to D7]]
FU surgical clinic [[2 weeks]], trace histology
[[Refer oncology as per MDT]]
To return if fever, abdominal pain, vomiting or wound discharge`
},

viva:[
['CME or D2 for right colon cancer?','RELARC randomised 1,072 patients: 3-year disease-free survival 86.1% with CME against 81.9% with D2 (HR 0.74, p = 0.06), overall survival not different. CME had more intraoperative vascular injury (3% against 1%) but fewer grade III–IV complications. The authors advise D2 routinely and CME for obvious mesocolic node disease. CME specimens do carry more mesocolon and nodes (median 30 against 18 in the Erlangen–Leeds comparison).'],
['Which vessels do you divide, and which is unreliable?','Ileocolic, right colic and the right branch of the middle colic. The right colic is the variable one: from the SMA in about 37%, the ileocolic in 32%, the middle colic root in 28%, and absent in 9%.'],
['What is Henle’s trunk and why does it matter?','A short venous trunk at the lower border of the pancreas joining a colic vein and the right gastroepiploic vein to the SMV. Pulling on the hepatic flexure or transverse mesocolon avulses it, and the bleeding comes from the SMV side. Pressure, call, and convert if it does not settle.'],
['Laparoscopic or open?','COST, COLOR and CLASICC: equivalent oncological outcomes with faster recovery laparoscopically. Open for locally advanced tumours needing en bloc resection, as in the house open template.'],
['How many nodes, and why?','At least 12 (ESMO 2020). Fewer than 12 under-stages the cancer and is a high-risk feature in stage II when deciding on adjuvant chemotherapy.'],
['Obstructing caecal cancer in a fit patient?','Right hemicolectomy with primary anastomosis: WSES treats one-stage resection as standard for all but the frailest. End ileostomy if unstable or the bowel is poor.'],
['Intracorporeal or extracorporeal anastomosis?','Intracorporeal. A 2026 meta-analysis of 10 RCTs found extracorporeal joins had more wound infections (OR 3.04) and a longer stay; another of 7 RCTs found no difference in leak. Extracorporeal is quicker by about 13 minutes.'],
['Stapled or hand-sewn?','Either. The 2026 meta-analysis of 13 RCTs found no difference. The 2011 Cochrane review had favoured stapled; the 2015 ESCP audit of 3,041 patients found stapled leaked more after adjustment (OR 1.43).'],
['Leak after a right hemicolectomy?','Day 3–7: tachycardia, fever, ileus, rising CRP. CT with contrast. Contained collection: antibiotics and percutaneous drainage. Peritonitis or instability: laparotomy, take down the anastomosis, end ileostomy, with or without a mucous fistula.']
],

sources:{
steps:[
'Steps follow the newest evidence (02/12/2026): intracorporeal join, Kessler 2026. The rest of the dissection follows the senior’s CMS template “Lap R Hemicolectomy”; its extracorporeal hand-sewn join is the house decision line. The open template “Right hemicolectomy” photo ends before the anastomosis and closure.',
'Port sites as written in the template: LLQ, RLQ and RUQ, with the mini-laparotomy “joining epigastric port”. Confirm these with your senior.',
'Tips marked with a lamp are craft points. Treat them as unverified until you have tried them.'],
anatomy:[
'<a href="https://doi.org/10.1007/s10151-017-1717-6">Haywood M et al. Right colic artery anatomy: a systematic review of cadaveric studies. Tech Coloproctol 2017;21:937–943</a>: 10 studies, 1,073 cadavers.',
'Henle’s trunk, Toldt’s fascia and retroperitoneal relations: standard texts.'],
pitfalls:['<a href="https://doi.org/10.1016/S1470-2045(20)30685-9">Xu L et al. RELARC short-term outcomes. Lancet Oncol 2021;22:391–401</a>: vascular injury 3% with CME against 1% with D2.','Bleeding, duodenal and leak management: standard practice.'],
setup:['House set-up: senior’s CMS template “Lap R Hemicolectomy”. Team positions are common practice, not from the template.'],
consent:[
'<a href="https://doi.org/10.1007/s00464-026-12918-y">Kessler C et al. Access routes and anastomotic techniques for right-sided colonic resections: meta-analysis of RCTs. Surg Endosc 2026;40:7492–7513</a>.','<a href="https://doi.org/10.1111/codi.13646">2015 ESCP Collaborating Group. Method of anastomosis and anastomotic failure after right hemicolectomy and ileo-caecal resection. Colorectal Dis 2017;19:e296–e311</a>.',
'<a href="https://doi.org/10.1016/S1470-2045(20)30685-9">Xu L et al. RELARC short-term outcomes. Lancet Oncol 2021</a>.',
'<a href="https://doi.org/10.1159/000541373">Wei P et al. Intracorporeal versus extracorporeal anastomosis in laparoscopic right hemicolectomy: meta-analysis of RCTs. Dig Surg 2024;41:224–244</a>.'],
notes:['Wording follows the senior’s CMS personal template “Lap R Hemicolectomy”, with the join and extraction changed to the intracorporeal default; the house join is a decision line. The open deviation follows “Right hemicolectomy” as far as the photo shows. Orders and discharge use common HA short forms.'],
viva:[
'<a href="https://doi.org/10.1200/JCO.24.00393">Lu J et al. Extent of lymphadenectomy for right-sided colon cancer: the RELARC trial. J Clin Oncol 2024;42:3957–3966</a>.',
'<a href="https://doi.org/10.1200/JCO.2009.24.1448">West NP et al. CME with central vascular ligation produces an oncologically superior specimen. J Clin Oncol 2010;28:272–278</a>.',
'Clinical Outcomes of Surgical Therapy Study Group (COST). N Engl J Med 2004;350:2050–2059. Buunen M et al. (COLOR). Lancet Oncol 2009;10:44–52. Guillou PJ et al. (CLASICC). Lancet 2005;365:1718–1726.',
'Argilés G et al. Localised colon cancer: ESMO Clinical Practice Guidelines. Ann Oncol 2020;31:1291–1305.',
'Pisano M et al. 2017 WSES guidelines on colon and rectal cancer emergencies: obstruction and perforation. World J Emerg Surg 2018;13:36.',
'Wei P et al. Dig Surg 2024, as above.','Kessler 2026 and ESCP 2017, as above.']
},

dg:{
setup:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Port sites, extraction incision and team positions for laparoscopic right hemicolectomy">
<g fill="none" stroke="var(--muted-text)" stroke-width="1.5"><circle cx="170" cy="24" r="14"/><path d="M122 44H218Q226 44 226 52V188Q226 196 218 196H122Q114 196 114 188V52Q114 44 122 44Z"/><path d="M136 196L108 288M204 196L232 288"/><circle cx="170" cy="118" r="2.5"/></g>
<path d="M170 88V122" stroke="var(--muted-text)" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>
<path d="M144 184Q170 194 196 184" fill="none" stroke="var(--accent-text)" stroke-width="3" stroke-linecap="round"/>
<g fill="var(--surface)" stroke="var(--accent-text)" stroke-width="2"><circle cx="170" cy="134" r="5"/><circle cx="206" cy="168" r="6"/><circle cx="136" cy="168" r="4"/><circle cx="136" cy="74" r="4"/></g>
<g fill="var(--surface-high)" stroke="var(--border)" stroke-width="1"><rect x="12" y="20" width="84" height="30" rx="4"/><rect x="244" y="118" width="84" height="30" rx="4"/><rect x="244" y="232" width="84" height="30" rx="4"/></g>
<text class="b" x="54" y="39" text-anchor="middle">Screen</text><text class="b" x="286" y="137" text-anchor="middle">Surgeon</text><text class="b" x="286" y="251" text-anchor="middle">Camera</text>
<g fill="none" stroke="var(--muted-text)" stroke-width="1"><path d="M131 75L76 88"/><path d="M131 169L76 178"/><path d="M164 134L92 126"/><path d="M213 170L242 190"/><path d="M175 96L242 76"/></g>
<text class="b" x="12" y="92">RUQ 5 mm</text>
<text class="b" x="12" y="182">RLQ 5 mm</text>
<text class="b" x="12" y="130">Camera 10 mm,</text><text x="12" y="144">open entry</text>
<text class="b" x="244" y="200">LLQ 12 mm</text>
<text class="b" x="12" y="214">Extraction:</text><text x="12" y="228">Pfannenstiel</text><path d="M146 188L84 214" fill="none" stroke="var(--muted-text)" stroke-width="1"/>
<text class="b" x="244" y="72">House: midline</text><text x="244" y="86">mini-laparotomy</text>
</svg><figcaption>Lloyd-Davies, as in the template. Camera port below the umbilicus by open entry; a 12 mm port in the left lower quadrant and 5 mm ports in the right lower and right upper quadrants, as the template states. With the join done inside, the specimen comes out through a Pfannenstiel incision; the house way joins outside through a midline mini-laparotomy (dashed). Surgeon and camera on the patient’s left with the screen opposite is common practice, not from the template.</figcaption></figure>`,
anat:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Right colon blood supply and lines of division for a right hemicolectomy">
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M322 56H112Q72 56 72 96V232Q72 260 98 260Q118 260 118 242" stroke="var(--muted-text)" stroke-width="26"/>
<path d="M322 56H112Q72 56 72 96V232Q72 260 98 260Q118 260 118 242" stroke="var(--surface)" stroke-width="22"/>
<path d="M120 240Q154 234 196 246" stroke="var(--muted-text)" stroke-width="14"/>
<path d="M120 240Q154 234 196 246" stroke="var(--surface)" stroke-width="10"/>
</g>
<path d="M190 84V228" stroke="var(--muted-text)" stroke-width="5" stroke-linecap="round"/>
<path d="M206 84V228" stroke="var(--text)" stroke-width="2.5" stroke-linecap="round"/>
<g fill="none" stroke="var(--text)" stroke-width="1.5" stroke-linecap="round"><path d="M206 92Q204 80 198 74"/><path d="M198 74Q166 80 132 72"/><path d="M198 74Q232 80 272 72"/><path d="M206 132Q150 128 90 142"/><path d="M206 176Q160 196 116 230"/></g>
<path d="M200 76Q182 100 180 140V210Q178 226 166 232" fill="none" stroke="var(--accent-text)" stroke-width="1.25" stroke-dasharray="2 3"/>
<path d="M200 34V76" stroke="var(--accent-text)" stroke-width="2.5" stroke-dasharray="5 3"/>
<path d="M166 226V256" stroke="var(--accent-text)" stroke-width="2.5" stroke-dasharray="5 3"/>
<path d="M166 260V270" stroke="var(--muted-text)" stroke-width="1"/>
<text class="b" x="100" y="96">Middle colic,</text><text x="100" y="110">right branch</text>
<text class="b" x="100" y="126">Right colic</text>
<text class="b" x="100" y="178">Ileocolic</text>
<text x="174" y="164" text-anchor="end">SMV</text><text x="214" y="164">SMA</text>
<text class="b" x="210" y="16">Distal line:</text><text x="210" y="30">mid transverse colon</text>
<text class="b" x="100" y="284">Ileum divided 10 cm</text><text x="100" y="298">from the valve</text>
</svg><figcaption>Anterior view; the patient’s right is on your left. A standard right hemicolectomy divides the ileocolic, right colic and right branch of the middle colic vessels, with the mesentery (dotted) cut along the right side of the SMV. The right colic artery varies: it arises from the SMA in about 37%, the ileocolic in 32% and the middle colic root in 28%, and is absent in 9%.</figcaption></figure>`}
});
