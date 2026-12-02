P.push({
id:'wide-local-excision', team:'BRS', name:'Wide local excision of breast', aka:'wide local excision wle lumpectomy breast conserving surgery bcs partial mastectomy wire localisation guidewire magseed seed localisation cavity shave margins orientation clips',
system:'Breast', list:'elective', approach:'Open',
aim:'Remove the cancer with a clear margin and a good shape, localised accurately, orientated for the pathologist, and marked for radiotherapy.',
status:'Draft 0.1 · 02/12/2026 · sourced, not yet tested by you in theatre',
houseHead:['Step','House','Guideline and trials'],

steps:[
{t:'Checks and marking', how:'WHO checklist. Side and site marked. Imaging on the screen: the lesion, any clip, and the localisation (wire or seed) placed before surgery for an impalpable lesion. Know whether a sentinel node biopsy is planned.', why:'Most errors in breast surgery are wrong side, wrong site, or the lesion not in the specimen. Check them before the knife.'},
{t:'Position', how:'Supine, general anaesthesia, the arm on the operated side on a board at no more than 90°.', why:'More abduction stretches the brachial plexus.'},
{t:'Incision', how:'Curvilinear incision over the lesion (house), placed so it could be included in a mastectomy later if needed.', why:'A curvilinear incision follows the skin tension lines and heals with a better scar; one sited badly makes a later mastectomy awkward.'},
{t:'Find the lesion', how:'Palpable: by feel. Impalpable: follow the wire, or the seed with its probe. Intraoperative ultrasound where available.', why:'In meta-analyses of RCTs, ultrasound guidance gave more clear margins than wire guidance; seed techniques were non-inferior to wire.'},
{t:'Excise', how:'Excise the lesion with a rim of normal tissue, down to the pectoral fascia if the lesion is deep (house: with or without the fascia). Keep the specimen in one piece; do not cut into it.', why:'A specimen cut into cannot be assessed for margins.'},
{t:'Orientate and X-ray', how:'House: 2-0 silk stitches, two short superiorly and two long laterally. Specimen X-ray for an impalpable lesion: the lesion and its marker must be in the specimen.', why:'The pathologist reports which margin is close; without orientation a positive margin means re-excising the whole cavity.', tip:'Check your unit’s stitch convention before you tie: “short superior, long lateral” is common but not universal.'},
{t:'Shave the cavity', how:'Take a further shave of each cavity wall, labelled by side.', why:'In an RCT, cavity shaves halved positive margins (19% against 34%) and second operations for margins (10% against 21%). Not in the house template: see the table.'},
{t:'Haemostasis and clips', how:'Haemostasis. House: four metal clips to the cavity walls.', why:'Clips mark the tumour bed for the radiotherapy boost.'},
{t:'Close', how:'House: breast tissue apposed with 2-0 Vicryl; irrigate with water; skin with 3-0 Vicryl and 4-0 Monocryl; Steri-Strips and dressing. No drain.', why:'Apposing the gland avoids a dent. A drain is not needed after a wide local excision: see the table.'}
],
house:[
['Incision','Curvilinear over the lesion','Standard practice.'],
['Localisation','Not in the template','Review of RCTs and cohorts (2023): radioactive seed non-inferior to wire; ultrasound guidance gave more clear margins in meta-analyses of RCTs; magnetic and radar devices comparable in cohorts.'],
['Margins','Not in the template','SSO–ASTRO 2014: no ink on tumour is adequate for invasive cancer with whole-breast radiotherapy; wider margins did not lower recurrence. DCIS: 2 mm (SSO–ASTRO–ASCO 2016).'],
['Cavity shave','Not in the template','RCT (235 patients): positive margins 19% against 34%; second operation 10% against 21%; no difference in complications. The steps include it.'],
['Orientation','2-0 silk: two short superior, two long lateral','Unit convention; agree it with your pathologists.'],
['Cavity clips','Four metal clips','Common practice to guide the radiotherapy boost.'],
['Irrigation','Water','No clinical evidence either way.'],
['Drain','Minivac drain','Review of systematic reviews: a drain lowers seroma but lengthens stay; omitting it after wide local excision and sentinel node biopsy is possible, at the cost of more clinic aspirations. The steps leave it out.']
],

anatomy:{
points:[
'Extent: clavicle to inframammary fold, sternal edge to mid-axillary line, with the axillary tail running up into the axilla.',
'Cooper’s ligaments run from the deep fascia to the skin; tumour involving them dimples the skin.',
'The breast lies on the pectoral fascia over pectoralis major, separated by the loose retromammary space.',
'Blood supply: internal thoracic perforators medially, lateral thoracic artery laterally, and intercostal perforators.',
'Location is given by side, clock face and distance from the nipple: the template’s L4H is the left breast at 4 o’clock.'
],
table:{title:'Margin targets with whole-breast radiotherapy', head:['Disease','Adequate margin','Source'], rows:[
['Invasive cancer','No ink on tumour','SSO–ASTRO 2014'],
['DCIS','2 mm','SSO–ASTRO–ASCO 2016'],
['Ink on tumour (either)','Re-excision','Both guidelines']
]},
danger:[
'Pectoralis major and the chest wall under a deep lesion.',
'Skin over a superficial lesion: too thin and it necroses, too thick and the margin is close.',
'The wire: cut or pulled out, it no longer guides you.',
'Lateral thoracic vessels near the axillary tail.'
]
},

pitfalls:[
{t:'Lesion not in the specimen', a:'Specimen X-ray for every impalpable lesion; compare with the films.', r:'Re-explore the cavity guided by the X-ray. If still missing, close, image after surgery, and plan again. Tell the patient.'},
{t:'Wire cut or dislodged', a:'Deliver the wire tip into the wound early and keep it in the specimen.', r:'Use the films, the clip and ultrasound to find the lesion; specimen X-ray before you close.'},
{t:'Positive margin', a:'Orientate, shave the cavity, keep the specimen intact.', r:'Re-excise the named margin at a second operation; mastectomy if margins stay positive.'},
{t:'Haematoma', a:'Careful haemostasis before closure.', r:'Expanding: evacuate in theatre.'},
{t:'Poor shape', a:'Appose the gland; plan oncoplastic techniques for larger resections.', r:'Refer for reshaping or volume replacement later.'}
],
call:['Lesion not in the specimen','Tumour involving skin or chest wall','Wire lost','Excision large for the breast size'],

setup:{
theatre:['Supine, arm on a board at 90° or less','Imaging on the screen','Surgeon on the operated side, assistant opposite'],
kit:['Localisation probe if seed-localised','Specimen X-ray available','2-0 silk for orientation','Metal clips','2-0 Vicryl; 3-0 Vicryl and 4-0 Monocryl for skin','Steri-Strips'],
standby:['Intraoperative ultrasound','Blue dye and gamma probe if sentinel node biopsy planned']
},

consent:{
note:`Consent for [[left]] wide local excision [[with wire / seed localisation]] [[and sentinel lymph node biopsy]]
Diagnosis and indication explained: [[invasive ductal carcinoma, left breast 4 o'clock, MDT decision for breast-conserving surgery]]
Nature of operation explained: removal of the cancer with a rim of normal breast under general anaesthesia; metal clips left in the cavity to guide radiotherapy
Alternatives discussed: mastectomy, with or without reconstruction; [[primary endocrine therapy]]
Benefits: removal of the cancer while conserving the breast; with radiotherapy, survival equal to mastectomy
General risks: bleeding, haematoma, infection, anaesthetic risks
Specific risks: further operation if the margins are not clear, change in breast shape and asymmetry, seroma, numbness around the scar, need for radiotherapy afterwards
Risks as charted in consent form acknowledged
Patient showed good understanding, questions answered
Consent signed`,
figures:[
['Second operation for margins, without cavity shave','21%','RCT, 235 patients'],
['Second operation for margins, with cavity shave','10%','Same RCT'],
['Positive margins, without and with shave','34% and 19%','Same RCT']
],
versus:'Against mastectomy: with whole-breast radiotherapy, breast conservation gives equal survival; the price is radiotherapy and a chance of further surgery for margins.'
},

notes:{
findings:`[[2 cm firm lesion at left breast 4 o'clock, 3 cm from nipple]]
[[Specimen X-ray: lesion and clip within specimen]]`,
procedure:`Supine, GA, [[left]] arm on board
Skin prepped & draped
Curvilinear incision over [[L4H]]
[[Wire / seed]] localised lesion identified
Wide local excision performed [[with prepectoral fascia]]
Orientation marked with 2-0 silk stitches (2 short stitches superiorly, 2 long stitches laterally)
{{Specimen X-ray: lesion and marker within specimen}}
Cavity shave margins taken: [[superior, inferior, medial, lateral, deep]], labelled separately
Haemostasis secured
Metal clips x4 applied to cavity walls
Breast tissue apposed with 2-0 Vicryl
Wound irrigation with water
Wound closed with 3-0 Vicryl / 4-0 Monocryl
Steri-Strips, dressing
{{Swab, needle and instrument counts correct}}`,
decisions:[
['Drain (house)','Minivac drain inserted'],
['Sentinel node biopsy','See sentinel node biopsy note'],
['Palpable, no localisation','Lesion palpable, excised under palpation guidance']
],
deviations:[
['Lesion not in specimen',`Specimen X-ray: [[lesion / marker]] not seen
Cavity re-explored, further tissue excised from [[__]] aspect
{{Repeat specimen X-ray: lesion within specimen}}`],
['Senior called',`Senior kindly scrubbed in at [[__:__]]
[[Dr __]] continued as chief surgeon`]
],
postop:`DAT
Analgesics regular and PRN
[[Wound check, dressing intact]]
Encourage arm and shoulder exercises
Inform if wound swelling, bleeding or fever`,
discharge:`Home [[same day / D1]]
FU breast clinic [[1 to 2 weeks]] for histology and margins
[[Refer oncology for radiotherapy as per MDT]]
To return if wound swelling, redness, discharge or fever`
},

viva:[
['What margin do you need?','Invasive cancer with whole-breast radiotherapy: no ink on tumour (SSO–ASTRO 2014; wider margins did not lower recurrence). DCIS: 2 mm (SSO–ASTRO–ASCO 2016). Ink on tumour means re-excision.'],
['How can you reduce re-excision?','Cavity shave margins: an RCT halved positive margins (34% to 19%) and second operations (21% to 10%). Also accurate localisation, intraoperative ultrasound, specimen X-ray, and orientation so only the named margin is re-excised.'],
['Wire or seed?','Radioactive seeds were non-inferior to wire in RCTs; magnetic and radar devices look comparable in cohorts and decouple radiology from theatre scheduling. Ultrasound guidance gave more clear margins in meta-analyses of RCTs.'],
['Why leave clips in the cavity?','To mark the tumour bed for the radiotherapy boost, especially after the gland has been moved to close the cavity.'],
['Contraindications to breast conservation?','Multicentric disease that cannot be removed with acceptable shape, persistently positive margins, inability to have radiotherapy (previous chest wall radiotherapy, some connective tissue disorders, pregnancy at the time it would be given), and patient preference.'],
['Do you drain after a wide local excision?','No routine drain: a drain reduces seroma but lengthens stay, and omitting it after wide local excision and sentinel node biopsy is possible; more patients need a clinic aspiration.']
],

sources:{
steps:[
'House technique: senior’s CMS personal template “Breast Lumpectomy” (YO Templates). Steps follow the newest evidence; the template’s drain is a decision line and its cavity shave is added.',
'<a href="https://doi.org/10.1056/NEJMoa1504473">Chagpar AB et al. A randomized, controlled trial of cavity shave margins in breast cancer. N Engl J Med 2015;373:503–510</a>.',
'<a href="https://doi.org/10.3390/cancers15041173">Banys-Paluchowski M et al. Localization techniques for non-palpable breast lesions: current status. Cancers 2023;15:1173</a>.',
'Tips marked with a lamp are craft points. Treat them as unverified until you have tried them.'],
anatomy:[
'<a href="https://doi.org/10.1245/s10434-014-3481-4">Moran MS et al. SSO–ASTRO consensus guideline on margins in invasive breast cancer. Ann Surg Oncol 2014;21:704–716</a>.',
'<a href="https://doi.org/10.1245/s10434-016-5449-z">Morrow M et al. SSO–ASTRO–ASCO consensus guideline on margins in DCIS. Ann Surg Oncol 2016;23:3801–3810</a>.',
'Breast anatomy: standard texts.'],
pitfalls:['Chagpar 2015, as above.','Management of a missed lesion: common practice.'],
setup:['Common practice; correct to your unit’s.'],
consent:['Chagpar 2015, as above.'],
notes:['Wording follows the senior’s CMS template “Breast Lumpectomy”, with cavity shave and specimen X-ray added and the drain moved to a decision line. Orders and discharge use common HA short forms.'],
viva:['Moran 2014, Morrow 2016, Chagpar 2015 and Banys-Paluchowski 2023, as above.','<a href="https://doi.org/10.1159/000360928">Ebner F et al. Should a drain be placed in early breast cancer surgery? Breast Care 2014;9:116–122</a>.','Contraindications to breast conservation: standard teaching.']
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
</svg><figcaption>Shown for a left breast. Supine, the arm on the operated side on a board abducted to no more than 90° to protect the brachial plexus; surgeon on the operated side, assistant opposite. Common practice.</figcaption></figure>`, anat:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Left breast clock face with a lesion at 4 o’clock, curvilinear incision and specimen orientation stitches">
<circle cx="170" cy="150" r="110" fill="none" stroke="var(--muted-text)" stroke-width="1.5"/>
<path d="M250 76Q280 50 300 24" fill="none" stroke="var(--muted-text)" stroke-width="1.5" stroke-dasharray="4 3"/>
<g stroke="var(--muted-text)" stroke-width="1" stroke-dasharray="3 3"><path d="M170 40V260M60 150H280"/></g>
<circle cx="170" cy="150" r="16" fill="var(--surface-high)" stroke="var(--text)" stroke-width="1.5"/>
<circle cx="230.6" cy="185" r="12" fill="var(--surface-high)" stroke="var(--text)" stroke-width="1.5"/>
<path d="M253.7 177.2A88 88 0 0 1 235.4 208.9" fill="none" stroke="var(--accent-text)" stroke-width="3" stroke-linecap="round"/>
<text class="b" x="170" y="34" text-anchor="middle">12</text><text class="b" x="288" y="154">3</text><text class="b" x="170" y="276" text-anchor="middle">6</text><text class="b" x="48" y="154" text-anchor="end">9</text>
<text class="b" x="296" y="16" text-anchor="end">Axillary tail</text>
<text class="b" x="92" y="100">Medial</text><text class="b" x="214" y="100">Lateral</text>
<path d="M226 196L234 233" fill="none" stroke="var(--muted-text)" stroke-width="1"/>
<text class="b" x="214" y="246">Lesion at 4 o’clock</text><text x="214" y="260">(L4H), incision</text><text x="214" y="274">curved over it</text>
<rect x="16" y="246" width="56" height="38" rx="2" fill="none" stroke="var(--text)" stroke-width="1.25"/>
<g stroke="var(--accent-text)" stroke-width="2" stroke-linecap="round"><path d="M34 246V240M44 246V240M72 258H84M72 270H84"/></g>
<text x="16" y="236">Sup: 2 short</text><text x="16" y="298">Lat: 2 long</text>
</svg><figcaption>Left breast from the front: the patient’s left (lateral) is on your right, so 3 o’clock is lateral. The template’s lesion at 4 o’clock sits in the lower outer quadrant; the incision curves over it. Inset: the house orientation stitches, two short superiorly and two long laterally.</figcaption></figure>`}
});
