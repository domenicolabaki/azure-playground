// One worked example, ordered actions, then a missing term to recall.
const drills={
 ui:['A shopper taps “My orders.” The frontend asks the server for data and draws the result.','Tap My orders|Request the orders|Display the list','The part of the app the shopper sees is the __.','frontend','The backend handles the work behind the screen.'],
 edge:['Front Door receives web traffic and checks which servers are healthy. It can route a visitor to a nearby healthy server.','Receive the visit|Choose a healthy server|Forward the request','Azure Front __ routes global traffic.','Door','The chosen server is called an origin.'],
 apim:['API Management acts as a gateway. It can check proof of sign-in and limit requests before passing them on.','Receive a request|Check the access token|Forward an allowed call','An API __ checks requests before forwarding them.','gateway','Checking early protects the service behind it.'],
 bff:['A backend for frontend (BFF) gathers data from several services and returns just what one screen needs.','Open an order screen|Combine order and delivery data|Return a compact summary','Backend for frontend is abbreviated __.','BFF','A mobile screen may need fewer fields than a desktop page.'],
 api:['The backend API checks ownership before revealing a booking. Someone can change the number in a browser request.','Identify the caller|Check booking ownership|Return the allowed details','The __ API enforces business rules behind the screen.','backend','Hiding a button cannot enforce access.'],
 app:['App Service runs your web code. You choose a hosting plan and Azure maintains the operating system.','Choose a hosting plan|Deploy the web code|Serve the first visitor','Azure App __ hosts this web app.','Service','Apps in the same plan can share computing capacity.'],
 static:['Static Web Apps publishes prepared files from a code repository. The browser can still run JavaScript.','Build the website|Publish the files|Open the page','Prebuilt pages can use Azure __ Web Apps.','Static','Add an API when a page needs private data.'],
 db:['PostgreSQL organizes data in related tables. A transaction lets a reservation and its payment record succeed or fail together.','Begin a transaction|Write both records|Commit the changes','A __ groups writes so they succeed or fail together.','transaction','Commit makes the changes permanent. Rollback cancels them.'],
 blob:['Blob Storage keeps files as objects. A container holds blobs such as photos or invoices.','Create a storage account|Create a container|Upload a photo','A __ groups blobs inside an account.','container','The photo itself is a blob.'],
 bus:['A Service Bus queue holds work until a worker is ready. A worker completes the message after saving the result.','Queue the job|Process the job|Complete the message','A __ holds jobs while the worker is offline.','queue','A lost lock can cause redelivery. Make retries safe.'],
 logic:['Logic Apps runs a sequence of actions called a workflow. A trigger starts it, for example at 8 a.m.','Timer fires|Find appointments|Send reminders','The event that starts a workflow is a __.','trigger','Sending the reminder is an action.'],
 fn:['A function runs code when a trigger fires. A photo upload can start a function that makes a smaller preview.','Photo arrives|Run the resizing code|Save the preview','A single piece of triggered code in Azure Functions is a __.','function','A Function App hosts one or more functions.'],
 event:['An event reports something that happened. Event Grid can send the same announcement to several interested services.','Publish an event|Match subscriptions|Notify subscribers','The announcement that a file arrived is an __.','event','A subscription chooses which events to receive.'],
 notify:['A connector lets a workflow use another service. Give the connection permission to send mail before using its send action.','Authorize the connection|Prepare the recipient list|Send the email','A workflow uses a __ to call a mail service.','connector','Grant only the access the action requires.'],
 vnet:['A virtual network provides private address space. A smaller section of that network is called a subnet.','Create the network|Define a subnet|Connect the app to the subnet','A smaller section of a virtual network is a __.','subnet','App integration gives outbound traffic a path into that network.'],
 dns:['Private DNS looks up a service name and returns its private address. The app can keep using the familiar hostname.','Ask for the hostname|Resolve the private address|Connect to that address','The Domain Name System is abbreviated __.','DNS','DNS finds the address. It does not grant access.'],
 pe:['A private endpoint gives a service a private IP address in your network. Public access must be restricted separately.','Create a private endpoint|Verify private name resolution|Test the private connection','A private __ gives storage an internal address.','endpoint','A private endpoint connects to a specific service such as blobs.'],
 id:['A managed identity lets an app obtain a short-lived access token without keeping a password in code.','Enable the identity|Grant read permission|Request a token and read','Temporary proof of access is called a __.','token','A role controls what the identity is allowed to do.'],
 vault:['Key Vault protects passwords and other secrets. A trusted app can retrieve a secret when it needs to call a partner.','Store the secret|Grant the app access|Retrieve the secret','Azure Key __ protects secrets.','Vault','Keep the value out of code and logs.'],
 entra:['Microsoft Entra ID authenticates users. After sign-in, an app can request a token for a particular API.','Sign in|Obtain an access token|Call the API','Microsoft __ ID handles sign-in.','Entra','The receiving API must validate the token.'],
 monitor:['Application Insights links a request to the services it calls. A trace helps you see which call took the longest.','Record a slow request|Inspect its trace|Identify the slow dependency','A __ connects the steps of a request.','trace','A dependency is another service the app calls.'],
 rg:['Resources with the same lifetime can share a resource group. Deleting the group removes its contents.','Create a test group|Deploy the test app|Retire the group after testing','A resource __ holds related services.','group','Keep shared services outside disposable test groups.'],
 bicep:['Bicep describes what resources should exist. You can review proposed changes before applying them.','Write the template|Preview the changes|Apply the deployment','Azure infrastructure templates can be written in __.','Bicep','Parameters can change names and sizes between environments.'],
 ci:['GitHub Actions starts a workflow after a code change. A runner is the machine that executes the steps.','Push a change|Run tests|Publish a passing build','The machine executing the steps is a __.','runner','The same tested build can be promoted to production.'],
 oidc:['OpenID Connect (OIDC) lets a release job prove its identity without a permanent password. Azure must trust the job’s source.','Establish trust|Exchange the identity token|Deploy with temporary access','OpenID Connect is abbreviated __.','OIDC','The deployment role still limits which resources can change.']
}
const webSets=[
 [['Browser','Displays the page'],['Server','Checks the request'],['Database','Keeps saved records']],
 [['GET','Action to perform'],['/orders','Resource path'],['?limit=5','Query parameters']],
 [['GET','Read an order'],['POST','Create an order'],['PATCH','Edit one field'],['DELETE','Remove an order']],
 [['200','Successful read'],['401','Sign in again'],['404','Order missing'],['500','Server error']]
]
const webRecall=[
 ['A browser sends a request. The server sends back a __.','response|reply','The response contains a status code and may include data.'],
 ['To read the order list, send __ /orders.','GET','GET is the HTTP method.'],
 ['To change only the quantity, use __ /orders/1.','PATCH','PUT replaces all editable fields in this shop.'],
 ['After deleting order 1, reading it again returns __ Not Found.','404','The server received the request but could not find that order.']
]
const azureRecall=[
 ['A resource __ can hold an app and its database together.','group','You can manage their lifecycle together.'],
 ['A ready-to-use online calendar is software as a service, or __.','SaaS','The provider maintains the application.'],
 ['Availability zones are separate facilities within one __.','region','A zone outage can leave other zones in the region running.'],
 ['A budget __ warns you when spending reaches a threshold.','alert','The alert alone does not stop the app.']
]
const flowPractice=[
 ['Open the orders page|Check the token|Combine screen data|Read matching rows','A backend for frontend is called a __.','BFF','The BFF prepares the response for one screen.'],
 ['Submit the export|Queue the job|Build the report|Save the file','HTTP __ Accepted means work can finish later.','202','A receipt confirms acceptance, not completion.'],
 ['Record the change|Run the scheduled check|Verify the saved value|Send confirmation','Before confirming a write, read the saved value back to __ it.','verify|check|validate|confirm','A timeout can happen after a successful write.'],
 ['Get a storage token|Resolve the private address|Route the call|Read the file','The private __ provides a private IP for storage.','endpoint','DNS looks up the address and the data role grants access.'],
 ['Describe the resources|Run tests|Deploy to development|Approve production','OpenID Connect is abbreviated __.','OIDC','The runner can use temporary access without a long-lived password.'],
 ['Upload a photo|Route the creation event|Resize the original|Save the thumbnail','To prevent an upload loop, filter events by the source __.','path|folder|directory|prefix','Only new originals should cause resizing.']
]
let deck=[],cardNo=0,activityState,lessonStop
const explain=(title,text,pic,extra='')=>({type:'Discover',title,text,pic,extra})
const matching=pairs=>({type:'Match',title:'Find the pairs',pairs})
const sequence=(line,title='Put the steps in order')=>({type:'Arrange',title,items:line.split('|')})
const blank=([prompt,word,why])=>({type:'Recall',title:'Fill in the blank',prompt,word,why})
function openLesson(){
 lessonStop=activeStop()
 const s=lessonStop
 if(page==='basics'){
  const intro=[
   ['What happens after a click?','The browser asks a server for an order. The server checks access, reads the database and sends a response.'],
   ['How does a request work?','HTTP is a set of rules for web messages. A request tells the server what action to take and which resource to use.'],
   ['Choose an action','GET reads, POST creates, PATCH edits and DELETE removes an order in this shop. Try sending a request and watch the saved orders.'],
   ['Read the reply','A 200 means the read worked. A 401 means sign in again. A 404 means the order was not found. A 500 means the server failed.']
  ][chapter]
  const live={type:'Explore',title:['Follow the order','Inspect all nine parts','Send a successful request'][chapter]}
  deck=[explain(...intro,s.pic),chapter<3?live:sequence('Ask for an order|Verify ownership|Read the record|Return the response'),matching(webSets[chapter]),blank(webRecall[chapter])]
  if(chapter===3)deck.splice(3,0,matching([['API','Rules for asking a service to do work'],['POST','Create a new order'],['PUT','Replace an entire order'],['PATCH','Edit part of an order']]))
 }else if(page==='azure'){
  const list=concepts[topic][2]
  deck=list.map(([title,sub,text,example],i)=>explain(title,text,[['box','flow','db'],['server','braces','laptop','bolt'],['globe','server','flow'],['server','box','globe','chart']][topic][i],example))
  if(topic===3)deck.push({type:'Explore',title:'Trigger a $45 budget alert'})
  deck.push(matching(list.map(x=>x.slice(0,2))))
  if(!topic)deck.push(sequence('Subscription|Resource group|Resource','Arrange from largest scope to smallest'))
  deck.push(blank(azureRecall[topic]))
 }else if(page==='resource'){
  const id=s.url.split('/')[1],r=catalog[id],d=drills[id]
  const peers=s.u.entries,at=peers.indexOf(s)
  const group=[0,1,2].map(i=>peers[(at+i)%peers.length].url.split('/')[1])
  const pairs=group.map(k=>[catalog[k].name,catalog[k].short])
  deck=[explain(r.name,d[0],r.art,resourceTasks[id]),sequence(d[1]),matching(pairs),blank(d.slice(2))]
 }else{
  const f=flowPractice[index]
  deck=[sequence(f[0],'Rebuild the flow'),blank(f.slice(1))]
 }
 cardNo=0
 document.body.classList.add('studying')
 showCard()
}
function shuffle(list){
 const copy=list.slice()
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 if(copy.every((e,i)=>e===list[i]))copy.push(copy.shift())
 return copy
}
function showCard(){
 const c=deck[cardNo],s=lessonStop
 activityState={finished:false,picked:null,count:0,tries:0}
 main.className='wrap study'+(c.type==='Explore'&&page==='basics'?' interactive':'')
 main.innerHTML=`<div class="lessonHead"><a href="#home" aria-label="Return to roadmap">${icon('close')}</a><div class="progressLine" role="progressbar" aria-label="Lesson progress" aria-valuenow="${cardNo}" aria-valuemax="${deck.length}"><i style="width:${100*cardNo/deck.length}%"></i></div><b>${cardNo+1} / ${deck.length}</b></div>
 <div class="studyTitle"><span class="kicker">${s.u.title} · ${s.name} · ${c.type}</span><h1 tabindex="-1">${c.title}</h1></div>
 <section id="lesson"></section><div class="coach"><div id="response" role="status"></div><div id="advance"></div></div>
 <div class="studyLinks">${cardNo?btn(icon('back')+'Back','cardNo--;showCard()','more'):'<a href="#home">Roadmap</a>'}${page==='resource'?btn('Resource notes'+icon('book'),"notesForLesson()","more"):''}${page==='lab'?btn('Review diagram','render()','more'):''}</div>`
 if(c.type==='Discover'){
  $('#lesson').innerHTML=`<div class="focusStory">${art(c.pic)}<p>${c.text}</p></div>${c.extra?'<div class="application"><b>'+(page==='resource'?'When to use it':'Example')+'</b><p>'+c.extra+'</p></div>':''}`
  ready()
 }else if(c.type==='Match')pairBoard(c)
 else if(c.type==='Arrange')orderBoard(c)
 else if(c.type==='Recall')recall(c)
 else if(page==='azure'){
  $('#lesson').innerHTML='<p>One machine costs $0.10 per hour. Change the daily running time until the monthly estimate reaches the alert threshold.</p><label class="budget">Hours per day<input type="range" min="1" max="24" value="8" oninput="changeBudget(+this.value)"></label><div id="estimate"></div>'
  budget(8)
 }else{
  if(chapter===0){scene=0;firstClick()}
  if(chapter===1){partIndex=0;seenParts.clear();inspectMessage()}
  if(chapter===2){method='GET';issue='';resetOrders();workbench()}
 }
 scrollTo(0,0);$('.studyTitle h1').focus({preventScroll:true})
}
function notesForLesson(){
 const r=catalog[lessonStop.url.split('/')[1]]
 openBox(r.name,'<p>'+r.body+'</p><a class="more" href="'+r.url+'" target="_blank" rel="noopener">Microsoft Learn '+icon('out')+'</a>')
}
function coach(text,ok=true){
 $('#response').textContent=text
 $('.coach').className='coach '+(ok?'positive':'negative')
}
function ready(text){
 if(activityState.finished)return
 activityState.finished=true
 if(text)coach(text)
 const last=cardNo===deck.length-1
 $('#advance').innerHTML=btn((last?'Finish lesson':'Continue')+icon('next'),'nextCard()','primary')
 if(last){
  earn(lessonStop.key)
  $('.lessonHead .progressLine i').style.width='100%'
  $('.lessonHead .progressLine').setAttribute('aria-valuenow',deck.length)
 }
 if(text&&innerWidth<761&&deck[cardNo].type!=='Explore')$('.coach').scrollIntoView({block:'nearest'})
}
function nextCard(){
 if(!activityState.finished)return
 if(++cardNo<deck.length)return showCard()
 const s=lessonStop,n=journey[s.n+1]
 $('#reward').hidden=true
 main.innerHTML=`<div class="completedLesson">${mascot()}<span class="kicker">LESSON COMPLETE</span><h1>${s.name}</h1><p>${stats().xp} XP · ${stats().total} of ${journey.length} stops complete</p>
 ${unitDone(s.u)?'<div class="ribbon">'+badgeIcon(s.u.n)+s.u.medal+'</div>':''}
 <a class="primary" href="#${n.url}">Next · ${n.name} ${icon('next')}</a><a class="more" href="#home">Return to roadmap</a>
 ${page==='lab'?btn('Try a related build','switchBuild('+[1,4,6,8,9,5][index]+')','more'):''}</div>`
 scrollTo(0,0)
}
function changeBudget(h){
 budget(h)
 if(h>=15)ready('The alert fires at 15 hours a day. The machine keeps running.')
 else if(!activityState.finished)coach('Still below $45. Increase the running time.',false)
}
function pairBoard(c){
 const idx=c.pairs.map((_,i)=>i)
 $('#lesson').innerHTML='<p class="instruction">Pick a term, then its meaning. You can start on either side.</p><div class="pairBoard">'+[idx,shuffle(idx)].map((ids,side)=>'<div>'+ids.map(i=>`<button data-side="${side}" data-pair="${i}" onclick="pairPick(this)">${c.pairs[i][side]}</button>`).join('')+'</div>').join('')+'</div>'
}
function pairPick(el){
 const state=activityState,other=state.picked
 if(other)other.classList.remove('picked')
 if(!other||el.dataset.side===other.dataset.side){
  state.picked=other===el?null:el
  state.picked?.classList.add('picked')
  return
 }
 const list=deck[cardNo].pairs
 if(el.dataset.pair!==other.dataset.pair){
  const cue=page==='resource'?'Think about the job each service performs.':page==='azure'?'Compare what each option is responsible for.':[
   'Think about who sends the request, who handles it and where the data lives.',
   'Look at the action, the address and the extra options separately.',
   'Is the goal to read, create, change or remove something?',
   'Check whether you’re looking at a status code or an action.'
  ][chapter]
  coach('Those don’t match. '+cue,false)
  state.picked=null;return
 }
 for(const e of [el,other]){e.disabled=true;e.classList.add('paired')}
 state.picked=null;state.count++
 const message=list[el.dataset.pair].join(' → ')+'.'
 if(state.count===list.length)ready('All pairs matched. '+message)
 else coach(message)
}
function orderBoard(c){
 $('#lesson').innerHTML='<p class="instruction">Drag each tile to its numbered place, or tap a tile and then a space.</p><div class="arrange">'+shuffle(c.items).map((s,i)=>`<button data-tile="${c.items.indexOf(s)}" onclick="pickTile(this)">${s}</button>`).join('')+'</div><div class="targets">'+c.items.map((_,i)=>`<button data-target="${i}" onclick="setTile(this)"><b>${i+1}</b><span>Drop here</span></button>`).join('')+'</div>'
 for(const tile of document.querySelectorAll('[data-tile]'))tile.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return
  const {clientX:x,clientY:y}=e
  let ghost
  const move=v=>{
   if(!ghost&&Math.hypot(v.clientX-x,v.clientY-y)<6)return
   if(!ghost){ghost=document.createElement('div');ghost.className='ghost';ghost.textContent=tile.textContent;document.body.append(ghost);pickTile(tile,true)}
   ghost.style.left=v.clientX+'px';ghost.style.top=v.clientY+'px'
   $('.hoverSlot')?.classList.remove('hoverSlot')
   document.elementFromPoint(v.clientX,v.clientY)?.closest('[data-target]:enabled')?.classList.add('hoverSlot')
  }
  const end=v=>{
   window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',end);window.removeEventListener('pointercancel',end)
   if(!ghost)return
   ghost.remove();$('.hoverSlot')?.classList.remove('hoverSlot')
   const slot=document.elementFromPoint(v.clientX,v.clientY)?.closest('[data-target]:enabled')
   if(slot&&v.type==='pointerup'&&slot.isConnected&&tile.isConnected)setTile(slot)
  }
  window.addEventListener('pointermove',move);window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end)
 }
}
function pickTile(tile,drag=false){
 const a=activityState
 a.picked?.classList.remove('picked')
 a.picked=tile===a.picked&&!drag?null:tile
 a.picked?.classList.add('picked')
}
function setTile(target){
 const a=activityState,tile=a.picked,c=deck[cardNo]
 if(!tile)return coach('Choose one of the tiles above first.',false)
 const i=+tile.dataset.tile
 if(tile.dataset.tile!==target.dataset.target){
  const msg=page==='azure'?'Think about which scope contains the others.':'That step doesn’t fit here. What has to happen before it can start?'
  return coach(msg,false)
 }
 target.querySelector('span').textContent=tile.textContent
 tile.disabled=target.disabled=true;tile.classList.remove('picked');a.picked=null
 if(++a.count===c.items.length)ready('That’s the full sequence. '+c.items.join(' → ')+'.')
 else coach('Step '+(i+1)+' is in place. '+(c.items.length-a.count)+' left.')
}
function recall(c){
 $('#lesson').innerHTML='<form class="recall"><div>'+c.prompt.replace('__','<input style="width:min(100%, 13ch)" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Missing word" placeholder="Type here" required>')+'</div><div class="between"><button type="button" class="more" onclick="wordHint(event)">Hint</button><button class="primary" type="submit">Check answer</button></div></form>'
 $('.recall').onsubmit=e=>{
  e.preventDefault()
  const box=$('.recall input'),ans=c.word.split('|'),clean=x=>x.toLowerCase().replace(/[. _-]/g,'').trim()
  if(!ans.some(v=>clean(v)===clean(box.value))){
   activityState.tries++
   coach(activityState.tries===1?'Not quite. Read the whole sentence and try again.':'Still unsure? Use Hint or go back to review the example.',false)
   box.select();return
  }
  box.disabled=true;$('.recall .between').hidden=true;$('.recall .between').style.display='none'
  ready('Correct! '+c.why);$('#advance button').focus({preventScroll:true})
 }
}
const recallClues={
 basics:['What travels back after the server handles a request?','Which HTTP method reads data without changing it?','You want to edit one field while keeping the rest.','The request reached the shop, but the item no longer exists.'],
 azure:['Which level can you delete to retire several related resources together?','The provider runs the entire application. Think of the service model’s abbreviation.','Think of the larger geographic area that contains several facilities.','What could notify the team without stopping any services?'],
 lab:['Which layer prepares the data for a particular screen? Use its abbreviation.','The server took the job but has not finished it. Which success code fits?','How can you tell whether the saved value matches what you requested?','Think of the network interface that gives a service a private address.','Recall the protocol for exchanging proof of identity during deployment.','Which part of a file address distinguishes originals from previews?'],
 resource:{
 ui:'Think of the layer that draws the buttons and text.',edge:'Think of the public entrance to a building.',apim:'What checks incoming traffic before letting it through?',bff:'Use the initials of the layer that adapts results for one screen.',api:'Which side of an application can enforce rules the user cannot change?',app:'Think of the Azure product for managed web hosting.',static:'How would you describe a page that is already built when a visitor requests it?',
 db:'Which database operation can be committed or rolled back?',blob:'Think of the level between a storage account and an individual file.',bus:'Think of people waiting in line for their turn.',logic:'A timer or a new message can play this role.',fn:'Think of the unit of code a trigger invokes.',event:'What reports something that already happened?',notify:'What lets a workflow use another service’s actions?',
 vnet:'Think of the smaller address range within the larger network.',dns:'Which system looks up an address using a name?',pe:'Think of the network interface representing a particular service.',id:'What temporary credential can the app include in a request?',vault:'Think of a secure place to keep valuables.',entra:'Recall the name of Microsoft’s identity provider.',
 monitor:'What links related calls when you investigate a slow request?',rg:'Which level sits between the subscription and the individual resource?',bicep:'Recall the language for declaring Azure infrastructure.',ci:'What executes the steps of a workflow?',oidc:'Which protocol lets the deployment job prove its identity?'
 }
}
function wordHint(e){
 e.preventDefault()
 const k=page==='resource'?lessonStop.url.split('/')[1]:page==='lab'?index:page==='azure'?topic:chapter
 coach(recallClues[page][k])
 $('.coach').className='coach hint'
 $('.recall input').focus()
}
