P.push({
id:'modified-radical-mastectomy', team:'BRS', name:'Modified radical mastectomy', aka:'modified radical mastectomy mrm axillary clearance axillary lymph node dissection alnd anc levels i ii long thoracic thoracodorsal intercostobrachial lymphoedema',
system:'Breast', list:'elective', approach:'Open',
aim:'Remove the breast and the level I–II axillary nodes in one piece, keep the long thoracic and thoracodorsal nerves, and leave the axillary vein alone.',
status:'Draft 0.1 · 02/12/2026 · sourced, not yet tested by you in theatre',
houseTitle:'Practice and evidence', houseLead:'No senior template for this yet. The steps follow the newest evidence; the middle column is common practice for you to correct to your consultant’s.', houseHead:['Step','Common practice','Evidence'],

steps:[
{t:'Confirm the indication', how:'Axillary clearance is now for proven node-positive disease that will not be treated otherwise: clinically or biopsy-proven nodes, or sentinel node disease beyond the de-escalation trials. Check the MDT decision.', why:'Z0011, AMAROS and SENOMAC showed that most patients with one or two positive sentinel nodes do not need clearance; it carries about four times the lymphoedema of a sentinel node biopsy.'},
{t:'Mastectomy', how:'As for simple mastectomy: ellipse, flaps, breast off pectoralis major with its fascia, keeping the axillary tail attached.', why:'The breast and axillary contents come out in one piece.'},
{t:'Open the axilla', how:'Continue along the lateral border of pectoralis major; open the clavipectoral fascia along the lateral edge of pectoralis minor.', why:'This is the door into the axilla.'},
{t:'Find the axillary vein', how:'Identify the axillary vein as the upper limit. Clear the fat below it without stripping the vein.', why:'Dissection above the vein risks the brachial plexus and gives more lymphoedema without oncological gain.'},
{t:'Find and keep the nerves', how:'Long thoracic nerve on the medial wall over serratus anterior; thoracodorsal bundle on the posterior wall running to latissimus dorsi. Keep the intercostobrachial nerve if it is not involved. Preserve the medial pectoral nerve as it passes through pectoralis minor.', why:'Long thoracic injury gives a winged scapula; thoracodorsal, a weak latissimus; intercostobrachial, numbness of the inner arm; medial pectoral, wasting of pectoralis major.', tip:'Find the thoracodorsal bundle where it enters latissimus, then trace it up: the long thoracic lies further medial, flat on the chest wall.'},
{t:'Clear levels I and II', how:'Remove the nodal fat lateral to and behind pectoralis minor (levels I and II), retracting the muscle medially, en bloc with the breast.', why:'Level III clearance is not routine; it adds morbidity.'},
{t:'Orientate', how:'Mark the axillary tail and the level II apex (common practice: a stitch at the highest node).', why:'Tells the pathologist where the highest node was.'},
{t:'Haemostasis and drain', how:'Haemostasis. A suction drain to the axilla is common practice after clearance; quilt the mastectomy flaps.', why:'Axillary clearance produces more seroma than mastectomy alone.'},
{t:'Close', how:'Deep dermal and subcuticular absorbable sutures; deal with any lateral dog ear.', why:'As for simple mastectomy.'}
],
house:[
['Who needs a clearance?','Proven node-positive disease (MDT)','Z0011 (10 years): survival with sentinel node alone non-inferior (86.3% against 83.6%) with 1–2 positive nodes and breast conservation. SENOMAC (2024, 2,540 patients incl. mastectomy, 1–2 macrometastases): omission non-inferior, 5-year recurrence-free survival 89.7% against 88.7%. AMAROS (10 years): axillary radiotherapy matches clearance with half the lymphoedema.'],
['Lymphoedema','Warn every patient','Meta-analysis: about 20% after clearance against 5.6% after sentinel node biopsy. AMAROS: 24.5% after clearance against 11.9% after axillary radiotherapy.'],
['Levels cleared','I and II','Standard; level III only for gross disease there.'],
['Drain','Axillary suction drain','Review of systematic reviews: drains reduce seroma but lengthen stay.'],
['Flap fixation','Not routine (confirm with your unit)','RCT in modified radical mastectomy: seroma 5.7% with fixation against 28.6% without.']
],

anatomy:{
points:[
'Levels are defined by pectoralis minor: level I lateral to it, level II behind it, level III medial to it up to the apex.',
'Axillary vein: the upper limit of a level I–II clearance.',
'Long thoracic nerve (C5–7): on serratus anterior on the medial wall, deep to the fascia; injury gives a winged scapula.',
'Thoracodorsal nerve and vessels: on the posterior wall to latissimus dorsi; latissimus is the flap of choice for later reconstruction, so keep its supply.',
'Intercostobrachial nerve: crosses the axilla from the second intercostal space to the inner arm.',
'Medial pectoral nerve: pierces pectoralis minor to reach pectoralis major; the lateral pectoral nerve runs medial to pectoralis minor.'
],
table:{title:'Nerves in the axilla', head:['Nerve','Supplies','If injured'], rows:[
['Long thoracic','Serratus anterior','Winged scapula'],
['Thoracodorsal','Latissimus dorsi','Weak adduction; loses the latissimus flap'],
['Intercostobrachial','Skin of the inner upper arm','Numbness, sometimes pain'],
['Medial pectoral','Pectoralis minor and part of major','Wasting of pectoralis major']
]},
danger:[
'Axillary vein: torn by traction or stripping.',
'Brachial plexus: above the vein.',
'Long thoracic and thoracodorsal nerves.',
'Lateral thoracic vessels and the subscapular tributaries: bleed into the axilla.'
]
},

pitfalls:[
{t:'Axillary vein injury', a:'Find the vein first; clear the fat below it with sharp dissection, not traction.', r:'Pressure; call; repair with fine Prolene under vision.'},
{t:'Long thoracic nerve injury', a:'Identify it on serratus before dividing anything on the medial wall.', r:'Note it; physiotherapy; tell the patient.'},
{t:'Thoracodorsal injury', a:'Trace the bundle from latissimus upwards and keep it in view.', r:'Note it; it removes the latissimus flap as a later option.'},
{t:'Seroma', a:'Drain; quilt the flaps.', r:'Aspirate in clinic.'},
{t:'Lymphoedema', a:'Clear only levels I–II; leave tissue above the vein.', r:'Early referral to lymphoedema services.'}
],
call:['Bulky nodes encasing the vein or nerves','Bleeding from the axillary vein','Nodes at level III','Tumour fixed to pectoralis or chest wall'],

setup:{
theatre:['Supine, arm on a board at 90° or less, prepped into the field if your unit does','Surgeon on the operated side, assistant opposite'],
kit:['Skin hooks or retractors; Langenbeck retractors for the axilla','Diathermy and an energy device','Fine ligatures and clips','Suction drain','Absorbable sutures for flap fixation and skin'],
standby:['Vascular instruments and 5-0 Prolene','Nerve stimulator if available']
},

consent:{
note:`Consent for [[left]] modified radical mastectomy
Diagnosis and indication explained: [[__ with biopsy-proven axillary nodal disease]], MDT decision
Nature of operation explained: removal of the whole breast including the nipple and the lymph nodes from the armpit under general anaesthesia; drain in the armpit
Alternatives discussed: [[axillary radiotherapy instead of clearance where suitable]]; [[breast conservation with clearance]]; [[reconstruction]]
Benefits: removal of the cancer and the involved nodes; staging to guide further treatment
General risks: bleeding, haematoma, infection, anaesthetic risks
Specific risks: arm swelling (lymphoedema), seroma, numbness of the inner arm, shoulder stiffness, winged shoulder blade or weak shoulder from nerve injury, flap necrosis, chronic pain, change in body image
Risks as charted in consent form acknowledged
Patient showed good understanding, questions answered
Consent signed`,
figures:[
['Lymphoedema after axillary clearance','About 20%','Meta-analysis of 72 studies'],
['Lymphoedema at 5 years, clearance against axillary radiotherapy','24.5% against 11.9%','AMAROS, 1,425 patients']
],
versus:'Against axillary radiotherapy (AMAROS): equal axillary control and survival at 10 years, with half the lymphoedema after radiotherapy.'
},

notes:{
findings:`[[Tumour __ cm at left breast __ o'clock]]
[[Palpable level I axillary nodes, largest __ cm]]
[[No skin or chest wall involvement]]`,
procedure:`Supine, GA, [[left]] arm on board
Skin prepped & draped
Elliptical incision including nipple–areola complex
Skin flaps raised to clavicle, sternal edge, inframammary fold and anterior border of latissimus dorsi
Breast removed with pectoral fascia, axillary tail left attached
Clavipectoral fascia opened along lateral border of pectoralis minor
Axillary vein identified as upper limit, {{axillary vein intact}}
{{Long thoracic nerve identified and preserved}}
{{Thoracodorsal bundle identified and preserved}}
[[Intercostobrachial nerve preserved]]
Level I and II axillary clearance en bloc with breast
Highest node marked with [[__]] stitch
Haemostasis secured
[[Suction drain]] to axilla via separate stab incision, anchored with [[2-0 Nylon]]
Flaps fixed to pectoral fascia with [[2-0 Vicryl]] quilting sutures
Wound closed with [[3-0 Vicryl and 4-0 Monocryl]]
Dressing
{{Swab, needle and instrument counts correct}}`,
decisions:[
['Intercostobrachial divided','Intercostobrachial nerve divided as [[involved by nodes]]'],
['Level III','Level III cleared in view of [[palpable nodes]], medial to pectoralis minor'],
['No flap fixation','Flaps not fixed; additional drain to mastectomy bed']
],
deviations:[
['Vein injury',`Injury to [[tributary of]] axillary vein during clearance
Pressure applied, senior kindly scrubbed in
Repaired with [[5-0 Prolene]], {{venous return to arm preserved}}`],
['Senior called',`Senior kindly scrubbed in at [[__:__]]
[[Dr __]] continued as chief surgeon`]
],
postop:`DAT
Analgesics regular and PRN
Chart drain output
Arm and shoulder exercises as advised by physiotherapy
Inform if wound swelling, bleeding, fever or arm swelling`,
discharge:`Home [[D1 to D3]], [[with drain / after drain removal]]
FU breast clinic [[1 to 2 weeks]] for histology
Lymphoedema advice; breast care nurse for prosthesis
To return if wound swelling, redness, discharge, fever or arm swelling`
},

viva:[
['Who still needs an axillary clearance?','Proven node-positive disease the MDT will not treat otherwise. After a positive sentinel node, most patients avoid clearance: Z0011 (1–2 nodes, breast conservation; 10-year survival 86.3% against 83.6%), SENOMAC (1–2 macrometastases, including mastectomy; recurrence-free survival 89.7% against 88.7%) and AMAROS (axillary radiotherapy instead).'],
['Describe the levels.','Defined by pectoralis minor: I lateral, II behind, III medial up to the apex. A standard clearance takes I and II.'],
['Which nerves must you find, and what happens if you injure them?','Long thoracic: winged scapula. Thoracodorsal: weak latissimus, and the latissimus flap is lost. Intercostobrachial: numb inner arm. Medial pectoral: pectoralis major wasting.'],
['How common is lymphoedema?','About one in five after clearance against 5.6% after sentinel node biopsy (meta-analysis of 72 studies). In AMAROS, 24.5% after clearance against 11.9% after axillary radiotherapy at 5 years.'],
['Why not go above the axillary vein?','The brachial plexus lies there, and higher dissection increases lymphoedema without oncological benefit.']
],

sources:{
steps:[
'No senior template. Technique: standard modified radical mastectomy (Patey or Auchincloss) with level I–II clearance.',
'<a href="https://doi.org/10.1001/jama.2017.11470">Giuliano AE et al. ACOSOG Z0011, 10-year overall survival. JAMA 2017;318:918–926</a>.',
'<a href="https://doi.org/10.1056/NEJMoa2313487">de Boniface J et al. Omitting axillary dissection in breast cancer with sentinel-node metastases (SENOMAC). N Engl J Med 2024;390:1163–1175</a>.',
'<a href="https://doi.org/10.1200/JCO.22.01565">Bartels SAL et al. AMAROS 10-year results. J Clin Oncol 2023;41:2159–2165</a>.',
'Tips marked with a lamp are craft points. Treat them as unverified until you have tried them.'],
anatomy:['Standard texts.'],
pitfalls:['<a href="https://doi.org/10.1016/S1470-2045(13)70076-7">DiSipio T et al. Incidence of arm lymphoedema after breast cancer: systematic review and meta-analysis. Lancet Oncol 2013;14:500–515</a>.'],
setup:['Common practice; correct to your unit’s.'],
consent:['DiSipio 2013 and AMAROS 2023, as above.'],
notes:['Wording is common practice for you to correct: no senior template yet. Orders and discharge use common HA short forms.'],
viva:['Z0011, SENOMAC, AMAROS and DiSipio, as above.','<a href="https://doi.org/10.1159/000360928">Ebner F et al. Should a drain be placed in early breast cancer surgery? Breast Care 2014;9:116–122</a>.','<a href="https://doi.org/10.5604/01.3001.0015.8569">Parikshith Manjunath P et al. Flap fixation RCT. Pol Przegl Chir 2022</a>.']
},

dg:{setup:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Theatre set-up for breast surgery on the left side">
<g fill="none" stroke="var(--muted-text)" stroke-width="1.5"><circle cx="170" cy="24" r="14"/><path d="M122 44H218Q226 44 226 52V188Q226 196 218 196H122Q114 196 114 188V52Q114 44 122 44Z"/><path d="M136 196L108 288M204 196L232 288"/><path d="M122 58H40"/></g>
<rect x="226" y="48" width="104" height="18" rx="3" fill="none" stroke="var(--muted-text)" stroke-width="1.5"/>
<path d="M226 57H322" stroke="var(--muted-text)" stroke-width="1.5"/>
<circle cx="196" cy="96" r="18" fill="none" stroke="var(--accent-text)" stroke-width="2"/>
<g fill="var(--surface-high)" stroke="var(--border)" stroke-width="1"><rect x="244" y="96" width="84" height="30" rx="4"/><rect x="12" y="96" width="84" height="30" rx="4"/><rect x="244" y="232" width="84" height="30" rx="4"/></g>
<text class="b" x="286" y="115" text-anchor="middle">Surgeon</text><text class="b" x="54" y="115" text-anchor="middle">Assistant</text><text class="b" x="286" y="251" text-anchor="middle">Scrub nurse</text>
<text class="b" x="228" y="38">Arm board, ≤ 90°</text>
<path d="M214 104L242 140" fill="none" stroke="var(--muted-text)" stroke-width="1"/><text class="b" x="244" y="152">Operated</text><text x="244" y="166">breast</text>
</svg><figcaption>Shown for a left breast. Supine, the arm on the operated side on a board abducted to no more than 90° to protect the brachial plexus; surgeon on the operated side, assistant opposite. Common practice.</figcaption></figure>`, anat:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Axillary clearance: levels relative to pectoralis minor and the nerves to preserve">
<path d="M14 46H330" stroke="var(--muted-text)" stroke-width="10" stroke-linecap="round"/>
<path d="M14 46H330" stroke="var(--surface)" stroke-width="6" stroke-linecap="round"/>
<rect x="112" y="40" width="44" height="170" rx="6" fill="var(--surface-high)" stroke="var(--muted-text)" stroke-width="1.25"/>
<rect x="74" y="64" width="194" height="200" rx="10" fill="none" stroke="var(--accent-text)" stroke-width="1.25" stroke-dasharray="3 3"/>
<g fill="none" stroke="var(--text)" stroke-width="2" stroke-linecap="round"><path d="M64 62V286"/><path d="M262 62Q266 170 258 286"/><path d="M40 132Q170 112 326 126"/></g>
<text class="b" x="170" y="34" text-anchor="middle">Axillary vein: upper limit</text>
<text class="b" x="134" y="228" text-anchor="middle">Pec minor</text>
<text x="92" y="90" text-anchor="middle">III</text><text x="134" y="90" text-anchor="middle">II</text><text x="200" y="90" text-anchor="middle">I</text>
<text class="b" x="8" y="176">Long</text><text x="8" y="190">thoracic</text><text x="8" y="204">nerve</text>
<text class="b" x="272" y="200">Thoraco-</text><text x="272" y="214">dorsal</text><text x="272" y="228">bundle</text>
<text class="b" x="272" y="100">Intercosto-</text><text x="272" y="114">brachial</text>
<text x="96" y="282">Levels I–II cleared (dashed)</text>
</svg><figcaption>Schematic of the axilla with the arm abducted: chest wall (medial) on your left, arm (lateral) on your right, axillary vein along the top. Level I lies lateral to pectoralis minor, level II behind it, level III medial to it. Keep the long thoracic nerve on the chest wall, the thoracodorsal bundle on the posterior wall, and the intercostobrachial nerve if you can. Standard anatomy.</figcaption></figure>`}
});
