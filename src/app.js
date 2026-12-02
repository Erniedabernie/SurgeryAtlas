/* ── helpers ── */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ic=(n,c='')=>`<svg class="icon ${c}" aria-hidden="true"><use href="#ph-${n}"/></svg>`;
const ul=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const lines=a=>`<ul class="lines">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const num=s=>esc(s).replace(/(\d[\d.,–]*%?)/g,'<span class="mono">$1</span>');
const mono=n=>`<span class="mono">${n}</span>`;
const plural=(n,w,ws)=>`${mono(n)} ${n===1?w:(ws||w+'s')}`;
const noteHTML=t=>t.split('\n').map(l=>l.trim()===''?'<span class="gap"></span>':`<span class="l">${esc(l).replace(/\[\[(.+?)\]\]/g,'<span class="hl">$1</span>').replace(/\{\{(.+?)\}\}/g,'<span class="sf">$1</span>')}</span>`).join('');
const noteText=t=>t.replace(/\[\[|\]\]|\{\{|\}\}/g,'');
const srcs=a=>a&&a.length?`<details class="acc src"><summary><span>Sources (${mono(a.length)})</span>${ic('caret-down','sm')}</summary><div class="acc-body"><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div></details>`:'';
const NOTES={};
function noteBlock(title,text,bare){const k='n'+Object.keys(NOTES).length;NOTES[k]=noteText(text);return `<div class="notehd"${bare?' style="margin-top:0"':''}>${bare?'<span class="caption">Replacement lines</span>':`<h4>${esc(title)}</h4>`}<button class="btn btn-ghost sm" data-copy="${k}">${ic('copy','sm')}Copy</button></div><div class="notebox">${noteHTML(text)}</div>`;}
const store={get(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const DISC='<p class="disclaimer">Decision support only — verify against local protocols. No patient-identifiable data.</p>';

/* ── teams: codes, names and order; colours live in app.css (.team-XXX) ── */
const TEAMS=[['EGI','Upper GI'],['CRS','Colorectal and anorectal'],['HBP','Hepatobiliary'],['BRS','Breast'],['ECS','Endocrine'],['GEN','General']];
const TEAM=Object.fromEntries(TEAMS);
const code=(t,c='')=>`<span class="code team-${t} ${c}" aria-label="${esc(TEAM[t]||t)}">${t}</span>`;

/* ── state ── */
let filter=store.get('atlas-list')||'all', query='';
let origin={href:'#library',label:'Library',nav:'library'};
let here=null, prev=null;
const LIST={emergency:'Emergency',elective:'Elective',both:'Elective and emergency'};
const SECTIONS=[['steps','Steps'],['anatomy','Anatomy'],['pitfalls','Pitfalls'],['setup','Set-up'],['consent','Consent'],['viva','Viva'],['notes','Post-op note']];
const inList=p=>filter==='all'||p.list===filter||p.list==='both';
const OPS=P.filter(p=>p.depth!=='principle'), PRS=P.filter(p=>p.depth==='principle');
const byName=(a,b)=>a.name.localeCompare(b.name);
const byTeam=(a,b)=>TEAMS.findIndex(t=>t[0]===a.team)-TEAMS.findIndex(t=>t[0]===b.team);

/* ── shell ── */
function chrome(nav,back,title){
  const b=$('#back');
  if(back){b.hidden=false;b.href=back.href;$('#backl').textContent=back.label;$('#brand').hidden=true;}
  else{b.hidden=true;$('#brand').hidden=false;}
  $$('[data-nav]').forEach(a=>{const on=a.dataset.nav===nav;a.classList.toggle('active',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');});
  document.title=title?title+' — HST Atlas':'HST Atlas — EDB';
  here={href:location.hash||'#library',label:(title||'Library').split(' · ')[0]};
}
function seg(){
  return `<div class="segmented full" role="group" aria-label="List">${[['all','All'],['emergency','Emergency'],['elective','Elective']].map(([k,l])=>`<button data-list="${k}" class="${filter===k?'active':''}" aria-pressed="${filter===k}">${l}</button>`).join('')}</div>`;
}
function wireSeg(redraw){
  $$('[data-list]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.list;store.set('atlas-list',filter);$$('[data-list]').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',on)});redraw();}));
}
const KIND={ref:'Reference entry',principle:'Principle'};
const orow=(p,team,href)=>`<a class="orow" href="${href||'#p/'+p.id}">${team?code(p.team,'sm'):''}<span class="tx"><span class="nm">${esc(p.name)}</span>${KIND[p.depth]?`<span class="mt">${KIND[p.depth]}</span>`:''}</span>${ic('caret-right','sm')}</a>`;
const crowRow=(c)=>`<a class="orow" href="#c/${c.id}">${code(c.team,'sm')}<span class="tx"><span class="nm">${esc(c.name)}</span><span class="mt">Condition</span></span>${ic('caret-right','sm')}</a>`;
const cmatch=(c,q)=>(c.name+' '+(c.aka||'')+' '+c.team).toLowerCase().includes(q);
const matches=(p,q)=>(p.name+' '+(p.aka||'')+' '+p.team+' '+(TEAM[p.team]||'')).toLowerCase().includes(q);

/* ── library ── */
function library(){
  origin={href:'#library',label:'Library',nav:'library'};
  chrome('library',null);
  $('#app').innerHTML=`<div class="ttl"><h1>Atlas</h1><p class="sub">${plural(OPS.length,'operation')} in ${mono(TEAMS.length)} teams</p></div>
  <div class="searchrow">${ic('magnifying-glass')}<input class="input" id="q" type="search" placeholder="Search everything" aria-label="Search" value="${esc(query)}"></div>
  ${seg()}<div id="lib"></div>`;
  $('#q').addEventListener('input',e=>{query=e.target.value;libBody();});
  wireSeg(libBody); libBody();
}
function libBody(){
  const q=query.trim().toLowerCase();
  if(q){
    const hits=OPS.filter(p=>inList(p)&&matches(p,q)).sort(byTeam), ph=PRS.filter(p=>matches(p,q)), ch=CONDITIONS.filter(c=>cmatch(c,q));
    $('#lib').innerHTML=(hits.length+ph.length+ch.length)?`<div class="rows">${hits.map(p=>orow(p,true)).join('')}${ch.map(crowRow).join('')}${ph.map(p=>orow(p,true)).join('')}</div>`:`<div class="empty"><p>No operation matches “${esc(query.trim())}”. Try another name, or switch the list to All.</p></div>`;
    return;
  }
  $('#lib').innerHTML=`<div class="tiles">${TEAMS.map(([t,name])=>{
    const all=OPS.filter(p=>p.team===t), n=all.filter(inList).length;
    const ct=!all.length?'No pages yet':n?plural(n,'page'):'None on this list';
    return `<a class="tile team-${t}" href="#team/${t}" aria-label="${esc(name)}, ${n} ${n===1?'page':'pages'}"><span class="top"><span class="code">${t}</span>${ORG[t]||''}</span><span class="bot"><span class="nm">${esc(name)}</span><span class="ct">${ct}</span></span></a>`;}).join('')}</div>
  <div class="rows" style="margin-top:var(--space-4)"><a class="orow" href="#principles"><span class="tx"><span class="nm">Principles</span><span class="mt">${plural(PRS.length,'page')}: access, closure, anastomosis, stomas and more</span></span>${ic('caret-right','sm')}</a></div>`;
}

/* ── one team ── */
function team(t){
  origin={href:'#team/'+t,label:TEAM[t],nav:'library'};
  chrome('library',{href:'#library',label:'Library'},TEAM[t]);
  const all=OPS.filter(p=>p.team===t), prs=PRS.filter(p=>p.team===t);
  $('#app').innerHTML=`<div class="ttl"><div class="ctx">${code(t,'sm')}<span>${all.length?plural(all.length,'page'):'No pages yet'}</span></div><h1>${esc(TEAM[t])}</h1></div>${all.length?seg():''}<div id="tl"></div>${prs.length?`<p class="az">Principles</p><div class="rows">${prs.map(p=>orow(p)).join('')}</div>`:''}`;
  const draw=()=>{const ps=all.filter(inList);
    $('#tl').innerHTML=ps.length?`<div class="rows">${ps.map(p=>orow(p)).join('')}</div>`:`<div class="empty"><p>${all.length?'Nothing on this list for this team. Switch the list to All.':'This team has no operation pages yet. They come in a later batch.'}</p>${all.length?'':'<a class="btn btn-ghost" href="#library">Back to the library</a>'}</div>`;};
  wireSeg(draw); draw();
}

/* ── on call ── */
function oncall(){
  origin={href:'#oncall',label:'On call',nav:'oncall'};
  chrome('oncall',null,'On call');
  const ps=OPS.filter(p=>p.list==='emergency'||p.list==='both').sort(byTeam);
  $('#app').innerHTML=`<div class="ttl"><h1>On call</h1><p class="sub">${plural(ps.length,'emergency operation')}</p></div>
  <div class="otiles">${ps.map(p=>`<a class="otile" href="#p/${p.id}">${code(p.team,'sm')}<span class="nm">${esc(p.name)}</span></a>`).join('')}</div>`;
}

/* ── conditions ── */
function conditions(){
  origin={href:'#conditions',label:'Conditions',nav:'conditions'};
  chrome('conditions',null,'Conditions');
  $('#app').innerHTML=`<div class="ttl"><h1>Conditions</h1><p class="sub">Start from the diagnosis; each leads to its operations and principles.</p></div>
  <div class="searchrow">${ic('magnifying-glass')}<input class="input" id="cq" type="search" placeholder="Filter conditions" aria-label="Filter conditions"></div><div id="cl"></div>`;
  const draw=(q)=>{const cs=CONDITIONS.filter(c=>!q||cmatch(c,q)).sort((a,b)=>byTeam(a,b)||a.name.localeCompare(b.name));
    $('#cl').innerHTML=cs.length?`<div class="rows">${cs.map(c=>`<a class="orow" href="#c/${c.id}">${code(c.team,'sm')}<span class="tx"><span class="nm">${esc(c.name)}</span><span class="mt">${c.ops.length?plural(c.ops.length,'operation'):'No operation page yet'}${c.pr.length?` · ${plural(c.pr.length,'principle')}`:''}</span></span>${ic('caret-right','sm')}</a>`).join('')}</div>`:`<div class="empty"><p>No condition matches. Try another word, or search everything from the Search tab.</p></div>`;};
  $('#cq').addEventListener('input',e=>draw(e.target.value.trim().toLowerCase())); draw('');
}
function condition(c){
  const back=prev&&prev.href!==location.hash&&!prev.href.startsWith('#p/')?prev:{href:'#conditions',label:'Conditions'};
  origin={href:'#c/'+c.id,label:c.name,nav:'conditions'};
  chrome('conditions',back,c.name);
  const ops=c.ops.map(([id,when])=>{const p=P.find(x=>x.id===id);return p?`<a class="crow" href="#p/${p.id}"><span class="tx"><span class="nm">${esc(p.name)}</span><span class="mt">${esc(when)}</span></span>${ic('caret-right','sm')}</a>`:'';}).join('');
  const prs=c.pr.map(id=>P.find(x=>x.id===id)).filter(Boolean);
  $('#app').innerHTML=`<div class="ttl"><div class="ctx">${code(c.team,'sm')}<span>Condition</span></div><h1>${esc(c.name)}</h1></div>
  <p class="az" style="margin-top:0">Operations</p>${ops?`<div class="rows">${ops}</div>`:'<p class="kv">No operation page yet; it comes in a later batch.</p>'}
  ${prs.length?`<p class="az">Principles</p><div class="rows">${prs.map(p=>orow(p)).join('')}</div>`:''}
  <p class="status">The lines under each operation are signposts from its page, not a guideline.</p>`;
}
function principles(){
  origin={href:'#principles',label:'Principles',nav:'library'};
  chrome('library',{href:'#library',label:'Library'},'Principles');
  $('#app').innerHTML=`<div class="ttl"><h1>Principles</h1><p class="sub">The rules behind the operations.</p></div><div class="rows">${[...PRS].sort(byTeam).map(p=>orow(p,true)).join('')}</div>`;
}

/* ── search ── */
function search(){
  origin={href:'#search',label:'Search',nav:'search'};
  chrome('search',null,'Search');
  $('#app').innerHTML=`<div class="ttl"><h1>Search</h1></div>
  <div class="searchrow">${ic('magnifying-glass')}<input class="input" id="sq" type="search" placeholder="Operation, principle or condition" aria-label="Search operations" value="${esc(query)}"></div><div id="sr"></div>`;
  const draw=()=>{const q=query.trim().toLowerCase();
    if(!q){const az=[...OPS,...PRS,...CONDITIONS.map(c=>Object.assign({cond:true},c))].sort(byName);let h='',L='';
      az.forEach(p=>{const l=p.name[0].toUpperCase();if(l!==L){if(L)h+='</div>';h+=`<p class="az">${l}</p><div class="rows">`;L=l;}h+=p.cond?crowRow(p):orow(p,true);});
      $('#sr').innerHTML=h+'</div>';return;}
    const hits=OPS.filter(p=>matches(p,q)).sort(byTeam), ph=PRS.filter(p=>matches(p,q)), ch=CONDITIONS.filter(c=>cmatch(c,q));
    $('#sr').innerHTML=(hits.length+ph.length+ch.length)?`<div class="rows">${hits.map(p=>orow(p,true)).join('')}${ch.map(crowRow).join('')}${ph.map(p=>orow(p,true)).join('')}</div>`:`<div class="empty"><p>No operation matches “${esc(query.trim())}”. Try another name or a short form.</p></div>`;};
  $('#sq').addEventListener('input',e=>{query=e.target.value;draw();});
  draw();
  if(!matchMedia('(pointer:coarse)').matches) $('#sq').focus();
}

/* ── suggest a correction ── */
const REPO='https://github.com/Erniedabernie/SurgeryAtlas';
function fix(p,part){
  const title=`${p.name} · ${part}: `;
  const body=`**Page:** ${p.name}\n**Part:** ${part}\n**Version:** ${p.status}\n\n**What is wrong:**\n\n\n**What it should say:**\n\n\n**Source, if any:**\n`;
  return `<a class="fix" href="${REPO}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}" target="_blank" rel="noopener">${ic('pencil-simple','sm')}Suggest a correction to ${esc(part.toLowerCase())}</a>`;
}

/* ── procedure sections ── */
function section(p,k){
  const s=p.sources||{};
  if(k==='steps') return `${p.dg&&p.dg.steps||''}${p.steps.map((x,i)=>`<details class="stp"><summary><span class="no mono">${i+1}</span><span class="st">${esc(x.t)}</span>${ic('caret-down','sm')}</summary><div class="more"><p>${esc(x.how)}</p><p class="why"><b>Why</b> · ${esc(x.why)}</p>${x.tip?`<p class="why"><b>Tip</b> · ${esc(x.tip)}</p>`:''}</div></details>`).join('')}
  <details class="acc" style="margin-top:var(--space-6)"><summary>${esc(p.houseTitle||'House and evidence')}${ic('caret-down','sm')}</summary><div class="acc-body"><p style="margin:0 0 var(--space-2)">${esc(p.houseLead||'The steps follow the newest guideline or trial evidence. Where your senior’s template differs, the house way is in the middle column and in the note’s decision lines.')}</p><div class="table-wrap"><table class="t"><thead><tr>${(p.houseHead||['Step','House','Guideline']).map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${p.house.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${num(r[2])}</td></tr>`).join('')}</tbody></table></div></div></details>${srcs(s.steps)}`;
  if(k==='anatomy'){const a=p.anatomy,T=a.table;
    return `${p.dg&&p.dg.anat||''}${lines(a.points)}
    ${T?`<h3>${esc(T.title)}</h3><div class="table-wrap"><table class="t"><thead><tr>${T.head.map((h,i)=>`<th${T.num!=null&&i===T.num?' class="n"':''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${T.rows.map(r=>`<tr>${r.map((c,i)=>`<td${T.num!=null&&i===T.num?' class="n"':''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
    <h3>Danger zones</h3>${ul(a.danger)}${srcs(s.anatomy)}`;}
  if(k==='pitfalls') return `${p.pitfalls.map(x=>`<details class="stp"><summary><span class="st">${esc(x.t)}${x.u?`<span class="unc uncw">${esc(x.u)}</span>`:''}</span>${ic('caret-down','sm')}</summary><div class="more" style="padding-left:0"><p class="why"><b>Avoid</b> · ${esc(x.a)}</p><p class="why"><b>Rescue</b> · ${num(x.r)}</p></div></details>`).join('')}
    <h3>Stop and call</h3>${ul(p.call)}${srcs(s.pitfalls)}`;
  if(k==='setup'){const u=p.setup;
    return `${p.dg&&p.dg.setup||''}<h3>Theatre</h3>${ul(u.theatre)}<h3>Ask for</h3>${ul(u.kit)}<h3>Have in the room</h3>${ul(u.standby)}${srcs(s.setup)}`;}
  if(k==='consent'){const c=p.consent;
    return `<p class="legend"><span class="hl">Shaded</span> text changes with the patient. Type it into CMS as the record of what you discussed.</p>${noteBlock('Consent discussion',c.note)}
    <h3>Figures to quote</h3><div class="table-wrap"><table class="t"><thead><tr><th>Risk</th><th class="n">Rate</th><th>Source</th></tr></thead><tbody>${c.figures.map(r=>`<tr><td>${esc(r[0])}</td><td class="n">${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div>${c.versus?`<p class="kv">${num(c.versus)}</p>`:''}${srcs(s.consent)}`;}
  if(k==='viva') return `${p.viva.map(v=>`<details class="acc qa"><summary>${esc(v[0])}${ic('caret-down','sm')}</summary><div class="acc-body">${num(v[1])}${v[2]?` <span class="unc">· ${esc(v[2])}</span>`:''}</div></details>`).join('')}${srcs(s.viva)}`;
  if(k==='notes'){const n=p.notes;
    return `<p class="legend"><span class="hl">Shaded</span>: amend to the case. <span class="sf">Dotted underline</span>: a safety claim, true only if you did it.</p>
    ${noteBlock('Findings',n.findings)}${noteBlock('Procedure record',n.procedure)}
    <h3>Decision lines</h3>${n.decisions.map(d=>noteBlock(d[0],d[1])).join('')}
    <h3>When it did not go to plan</h3><p class="legend">Replace the matching lines of the record: what happened, what you did, who came.</p>${n.deviations.map(d=>`<details class="acc"><summary>${esc(d[0])}${ic('caret-down','sm')}</summary><div class="acc-body" style="color:var(--text)">${noteBlock(d[0],d[1],true)}</div></details>`).join('')}
    <h3>Orders</h3>${noteBlock('Post-op orders',n.postop)}${noteBlock('Discharge and follow-up',n.discharge)}${srcs(s.notes)}`;}
  return '';
}
function meta(p,k){
  if(k==='steps') return plural(p.steps.length,'step');
  if(k==='anatomy') return p.anatomy.table?esc(p.anatomy.table.title):plural(p.anatomy.points.length,'point');
  if(k==='pitfalls') return `${plural(p.pitfalls.length,'problem')} and when to call`;
  if(k==='setup') return 'Position, kit and standby';
  if(k==='consent') return `${plural(p.consent.figures.length,'figure')} to quote`;
  if(k==='viva') return plural(p.viva.length,'question');
  return 'After the case: amend, then type into CMS';
}

/* ── procedure: contents first, then a page per section ── */
function contents(p){
  chrome(origin.nav,{href:origin.href,label:origin.label},p.name);
  $('#app').innerHTML=`<div class="ttl"><div class="ctx">${code(p.team,'sm')}<span>${LIST[p.list]} · ${esc(p.approach)}</span></div><h1>${esc(p.name)}</h1></div>
  <nav class="rows" aria-label="Sections">${SECTIONS.map(([k,l])=>`<a class="crow" href="#p/${p.id}/${k}"><span class="tx"><span class="nm">${l}</span><span class="mt">${meta(p,k)}</span></span>${ic('caret-right','sm')}</a>`).join('')}</nav>
  ${(()=>{const rel=PRS.filter(r=>(r.ops||[]).includes(p.id));return rel.length?`<p class="az">Principles</p><div class="rows">${rel.map(r=>orow(r)).join('')}</div>`:'';})()}
  <p class="status">${num(p.status)}</p>${DISC}`;
}
function sectionPage(p,k){
  const l=(SECTIONS.find(x=>x[0]===k)||[])[1]; if(!l){location.replace('#p/'+p.id);return;}
  for(const x in NOTES) delete NOTES[x];
  chrome(origin.nav,{href:'#p/'+p.id,label:'Contents'},l+' · '+p.name);
  $('#app').innerHTML=`<div class="ttl"><div class="ctx">${code(p.team,'sm')}<span>${esc(p.name)}</span></div><h1>${l}</h1></div>
  <div class="pane">${section(p,k)}${fix(p,l)}</div>${DISC}`;
}
/* principle: one page */
function principlePage(p){
  const back=prev&&prev.href!==location.hash?prev:{href:'#principles',label:'Principles'};
  chrome(origin.nav,back,p.name);
  const T=p.table, ops=(p.ops||[]).map(id=>P.find(x=>x.id===id)).filter(Boolean);
  $('#app').innerHTML=`<div class="ttl"><div class="ctx">${code(p.team,'sm')}<span>Principle</span></div><h1>${esc(p.name)}</h1></div>
  <div class="pane"><p class="what">${esc(p.what)}</p>
  ${p.dg&&p.dg.ref||''}${lines(p.points)}
  ${T?`<h3>${esc(T.title)}</h3><div class="table-wrap"><table class="t"><thead><tr>${T.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${T.rows.map(r=>`<tr>${r.map(c=>`<td>${num(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
  ${p.evidence&&p.evidence.length?`<h3>Evidence</h3><ul class="lines">${p.evidence.map(x=>`<li>${num(x)}</li>`).join('')}</ul>`:''}
  ${ops.length?`<h3>Where it applies</h3><div class="rows">${ops.map(o=>orow(o,true)).join('')}</div>`:''}
  <h3>Viva</h3>${p.viva.map(v=>`<details class="acc qa"><summary>${esc(v[0])}${ic('caret-down','sm')}</summary><div class="acc-body">${num(v[1])}${v[2]?` <span class="unc">· ${esc(v[2])}</span>`:''}</div></details>`).join('')}
  ${srcs(p.sources)}${fix(p,'Principle')}<p class="status">${num(p.status)}</p></div>${DISC}`;
}
/* reference entry: one page, no consent or note */
function refPage(p){
  chrome(origin.nav,{href:origin.href,label:origin.label},p.name);
  $('#app').innerHTML=`<div class="ttl"><div class="ctx">${code(p.team,'sm')}<span>Reference · ${esc(p.approach)}</span></div><h1>${esc(p.name)}</h1></div>
  <div class="pane"><p class="what">${esc(p.what)}</p>
  <h3>When it is used</h3>${ul(p.when)}
  <h3>Outline</h3><ol class="outline">${p.outline.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
  ${p.dg&&p.dg.ref?`<h3>Diagram</h3>${p.dg.ref}`:''}
  <h3>What matters</h3>${ul(p.points)}
  <h3>Viva</h3>${p.viva.map(v=>`<details class="acc qa"><summary>${esc(v[0])}${ic('caret-down','sm')}</summary><div class="acc-body">${num(v[1])}${v[2]?` <span class="unc">· ${esc(v[2])}</span>`:''}</div></details>`).join('')}
  ${srcs(p.sources)}${fix(p,'Reference entry')}<p class="status">${num(p.status)}</p></div>${DISC}`;
}

/* ── copy, toast ── */
let tt;
function toast(msg,kind){$$('.toast').forEach(x=>x.remove());const el=document.createElement('div');el.className='toast '+(kind||'');el.setAttribute('role','status');el.textContent=msg;document.body.appendChild(el);clearTimeout(tt);tt=setTimeout(()=>el.remove(),3500);}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-copy]'); if(!b) return;
  const text=NOTES[b.dataset.copy]||'', fail=()=>toast('Copy was blocked here. Press and hold the text to select it.','warn');
  try{ if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(()=>toast('Copied without the markers.','ok'),fail); else fail(); }catch(err){ fail(); }
});

/* ── router: #library · #team/EGI · #principles · #oncall · #conditions · #c/<id> · #search · #p/<id> · #p/<id>/<section> ── */
function route(){
  prev=here;
  const h=decodeURIComponent((location.hash||'').replace(/^#/,'')), parts=h.split('/');
  const old=P.find(x=>x.id===h); if(old){location.replace('#p/'+old.id);return;}
  if(parts[0]==='p'){const p=P.find(x=>x.id===parts[1]);
    if(p){ if(p.depth==='ref') refPage(p); else if(p.depth==='principle') principlePage(p); else if(parts[2]) sectionPage(p,parts[2]); else contents(p); }
    else { library(); }
  }
  else if(parts[0]==='team'&&TEAM[parts[1]]) team(parts[1]);
  else if(h==='oncall') oncall();
  else if(h==='conditions') conditions();
  else if(parts[0]==='c'&&CONDITIONS.find(c=>c.id===parts[1])) condition(CONDITIONS.find(c=>c.id===parts[1]));
  else if(h==='principles') principles();
  else if(h==='search') search();
  else library();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);

/* ── settings menu and theme ── */
const gear=$('#gear'), menu=$('#menu');
function setMenu(o){menu.hidden=!o;gear.setAttribute('aria-expanded',String(o));}
gear.addEventListener('click',e=>{e.stopPropagation();setMenu(menu.hidden);});
document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){setMenu(false);gear.focus();}});
function mode(){const t=document.documentElement.getAttribute('data-theme');return t==='light'||t==='dark'?t:'system';}
function paintMode(){const m=mode();$$('.menu .segmented button').forEach(b=>{const on=b.dataset.mode===m;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});}
$$('.menu .segmented button').forEach(b=>b.addEventListener('click',()=>{const m=b.dataset.mode;if(m==='system')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',m);try{localStorage.setItem('edb-theme',m)}catch(e){}paintMode();}));
paintMode(); route();
