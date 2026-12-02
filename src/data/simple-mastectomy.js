P.push({
id:'simple-mastectomy', team:'BRS', name:'Simple mastectomy', aka:'simple mastectomy total mastectomy breast removal flap fixation quilting seroma drain stewart incision skin flaps',
system:'Breast', list:'elective', approach:'Open',
aim:'Remove the whole breast with the nipple and pectoral fascia, leave flaps that live and lie flat, and close the dead space.',
status:'Draft 0.1 · 02/12/2026 · sourced, not yet tested by you in theatre',
houseTitle:'Practice and evidence', houseLead:'No senior template for this yet. The steps follow the newest evidence; the middle column is common practice for you to correct to your consultant’s.', houseHead:['Step','Common practice','Evidence'],

steps:[
{t:'Checks and marking', how:'WHO checklist. Side marked with the patient sitting up, including the inframammary fold. Know whether a sentinel node biopsy or axillary surgery is planned.', why:'The fold and the ellipse are easier to judge with the breast hanging.'},
{t:'Position', how:'Supine, general anaesthesia, the arm on the operated side on a board at no more than 90°.', why:'More abduction stretches the brachial plexus.'},
{t:'Plan the ellipse', how:'A transverse or oblique ellipse that takes the nipple–areola complex and any biopsy scar. Pinch the skin to check the edges will meet without tension.', why:'Too much skin leaves dog ears and a baggy closure; too little leaves the closure under tension.'},
{t:'Raise the flaps', how:'Incise and raise the flaps under traction in the plane between subcutaneous fat and breast: up to the clavicle, medially to the sternal edge, down to the inframammary fold, laterally to the front edge of latissimus dorsi.', why:'The plane is bloodless when you are in it. Flaps cut too thin necrose; too thick and breast tissue is left behind.', tip:'Even traction on the skin hooks and counter-traction on the breast shows the plane as a pale line.'},
{t:'Take the breast off the chest wall', how:'Lift the breast off pectoralis major with its fascia, working from superomedial to inferolateral. Control the internal thoracic perforators near the sternal edge.', why:'Taking the fascia clears the deep margin; the perforators retract and bleed if cut blindly.'},
{t:'Axillary tail', how:'Include the axillary tail. Sentinel node biopsy or clearance through the same incision if planned.', why:'The tail is breast tissue and part of the specimen.'},
{t:'Orientate', how:'Orientation stitch (common practice: long lateral, short superior). Weigh the specimen if your unit records it.', why:'The pathologist needs orientation to report a close margin.'},
{t:'Haemostasis', how:'Check the chest wall and flaps under good light, including the perforators.', why:'A haematoma means a return to theatre; find the bleeding now, not at midnight.'},
{t:'Fix the flaps', how:'Quilt the flaps to the pectoralis fascia with interrupted absorbable sutures in rows, closing the dead space.', why:'In an RCT, flap fixation cut seroma from 28.6% to 5.7%; a meta-analysis found fixation without a drain gave similar seroma to a drain.'},
{t:'Drain or not', how:'With the flaps fixed, a drain is optional. Without fixation, a suction drain.', why:'A drain-free RCT is under way; its interim results showed no clear difference.'},
{t:'Close', how:'Deep dermal and subcuticular absorbable sutures; deal with any dog ear at the lateral end.', why:'A dog ear rubs under the arm and annoys the patient for years.'}
],
house:[
['Flap fixation','Not routine (confirm with your unit)','RCT (70 patients): seroma 5.7% with fixation against 28.6% without, and a shorter stay. Meta-analysis (8 studies): fixation without a drain gave similar seroma to a drain (OR 0.76).'],
['Drain','Suction drain','Drain-free RCT, interim (112 patients): clinically significant seroma 9.1% with a drain against 21% without, not significant; final results awaited.'],
['Pectoral fascia','Removed with the specimen','Standard practice for the deep margin.'],
['Skin-sparing or nipple-sparing','When immediate reconstruction is planned','Oncoplastic decision with the reconstructive surgeon.']
],

anatomy:{
points:[
'Flap limits: clavicle, sternal edge, inframammary fold and the front edge of latissimus dorsi.',
'Plane: the superficial fascia splits around the breast; the flap is raised in the layer of subcutaneous fat just superficial to the breast tissue.',
'Internal thoracic perforators pierce the intercostal spaces next to the sternum; tie or seal them.',
'Lateral thoracic vessels run along the lateral chest wall towards the axillary tail.',
'Intercostobrachial nerve crosses the axilla from the second intercostal space to the arm; injury gives numbness of the inner arm.'
],
table:{title:'Mastectomy types', head:['Type','Removes','Use'], rows:[
['Simple (total)','Breast, nipple–areola, pectoral fascia','Most mastectomies'],
['Skin-sparing','As simple, keeping most of the skin envelope','Immediate reconstruction'],
['Nipple-sparing','Breast, keeping skin and nipple–areola','Selected patients with reconstruction'],
['Modified radical','Simple mastectomy plus axillary clearance','Node-positive disease needing clearance']
]},
danger:[
'Flaps: too thin and they necrose.',
'Internal thoracic perforators at the sternal edge.',
'Pectoralis major: stay on its fascia, not in the muscle.',
'Axillary vessels and nerves if the dissection goes high in the axilla.'
]
},

pitfalls:[
{t:'Flap necrosis', a:'Stay in the plane; avoid thin flaps and tension at closure.', r:'Demarcate, then debride; small areas heal by secondary intention.'},
{t:'Haematoma', a:'Meticulous haemostasis, especially perforators; check blood pressure is normal before closing.', r:'Expanding swelling: back to theatre, evacuate, find the vessel.'},
{t:'Seroma', a:'Fix the flaps; early but gentle arm movement.', r:'Aspirate in clinic if symptomatic.'},
{t:'Residual breast tissue', a:'Follow the plane to the full limits, including the axillary tail and inframammary fold.', r:'Note it; discuss at MDT.'},
{t:'Dog ears and tension', a:'Plan the ellipse with the patient sitting; pinch test.', r:'Excise the dog ear at closure; revise later if needed.'}
],
call:['Tumour fixed to pectoralis or chest wall','Bleeding from a perforator you cannot see','Flaps that look dusky at closure','Unexpected axillary disease'],

setup:{
theatre:['Supine, arm on a board at 90° or less','Surgeon on the operated side, assistant opposite'],
kit:['Skin hooks or retractors for flap traction','Diathermy and an energy device','Absorbable sutures for flap fixation','Suction drain if used','Absorbable sutures for skin'],
standby:['Sentinel node kit if planned','Extra clips and ties for perforators']
},

consent:{
note:`Consent for [[left]] simple mastectomy [[and sentinel lymph node biopsy]]
Diagnosis and indication explained: [[__]], MDT decision for mastectomy
Nature of operation explained: removal of the whole breast including the nipple under general anaesthesia, leaving a flat scar across the chest wall
Alternatives discussed: [[breast-conserving surgery with radiotherapy]]; [[mastectomy with immediate or delayed reconstruction]]
Benefits: removal of the cancer [[and avoidance of radiotherapy in some patients]]
General risks: bleeding, haematoma, infection, anaesthetic risks
Specific risks: seroma needing aspiration, flap necrosis, numbness of the chest wall and inner arm, chronic pain, change in body image, prosthesis fitting afterwards
Risks as charted in consent form acknowledged
Patient showed good understanding, questions answered
Consent signed`,
figures:[
['Seroma with flap fixation','5.7%','RCT, 70 patients'],
['Seroma without flap fixation','28.6%','Same RCT']
],
versus:'Against breast conservation: no radiotherapy is needed in some patients, but the breast is gone. Against reconstruction: a shorter operation and recovery, without the shape.'
},

notes:{
findings:`[[Tumour __ cm at left breast __ o'clock]]
[[No skin or chest wall involvement]]`,
procedure:`Supine, GA, [[left]] arm on board
Skin prepped & draped
Elliptical incision including nipple–areola complex [[and biopsy scar]]
Skin flaps raised superiorly to clavicle, medially to sternal edge, inferiorly to inframammary fold, laterally to anterior border of latissimus dorsi
Breast removed with pectoral fascia, {{pectoralis major intact}}
Internal thoracic perforators [[ligated / sealed]]
Orientation marked with [[long stitch laterally, short stitch superiorly]]
Haemostasis secured
Flaps fixed to pectoral fascia with [[2-0 Vicryl]] quilting sutures
Wound closed with [[3-0 Vicryl and 4-0 Monocryl]]
Dressing
{{Swab, needle and instrument counts correct}}`,
decisions:[
['Drain','[[Suction drain]] inserted via separate stab incision, anchored with [[2-0 Nylon]]'],
['Sentinel node biopsy','See sentinel node biopsy note'],
['Skin-sparing','Skin-sparing mastectomy via [[periareolar]] incision for immediate reconstruction']
],
deviations:[
['Return for haematoma',`Return to theatre for haematoma at [[__ h]] post-op
Senior kindly scrubbed in
Haematoma evacuated, bleeding from [[perforator at __]] controlled`],
['Senior called',`Senior kindly scrubbed in at [[__:__]]
[[Dr __]] continued as chief surgeon`]
],
postop:`DAT
Analgesics regular and PRN
[[If drain: chart output]]
Arm and shoulder exercises as advised by physiotherapy
Inform if wound swelling, bleeding or fever`,
discharge:`Home [[D1 to D2]]
[[Drain removal plan]]
FU breast clinic [[1 to 2 weeks]] for histology
Breast care nurse: prosthesis fitting
To return if wound swelling, redness, discharge or fever`
},

viva:[
['What are the limits of a mastectomy?','Clavicle, sternal edge, inframammary fold and the front edge of latissimus dorsi, with the pectoral fascia taken as the deep margin.'],
['How do you reduce seroma?','Close the dead space: quilt the flaps to the chest wall. In an RCT this cut seroma from 28.6% to 5.7%; a meta-analysis found fixation without a drain gave similar seroma to a drain.'],
['Simple, skin-sparing or nipple-sparing?','Skin-sparing and nipple-sparing keep the envelope for immediate reconstruction; nipple-sparing needs a tumour away from the nipple. The decision is made with the reconstructive surgeon at MDT.'],
['What causes flap necrosis and how do you avoid it?','Thin flaps, tension and diathermy burns to the dermis. Stay in the plane, avoid tension, and check the flaps before closing.'],
['When is radiotherapy needed after mastectomy?','An oncological decision at MDT: typically for larger tumours or node-positive disease.']
],

sources:{
steps:[
'No senior template. Steps follow standard technique and the evidence on seroma.',
'<a href="https://doi.org/10.5604/01.3001.0015.8569">Parikshith Manjunath P et al. Effect of mastectomy flap fixation on drainage and seroma: double-blinded RCT. Pol Przegl Chir 2022;95:1–8</a>.',
'<a href="https://doi.org/10.1007/s00266-022-02814-w">Rao D et al. Flap fixation versus conventional closure with drainage after mastectomy: meta-analysis. Aesthetic Plast Surg 2022;46:1180–1188</a>.',
'<a href="https://doi.org/10.1002/jso.27577">Spiekerman van Weezelenburg MA et al. Drain-free mastectomy and flap fixation: interim analysis of an RCT. J Surg Oncol 2024;129:975–980</a>.',
'Tips marked with a lamp are craft points. Treat them as unverified until you have tried them.'],
anatomy:['Standard texts.'],
pitfalls:['Parikshith 2022 and Rao 2022, as above.'],
setup:['Common practice; correct to your unit’s.'],
consent:['Parikshith 2022, as above.'],
notes:['Wording is common practice for you to correct: no senior template yet. Orders and discharge use common HA short forms.'],
viva:['Parikshith 2022, Rao 2022, as above. Mastectomy types and radiotherapy indications: standard teaching.']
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
</svg><figcaption>Shown for a left breast. Supine, the arm on the operated side on a board abducted to no more than 90° to protect the brachial plexus; surgeon on the operated side, assistant opposite. Common practice.</figcaption></figure>`, anat:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Simple mastectomy: elliptical incision around the nipple and the limits of the skin flaps">
<rect x="70" y="40" width="200" height="226" rx="6" fill="none" stroke="var(--muted-text)" stroke-width="1.25" stroke-dasharray="5 4"/>
<circle cx="170" cy="152" r="92" fill="none" stroke="var(--muted-text)" stroke-width="1.5"/>
<ellipse cx="172" cy="152" rx="84" ry="42" transform="rotate(-18 172 152)" fill="none" stroke="var(--accent-text)" stroke-width="3"/>
<circle cx="172" cy="152" r="14" fill="var(--surface-high)" stroke="var(--text)" stroke-width="1.5"/>
<text class="b" x="170" y="30" text-anchor="middle">Clavicle</text>
<text class="b" x="170" y="290" text-anchor="middle">Inframammary fold</text>
<text class="b" x="8" y="146">Sternal</text><text x="8" y="160">edge</text>
<text class="b" x="278" y="146">Latissimus,</text><text x="278" y="160">front edge</text>
</svg><figcaption>Left breast from the front. The ellipse (accent) takes the nipple–areola complex and any biopsy scar, and is planned so the edges close without tension. Flaps are raised in the plane between subcutaneous fat and breast to the limits shown (dashed); the breast comes off pectoralis major with its fascia.</figcaption></figure>`}
});
