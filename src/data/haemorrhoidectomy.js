P.push({
id:'haemorrhoidectomy', team:'CRS', name:'Excisional haemorrhoidectomy', aka:'haemorrhoidectomy hemorrhoidectomy haemorrhoids hemorrhoids piles milligan morgan ferguson open closed ligasure energy device stapled haemorrhoidopexy pph thd hal rubber band ligation goligher grade prolapse anorectal',
system:'Anorectal', list:'elective', approach:'Open (excisional)',
aim:'Excise the prolapsing haemorrhoidal tissue and secure each pedicle, keeping bridges of skin and mucosa between the wounds and the internal sphincter intact.',
status:'Draft 0.1 · 01/12/2026 · sourced, not yet tested by you in theatre',
houseTitle:'Practice and evidence', houseLead:'No senior template yet: the middle column is common practice for you to correct to your consultant’s.', houseHead:['Step','Common practice','Guideline and trials'],

steps:[
{t:'Checks', how:'Confirm the grade, symptoms and failed treatments. Make sure rectal bleeding has been investigated as indicated. Check antithrombotics. Preoperative enema (common practice).', why:'Bleeding put down to piles may come from a cancer, and a haemorrhoidectomy will not treat it.'},
{t:'Anaesthesia and position', how:'General or spinal anaesthesia. Lithotomy, buttocks at the end of the table (or prone jack-knife). Consider a pudendal block or local infiltration.', why:'PROSPECT 2022 supports bilateral pudendal block for pain, weighing the risk of nerve injury with a blind technique.'},
{t:'Examine', how:'Proctoscope. Identify the primary piles (left lateral, right anterior and right posterior: 3, 11 and 7 o’clock in lithotomy), skin tags, fissure, fistula or any other lesion.', why:'Plan all the excisions before cutting so that bridges remain between them.'},
{t:'Grasp and plan', how:'Artery forceps on the skin component of each pile and a second on its internal part. Gentle traction everts it. Mark V-shaped skin incisions with bridges between them.', why:'The bridges of skin and mucosa are what prevent anal stenosis.'},
{t:'Excise', how:'Incise the skin in a V at the outer end and dissect the pile off the internal sphincter towards its pedicle, just superficial to the white transverse fibres of the sphincter.', why:'The internal sphincter lies directly under the pile; cutting it causes incontinence.', tip:'Lift the pile and let the sphincter fall away: the fibres look like pale, horizontal bands.'},
{t:'Secure the pedicle', how:'Transfix and ligate the pedicle at its apex with absorbable suture (common practice: 2-0 Vicryl), or seal it with an energy device, then excise the pile below the tie.', why:'The pedicle carries a terminal branch of the superior rectal artery; a slipped tie bleeds into the rectum.'},
{t:'Repeat and check the bridges', how:'Repeat for the other primary piles. Check that intact bridges remain and that the canal still admits a proctoscope easily.', why:'Too much anoderm removed means a stricture weeks later.'},
{t:'Open or closed', how:'Open (Milligan–Morgan): leave the wounds open. Closed (Ferguson): close each wound with continuous absorbable suture.', why:'Meta-analysis: closed wounds gave less pain, faster healing and less bleeding, but took longer.'},
{t:'Finish', how:'Check haemostasis. Topical agent and dressing. Send each pile for histology.', why:'Histology occasionally finds an unexpected anal lesion.'}
],
house:[
['Indication','Grade III–IV, or lower grades failing office treatment','SICCR 2020: excision remains first choice for grade III–IV (Level 1, Grade A). ESCP 2020 and ASCRS 2024 guidelines.'],
['Excision or stapled haemorrhoidopexy','Excision','eTHoS (777 patients): better quality of life over 24 months after excision; stapled less painful in the first 6 weeks; serious adverse events 9% after excision, 7% after stapling.'],
['Open or closed','Open (confirm with your unit)','SICCR meta-analysis of 11 RCTs (1,326 patients): closed had less pain, faster healing and less bleeding, but a longer operation.'],
['Energy device','Not routine (confirm with your unit)','PROSPECT 2022: Milligan–Morgan is more painful than LigaSure, ultrasonic or stapled techniques. SICCR: energy devices may reduce complications, at higher cost.'],
['Grade II–III: banding or artery ligation','Banding first','HubBLe: recurrence at 1 year 30% after artery ligation against 49% after a single banding, mainly from repeat bandings; artery ligation was more painful.'],
['Analgesia','Paracetamol and an NSAID, laxatives, topical agent','PROSPECT 2022: paracetamol with an NSAID, single-dose dexamethasone, laxatives; topical metronidazole, diltiazem, sucralfate or GTN at the surgeon’s choice; opioids for rescue only.'],
['Urinary retention','Limit IV fluids','SICCR: multimodal analgesia reduces urinary retention (Level 1, Grade B).']
],

anatomy:{
points:[
'Anal cushions: three primary positions, left lateral, right anterior and right posterior (3, 11 and 7 o’clock in lithotomy), supplied by terminal branches of the superior rectal artery.',
'Dentate line: above it, visceral innervation, so internal haemorrhoids and mucosa are insensate; below it, anoderm supplied by the inferior rectal nerve (from the pudendal), which is painful.',
'Internal sphincter: the thickened circular smooth muscle of the rectum; pale, transverse fibres directly beneath the pile.',
'External sphincter: skeletal muscle outside the intersphincteric groove, palpable at the lower border of the internal sphincter.',
'Anterior relations: urethra and prostate in men, vagina in women. Keep anterior excisions shallow.'
],
table:{title:'Goligher grade', head:['Grade','Prolapse','Usual treatment'], rows:[
['I','None; bleeding only','Fibre and fluids; banding'],
['II','Prolapses, reduces by itself','Banding; artery ligation'],
['III','Prolapses, reduced by hand','Banding, artery ligation or excision'],
['IV','Cannot be reduced','Excision']
]},
danger:[
'Internal sphincter: directly under each pile.',
'Bridges of skin and mucosa: lose them and the canal strictures.',
'Pedicle vessel: a slipped tie causes reactionary bleeding.',
'Urethra (men) and vagina (women): anterior to the canal.',
'Pudendal nerve: at risk from a blind block.'
]
},

pitfalls:[
{t:'Reactionary bleeding', a:'Transfix each pedicle securely; check haemostasis before leaving.', r:'Within 24 hours: back to theatre, under-run the pedicle. A Foley balloon in the rectum can tamponade while you arrange it.'},
{t:'Delayed bleeding', a:'Laxatives to avoid hard stool; a clear antithrombotic plan.', r:'Usually in the second week. Admit, resuscitate, examine under anaesthesia if heavy. SICCR reports massive delayed bleeding in patients on antithrombotics after banding.'},
{t:'Urinary retention', a:'Limit IV fluids; multimodal analgesia.', r:'Catheterise. Reported in 3–50%, most studies around 15%.'},
{t:'Anal stenosis', a:'Keep bridges; do not take too much anoderm.', r:'Dilators; anoplasty if established. 1–7.5% after excisional or stapled surgery.'},
{t:'Sphincter injury', a:'Stay superficial to the internal sphincter.', r:'Recognise it, call, repair. Incontinence after haemorrhoid surgery ranges 0.1–17.8%.'},
{t:'Severe pain', a:'Multimodal analgesia, topical agent, laxatives.', r:'Exclude retention, haematoma or abscess before escalating opioids.'},
{t:'Missed pathology', a:'Examine fully; investigate bleeding beforehand.', r:'Send every specimen and act on the histology.'}
],
call:['Bleeding you cannot control','Sphincter injury','An unexpected lesion','Circumferential prolapse needing more than three excisions','Anterior excision in a woman near the vagina'],

setup:{
theatre:['Lithotomy, buttocks just over the end of the table (or prone jack-knife)','Surgeon seated at the perineum; light over the shoulder','Scrub nurse beside the surgeon'],
kit:['Proctoscope and anal retractor','Artery forceps, fine scissors, diathermy','Absorbable suture for the pedicles, and for closure if closed technique','Energy device if used','Local anaesthetic for infiltration or block','Topical agent and dressing'],
standby:['Foley catheter for tamponade','Extra suture for under-running a pedicle']
},

consent:{
note:`Consent for excisional haemorrhoidectomy under [[general / spinal anaesthesia]]
Diagnosis and indication explained: [[grade III–IV haemorrhoids, symptomatic despite banding]]
Nature of operation explained: removal of the haemorrhoids through the back passage, leaving small wounds that heal over [[several weeks]]
Alternatives discussed: [[rubber band ligation]]; [[haemorrhoidal artery ligation]]; [[stapled haemorrhoidopexy]]; conservative treatment
Benefits: relief of prolapse and bleeding; lower recurrence than other procedures
General risks: bleeding, infection, deep vein thrombosis, anaesthetic risks
Specific risks: pain, urinary retention needing a catheter, bleeding including delayed bleeding needing a return to theatre, narrowing of the anus, leakage of wind or stool, recurrence, skin tags
Risks as charted in consent form acknowledged
Patient showed good understanding, questions answered
Consent signed`,
figures:[
['Urinary retention','About 15% (3–50%)','SICCR consensus: range across studies'],
['Clinically significant bleeding','0.3–6% (about 2%)','Conventional or LigaSure; reoperation 1–2%'],
['Anal stenosis','1–7.5%','After excisional or stapled surgery'],
['Incontinence to wind or stool','0.1–17.8%','Range across studies'],
['Recurrence','2.8–7.8% open; 2–8% closed','SICCR consensus']
],
versus:'Against stapled haemorrhoidopexy: less pain early, but eTHoS found better quality of life over two years with excision. Against banding: repeat bandings are common (HubBLe).'
},

notes:{
findings:`[[Three primary haemorrhoids at 3, 7 and 11 o'clock, grade III]]
[[Associated skin tags]]
[[No fissure, fistula or other lesion]]`,
procedure:`[[Lithotomy]], [[general anaesthesia]], skin prepped and draped
EUA and proctoscopy, findings as above
[[Pudendal block / local infiltration]] with [[__ ml __]]
[[Milligan–Morgan]] haemorrhoidectomy
Haemorrhoids at [[3, 7 and 11 o'clock]] grasped, V-shaped skin incisions made
Dissected off the internal sphincter, {{internal sphincter preserved}}
Pedicles transfixed with [[2-0 Vicryl]] and haemorrhoids excised
{{Adequate skin and mucosal bridges preserved}}
{{Haemostasis checked}}
[[Wounds left open]]
Dressing applied
Specimens sent for histology
{{Swab, needle and instrument counts correct}}`,
decisions:[
['Closed (Ferguson)','Wounds closed with [[3-0 Vicryl]] continuous'],
['Energy device','Haemorrhoids excised and pedicles sealed with [[LigaSure]]'],
['Skin tag excised','[[Skin tag at __ o’clock]] excised']
],
deviations:[
['Reactionary bleeding',`Return to theatre for bleeding at [[__ h]] post-op
Senior kindly scrubbed in
Bleeding from [[pedicle at __ o'clock]], under-run with [[2-0 Vicryl]]`],
['Senior called',`Senior kindly scrubbed in at [[__:__]]
[[Dr __]] continued as chief surgeon`]
],
postop:`DAT
[[Lactulose 15 ml BD]], fibre
Analgesics: [[paracetamol and NSAID]] regular; [[topical __]]
Encourage to PU; [[bladder scan if not PU by 6 h]]
Sitz bath after BO
Inform if heavy PR bleeding, fever or unable to PU`,
discharge:`Home when PU and pain controlled, [[same day / D1]]
Laxatives and analgesics as charted
FU surgical clinic [[6 weeks]], trace histology
To return if heavy bleeding, fever, unable to PU or severe pain`
},

viva:[
['Grade these haemorrhoids and match the treatment.','Goligher: I bleed without prolapse; II prolapse and reduce by themselves; III need manual reduction; IV cannot be reduced. Office treatment (banding) for I–II and many III; excision for IV, for III failing banding, and for large external components.'],
['Why excision rather than a stapled haemorrhoidopexy?','eTHoS randomised 777 patients: stapled was less painful in the first 6 weeks, but quality of life over 24 months was better after excision The authors recommend excision as the operation of choice.'],
['Banding or haemorrhoidal artery ligation for grade II–III?','HubBLe: recurrence at 1 year was 30% after artery ligation against 49% after a single banding, but most of the difference was the need for repeat banding, and artery ligation was more painful. A course of banding is reasonable first.'],
['Day 8 after haemorrhoidectomy, heavy bleeding. Management?','Resuscitate, check clotting and antithrombotics. Most settle. Persistent or heavy bleeding: examine under anaesthesia and under-run the vessel; a Foley balloon in the rectum can tamponade in the meantime.'],
['Thrombosed external haemorrhoid?','Excision within 72 hours of onset benefits most (SICCR: Level 1, Grade B). After that, conservative treatment as the pain is already settling.'],
['How do you reduce pain after haemorrhoidectomy?','PROSPECT 2022: paracetamol with an NSAID, single-dose dexamethasone, laxatives, a topical agent (metronidazole, diltiazem, sucralfate or GTN), and a pudendal block. Opioids only for rescue.'],
['How do you prevent urinary retention?','Limit IV fluids, use multimodal analgesia with less opioid, and get the patient up early (SICCR: Grade B). Catheterise if needed.']
],

sources:{
steps:[
'No senior template yet. Technique: standard Milligan–Morgan and Ferguson descriptions.',
'<a href="https://doi.org/10.1111/codi.14975">van Tol RR et al. European Society of Coloproctology: guideline for haemorrhoidal disease. Colorectal Dis 2020;22:650–662</a>.',
'<a href="https://doi.org/10.1097/DCR.0000000000003276">Hawkins AT et al. ASCRS clinical practice guidelines for the management of hemorrhoids. Dis Colon Rectum 2024;67:614–623</a>.',
'<a href="https://doi.org/10.1007/s10151-020-02149-1">Gallo G et al. SICCR consensus statement: management and treatment of hemorrhoidal disease. Tech Coloproctol 2020;24:145–164</a>.',
'<a href="https://esraeurope.org/prospect/procedures/haemorrhoidectomy-2022/summary-recommendations-27/">PROSPECT haemorrhoidectomy recommendations, 2022 update</a>.',
'Tips marked with a lamp are craft points. Treat them as unverified until you have tried them.'],
anatomy:['Standard texts. Goligher grading as widely used; ESCP notes its limits.'],
pitfalls:['SICCR consensus 2020, as above: complication rates are ranges across studies.'],
setup:['Common practice; correct to your unit’s.'],
consent:['SICCR consensus 2020, as above.','<a href="https://doi.org/10.1016/S0140-6736(16)31803-7">Watson AJM et al. Stapled haemorrhoidopexy versus traditional excisional surgery (eTHoS). Lancet 2016;388:2375–2385</a>.','<a href="https://doi.org/10.1016/S0140-6736(16)30584-0">Brown SR et al. Haemorrhoidal artery ligation versus rubber band ligation (HubBLe). Lancet 2016;388:356–364</a>.'],
notes:['Wording is common practice for you to correct: no senior template yet. Orders and discharge use common HA short forms.'],
viva:['eTHoS, HubBLe, SICCR and PROSPECT, as above.']
},

dg:{
setup:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Lithotomy set-up for haemorrhoidectomy">
<g fill="none" stroke="var(--muted-text)" stroke-width="1.5"><circle cx="170" cy="60" r="14"/><path d="M138 80H202Q210 80 210 88V170Q210 182 198 182H142Q130 182 130 170V88Q130 80 138 80Z"/><path d="M148 182L96 236M192 182L244 236"/></g>
<g fill="none" stroke="var(--muted-text)" stroke-width="1"><rect x="80" y="232" width="24" height="12" rx="3"/><rect x="236" y="232" width="24" height="12" rx="3"/></g>
<circle cx="170" cy="190" r="5" fill="none" stroke="var(--accent-text)" stroke-width="2"/>
<g fill="var(--surface-high)" stroke="var(--border)" stroke-width="1"><rect x="128" y="256" width="84" height="30" rx="4"/><rect x="244" y="256" width="84" height="30" rx="4"/><rect x="12" y="14" width="84" height="30" rx="4"/></g>
<text class="b" x="170" y="275" text-anchor="middle">Surgeon</text><text class="b" x="286" y="275" text-anchor="middle">Scrub nurse</text><text class="b" x="54" y="33" text-anchor="middle">Anaesthetist</text>
<path d="M176 192L242 200" fill="none" stroke="var(--muted-text)" stroke-width="1"/>
<text class="b" x="244" y="196">Perineum at</text><text x="244" y="210">the table edge</text>
<text x="12" y="216">Legs in</text><text x="12" y="230">stirrups</text>
</svg><figcaption>Lithotomy, buttocks just over the end of the table. Surgeon seated at the perineum with the light over the shoulder; scrub nurse beside. Prone jack-knife is the alternative. Common practice.</figcaption></figure>`,
anat:`<figure class="dg"><svg viewBox="0 0 340 300" role="img" aria-label="Anus in lithotomy view showing the three primary haemorrhoids and the excision wedges with bridges between them">
<circle cx="170" cy="150" r="70" fill="none" stroke="var(--muted-text)" stroke-width="1.5"/>
<circle cx="170" cy="150" r="40" fill="none" stroke="var(--muted-text)" stroke-width="1" stroke-dasharray="3 3"/>
<circle cx="170" cy="150" r="10" fill="none" stroke="var(--muted-text)" stroke-width="1.5"/>
<g fill="var(--surface-high)" stroke="var(--text)" stroke-width="1.25">
<ellipse cx="225" cy="150" rx="24" ry="15"/>
<ellipse cx="142.5" cy="197.6" rx="24" ry="15" transform="rotate(120 142.5 197.6)"/>
<ellipse cx="142.5" cy="102.4" rx="24" ry="15" transform="rotate(60 142.5 102.4)"/>
</g>
<g fill="none" stroke="var(--accent-text)" stroke-width="1.75" stroke-dasharray="4 3" stroke-linejoin="round">
<path d="M200 150L267.8 129.2L267.8 170.8Z"/>
<path d="M155 176L139.1 245.1L103.1 224.3Z"/>
<path d="M155 124L103.1 75.7L139.1 54.9Z"/>
</g>
<text class="b" x="170" y="20" text-anchor="middle">Anterior</text><text class="b" x="170" y="292" text-anchor="middle">Posterior</text>
<text class="b" x="276" y="146">Left lateral,</text><text x="276" y="160">3 o’clock</text>
<text class="b" x="8" y="46">Right anterior,</text><text x="8" y="60">11 o’clock</text>
<text class="b" x="8" y="256">Right posterior,</text><text x="8" y="270">7 o’clock</text>
<g fill="none" stroke="var(--muted-text)" stroke-width="1"><path d="M206 92L236 66"/><path d="M198 178L236 206"/><path d="M215 204L262 236"/></g>
<text class="b" x="238" y="62">Bridge of skin</text><text x="238" y="76">and mucosa</text>
<text x="238" y="212">Dentate line</text>
<text x="264" y="242">Anal verge</text>
</svg><figcaption>Lithotomy view: anterior is at the top and the patient’s right is on your left. The three primary piles sit at 3, 7 and 11 o’clock. Each is excised as a V from the skin to its pedicle above the dentate line (dashed outline), leaving bridges of skin and mucosa between the wounds.</figcaption></figure>`}
});
