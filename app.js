const $=s=>document.querySelector(s), main=$('main'),modal=$('dialog')
let index=0,pos=0,playing=false,timer,broken=false,page,done=[],speed=1
try{done=JSON.parse(localStorage.getItem('azureLabProgress'))||[]}catch{}
const labNow=()=>labs[index], btn=(label,action,cls='',aria='')=>`<button class="${cls}" onclick="${action.replaceAll('"','&quot;')}" ${aria?'aria-label="'+aria+'" title="'+aria+'"':''}>${label}</button>`
function progress(){
$('#progress').innerHTML=`<i style="--percent:${done.length/6*100}%"></i>${done.length}/6 <span>flows</span>`
}
$('#progress').onclick=()=>choose(true)
function openBox(title,content){
modal.innerHTML='<div class="between"><h2 id="dt">'+title+'</h2>'+btn(icon('close'),'modal.close()','square','Close')+'</div>'+content
if(!modal.open)modal.showModal()
modal.scrollTop=0
}
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left||e.target===modal&&e.clientX>modal.getBoundingClientRect().right)modal.close()}
function choose(track=false){
stop()
openBox(track?'Your progress':'Choose a flow',(track?'<p>The Basics exercises are for practice. Answer each Azure flow’s challenge correctly to complete it. Progress stays in this browser.</p>':'')+labs.map((l,i)=>btn('<strong>0'+(i+1)+'</strong><div><b>'+l.name+'</b><small>'+l.desc+'</small></div>'+icon(done.includes(i)?'check':'next'),'start('+i+','+track+')','row')).join(''))
}
function start(i,quiz=false){
modal.close();stop();index=i;pos=0;broken=false;main.className='wrap'
let dest=quiz?'challenges':'lab'
if(page===dest)render()
else location.hash=dest
}
function render(){
clearTimeout(timer);playing=false;modal.close()
page=location.hash.slice(1)
if(!['basics','lab','library','challenges'].includes(page))page='basics'
$('nav').innerHTML=['basics','lab','library','challenges'].map((s,i)=>`<a href="#${s}" class="${page===s?'active':''}">${icon(['info','lab','book','award'][i])}${['Basics','Flow lab','Resources','Challenges'][i]}</a>`).join('')
progress();main.className='wrap'
if(page==='basics')basics()
else if(page==='library')library()
else if(page==='challenges')quiz()
else layout()
scrollTo(0,0)
}
function layout(){
let l=labNow()
main.innerHTML=`<div class="intro between"><div><h1>${btn(l.name+icon('down'),'choose()','title')}</h1><p>${l.desc}</p></div><div class="actions">${btn(icon('reset'),'reset()','square border','Reset flow')}<button class="primary" id="run" onclick="toggle()"></button></div></div>
<section class="lab"><div class="board"><div class="canvas"><div class="tools between"><button class="kicker" onclick="choose()"><em></em> FLOW 0${index+1} / 06 ${icon("down")}</button>${btn(icon('expand'),'expandMap()','square border','Toggle large map')}</div><div class="map"><svg class="links" viewBox="0 0 900 400" preserveAspectRatio="none" aria-hidden="true">${['M192 85H373','M527 85H708','M765 147V244','M708 282H527','M373 282H192'].map((d,i)=>'<path id="line'+i+'" d="'+d+'"/>').join('')}</svg>${l.steps.map((s,i)=>btn('<span class="device">'+art(s.art)+'</span><b>'+s.name+'</b>','jump('+i+')','node n'+i,'Step '+(i+1)+' · '+s.name)).join('')}</div></div>
<div class="player between">${btn(icon('back'),'jump(pos-1)','square','Previous step')}<div id="dots"></div>${btn(icon('next'),'jump(pos+1)','square','Next step')}<button class="speed" onclick="cycle()">${speed}×</button></div></div><aside aria-live="polite"></aside></section>
<div class="experiment between"><div class="actions"><span class="warn">${icon('bolt')}</span><div><b>What if something breaks?</b><small>Simulate a failure and see where the flow stops.</small></div></div>${btn('','fail()','border fault')}</div>`
paint()
}
function paint(){
let l=labNow(),s=l.steps[pos],err=broken&&pos===l.at
$('.map').classList.toggle('returning',pos===5&&index===0);$('#run').innerHTML=icon(playing?'pause':'play')+(playing?'Pause':pos===5||err?'Replay':'Run flow')
document.querySelectorAll('.node').forEach((n,i)=>{
n.classList.toggle('selected',i===pos);n.classList.toggle('error',broken&&i===l.at)
n.setAttribute('aria-pressed',i===pos);n.disabled=broken&&i>l.at
if(i<5)$('#line'+i).setAttribute('class',i<pos?'passed':i===pos&&playing?'moving':'')
})
$('#dots').innerHTML=l.steps.map((x,i)=>btn(i<pos?icon('check'):i+1,'jump('+i+')',i<=pos?'filled':'','Go to '+x.name+' · '+(i+1))).join('')
document.querySelectorAll('#dots button').forEach((b,i)=>b.disabled=broken&&i>l.at);$('.player>button').disabled=!pos;$('.player>button:nth-child(3)').disabled=pos===5||err
$('.experiment small').textContent=broken?l.why:'Simulate a failure and see where the flow stops.';$('.fault').innerHTML=broken?'Restore flow':icon('bolt')+l.fault
$('aside').innerHTML=`<div class="between"><span class="kicker">STEP 0${pos+1} / 06</span>${btn(icon('book'),'detail("'+s.id+'")','square','Open resource guide')}</div>
<h2>${s.name}</h2><div class="sub">${s.short}</div><hr><h3>${err?l.fault:s.title}</h3><p>${err?l.why:simple[index][pos]}</p>${err?'':'<details class="deep"><summary>How it works in Azure</summary><p>'+s.body+'</p></details>'}<div class="trace ${err?'bad':''}"><span>›_</span> ${err?'Flow interrupted':s.trace}</div>
${btn('Explore '+s.name+icon('next'),'detail("'+s.id+'")','more')}
<div class="foot">${btn((err?'Fix and retry':pos===5?'Take challenge':'Next step')+icon('next'),err?'fail()':pos===5?'location.hash="challenges"':'jump(pos+1)','primary')}</div>`
}
function expandMap(){main.classList.toggle('wide');$('.tools button').setAttribute('aria-pressed',main.classList.contains('wide'))}
function stop(){clearTimeout(timer);playing=false;if($('.lab'))paint()}
function jump(i){if(i<0||i>5)return;pos=Math.min(i,broken?labNow().at:5);stop()}
function reset(){broken=false;jump(0)}
function tick(){clearTimeout(timer);let end=broken?labNow().at:5;playing=pos<end;paint();if(playing)timer=setTimeout(()=>{pos++;tick()},9500/speed)}
function toggle(){if(playing)return stop();if(pos===(broken?labNow().at:5))pos=0;tick()}
function cycle(){speed=speed===1?2:speed===2?0.5:1;$('.speed').textContent=speed+'×';if(playing)tick()}
function fail(){broken=!broken;if(broken){jump(labNow().at)}else jump(pos)}
function detail(id){
stop();let s=catalog[id]
openBox(s.name,`<div class="about">${art(s.art)}<b>${s.short}</b></div><p>${s.body}</p><a class="more" href="${s.url}" target="_blank" rel="noopener">Microsoft Learn ${icon('out')}</a><h3>See it in a flow</h3>`+labs.map((l,i)=>l.steps.some(t=>t.id===id||t.body.includes(s.name))?btn(l.name+icon('next'),'visit('+i+', "'+id+'")','row'):'').join(''))
if(!modal.querySelector('.row'))modal.lastElementChild.remove()
}
function visit(i,id){start(i);pos=Math.max(0,labs[i].steps.findIndex(t=>t.id===id||t.body.includes(catalog[id].name)));if($('.lab'))paint()}
function library(){
main.innerHTML='<h1>Resource library</h1><p>Explore the services and design patterns behind the flows.</p><details><summary>New to Azure? Start here</summary><p>Azure rents computing, storage and networking capacity. A resource is one provisioned instance, such as a database server. A subscription groups costs and access. Inside it, resource groups keep related resources together. A region is where a regional service runs. Availability zones within a region help supported services survive a datacenter outage.</p><p>With infrastructure as a service (IaaS), you manage a virtual machine’s operating system. With platform as a service (PaaS), a host such as App Service handles that layer. With software as a service (SaaS), you use a finished application. Serverless functions let you focus on a triggered task while the platform manages servers.</p><p>Choose a nearby region that meets data requirements. Check service availability, estimate compute hours, stored data, requests and outbound traffic, then set budget alerts. Alerts warn you about spend without automatically stopping resources. These labs simulate everything locally.</p></details><label>'+icon('search')+'<input type="search" placeholder="Search resources and concepts" aria-label="Search library"></label><section id="results"></section>'
let field=$('input')
field.oninput=()=>{let out='',all=Object.values(catalog)
for(let cat of new Set(all.map(s=>s.category))){
let hits=all.filter(s=>s.category===cat&&[s.name,s.short,s.body,s.category].join(' ').toLowerCase().includes(field.value.trim().toLowerCase()))
if(hits.length)out+='<h2>'+cat+'</h2><div class="grid">'+hits.map(s=>btn(art(s.art)+'<div><b>'+s.name+'</b><small>'+s.short+'</small></div>','detail("'+s.id+'")','card')).join('')+'</div>'
}
$('#results').innerHTML=out||'<p>No matches. Try “queue” or “network”.</p>'};field.oninput()
}
function quiz(){
let l=labNow()
main.innerHTML='<h1>Challenges</h1><p>Apply what you learned in each flow.</p><div class="quiz"><div>'+labs.map((x,i)=>btn('0'+(i+1)+'　'+x.name+(done.includes(i)?icon('check'):''),'start('+i+',true)','row '+(i===index?'current':''))).join('')+'</div><article><span class="kicker">CHALLENGE 0'+(index+1)+' / 06</span><h2>'+l.question+'</h2>'+l.options.map((o,i)=>btn(o,'answer('+i+')','option border')).join('')+'<div id="feedback" aria-live="polite"></div>'+btn('Review flow'+icon('next'),'start(index)','more')+'</article></div>'
}
function answer(i){
let l=labNow(),ok=i===l.correct
document.querySelectorAll('.option').forEach((e,j)=>e.className='option border '+(i===j?ok?'good':'bad':''))
if(ok&&!done.includes(index)){done.push(index);try{localStorage.setItem('azureLabProgress',JSON.stringify(done))}catch{}progress();$('.current').innerHTML+=icon('check')}
$('#feedback').innerHTML='<p><b>'+(ok?'Correct. ':'Try again. ')+'</b>'+l.reason+'</p>'+(ok?done.length===6?'<b>All six flows completed!</b>':btn('Next challenge'+icon('next'),'start('+labs.findIndex((x,j)=>!done.includes(j))+',true)','primary'):'')
}
window.onhashchange=render
document.addEventListener('toggle',e=>{if(e.target.matches('.deep')&&e.target.open&&playing){clearTimeout(timer);playing=false;$('#run').innerHTML=icon('play')+'Run flow'}},true)
window.onkeydown=e=>{if(!modal.open&&page==='lab'){if(e.key==='ArrowRight')jump(pos+1);if(e.key==='ArrowLeft')jump(pos-1);if(e.key==='Escape')main.classList.remove('wide')}}
render()
