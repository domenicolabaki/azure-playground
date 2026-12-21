let topic=0,choice=0
const concepts=[
 ['Organization','Where does a resource belong?',[
 ['Subscription','Bill and access','A subscription groups Azure charges and access rules. A small business could use one subscription for development and another for live services.','The monthly bill includes both the app and its database.'],
 ['Resource group','Related services','Put resources that you create and retire together in a resource group. A group belongs to one subscription. Deleting the group also deletes the resources inside it.','Group a temporary website and its database together. Keep the shared network separate.'],
 ['Resource','One running service','A resource is an individual thing you create in Azure, like a database server, web app or storage account. Each of these resources belongs to a resource group.','Open the database resource to change its capacity.']
 ],'You want to retire a temporary app and its database together. What should hold them?',1],
 ['Service models','Who takes care of the software?',[
 ['IaaS','Virtual machine','Infrastructure as a service gives you a virtual computer. Azure runs the physical hardware. You manage the operating system, updates and your application.','Choose a virtual machine when your software requires a special operating system configuration.'],
 ['PaaS','Hosted application','Platform as a service gives you a place to deploy your code. Azure maintains the operating system and hosting platform. You maintain the application, its data and access rules.','App Service can run a booking website without your team patching the server.'],
 ['SaaS','Finished application','Software as a service is a complete product. The provider runs and updates the software. You manage accounts, sharing settings and how you use the data.','Use a hosted email service when you just need an inbox.'],
 ['Serverless','Triggered code','With a serverless hosting option, the platform manages servers and scaling. You write code that responds to something happening, such as a file arriving. Serverless can overlap with PaaS.','A function resizes each new photo. On a consumption plan, usage affects the bill.']
 ],'Your team needs a ready-made calendar without building an app. Which model fits?',2],
 ['Location','Where should your app run?',[
 ['Region','Deployment area','A region is an area containing datacenters. Check where data may be stored, whether your services are available and how quickly people can reach them.','For a local shop, compare nearby regions that meet its data requirements.'],
 ['Availability zones','Separate facilities','Zones within a region have independent power, cooling and networking. A supported service configured across zones can keep running if one zone goes down.','For a booking site, make both the web host and database resilient to a zone outage.'],
 ['Multiple regions','Regional recovery','A second region can help if a whole region is unavailable. You must plan how data is copied and how users switch over. This adds cost and complexity.','A second website cannot serve bookings if the only database is in the unavailable region.']
 ],'Which option separates copies within one region to withstand a datacenter outage?',1],
 ['Cost','What drives the monthly bill?',[
 ['Compute','Running time','Compute pays for processing work. For a time-based plan, running two identical instances for an hour uses twice as many instance-hours as one.','Try changing the running time below.'],
 ['Storage','Saved data','Storage can be billed by the amount kept over time, the storage tier and operations. Old files can still cost money when nobody opens them.','A retention rule can remove expired exports.'],
 ['Data transfer','Traffic out','Sending data out of Azure can incur bandwidth charges depending on the route, allowance and destination.','A popular download can generate more transfer than the size of the original file.'],
 ['Budget alert','Spending notice','A budget alert tells you when spending reaches a threshold. The alert alone does not turn off resources.','Set a warning early enough to investigate unexpected usage.']
 ],'Which option warns you about spending while the site keeps running?',3]
]
let achievements={}
try{achievements=JSON.parse(localStorage.getItem('azureJourney'))||{}}catch{}
function earn(key){achievements[key]=true;try{localStorage.setItem('azureJourney',JSON.stringify(achievements))}catch{};if(page&&page!=='home')drawTrail()}
function fundamentals(t=topic,c=choice){
 topic=t;choice=c
 const [name,q,list,test,correct]=concepts[t],a=list[c]
 main.innerHTML=`<h1>Meet Azure</h1><p>Azure lets you rent computing power, storage and networking. Explore the choices behind a booking website.</p>
 <div class="lessonTabs">${concepts.map(([name],i)=>btn('<span>'+(achievements['topic'+i]?'✓':i+1)+'</span>'+name,'fundamentals('+i+',0)',i===t?'chosen':'')).join('')}</div>
 <h2>${q}</h2>
 <div class="concepts">${list.map(([title,sub],i)=>btn(art([['box','flow','db'],['server','braces','laptop','bolt'],['globe','server','flow'],['server','box','globe','chart']][t][i])+'<div>'+title+'<small>'+sub+'</small></div>','fundamentals('+t+','+i+')',i===c?'chosen':'')).join('')}</div>
 <div class="pair"><article aria-live="polite"><h2>${a[0]}</h2><p>${a[2]}</p><p class="example">${a[3]}</p>
 ${t===3?`<label class="budget">Hours per day<input type="range" min="1" max="24" value="8" oninput="budget(this.value)"></label><div id="estimate"></div>`:''}</article>
 <article><span class="kicker">QUICK CHECK</span><h3>${test}</h3>${list.map(([label])=>'<button class="option border">'+label+'</button>').join('')}<div id="feedback" aria-live="polite"></div></article></div>`
 if(t===3)budget(8)
 document.querySelectorAll('.option').forEach((b,i)=>b.onclick=()=>{
  const ok=correct===i
  b.classList.add(ok?'good':'bad')
  if(ok){earn('topic'+t);$('.lessonTabs .chosen span').textContent='✓'}
  $('#feedback').innerHTML='<p>'+(ok?'Correct. '+list[i][2]:list[i][2]+' Try another choice.')+'</p>'+(ok?onward(t===3?'Explore resources':'Next topic',t===3?'location.hash="library"':'fundamentals('+(t+1)+',0);scrollTo(0,0)'):'')
 })
}
function budget(h){
 const cost=h*30*.1
 $('#estimate').innerHTML='<b>'+h+' hours × 30 days × $0.10 = $'+cost.toFixed(2)+'</b><small>Example compute rate · $45 alert '+(cost>=45?'triggered. The app keeps running.':'not reached.')+'</small>'
}
const stops=[
 ['Web basics','Trace a click and try HTTP requests in a shop.','basics','laptop'],
 ['Meet Azure','Choose hosting, compare locations and explore costs.','azure','globe'],
 ['Resource library','Open a resource to learn the job it does.','library','box'],
 ['Flow lab','Follow a request through six steps. Try breaking one.','lab','flow'],
 ['Beginner','Build a menu, booking lookup, quote form and reminders.','builder/1','braces'],
 ['Intermediate','Handle rushes, independent work and failures.','builder/5','bolt'],
 ['Advanced','Design private access, releases and resilient systems.','builder/9','award']
]
function completion(){
 return [achievements.basics,concepts.every((_,i)=>achievements['topic'+i]),achievements.library,achievements.lab,...levels.map((_,i)=>drafts.slice(i*4,i*4+4).every(x=>x.solved))]
}
function route(i){
 if(i<4)return stops[i][2]
 const start=(i-4)*4,offset=drafts.slice(start,start+4).findIndex(d=>!d.solved)
 return 'builder/'+(1+start+Math.max(0,offset))
}
function drawTrail(){
 const trail=$('#trail'),home=page==='home'
 document.body.classList.toggle('onMap',home)
 if(home){trail.innerHTML='';return}
 const active=page==='builder'?4+Math.floor(mission/4):stops.findIndex(s=>s[2]===page)
 const complete=completion()
 trail.innerHTML=`<a class="returnMap" href="#home">${icon('back')} Roadmap</a>
 <span class="currentStep">Stop ${active+1} of 7 · ${stops[active][0]}</span>
 <div class="pathTrail">${stops.map(([title],i)=>`<a href="#${route(i)}" ${i===active?'aria-current="step"':''} class="${complete[i]?'visited':''}"><i>${complete[i]?'✓':i+1}</i><span>${title}${i>=4?'<small>'+drafts.slice((i-4)*4,(i-3)*4).filter(x=>x.solved).length+' of 4 builds</small>':''}</span></a>`).join('')}</div>`
}
function roadmap(){
 const completed=completion()
 let next=completed.findIndex(x=>!x),count=completed.filter(Boolean).length
 const points=[[17,20],[49,20],[81,20],[81,51],[81,82],[49,82],[17,82]]
 main.innerHTML=`<div class="road">
 <section><span class="kicker">AZURE FUNDAMENTALS</span><h1>${count===7?'You made it!':'Your cloud journey'}</h1>
 <p>${count===7?'You’ve completed every stop. Pick a lesson to play again.':'Start with a click in a browser. Follow the path to build cloud systems for twelve business problems.'}</p>
 <div class="meter">${completed.map(x=>'<i class="'+(x?'earned':'')+'"></i>').join('')}</div><small>${count} of 7 stops complete</small>
 <div class="nextStop"><b>${next<0?'Play again':stops[next][0]}</b><p>${next<0?'Try a different solution in the builder.':stops[next][1]}</p>
 <a class="primary" href="#${next<0?'builder':route(next)}">${next<0?'Open builder':count?'Continue':'Start learning'} ${icon('next')}</a></div></section>
 <div class="sky"><div class="mapBadge"><img src="logo.svg" alt="">Azure Playground<small>Builder · 12 scenarios</small></div>
 <svg viewBox="0 0 700 530" preserveAspectRatio="none" aria-hidden="true">
 <path d="M119 106H525Q567 106 567 156V385Q567 435 518 435H119" stroke="#fff" stroke-width="32" fill="none"/>
 <path d="M119 106H525Q567 106 567 156V385Q567 435 518 435H119" stroke="#89b3ef" stroke-width="4" stroke-dasharray="10 10" fill="none"/>
 ${[[18,245],[365,278],[475,24],[200,502],[604,359]].map(([x,y])=>`<g transform="translate(${x} ${y})" fill="white"><circle r="17" cx="20"/><circle r="26" cx="50" cy="-11"/><rect x="6" y="-9" rx="14" width="90" height="26"/></g>`).join('')}
 </svg>
 ${stops.map(([label,desc,href,pic],i)=>`<a href="#${route(i)}" style="left:${points[i][0]}%;top:${points[i][1]}%" aria-label="Step ${i+1}, ${label}. ${desc}" class="isle ${next===i?'upNext':''} ${completed[i]?'reached':''}" title="${desc}"><div>${i===6?'<svg viewBox="0 0 80 85" class="art"><path fill="#ffbc39" stroke="#87501e" stroke-width="2" d="M16 9h48v19q0 19-20 25v12h13v8H23v-8h13V53Q16 47 16 28Z"/><path fill="none" stroke="#ce7b12" stroke-width="5" d="M16 15H5Q4 39 23 39M64 15H75Q76 39 57 39"/><path fill="white" d="M40 14l5 10 11 1-8 8 2 10-10-5-10 5 2-10-8-8 11-1Z"/></svg>':art(pic)}<i>${completed[i]?'✓':i+1}</i></div><b>${label}${i>=4?'<small>'+drafts.slice((i-4)*4,(i-3)*4).filter(x=>x.solved).length+' / 4 builds</small>':''}</b></a>`).join('')}
 </div></div>`
 const preview=$('.nextStop'),original=preview.innerHTML
 document.querySelectorAll('.isle').forEach((stop,i)=>{
  const show=()=>{preview.innerHTML='<b>'+stops[i][0]+'</b><p>'+stops[i][1]+'</p><a class="primary" href="#'+route(i)+'">'+(completed[i]?'Review':'Explore')+icon('next')+'</a>'}
  stop.onmouseenter=show;stop.onfocus=show
  stop.onmouseleave=stop.onblur=()=>{preview.innerHTML=original}
 })
}
