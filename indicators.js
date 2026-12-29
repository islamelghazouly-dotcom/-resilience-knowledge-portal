
const annex='https://www.jips.org/uploads/2024/09/undp-jips-monitoring-progress-towards-solutions-to-internal-displacement-sep24.pdf#page='
const pathways=[
['Health care','Socio-economic (re)integration','Does health planning include IDPs without local residency papers?','Compare domestic allocations and functioning clinics in displacement-affected areas.','Access to essential care','Among people needing essential care in the past 12 months, what share obtained it on the last occasion?','DS Library 2.1.8',56,'Household health survey plus clinic availability and treasury records. Include people who never reached a facility.','If funding increased but access stalled, check documentation rules, travel costs and staffing with affected households.'],
['Livelihoods','Socio-economic (re)integration','Can IDPs work without additional residency or documentation barriers?','Check whether employment services and local employers offer accessible routes to work.','Unemployment rate','Divide unemployed people by the labour force in each group. Apply the national labour force definition consistently.','SDG 8.5.2',56,'Labour force survey and local employment programme records. Break down results by sex, age and disability where safe.','Check participation and informal work. A lower unemployment rate can reflect workers leaving the labour force.'],
['Social protection','Socio-economic (re)integration','Do safety net policies extend eligibility to displaced households?','Verify which benefits reach IDPs and other affected residents and whether delivery is reliable.','Social protection coverage','What share of the relevant population is covered by the selected protection system? Match the benefit and eligibility group across observations.','SDG 1.3.1',58,'Link aggregate benefit statistics to population estimates. Check survey evidence for people missing from the registry.','Test whether eligibility, enrolment requirements or payment interruptions explain the gap before expanding outreach.'],
['Housing, land and property','Socio-economic (re)integration','Is there a route to restitution or compensation for people who lost access to property?','Check whether claims can proceed with alternative evidence of tenure and accessible dispute resolution.','Access to a remedy process','Among people who left property behind, what share accessed a restitution or compensation mechanism? Access alone does not establish a successful remedy.','DS Library 4.2.1',57,'Use an eligible claimant survey and claims registers. Compare only populations that left property behind, or leave the reference blank.','Look for exclusion through evidence requirements, cost and informal gatekeeping. Review outcomes separately from access.'],
['Safety','Security and access to justice','Do security policies protect rights and reflect gender-specific risks in recovery?','Check security budgets, training and whether representative consultations inform local practice.','Perceived safety','What share feel safe walking alone in their neighbourhood after dark? Use the same question and reference area for each group.','SDG 16.1.4',62,'Use an anonymous perception survey with safe participation. Avoid identifying routes, individuals or small groups.','Check with groups who avoid travel after dark. Perceived safety alone cannot establish safe or voluntary return.'],
['Civil documentation','Civic and political participation','Do rules guarantee access to civil documents for people displaced within the country?','Check whether registry offices and mobile teams actually serve displacement-affected communities.','Birth registration','What share of children under five have births registered with a civil authority? Include children without a paper certificate if registered.','SDG 16.9.1',65,'Use civil registry data alongside census or household survey estimates of all children under five.','If mobile teams are active but registration lags, test fees, proof of residence and how records move between districts.'],
['Community acceptance','Social cohesion','Do local policies address tensions and the risk of violence in areas receiving displaced people?','Check who shapes cohesion plans and whether local groups have resources to carry them out.','Feeling accepted','What share report feeling accepted where they live? Agree on the survey wording, response threshold and location before comparing groups.','Annex 6 · Social tensions',68,'Use confidential household surveys and safe qualitative discussions. Include displaced and longer-term residents.','Explore whose views were excluded from decisions on resources and services. Compare perceived acceptance with reports of discrimination.']
]
let ix=0,indDemo=false,plans
const demoPlan={area:'River District · fictional',decision:'Should the council fund mobile services alongside clinic upgrades?',commit:'District plan covers displaced households.',delivery:'Funding reached two clinics. Outreach sessions are still pending.',base:'2025 Q4',recent:'2026 Q4',reference:'Non-displaced residents in the same district',idp0:'52',idp1:'68',ref0:'81',ref1:'84',goal:'80',source:'Fictional household survey and budget ledger',cuts:'Compare by sex and disability where sample sizes permit.',voices:'Residents report travel costs. Check with people outside the service catchment.',owner:'District health planning team',review:day(30),response:'Test mobile clinics with voluntary participation and no status checks.',gov:'District treasury controls outreach funding. Check the next release with resident representatives.'}
function plan(){return indDemo?demoPlan:plans[ix]??={}}
function cleanNum(x){return typeof x==='string'&&x.trim()!==''&&Number.isFinite(+x)&&+x>=0&&+x<=100?+x:null}
function fmt(n){return String(Math.round(n*100)/100)}
function movement(n){return n===0?'unchanged':(n>0?'up ':'down ')+fmt(Math.abs(n))+' pp'}
function calc(a,i){
let [b,c,r,s,t]=['idp0','idp1','ref0','ref1','goal'].map(k=>cleanNum(a[k])),direction=i===1?-1:1
let msg=[]
if(b!==null&&c!==null)msg.push('IDP rate '+movement(c-b)+'.')
if(c!==null&&s!==null){
let gap=s-c
msg.push('Latest IDP rate '+(gap===0?'matches the reference group':fmt(Math.abs(gap))+' pp '+(gap>0?'below':'above')+' the reference group')+'.')
if(b!==null&&r!==null){
let change=Math.abs(gap)-Math.abs(r-b)
msg.push('Absolute gap '+(change===0?'unchanged':(change<0?'narrowed':'widened')+' by '+fmt(Math.abs(change))+' pp')+'.')
if(change<0&&(c-b)*direction<=0)msg.push('The gap closed without improvement for IDPs. Check deterioration in the comparison group.')
if((c-b)*direction<0&&(s-r)*direction<0)msg.push('Both groups worsened.')
}}
if(c!==null&&t!==null)msg.push((t-c)*direction>0?fmt(Math.abs(t-c))+' pp to the local target.':'Local target reached on the entered figures.')
return msg.join(' ')||'Enter rates to compare change. Leave unavailable values blank.'
}
function showStats(){
let a=plan()
$('#result').textContent=calc(a,ix)
$('#bars').innerHTML=['idp0','idp1','ref0','ref1'].map((k,j)=>{let n=cleanNum(a[k]);return n===null?'':`<div class="indbar"><span>${['IDPs · baseline','IDPs · latest','Reference · baseline','Reference · latest'][j]} <b>${fmt(n)}%</b></span><div class="track ${j>1?'refbar':''}"><div style="width:${n}%"></div></div></div>`}).join('')
}
function indInput(k,l,kind='text'){
let value=esc(plan()[k]),attr=`data-i="${k}" ${indDemo?'readonly':''}`
return `<label class="${kind==='note'?'wide':''}">${l}${kind==='note'?`<textarea ${attr}>${value}</textarea>`:`<input ${attr} type="${kind}" value="${value}">`}</label>`}
function pct(k,l){return `<input aria-label="${l} percentage" type="number" data-i="${k}" min="0" max="100" step="any" placeholder="%" value="${esc(plan()[k])}" ${indDemo?'readonly':''}>`}
function chooseInd(i,demo=false){ix=i;indDemo=demo;indicators()}
function indicators(){
plans??=getStore('jipsPlans1',{})
const [topic,dimension,c,m,o,unit,ref,p,src,q]=pathways[ix]
main.innerHTML=`<div class="wrap pad indbody"><div class="eyebrow">Development solutions · Internal displacement</div><h1>UNDP–JIPS indicators</h1><p>Track what government committed to, what institutions delivered and what changed for internally displaced people (IDPs). Build a monitoring plan for a real decision.</p>
<div class="between"><div class="tabs"><button class="${indDemo?'':'active'}" onclick="chooseInd(ix)">My plans</button><button class="${indDemo?'active':''}" onclick="chooseInd(0,true)">Worked example</button></div>${source(9,'Read the UNDP–JIPS framework')}</div>
<div class="indpanel flex"><div><div class="meta" style="color:#a8d7ff">${dimension}</div><h3>${o}</h3><p>${indDemo?'Fictional figures for training. Select My plans to enter your own data.':'One local plan per topic. Use non-sensitive, aggregate figures only.'}</p></div><label>Development issue<select ${indDemo?'disabled':''} onchange="chooseInd(+this.value)">${pathways.map((r,i)=>`<option value="${i}" ${ix===i?'selected':''}>${r[0]}</option>`).join('')}</select></label></div>
<div class="muted" id="planState">${indDemo?'Example only · No data saved':'Browser storage · Export a plan before changing cases or clearing data.'}</div>
<div class="grid indchain">${['Commitment','Implementation','Outcome'].map((v,i)=>`<div class="card resource"><div><span class="tag p${i}">${v}</span></div><h3>${['What do the rules promise?','What reaches the area?','What changes for people?'][i]}</h3><p>${[c,m,unit][i]}</p><a href="${annex+[25,25,p][i]}" target="_blank" rel="noopener">${['Framework · Table 3','Framework · Table 3',ref+' · p. '+p][i]}</a></div>`).join('')}</div>
<details><summary>How the five dimensions fit together</summary><p>National and local governance underpins the four outcome dimensions. Check plans, public finance, capacity, participation and national statistics across every topic. The framework puts outcomes in the other dimensions.</p><p>Choose health, work, protection or housing for socio-economic integration, safety for security and justice, documentation for civic and political participation, or acceptance for social cohesion.</p><p>These seven pathways are a practitioner selection. Questions and calculations are local adaptations. For the full indicator suite, definitions and limitations see <a target="_blank" rel="noopener" href="${annex}48">Annex 6</a>. A single rate cannot establish a durable solution or determine whether someone should be counted as displaced.</p></details>
<div class="two"><div class="card"><h2>Check the delivery chain</h2><p>Use mandates, budgets and local feedback to explain the numbers.</p>
<div class="fields">${indInput('area','Place and population')}${indInput('owner','Responsible team')}${indInput('decision','Which programme or policy decision will this inform?','note')}${indInput('gov','Governance · Who controls funds and data? How do IDPs influence the decision?','note')}${indInput('commit','Commitment · Record a policy, budget or mandate and its source','note')}${indInput('delivery','Implementation · What was released, staffed or delivered?','note')}${indInput('voices','What do IDPs want? Whose experience is missing?','note')}</div></div>
<div class="card"><h2>Compare outcomes</h2><p>${o} · ${ix===1?'Lower':'Higher'} is better for this measure.</p><div class="fields">${indInput('base','Baseline period')}${indInput('recent','Latest period')}${indInput('reference','Reference population and reason for comparison','note')}</div>
<table class="indtable"><thead><tr><th>Rate (%)</th><th>Baseline</th><th>Latest</th></tr></thead><tbody><tr><th>IDPs</th><td>${pct('idp0','IDP baseline')}</td><td>${pct('idp1','IDP latest')}</td></tr><tr><th>Reference</th><td>${pct('ref0','Reference baseline')}</td><td>${pct('ref1','Reference latest')}</td></tr></tbody></table>
<div class="fields"><label>IDP target (%)${pct('goal','Local target')}</label>${indInput('review','Review date','date')}</div><div id="bars"></div><div class="insight" id="result" aria-live="polite"></div><div class="muted">pp = percentage points. Compare like populations and methods. Check sampling uncertainty, coverage and the direction of change for both groups. Blank means unknown.</div></div></div>
<div class="card space"><h2>Plan the next decision</h2><div class="question"><b>Suggested evidence</b> · ${src}</div><p>${q}</p>
<div class="fields">${indInput('source','Dataset, date and limitations')}${indInput('cuts','Safe breakdowns by age, sex, disability or area')}${indInput('response','Action, safeguards and what would trigger a change','note')}</div>
<div class="flex"><button class="btn" onclick="exportInd()">Download monitoring plan</button>${indDemo?'<button class="btn light" onclick="chooseInd(0)">Start my own plan</button>':'<button class="btn light" onclick="toPEA()">Add to PEA action plan</button><button onclick="clearInd()">Clear this topic</button>'}</div>
<p class="muted" style="margin-top:12px">The PEA receives a copy. Later changes to the monitoring plan stay here.</p></div></div>`
showStats()
$('.indbody').oninput=e=>{
let k=e.target.dataset.i;if(!k||indDemo)return
let valid=e.target.validity.valid
plan()[k]=valid?e.target.value:''
let ok=put('jipsPlans1',plans)
$('#planState').textContent=!ok?'Storage unavailable. Download before leaving.':valid?'Saved in this browser · '+topic:'Enter 0 to 100. Invalid rates are omitted.'
showStats()
}
}
function clearInd(){if(confirm('Clear the saved plan for this topic only?')){delete plans[ix];put('jipsPlans1',plans);indicators()}}
function exportInd(){
let a=plan(),r=pathways[ix]
let s=[indDemo?'FICTIONAL WORKED EXAMPLE':'MONITORING PLAN · '+day(),r[0]+' · '+r[1],r[4]+' · '+r[6],r[5],annex+r[7],'','Policy question — '+r[2],'Delivery check — '+r[3],...Object.entries({area:'Scope',owner:'Owner',decision:'Decision',gov:'Governance',commit:'Commitment evidence',delivery:'Implementation evidence',voices:'IDP perspectives',base:'Baseline period',recent:'Latest period',reference:'Reference population',idp0:'IDP baseline %',idp1:'IDP latest %',ref0:'Reference baseline %',ref1:'Reference latest %',goal:'IDP target %',source:'Evidence',cuts:'Disaggregation',response:'Action and safeguards',review:'Next review'}).map(([k,t])=>t+' — '+(a[k]||'Pending')),calc(a,ix),'pp = percentage points. Check comparability and uncertainty.','Suggested evidence — '+r[8],r[9],'Adapted from UNDP–JIPS (2024). Local calculations are descriptive only.'].join('\n')
download(s,'Monitoring-'+ix+'-'+day()+'.txt')
}
function toPEA(){
if(indDemo)return
let a=plan(),r=pathways[ix]
if(!a.area?.trim()||!a.decision?.trim())return toast('Enter the place and decision first.')
initPEA();let dest=drafts.draft.parts[0][0].place||'No location set'
if(!confirm('Add this indicator as a new action in My draft? Check that both locations match.\n\nIndicator area — '+a.area+'\nPEA area — '+dest))return
current='draft'
recordsAt(5).push({action:[a.area,a.decision,a.response||r[9],a.gov,a.voices].filter(Boolean).join('\n'),lead:a.owner||'',commitment:[r[2],a.commit].filter(Boolean).join(' '),delivery:[r[3],a.delivery].filter(Boolean).join(' '),outcome:[r[4],r[6],a.base,a.recent,'IDPs (%) '+(a.idp0||'unknown')+' to '+(a.idp1||'unknown'),'Target (%) '+(a.goal||'pending'),a.reference,'Reference (%) '+(a.ref0||'unknown')+' to '+(a.ref1||'unknown'),calc(a,ix),a.source,a.cuts,annex+r[7]].filter(Boolean).join(' · '),trigger:r[9],review:a.review||''})
savePEA();step=5;location.hash='pea';toast('Added to My draft under Action & review.')
}

