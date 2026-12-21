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
function fundamentals(t=topic,c=choice){
 topic=t;choice=c
 history.replaceState(null,'','#azure/'+(t+1));drawTrail()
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
  $('#feedback').innerHTML='<p>'+(ok?'Correct. '+list[i][2]:list[i][2]+' Try another choice.')+'</p>'+(ok?onward(t===3?'Start resource lessons':'Next topic',t===3?'location.hash="resource/ui"':'fundamentals('+(t+1)+',0);scrollTo(0,0)'):'')
 })
}
function budget(h){
 const cost=h*30*.1
 $('#estimate').innerHTML='<b>'+h+' hours × 30 days × $0.10 = $'+cost.toFixed(2)+'</b><small>Example compute rate · $45 alert '+(cost>=45?'triggered. The app keeps running.':'not reached.')+'</small>'
}
