P.push({
id:'sentinel-node-biopsy', team:'BRS', name:'Sentinel lymph node biopsy', aka:'sentinel lymph node biopsy slnb sentinel node axilla blue dye patent blue isotope technetium gamma probe icg magtrace spio sound insema z0011 senomac amaros',
system:'Breast', list:'elective', approach:'Open',
aim:'Find and remove every node that is hot, blue or abnormal through a small axillary incision, and stage the axilla without a clearance.',
status:'Draft 0.1 · 02/12/2026 · sourced, not yet tested by you in theatre',
houseTitle:'Practice and evidence', houseLead:'No senior template for this yet. The steps follow the newest evidence; the middle column is common practice for you to correct to your consultant’s.', houseHead:['Step','Common practice','Evidence'],

steps:[
{t:'Confirm it is needed', how:'Clinically node-negative with a normal axillary ultrasound. Check the MDT has considered omitting it: in small tumours with a negative ultrasound, two RCTs found omission non-inferior.', why:'SOUND (tumours up to 2 cm) and INSEMA (T1–2, breast conservation) showed no survival cost from skipping axillary surgery where the result would not change treatment.'},
{t:'Tracer', how:'Radioisotope injected before surgery as per protocol; in theatre, blue dye injected around the areola, then massage the breast for a few minutes. Alternatives: indocyanine green or a magnetic tracer.', why:'A dual technique (isotope and blue) was used in NSABP B-32.'},
{t:'Find the hot spot', how:'Gamma probe over the axilla to locate the hot spot.', why:'Places the incision over the node.'},
{t:'Incision', how:'Short transverse incision in the axillary hairline over the hot spot, placed so it can be included in a later clearance or mastectomy.', why:'A well-placed incision gives direct access and a hidden scar.'},
{t:'Find the node', how:'Through the clavipectoral fascia; follow any blue lymphatic and the probe signal to the node. Remove each node that is hot, blue or palpably abnormal.', why:'A node can be hot without being blue, and the reverse; and a node replaced by tumour may take up neither.', tip:'Keep the probe angled away from the injection site, or shine-through from the breast mimics a hot node.'},
{t:'Check the bed', how:'Re-check the bed with the probe and remove further nodes that remain hot (common practice: above 10% of the hottest ex vivo count). Palpate for any hard node.', why:'Leaving a sentinel node behind is how false negatives happen.'},
{t:'Label and send', how:'Record ex vivo counts; send each node separately, labelled.', why:'The pathologist and MDT need to know how many nodes and which were positive.'},
{t:'Close', how:'Haemostasis; close the clavipectoral fascia loosely if your unit does; subcuticular absorbable suture. No drain.', why:'A drain is not needed after sentinel node biopsy.'}
],
house:[
['Sentinel node or clearance (node-negative)','Sentinel node biopsy','NSABP B-32 (5,611 patients): with negative sentinel nodes, sentinel biopsy alone matched clearance for 8-year survival (90.3% against 91.8%, not significant).'],
['Omitting axillary surgery','MDT decision','SOUND (1,405 patients, tumours up to 2 cm, negative ultrasound): 5-year distant disease-free survival 98.0% without surgery against 97.7% with. INSEMA (4,858 patients, T1–2): invasive disease-free survival 91.9% against 91.7%; axillary recurrence 1.0% against 0.3%.'],
['One or two positive nodes','No clearance for most','Z0011, SENOMAC, and AMAROS (axillary radiotherapy instead): see modified radical mastectomy.'],
['Tracer','Isotope and blue dye','B-32 used both; allergic reactions, mostly to blue dye, were its commonest adverse events.'],
['Drain','No drain','Review of systematic reviews: omitting a drain after sentinel node biopsy is possible.']
],

anatomy:{
points:[
'The sentinel node is the first node draining the tumour, usually in level I of the low axilla, below the axillary vein.',
'Breast lymph drains mainly to the axilla; a minority drains to the internal mammary chain.',
'The clavipectoral fascia covers the axilla; the nodes lie in the fat beneath it.',
'Intercostobrachial nerve runs through the low axilla; keep it if you can.',
'Lateral thoracic vessels run along the medial wall near the sentinel nodes.'
],
table:{title:'What to do with the sentinel result', head:['Finding','Usual next step','Trial'], rows:[
['Negative','No further axillary surgery','NSABP B-32'],
['1–2 positive, breast conservation','No clearance','Z0011'],
['1–2 macrometastases, including mastectomy','No clearance, nodal radiotherapy','SENOMAC'],
['Positive, radiotherapy preferred','Axillary radiotherapy','AMAROS']
]},
danger:[
'Axillary vein above: do not go hunting high.',
'Intercostobrachial nerve.',
'Long thoracic nerve on the medial wall if you dissect deep.',
'Lateral thoracic vessels.'
]
},

pitfalls:[
{t:'No node found', a:'Check the tracer was injected and the probe is set to the right isotope.', r:'Extend the search with the probe and palpation; remove any suspicious node; if none, an MDT decision (sampling or clearance).'},
{t:'Shine-through from the breast', a:'Angle the probe away from the injection site.', r:'Re-check counts with the probe pointing laterally.'},
{t:'Anaphylaxis to blue dye', a:'Know the patient’s allergies; anaesthetist aware.', r:'Stop, adrenaline, resuscitate; skin blue-green and hypotension can mask each other.'},
{t:'Seroma or haematoma', a:'Haemostasis; small dissection.', r:'Aspirate or evacuate if symptomatic.'},
{t:'Leaving a sentinel behind', a:'Re-check the bed; palpate.', r:'False negatives are reduced by removing all hot, blue or abnormal nodes.'}
],
call:['No sentinel node found','A grossly abnormal node','Anaphylaxis','Bleeding from a vessel near the axillary vein'],

setup:{
theatre:['Supine, arm on a board at 90° or less','Surgeon on the operated side, assistant opposite','Gamma probe set to the isotope used'],
kit:['Gamma probe with a sterile sheath','Blue dye (or ICG or magnetic tracer) and a fine needle','Small self-retaining retractor','Specimen pots, one per node','Absorbable sutures for skin'],
standby:['Adrenaline and anaphylaxis drugs','Instruments to extend to a clearance if planned']
},

consent:{
note:`Consent for [[left]] sentinel lymph node biopsy
Indication explained: staging of the armpit nodes for [[invasive breast cancer]], with a normal ultrasound
Nature of operation explained: injection of tracer and blue dye, then removal of one to a few lymph nodes from the armpit through a small cut
Alternatives discussed: [[omitting axillary surgery where it will not change treatment]]; [[axillary clearance]]
Benefits: accurate staging with much less arm morbidity than clearance
General risks: bleeding, infection, anaesthetic risks
Specific risks: allergic reaction to the blue dye (rarely severe), blue-green urine and skin staining for a time, seroma, numbness of the inner arm, arm swelling (lymphoedema), further surgery or radiotherapy if nodes are positive, false-negative result
Risks as charted in consent form acknowledged
Patient showed good understanding, questions answered
Consent signed`,
figures:[
['Lymphoedema after sentinel node biopsy','5.6%','Meta-analysis, 18 studies'],
['Axillary recurrence at 5 years, sentinel biopsy against none','0.3% against 1.0%','INSEMA'],
['8-year survival, sentinel alone against clearance (node-negative)','90.3% against 91.8%','NSABP B-32, not significant']
],
versus:'Against clearance: lymphoedema about 5.6% against about 20%. Against omitting surgery: a small rise in axillary recurrence without a survival cost in SOUND and INSEMA, but no nodal stage to guide treatment.'
},

notes:{
findings:`[[2 hot and blue nodes, ex vivo counts __ and __]]
[[No palpable abnormal node]]
[[Background count in axilla < 10% of hottest node]]`,
procedure:`Supine, GA, [[left]] arm on board
[[Radioisotope injected pre-op]]
[[2 ml]] blue dye injected [[periareolar]], breast massaged
Skin prepped & draped
Hot spot localised with gamma probe
Transverse incision in axillary hairline
Clavipectoral fascia opened
[[2]] sentinel nodes identified ([[hot and blue]]) and excised, sent separately with ex vivo counts
{{Axillary bed re-checked with probe and palpation: no residual hot or abnormal node}}
[[Intercostobrachial nerve preserved]]
Haemostasis secured
Wound closed with [[3-0 Vicryl and 4-0 Monocryl]]
Dressing
{{Swab, needle and instrument counts correct}}`,
decisions:[
['ICG or magnetic tracer','[[ICG / magnetic tracer]] used instead of blue dye; nodes identified with [[camera / probe]]'],
['Non-sentinel node','Additional palpably abnormal node excised and sent separately'],
['With wide local excision','Performed with wide local excision, see that note']
],
deviations:[
['No sentinel node found',`No hot or blue node identified after [[__ min]]
[[Palpable node sampled]]
Senior kindly scrubbed in`],
['Senior called',`Senior kindly scrubbed in at [[__:__]]
[[Dr __]] continued as chief surgeon`]
],
postop:`DAT
Analgesics regular and PRN
Warn: urine may be blue-green for 24 to 48 h
Arm and shoulder exercises
Inform if wound swelling, bleeding or fever`,
discharge:`Home [[same day]]
FU breast clinic [[1 to 2 weeks]] for histology
To return if wound swelling, redness, discharge, fever or arm swelling`
},

viva:[
['Who can skip sentinel node biopsy?','Patients whose axillary result will not change treatment: SOUND (tumours up to 2 cm with a negative axillary ultrasound) and INSEMA (T1–2 having breast conservation) found omission non-inferior. Usually older, ER-positive, HER2-negative, small tumours. An MDT decision.'],
['One positive sentinel node after a wide local excision: clearance?','Usually not. Z0011: with 1–2 positive nodes, breast conservation and whole-breast radiotherapy, 10-year survival was 86.3% without clearance against 83.6% with. SENOMAC extends this to 1–2 macrometastases including mastectomy, mostly with nodal radiotherapy. AMAROS: axillary radiotherapy matches clearance with half the lymphoedema.'],
['Why use two tracers?','Isotope and blue dye together were the technique in NSABP B-32; each finds nodes the other misses. Indocyanine green and magnetic tracers avoid radioactivity and blue dye.'],
['What is a false negative and how do you reduce it?','A negative sentinel biopsy when other nodes contain cancer. Remove every hot, blue or palpable node, re-check the bed, and use dual tracers.'],
['After neoadjuvant chemotherapy?','Sentinel node biopsy is standard for patients node-negative before chemotherapy and feasible in those who convert from node-positive to node-negative; trials are testing omitting axillary surgery in excellent responders.']
],

sources:{
steps:[
'No senior template. Technique: standard dual-tracer sentinel node biopsy.',
'<a href="https://doi.org/10.1001/jamaoncol.2023.3759">Gentilini OD et al. Sentinel lymph node biopsy vs no axillary surgery (SOUND). JAMA Oncol 2023;9:1557–1564</a>.',
'<a href="https://doi.org/10.1056/NEJMoa2412063">Reimer T et al. Axillary surgery in breast cancer: primary results of the INSEMA trial. N Engl J Med 2025;392:1051–1064</a>.',
'<a href="https://doi.org/10.1016/S1470-2045(10)70207-2">Krag DN et al. NSABP B-32 overall survival. Lancet Oncol 2010;11:927–933</a>.',
'The 10% rule for further hot nodes is common practice, not trial-derived.',
'Tips marked with a lamp are craft points. Treat them as unverified until you have tried them.'],
anatomy:['<a href="https://doi.org/10.1001/jama.2017.11470">Giuliano AE et al. Z0011 10-year results. JAMA 2017</a>; <a href="https://doi.org/10.1056/NEJMoa2313487">SENOMAC. N Engl J Med 2024</a>; <a href="https://doi.org/10.1200/JCO.22.01565">AMAROS 10-year. J Clin Oncol 2023</a>.','Axillary anatomy: standard texts.'],
pitfalls:['B-32, as above: allergic reactions mostly to blue dye.','Anaphylaxis management: standard resuscitation.'],
setup:['Common practice; correct to your unit’s.'],
consent:['<a href="https://doi.org/10.1016/S1470-2045(13)70076-7">DiSipio T et al. Lymphoedema meta-analysis. Lancet Oncol 2013</a>.','INSEMA and B-32, as above.'],
notes:['Wording is common practice for you to correct: no senior template yet. Orders and discharge use common HA short forms.'],
viva:['SOUND, INSEMA, B-32, Z0011, SENOMAC and AMAROS, as above.','<a href="https://doi.org/10.4048/jbc.2025.0290">Park WK et al. Axillary surgery in breast cancer: evidence-based de-escalation. J Breast Cancer 2026;29:17–32</a>: neoadjuvant setting.']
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
</svg><figcaption>Shown for a left breast. Supine, the arm on the operated side on a board abducted to no more than 90° to protect the brachial plexus; surgeon on the operated side, assistant opposite. Common practice.</figcaption></figure>`, anat:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Sentinel node biopsy: periareolar injection and lymphatic drainage to the first axillary node">
<path d="M200 30H330" stroke="var(--muted-text)" stroke-width="8" stroke-linecap="round"/>
<path d="M200 30H330" stroke="var(--surface)" stroke-width="4" stroke-linecap="round"/>
<circle cx="124" cy="186" r="96" fill="none" stroke="var(--muted-text)" stroke-width="1.5"/>
<circle cx="124" cy="186" r="16" fill="var(--surface-high)" stroke="var(--text)" stroke-width="1.5"/>
<g fill="var(--accent-text)"><circle cx="124" cy="160" r="3"/><circle cx="150" cy="186" r="3"/><circle cx="124" cy="212" r="3"/><circle cx="98" cy="186" r="3"/></g>
<path d="M140 172Q200 130 230 96Q252 72 270 64" fill="none" stroke="var(--accent-text)" stroke-width="1.75" stroke-dasharray="5 3"/>
<circle cx="274" cy="62" r="10" fill="var(--accent-text)"/>
<g fill="none" stroke="var(--muted-text)" stroke-width="1.5"><circle cx="302" cy="74" r="8"/><circle cx="290" cy="94" r="7"/></g>
<text class="b" x="214" y="20">Axillary vein</text>
<path d="M236 180L206 126" fill="none" stroke="var(--muted-text)" stroke-width="1"/><text class="b" x="228" y="194">Lymphatic channel</text>
<text class="b" x="244" y="118">Sentinel: hot,</text><text x="244" y="132">blue or both</text>
<path d="M98 194L40 270" fill="none" stroke="var(--muted-text)" stroke-width="1"/>
<text class="b" x="8" y="284">Periareolar injection</text>
</svg><figcaption>Left breast and axilla from the front. Tracer injected around the areola drains along the breast lymphatics to the first node (or nodes) in the lower axilla, below the axillary vein. Remove every node that is hot, blue, or feels abnormal.</figcaption></figure>`}
});
