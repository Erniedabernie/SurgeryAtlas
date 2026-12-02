P.push({
id:'pr-damage-control', depth:'principle', team:'GEN', name:'Damage control', aka:'damage control surgery dcs dcl lethal triad hypothermia acidosis coagulopathy open abdomen laparostomy temporary abdominal closure negative pressure relook massive transfusion',
what:'Stopping bleeding and contamination quickly in a patient whose physiology will not survive a long operation, then repairing later.',
status:'Draft 0.1 · 29/11/2026 · sourced, not yet tested by you in theatre',
points:[
'The reason: hypothermia, acidosis and coagulopathy (the lethal triad) each worsen the others. Recognising them early is the indication to stop operating.',
'Phase 1, abbreviated laparotomy: control haemorrhage (packing, ligation, shunting, splenectomy) and contamination (staple off damaged bowel and leave it in discontinuity). No anastomosis, no stoma.',
'Temporary abdominal closure with negative pressure and fascial traction. Count and record every pack left in.',
'Phase 2, intensive care: rewarm, correct coagulopathy and acidosis, resuscitate with balanced blood products.',
'Phase 3, planned relook within 24–48 hours for definitive repair, then close the fascia as early as the patient allows.',
'Not only for trauma: the same thinking applies to septic shock with peritonitis, mesenteric ischaemia and any patient who cannot tolerate the definitive operation.'
],
table:{title:'When to choose damage control', head:['Trigger','Example'], rows:[
['Physiology','Cold, acidotic or coagulopathic on the table'],
['Transfusion','Massive transfusion already running'],
['Injuries','Repairs that will take hours; inaccessible venous injury'],
['Abdomen','Will not close without tension; planned second look']
]},
evidence:[
'WSES open abdomen guideline 2018 (1B): negative pressure temporary closure with continuous fascial traction gives the best chance of later fascial closure; re-explore no later than 24–48 hours.',
'PROPPR (680 patients): 1:1:1 against 1:1:2 plasma, platelets and red cells. No significant difference in 24-hour or 30-day mortality, but fewer exsanguination deaths at 24 hours (9.2% vs 14.6%) and more patients reaching haemostasis (86.1% vs 78.1%).'
],
ops:['trauma-laparotomy','hartmanns-procedure','laparotomy-sbo','small-bowel-resection'],
viva:[
['What is damage control, and what are its stages?','Damage control resuscitation from the start; an abbreviated laparotomy to stop bleeding and contamination; correction of the lethal triad in intensive care over 24–48 hours; a planned relook for definitive repair; then abdominal closure.'],
['How do you close the abdomen temporarily?','Negative pressure temporary abdominal closure with fascial traction (WSES 1B). Avoid a Bogota bag where negative pressure is available. Record the packs left in, and plan the relook.'],
['When would you use damage control outside trauma?','Septic shock with faecal peritonitis, acute mesenteric ischaemia needing a second look, or any emergency laparotomy where the patient’s physiology will not tolerate a long definitive operation.']
],
sources:[
'<a href="https://doi.org/10.1186/s13017-021-00352-5">Roberts DJ et al. Indications for use of damage control surgery in civilian trauma patients. World J Emerg Surg 2021;16:10</a>.',
'<a href="https://wjes.biomedcentral.com/articles/10.1186/s13017-018-0167-4">Coccolini F et al. The open abdomen in trauma and non-trauma patients: WSES guidelines. World J Emerg Surg 2018;13:7</a>.',
'<a href="https://pubmed.ncbi.nlm.nih.gov/25647203/">Holcomb JB et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio (PROPPR). JAMA 2015;313:471–482</a>.'
]
});
