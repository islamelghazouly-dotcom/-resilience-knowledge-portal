
const jExamples=[
['Colombia','Territorial planning','UNDP Colombia sets out a method to monitor progress for internally displaced people under CONPES 4180.','Which municipal budget decision will change if the data show unequal access to social protection?','Match local benefit coverage to the eligible population. Ask displaced residents to validate the barriers before changing eligibility rules.',2],
['Democratic Republic of the Congo','Provincial recovery','UNDP reports on stabilisation work in Ituri and North Kivu and engagement with provincial authorities.','Which provincial and local bodies can keep restored services accessible to residents and displaced households?','Compare operating funds with service use and check for informal charges or documentation requirements.',0],
['Syria','Housing and reintegration','UNDP’s country programme links housing rehabilitation with property rights and voluntary, dignified return.','Who can resolve contested occupancy without putting tenants or returning households at risk?','Pair rehabilitation with independent advice on rights and remedies. Check whether claimants can access help regardless of their decision to return.',3],
['Afghanistan','Livelihoods after return','UNDP’s REVIVE Plus initiative connects infrastructure repair and livelihoods in areas affected by returns.','Who can access work and local markets after infrastructure is restored, and who remains excluded?','Test eligibility and safety with women, returnees and longer-term residents. Check sustained earnings beyond temporary work.',1],
['Türkiye','Employment and inclusion','UNHCR’s June 2026 update describes joint discussions on formal employment, local economies, cohesion and return preparedness.','What prevents workers from accessing formal jobs, and which authority or employer can change it?','Check work authorisation, job retention and wage conditions alongside voluntary feedback from refugees and host communities.',1]]
const jMeasures=['Population and location','Decision and responsible authority','Protection risks and community participation','Proposed UNHCR contribution','Proposed UNDP contribution','Joint action and first milestone','Investment needed and recurring costs','Financing partner to approach','Outcome, data source and comparison group','Review date']
let jIndex=0,jPlans={}
function jLink(i,label){return `<a href="${jointUrls[i]}" target="_blank" rel="noopener noreferrer">${label}</a>`}
function jointPage(tab){
let tabs={overview:'Agreement',countries:'Country practice',plan:'Joint action planner',vision:'50 by 35'}

if(!Object.hasOwn(tabs,tab))tab='overview'
main.innerHTML=`<div class="jlead"><div class="wrap"><div class="eyebrow">UNDP &nbsp; / &nbsp; UNHCR &nbsp; · &nbsp; 2026–2030</div><h1>Joint Collaboration Framework</h1><p>Bring protection and development into one country plan so displaced people and host communities can access services, earn a living and shape their future.</p><a class="btn light" href="#jcf/plan">Draft a joint action</a></div></div><div class="wrap joint"><div class="tabs">${Object.entries(tabs).map(([key,t])=>`<button class="${tab===key?'active':''}" onclick="location.hash='jcf/${key}'">${t}</button>`).join('')}</div><div id="jcontent"></div></div>`

if(tab==='countries'||tab==='plan')return jCountry(tab)
$('#jcontent').innerHTML=tab==='overview'?`<div class="between"><h2>What the partnership changes</h2>${source(7,'Read the joint announcement')}</div>
<p>Launched in Tokyo in May 2026, the framework brings UNHCR’s protection work and UNDP’s development support together around priorities set with governments. It builds on the Global Compact on Refugees and the UN Secretary-General’s Action Agenda on Internal Displacement.</p>
<div class="grid indchain">${[
['Public systems','Who is excluded from a public service?','Identify a barrier with displaced residents. Agree with the responsible authority who can change the rule, staff the service and fund its operation.'],
['Livelihoods and recovery','Can households rebuild a stable income?','Combine access to documentation and rights with local jobs, markets and climate-resilient infrastructure. Check whether work lasts beyond a project.'],
['Development finance','Who will sustain the investment?','Cost the service for displaced and host populations together. Separate upfront costs from recurring public expenditure before approaching development banks or climate funds.']
].map(([t,h,p],i)=>`<article class="card resource"><div>${tag(i)}</div><h3>${t}</h3><b>${h}</b><p>${p}</p><a href="#library/${i}">Explore related resources</a></article>`).join('')}</div>
<p class="muted" style="margin-top:12px">The three cards interpret the agreement through the Moving Beyond Crisis priorities. They are practical planning prompts. ${source(5,'Read the action agenda')}</p>
<div class="two"><div class="card"><h3>From a country decision to a joint plan</h3><p>Start with the decision a public authority needs to take. Ask what protection safeguards are necessary, then identify the investment and evidence needed to sustain the change.</p><div class="flex"><a class="btn" href="#jcf/countries">Explore country practice</a><a href="#pea">Open political economy analysis</a></div></div>
<div class="card"><div class="eyebrow">UNHCR’s 50 by 35 vision</div><h3>What counts as progress?</h3><p>A smaller aid caseload can reflect cuts. Check income, protection and access to rights before drawing conclusions.</p><a href="#jcf/vision">Understand the target</a></div></div>`:
`<h2>What the 2035 ambition measures</h2><div class="indpanel"><h2>Nearly 8 million refugees</h2><p>UNHCR aims to support more than half of refugees who rely on humanitarian aid in protracted situations in low- and middle-income countries to achieve self-reliance or a durable solution by 2035.</p></div>
<p>This is a refugee-specific ambition. It is separate from the 2026–2030 partnership period and is not a numerical target for internally displaced people.</p>
<div class="two"><article class="card"><h3>Self-reliance</h3><p>Can households meet essential needs through stable sources of income beyond humanitarian assistance, while retaining access to protection?</p><b>Check</b> · Income continuity, ability to cover basic needs, rights at work and exposure to harmful coping strategies.</article>
<article class="card"><h3>Durable solutions for refugees</h3><p>Has effective national protection been restored and displacement resolved? A return journey or a job alone cannot answer this.</p><b>Check</b> · Legal status, effective rights, voluntary choice, safety and access to remedies.</article></div>
<div class="question">For mixed populations, report refugee and IDP outcomes separately. Use the <a href="#indicators">UNDP–JIPS framework</a> for internal displacement. Avoid double counting people who meet more than one outcome.</div>
<h2>UNHCR Strategic Directions 2027–2031</h2><p>Protect rights across four priorities. Safeguard international protection, advance solutions, respond to emergencies and urgent needs, and expand inclusion and self-reliance. For each proposed transition, identify who still needs assistance and how that support will continue.</p><div class="flex space">${jLink(6,'50 by 35 vision')}${jLink(5,'Strategic Directions')}</div>`
}
function jCountry(tab){
let [name,topic,fact,question,act,indicator]=jExamples[jIndex],pl=tab==='plan'
let d=jPlans[jIndex]??=getStore('joint-plan-'+jIndex,Array(10).fill(''))
$('#jcontent').innerHTML=`<div class="jselect between"><label for="jpick"><b>${pl?'Draft a country action':'Choose a country example'}</b></label><select id="jpick" onchange="jIndex=+this.value;jCountry('${tab}')">${jExamples.map(([n],i)=>`<option value="${i}" ${jIndex===i?'selected':''}>${n}</option>`).join('')}</select></div>
${pl?`<h2>${name} · Working note</h2><p>Agree roles with the authorities and communities involved. Use only non-sensitive information. Entries stay in this browser, one draft per country.</p><div class="question">${question}</div>
<div class="fields" id="jfields">${jMeasures.map((t,i)=>`<label>${t}${i===9?`<input type=date data-k="9" value="${esc(d[i])}">`:`<textarea data-k="${i}">${esc(d[i])}</textarea>`}</label>`).join('')}</div>
<div class="between"><div class="flex"><button class="btn" onclick="jExport()">Download action note</button><button class="btn light" onclick="jPEA()">Send question to PEA</button><button onclick="if(confirm('Clear this country draft?')){jPlans[jIndex]=Array(10).fill('');put('joint-plan-'+jIndex,jPlans[jIndex]);jCountry('plan')}">Clear draft</button></div><span class="muted" id="jstatus"></span></div>`:
`<div class="two"><div class="card"><div class="eyebrow">${topic}</div><h2>${name}</h2><p>${fact}</p>${jLink(jIndex,'Open country source')}<div class="question"><b>Decision to explore</b><p>${question}</p></div></div>
<div class="card"><div class="eyebrow">Suggested joint action</div><h2>What teams could test</h2><p>${act}</p><div class="flex"><a class="btn" href="#jcf/plan">Build a plan</a><button onclick="jPEA()">Send question to PEA</button></div><div class="jcase">For an IDP component only · <a href="#indicators/${indicator}">${pathways[indicator][0]} indicators</a></div></div></div><p class="muted space">The examples draw on public country material. They illustrate possible applications of the framework and do not establish joint approval or results.</p>`}`
if(pl)$('#jfields').oninput=e=>{d[+e.target.dataset.k]=e.target.value;$('#jstatus').textContent=put('joint-plan-'+jIndex,d)?'Saved in this browser':'Storage unavailable. Download before leaving.'}
}
function jExport(){let r=jExamples[jIndex];download(['UNDP–UNHCR JCF · Planning exercise · '+day(),r[0]+' · '+r[1],r[3],...jMeasures.map((l,i)=>l+'\n'+(jPlans[jIndex][i]||'To agree')),'Country context · '+jointUrls[jIndex],'Joint announcement · '+urls[7]].join('\n\n'),'Joint-action-'+jIndex+'-'+day()+'.txt')}
function jPEA(){
initPEA();let [n,,,q]=jExamples[jIndex]
if(!confirm('Add the '+n+' question to the evidence log in My draft? Current PEA scope — '+(drafts.draft.parts[0][0].place||'unset')))return
current='draft';step=6;let log=recordsAt(6)
if(!log.some(x=>x.source===jointUrls[jIndex]&&x.claim===n+' · '+q)){
log.push({claim:n+' · '+q,kind:'Question to verify',source:jointUrls[jIndex],cross:'Check current policy with local authorities and seek independent, safe feedback from affected groups.'});savePEA()}
location.hash='pea'
}

