
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
const day=(delta=0)=>{let t=new Date();t.setDate(t.getDate()+delta);return [t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-')}
const names=['Decision','Context','Actors & power','Institutions','Bottlenecks','Action & review','Evidence log']
const prompts=['Frame a decision that can change a programme. Choose a rapid review for a narrow decision or a deeper review where harm is possible.','Trace the events and earlier responses that shaped the current situation. Check differences by location, gender, age, disability and status.','Map groups by role. Compare actual influence with their position on this specific change. Include people who are excluded from formal forums.','Compare legal obligations with everyday access. Check finance, coordination, documentation, land, security, data and participation.','Trace a commitment through approval, allocation, release and delivery. Ask where information, authority, resources or trust break down.','Choose complementary actions. Track a commitment, a change in delivery and the outcome people experience.','Log each claim separately. Check sensitive claims with independent networks. Multiple accounts from one network are a single line of evidence.']
const fields=[
{place:'Country or area',scope:'Population and displacement stage',question:'Decision question|What is blocked and what decision could change it?',owner:'Decision maker and forum',deadline:'Decision deadline@',priority:['Agenda priority',...['Invest earlier','Recover faster','Finance for the future']],sponsor:'Sponsor and review team',sharing:'Audience and safeguards|Which findings may be shared? How will participation be safe?'},
{history:'Timeline and previous interventions|What changed, when and with what result?',effects:'Unequal effects|Who is missing from the data or excluded in practice?',shift:'Recent change and its implications|Consider leadership, security, budgets, law and population movements.'},
{group:'Actor group',role:['Role','Public authority','Affected people','Community','Economic actor','External partner'],power:['Actual influence','High','Low','Unknown'],stance:['Position','Supportive','Resistant','Mixed','Unknown'],interest:'Interests, risks and incentives|Who gains or loses? What could change their position?',means:'Mandate, resources and relationships|Who decides, implements or can block progress? Whose voice is missing?'},
{body:'Institution or forum',rule:'Formal mandate and obligations|What must happen under law or policy?',practice:'Actual practice and informal rules|Who authorises or prevents delivery in practice?',capacity:'Resources and impact on communities|Distinguish lack of capacity from conflicting incentives.'},
{flow:['Constraint','Authority','Resources','Information','Legitimacy'],link:'Actor, institution and resource|Trace who controls the relevant decision, money, information or consent.',finding:'Why does the blockage persist?|State a mechanism, who benefits and who bears the cost.',other:'Alternative explanation and test|What evidence would change this view?',basis:'Evidence references and gaps|Cite evidence IDs, such as E1. Explain remaining uncertainty.',confidence:['Confidence in explanation','Low','Medium','High'],implication:'Programme implication|Identify a point of influence and possible unintended harm.'},
{lever:['Lever','Governance','Coalitions','Framing','Resources'],action:'Proposed action and safeguard|What can change now? How will you avoid exclusion or coercion?',lead:'Responsible team',due:'Action due@',commitment:'Commitment signal',delivery:'Implementation signal',outcome:'Outcome for affected people|Which observable change would indicate equitable access?',trigger:'Reopen the analysis when|What change in authority, financing, security or movement would invalidate it?',review:'Next review@'},
{claim:'Claim or question|What exactly does the source establish?',kind:['Evidence status','Reported fact','Interpretation','Assumption','Question to verify'],source:'Source or public URL|Use non-identifying references only.',date:'Source date@',checked:'Last checked@',next:'Recheck by@',cross:'Independent check or gap|How independent is the corroboration? What remains unknown?',confidence:['Confidence','Low','Medium','High']}]
const plural=['','','actor','institution','finding','action','evidence item']
function blank(){return {history:[],parts:[[{}],[{}],[],[],[],[],[]],updated:''}}
function example(){
let a=blank();a.parts=[
[{place:'River District · fictional',scope:'Displaced and host households seeking municipal services',question:'Should the council amend its transfer formula before the next budget to include households absent from the registry?',owner:'Council budget committee',deadline:day(28),priority:'Finance for the future',sponsor:'Municipal recovery team and community advisers',sharing:'Training only. Use aggregate counts and a voluntary feedback channel.'}],
[{history:'The transfer formula uses last year’s registry. Arrivals increased after the cut-off.',effects:'Households lacking documents cannot easily enter the registry. Host neighbourhoods also report longer queues.',shift:'The next budget hearing creates an opportunity to review the population estimate.'}],
[{group:'Finance committee',role:'Public authority',power:'High',stance:'Mixed',interest:'Avoid unaudited transfers. An agreed estimate could shift support.',means:'Approves formula changes and controls disbursement.'},{group:'Resident associations',role:'Affected people',power:'Low',stance:'Supportive',interest:'Seek fair access without disclosing status.',means:'Can document access barriers but lack a vote.'},{group:'Municipal service office',role:'Public authority',power:'High',stance:'Supportive',interest:'Needs staffing for mobile registration.',means:'Can adjust service hours and provide aggregate records.'}],
[{body:'District treasury',rule:'Allocations should follow the population served.',practice:'Only households in the prior registry count.',capacity:'Limited staff prolong the registration backlog, reducing next year’s allocation.'}],
[{flow:'Information',link:'Treasury uses registry counts to release municipal funds.',finding:'Undercounting reduces funds for registration, perpetuating the undercount. Existing service areas retain their shares.',other:'Delayed releases may affect all districts. Compare actual releases with authorised budgets.',basis:'E1 and E2. Independent confirmation of the staffing constraint is missing.',confidence:'Low',implication:'Test a temporary adjustment before asking for new registration targets.'}],
[{lever:'Resources',action:'Pilot an aggregate caseload adjustment. Offer a confidential appeal route without requiring proof of displacement.',lead:'Budget team',due:day(14),commitment:'Committee approves trial.',delivery:'First adjusted transfer released.',outcome:'Compare waiting times for displaced and host households using voluntary feedback.',trigger:'Reassess if the transfer rules or population estimates change.',review:day(7)}],
[{claim:'Only prior-year registrations count in the formula.',kind:'Reported fact',source:'Fictional budget circular',date:day(-58),checked:day(-37),next:day(-7),cross:'Check against a recent transfer statement.',confidence:'Medium'},{claim:'Staff shortages explain the registration backlog.',kind:'Assumption',source:'Fictional planning scenario',date:day(-8),checked:day(-4),next:day(6),cross:'Compare staffing and waiting times across offices.',confidence:'Low'}]]
return a}
let current='draft',drafts={},step=0,storageOK=true
function initPEA(){if(!drafts.draft){drafts.draft=getStore('pea-lab-v1',blank());drafts.demo=example();drafts.draft.history??=[]}}
function active(){return drafts[current]}
function recordsAt(i){return active().parts[i]}
function label(v){return Array.isArray(v)?v[0]:v.split('|')[0].replace('@','')}
function textOK(v){return !!v?.trim()}
function issue(e){
if(![e.claim,e.source,e.kind,e.date,e.checked,e.next,e.cross,e.confidence].every(textOK))return 'Incomplete record'
if(e.date>day()||e.checked>day()||e.checked<e.date||e.next<e.checked)return 'Check dates'
if(e.next<=day())return 'Review due'
if(['Assumption','Question to verify'].includes(e.kind))return 'Needs verification'
return 'Review scheduled'}
function due(a){return !a.review||a.review<=day()||(!a.due||a.due<=day())}
function started(i){return recordsAt(i).some(o=>Object.values(o).some(textOK))}
function metrics(){
let n=names.slice(0,6).filter((_,i)=>started(i)).length
return [[n+' / 6','Steps started',Math.max(0,names.slice(0,6).findIndex((_,i)=>!started(i)))],[recordsAt(2).length,'Actors mapped',2],[recordsAt(6).filter(e=>issue(e)!=='Review scheduled').length+' / '+recordsAt(6).length,'Evidence to check',6],[recordsAt(5).filter(due).length,'Actions due or undated',5]].map(([v,t,i])=>`<button class="card" onclick="jump(${i})"><strong>${v}</strong>${t}</button>`).join('')}
function drawMap(){
let a=recordsAt(2)
return `<div class="quad">${['High','Low'].flatMap(power=>['Supportive','Resistant'].map(stance=>`<div><b>${power} influence · ${stance.toLowerCase()}</b><span>${a.filter(r=>r.power===power&&r.stance===stance).map(r=>esc(r.group)).join(', ')||'—'}</span></div>`)).join('')}</div><p class="muted">Mixed or uncertain · ${a.filter(r=>!['Supportive','Resistant'].includes(r.stance)||!['High','Low'].includes(r.power)).map(r=>esc(r.group||'Unlabelled')).join(', ')||'None'}</p>`}
function savePEA(){active().updated=new Date().toISOString();if(current==='draft')storageOK=put('pea-lab-v1',active())}
function statusText(){return current==='demo'?'Fictional example · Edits reset on reload':!storageOK?'Storage unavailable · Download your draft':active().updated?'Saved in this browser · '+new Date(active().updated).toLocaleString():'Blank draft · Saves in this browser'}
function jump(i){step=i;board();$('#work').scrollIntoView({block:'nearest'})}
function switchMode(m){current=m;step=0;board()}
function addRow(i){recordsAt(i).push({});savePEA();board();let all=document.querySelectorAll('#work .fields');all[all.length-1].querySelector('input,select,textarea').focus()}
function removeRow(i,j){
if(!confirm(i===6?'Clear this record? Its ID will be retained so citations stay stable.':'Remove this entry?'))return
if(i===6)recordsAt(i)[j]={claim:'Record withdrawn',kind:'Question to verify'};else recordsAt(i).splice(j,1);savePEA();board()}
function entry(i,j,k,v){
let x=esc(recordsAt(i)[j][k]),attr=`data-row="${j}" data-key="${k}"`,wide=typeof v==='string'&&v.includes('|')
return `<label class="${wide?'wide':''}">${label(v)}${Array.isArray(v)?`<select ${attr}><option value="">Choose…</option>${v.slice(1).map(opt=>`<option ${x===opt?'selected':''}>${opt}</option>`).join('')}</select>`:wide?`<textarea ${attr} placeholder="${esc(v.split('|')[1])}">${x}</textarea>`:`<input ${attr} type="${v.endsWith('@')?'date':'text'}" value="${x}">`}</label>`}
function board(){
initPEA()
main.innerHTML=`<div class="wrap pad"><div class="eyebrow">Forced displacement · Decision support</div><h1>Political economy analysis</h1><div class="between" style="margin-top:12px"><div class="tabs"><button class="${current==='draft'?'active':''}" onclick="switchMode('draft')">My draft</button><button class="${current==='demo'?'active':''}" onclick="switchMode('demo')">Worked example</button></div><div class="flex"><button class="btn light" onclick="manage()">Manage draft</button><button class="btn" onclick="brief()">View decision brief</button></div></div>
<div class="between muted"><span id="saveState">${statusText()}</span><span>Review as of ${day()}</span></div>
<div class="note">Use public or fictional information only. Keep names, sensitive allegations and protection data out of this prototype. Drafts and downloads are unencrypted. Review dates are reminders, not live verification.</div>
<div id="metrics" class="metrics">${metrics()}</div>
<details id="changes"><summary>Review history · ${active().history.length} updates</summary><p>After each review, record what changed, what you checked and which decision you revised. Review sooner if leadership, security, financing or movement changes.</p><div class="fields"><label>Review date<input type="date" id="changeDate" value="${day()}" max="${day()}"></label><label>Signal<select id="changeType"><option>Leadership</option><option>Security</option><option>Financing</option><option>Law or policy</option><option>Displacement patterns</option><option>Programme delivery</option><option>Other</option></select></label><label class="wide">Evidence and decision update<textarea id="changeText" placeholder="Reference an evidence ID. What changed in your interpretation or proposed action?"></textarea></label></div><button class="btn light" onclick="logReview()">Record update</button>${active().history.map(h=>'<p>'+esc(h)+'</p>').join('')}</details>
<div class="board"><div class="steps">${names.map((n,i)=>`<button class="${step===i?'active':''}" onclick="jump(${i})"><span>${i===6?'E':i+1}</span>${n}</button>`).join('')}<a class="btn light" href="#indicators">Choose indicators</a><a class="btn light" href="#news">Check news</a></div>
<div id="work" class="card"><h2>${['Define the decision','Establish the context','Map actors and power','Compare rules and practice','Explain the bottleneck','Select actions and review signals','Evidence log'][step]}</h2><p>${prompts[step]}</p>
${step===2?'<div id="map">'+drawMap()+'</div>':''}
${step===4?`<div class="question"><b>Links to test</b><p>${[...recordsAt(2).map(r=>esc(r.group)),...recordsAt(3).map(r=>esc(r.body))].filter(Boolean).join(' · ')||'Add actors and institutions first.'}</p>${recordsAt(6).map((r,i)=>`<p>E${i+1} · ${esc(r.claim)} (${issue(r)})</p>`).join('')}</div>`:''}
${recordsAt(step).map((r,j)=>`<div class="${step>1?'sub':''}">${step>1?`<div class="between"><strong>${step===6?'E'+(j+1):names[step]+' · '+(j+1)}</strong><button class="warn" onclick="removeRow(${step},${j})">${step===6?'Withdraw':'Remove'}</button></div><span class="warn" id="flag${j}">${flag(r)}</span>`:''}<div class="fields">${Object.entries(fields[step]).map(([k,v])=>entry(step,j,k,v)).join('')}</div></div>`).join('')}
${step>1?`<button class="btn light" onclick="addRow(${step})">＋ Add ${plural[step]}</button>`:''}
<div class="between space">${step?`<button onclick="jump(${step-1})">Previous</button>`:'<span></span>'}${step<6?`<button class="btn" onclick="jump(${step+1})">Next · ${names[step+1]}</button>`:'<button class="btn" onclick="brief()">Review brief</button>'}</div>
</div></div>
<details><summary>Method and source notes</summary><p>Six steps adapted from the supplied October 2026 working guidance on political economy analysis for forced displacement teams. The fictional River District case illustrates a feedback loop between undercounting and municipal transfers. Metrics count entries and review dates. They do not assess political risk or certify evidence.</p><p>${source(8,'UNDP political economy approach')} · ${source(9,'UNDP and JIPS indicators')} · ${source(14,'Institutional analysis guidance')}</p></details></div>`
$('#work').oninput=e=>{let {key,row}=e.target.dataset;if(!key)return;recordsAt(step)[row][key]=e.target.value;savePEA();$('#saveState').textContent=statusText();$('#metrics').innerHTML=metrics();if(step===2)$('#map').innerHTML=drawMap();if(step>1)$('#flag'+row).textContent=flag(recordsAt(step)[row])}
}
function logReview(){
let d=$('#changeDate').value,t=$('#changeText').value.trim()
if(!d||d>day()||!t)return toast('Enter a review date up to today and describe the change.')
active().history.unshift(d+' · '+$('#changeType').value+' · '+t);savePEA();board();$('#changes').open=true
}
function flag(r){return step===6?issue(r):step===5&&due(r)?'Action or review due, or date missing':''}
function addSignal(i){
initPEA();let [date,l,t,p,n,q]=articles[i]
if(!confirm('Add this question and source to My draft as unverified?'))return
current='draft';step=6
if(!recordsAt(6).some(e=>e.source===urls[i])){recordsAt(6).push({claim:q,source:urls[i],date:new Date(date+' 12:00 UTC').toISOString().slice(0,10),kind:'Question to verify',cross:'Check the original publication and seek independent local evidence before acting.'});savePEA()}else toast('This source is already in your evidence log.')
location.hash='pea'}
function download(txt,name,type='text/plain'){
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function report(){
let issues=recordsAt(6).map((e,i)=>`E${i+1} · ${issue(e)}`).join('\n')
return `POLITICAL ECONOMY ANALYSIS  /  ${day()}\n${current==='demo'?'FICTIONAL TRAINING EXAMPLE':'WORKING DRAFT · REVIEW BEFORE SHARING'}\n${recordsAt(0)[0].place||'Scope pending'}\n\n${recordsAt(0)[0].question||'Decision not yet defined'}\n\nREVIEW QUEUE\n${issues||'No evidence logged.'}\n${recordsAt(5).filter(due).length} actions due or missing dates.\n${names.filter((n,i)=>!started(i)).map(n=>'Open section · '+n).join('\n')}\n\n`+names.map((n,i)=>`${n.toUpperCase()}\n`+(recordsAt(i).map((r,j)=>(i>1?(i===6?'E'+(j+1):'#'+(j+1))+'\n':'')+Object.entries(fields[i]).map(([k,v])=>label(v)+' — '+(r[k]||'Pending')).join('\n')).join('\n\n')||'Pending')).join('\n\n')+'\n\nREVIEW HISTORY\n'+(active().history.join('\n')||'No changes logged.')+'\n\nBased on the six-step October 2026 working guidance. Evidence status is user-assigned. Verify conclusions and remove sensitive details before circulation.'}
function brief(){show(`<h2>Decision brief</h2><div class="flex space"><button class="btn" onclick="window.print()">Print / Save PDF</button><button class="btn light" onclick="download(report(),'PEA-'+day()+'.txt')">Download text</button></div><pre>${esc(report())}</pre>`)}
function manage(){show(`<h2>Manage draft</h2><p class="space">One draft is kept in this browser. Download a copy before clearing browser data or switching cases. Keep exports private.</p><div class="flex space"><button class="btn" onclick="download(JSON.stringify(active()),'PEA-'+current+'-'+day()+'.json','application/json')">Export ${current} file</button><button class="warn" onclick="resetDraft()">Clear my draft</button></div><p class="space">Restore a previously exported draft file</p><input type="file" accept=".json" onchange="restore(this.files[0])">`)}
function resetDraft(){if(confirm('Permanently clear My draft on this browser?')){current='draft';drafts.draft=blank();savePEA();dialog.close();switchMode('draft')}}
async function restore(f){if(!f)return;try{
if(f.size>2000000)throw Error()
let v=JSON.parse(await f.text())
if(!Array.isArray(v.parts)||v.parts.length!==7)throw Error()
let parts=v.parts.map((a,i)=>{if(!Array.isArray(a)||a.length>120||(i<2&&a.length!==1))throw Error()
return a.map(r=>{if(!r||typeof r!=='object'||Array.isArray(r))throw Error();let obj={};for(let [k,val] of Object.entries(r)){if(!Object.hasOwn(fields[i],k)||typeof val!=='string')throw Error();obj[k]=val}return obj})})
if(confirm('Replace My draft with this file?')){current='draft';drafts.draft={parts,history:Array.isArray(v.history)?v.history.filter(h=>typeof h==='string'):[]};savePEA();dialog.close();switchMode('draft')}
}catch{alert('Use a PEA draft JSON file exported by this tool, under 2 MB and up to 120 entries per section.')}}

