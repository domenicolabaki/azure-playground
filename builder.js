const missions=[
 {
 title:'Find a booking',brief:'A traveler opens a saved booking. Check their sign-in at an API gateway, run the booking code, then look up a row in a relational database.',
 start:'ui',intro:'The browser asks for booking 42.',options:'db blob app apim fn bus',
 routes:[
 ['ui','apim','Check the sign-in token before the request reaches the booking code.','The gateway accepts the traveler’s sign-in token.'],
 ['apim','app fn','Run code that checks who owns booking 42. Either a hosted web app or an HTTP-triggered function can do this.','The booking code verifies the traveler’s identity and requests their record.'],
 ['app fn','db','A relational database can find a booking by its ID and owner.','PostgreSQL finds the matching row.']
 ],finish:'The booking details travel back through the API to the browser. Both App Service and Functions can host this lookup.'
 },
 {
 title:'Handle a rush of orders',brief:'A shop already runs on App Service. Keep incoming print jobs in a durable queue during busy periods. A worker should turn each job into a PDF and save the file privately.',
 start:'app',intro:'The shop accepts a print job.',options:'fn db event bus blob vault',
 routes:[
 ['app','bus','The shop needs a queue to hold each job until a worker is ready.','Service Bus holds job 17. The shop can reply 202 Accepted.'],
 ['bus','fn','A queue-triggered worker needs to pick up jobs and run the PDF code.','A function takes job 17 and generates its PDF.'],
 ['fn','blob','Store the PDF as a private file so a customer can download it later.','The worker saves 17.pdf and completes the queue message.']
 ],finish:'The customer can retrieve the file after signing in. The queue absorbs bursts while workers catch up.'
 },
 {
 title:'Send a daily reminder',brief:'An existing web app records appointment requests in a relational database. Every morning, a scheduled workflow must read upcoming appointments and send reminders through a mail connector. Draw arrows in the direction of each call.',
 start:'app',intro:'The web app receives a new appointment.',options:'logic db notify bus blob apim',
 routes:[
 ['app','db','Store appointment rows so the workflow can find entries by date.','The app saves the appointment.'],
 ['logic','db','A scheduled workflow must query the database. The database does not start the daily schedule.','At 8 a.m. the scheduled workflow reads today’s rows from PostgreSQL.'],
 ['logic','notify','The workflow calls a mail connector with the recipients it found.','The workflow sends reminders through the mail connector.']
 ],finish:'The app and the workflow run at different times. They share a database, so the app does not have to stay open.'
 },
 {
 title:'React to a photo upload',brief:'A photo arrives in storage. Route its creation event to two independent subscribers. One runs custom thumbnail code. The other starts a low-code workflow that calls a mail connector. Model the event delivery and email only.',
 start:'blob',intro:'A photo lands in the originals folder.',options:'bus logic fn notify event db app',
 routes:[
 ['blob','event','Publish a file-created event to a router that can notify multiple subscribers.','Event Grid receives a BlobCreated event.'],
 ['event','fn','Send one copy directly to the code that generates a preview.','A function receives the event and builds a thumbnail.'],
 ['event','logic','Give the email workflow its own subscription so a thumbnail failure cannot block it.','A separate subscription starts the Logic Apps workflow.'],
 ['logic','notify','The workflow needs a connector to deliver the email.','The connector sends an upload receipt.']
 ],finish:'The two subscribers can run in either order. The receipt confirms the upload, even if thumbnail processing takes longer.'
 }
]
const drafts=missions.map(m=>({nodes:{[m.start]:0},links:[],history:[],solved:!!achievements['build'+missions.indexOf(m)]}))
let mission=0,source='',runTimer,highlight='',activeLink='',trace=[],suggestion=''
const current=()=>drafts[mission],scenario=()=>missions[mission],resName=k=>k==='ui'?'Browser':catalog[k].name
const order=[0,1,2,5,4,3,6,7,8]
function halt(){
 clearTimeout(runTimer);runTimer=null;source='';highlight='';activeLink='';trace=[];suggestion=''
}
function change(update){
 const d=current()
 d.history.push(JSON.stringify([d.nodes,d.links]))
 if(d.history.length>60)d.history.shift()
 halt();update(d);builder()
}
function undoBuild(){
 const d=current()
 if(!d.history.length)return
 halt();[d.nodes,d.links]=JSON.parse(d.history.pop());builder()
}
function switchBuild(i){halt();mission=i;builder();scrollTo(0,0)}
function place(id,slot=order.find(n=>!Object.values(current().nodes).includes(n))){
 if(slot===undefined)return
 const other=Object.keys(current().nodes).find(k=>current().nodes[k]===slot)
 if(other===id||other&&!(id in current().nodes))return
 change(d=>{if(other)d.nodes[other]=d.nodes[id];d.nodes[id]=slot})
}
function dropNode(id){
 change(d=>{delete d.nodes[id];d.links=d.links.filter(([a,b])=>a!==id&&b!==id)})
}
function linkTo(id){
 if(!source||source===id){const pick=source!==id;halt();if(pick)source=id;builder();if(pick)document.querySelector('[data-piece='+id+']').focus({preventScroll:true});return}
 let a=source
 change(d=>{
  let i=d.links.findIndex(e=>e[0]===a&&e[1]===id)
  if(i<0)d.links.push([a,id]);else d.links.splice(i,1)
 })
}
function wireDiagram(){
 const graph=$('#diagram')
 if(!graph)return
 const {width:w,height:h}=graph.getBoundingClientRect()
 const xy=id=>[(current().nodes[id]%3+.5)*w/3,(Math.floor(current().nodes[id]/3)+.5)*h/3]
 const node=graph.querySelector('.tile'),dx=node.offsetWidth/2,dy=node.offsetHeight/2
 $('#wires').innerHTML=['#6581ac','#205be7'].map((c,i)=>`<defs><marker id="arrow${i}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path fill="${c}" d="M0 0L7 3.5 0 7Z"/></marker></defs>`).join('')+current().links.map(([a,b])=>{
  let [x,y]=xy(a),[u,v]=xy(b),sx=Math.sign(u-x),sy=Math.sign(v-y),p
  if(!sy&&Math.abs(x-u)<w/2)p=`M${x+sx*dx} ${y} H${u-sx*(dx+2)}`
  else if(!sx&&Math.abs(y-v)<h/2)p=`M${x} ${y+sy*dy} V${v-sy*(dy+2)}`
  else if(!sx){
   let side=x+(x>w/2?-1:1)*w/6
   p=`M${x} ${y+sy*dy} V${y+sy*h/6} H${side} V${v-sy*h/6} H${u} V${v-sy*(dy+2)}`
  }else{
   let row=y+(sy||(y>h/2?-1:1))*h/6
   p=`M${x} ${y+Math.sign(row-y)*dy} V${row} H${u-sx*w/6} V${v} H${u-sx*(dx+2)}`
  }
  let on=activeLink===a+'-'+b
  return `<path d="${p}" class="${on?'flowing':''}" marker-end="url(#arrow${+on})"/>`
 }).join('')
}
window.addEventListener('resize',wireDiagram)
const roleNotes={
 ui:'The browser displays results to the user.',
 db:'PostgreSQL stores and queries rows. It cannot check this request at the API gateway or process a PDF job.',
 blob:'Blob Storage holds files. It cannot run application code or search booking rows.',
 fn:'A function runs code when triggered. It needs a source for its input.',
 app:'App Service hosts application code. Sending the request straight there skips the gateway.',
 apim:'API Management applies rules to web requests. It does not store appointments or deliver reminders.',
 bus:'Service Bus holds work for a consumer. These requirements call for a different operation here.',
 event:'Event Grid routes notifications to subscribers. It does not hold print jobs for a worker to claim.',
 vault:'Key Vault protects secrets and keys. It cannot keep a queue of print jobs or store finished PDFs.',
 logic:'Logic Apps coordinates actions. This step needs a separate service before the workflow can run.',
 notify:'The mail connector needs the workflow to supply recipients and message content.'
}
function evaluateBuild(){
 const m=scenario(),d=current(),steps=[{id:m.start,msg:m.intro}],used=[]
 const match=names=>names.split(' ')
 const fail=(msg,id,edge)=>steps.concat({id,msg,edge,bad:true})
 for(const [from,to,why,action] of m.routes){
  const a=match(from).find(k=>k in d.nodes&&steps.some(t=>t.id===k))||match(from).find(k=>k in d.nodes)
  const choices=match(to),names=choices.map(resName).join(' or ')
  if(!a)return fail('Add '+match(from).map(resName).join(' or ')+'. '+why)
  const edge=d.links.find(([s,t])=>s===a&&choices.includes(t))
  if(!edge){
   const reverse=d.links.find(([s,t])=>t===a&&choices.includes(s))
   const wrong=d.links.find(([s,t])=>s===a&&!used.includes(s+'-'+t)&&!m.routes.some(([f,g])=>match(f).includes(s)&&match(g).includes(t)))
   const explain=reverse?'The arrow points backwards. Remove it and connect '+resName(a)+' to '+resName(reverse[0])+'. ':wrong?resName(a)+' sends work to '+resName(wrong[1])+'. '+roleNotes[wrong[1]]+' Replace this link with '+resName(a)+' → '+names+'. ':choices.some(k=>k in d.nodes)?'Connect '+resName(a)+' → '+names+'. ':'Add '+names+' after '+resName(a)+'. '
   return fail(explain+why,a,(reverse||wrong)?.join('-'))
  }
  used.push(edge.join('-'));steps.push({id:edge[1],edge:edge.join('-'),msg:action})
 }
 const extra=d.links.find(e=>!used.includes(e.join('-')))
 if(extra){
  const [a,b]=extra,loop=d.links.some(e=>e[0]===b&&e[1]===a)
  return fail('Remove '+resName(a)+' → '+resName(b)+'. '+(loop?'A reply already follows the original call. A second arrow starts another operation.':'This adds a call outside the requested flow. '+resName(b)+' already has a role or is unnecessary here. Keep only the calls the brief asks for.'),a,extra.join('-'))
 }
 const spare=Object.keys(d.nodes).find(k=>k!==m.start&&!d.links.some(e=>e.includes(k)))
 if(spare)return fail(resName(spare)+' is disconnected. The flow already meets the requirements. Remove this unused resource to keep the design simple.',spare)
 return steps.concat({ok:true,msg:m.finish})
}
function simulateBuild(){
 halt()
 let steps=evaluateBuild()
 function advance(){
  const step=steps.shift()
  highlight=step.id;activeLink=step.edge;trace.push(step)
  if(step.ok){current().solved=true;earn('builder');earn('build'+mission)}
  runTimer=steps.length?setTimeout(advance,1350):null
  builder()
 }
 advance()
}
function builder(){
 const m=scenario(),d=current(),nodes=Object.keys(d.nodes),last=trace.at(-1)
 main.innerHTML=`<div class="between buildTitle"><h1>Architecture builder</h1><span>${drafts.filter(x=>x.solved).length} of 4 solved</span></div>
 <div class="lessonTabs missions">${missions.map((x,i)=>btn('<span>'+(drafts[i].solved?'✓':i+1)+'</span>'+x.title,'switchBuild('+i+')',mission===i?'chosen':'')).join('')}</div>
 <div class="brief between"><p>${m.brief}</p>${btn(runTimer?icon('pause')+'Stop':icon('play')+'Run design',runTimer?'halt();builder()':'simulateBuild()','primary')}</div>
 <div class="workspace"><section class="palette"><h3>Resources</h3><small>Drag or tap to add</small><div>${m.options.split(' ').map(id=>`<button data-add="${id}" onclick="place('${id}')" ${id in d.nodes?'disabled':''}>${art(catalog[id].art)}${resName(id)}</button>`).join('')}</div></section>
 <section class="drawing"><div class="between"><b>${source?'From '+resName(source):'Your design'}</b><div>${btn('Undo','undoBuild()','more')}${btn(icon('reset'),'change(d=>{d.nodes={[scenario().start]:0};d.links=[]})','square','Clear design')}</div></div>
 <div id="diagram"><svg id="wires" aria-hidden="true"></svg>${Array.from({length:9},(_,i)=>{
 const id=nodes.find(k=>d.nodes[k]===i)
 return `<div class="slot" data-slot="${i}">${id?`<div class="tile ${source===id||highlight===id?'focusTile':''} ${highlight===id&&last?.bad?'wrongTile':''}"><button data-piece="${id}" onclick="linkTo('${id}')" aria-pressed="${source===id}">${art(catalog[id].art)}${resName(id)}</button>${id!==m.start?btn('×',"dropNode('"+id+"')",'remove','Remove '+resName(id)):''}</div>`:'<span>+</span>'}</div>`
 }).join('')}</div><small>${source?'Select the destination. Repeat a connection to remove it.':'Drag between resources or select the sender, then the receiver.'}</small>
 <div class="connections">${d.links.map(([a,b],i)=>btn(resName(a)+' → '+resName(b)+' ×','change(d=>d.links.splice('+i+',1))',activeLink===a+'-'+b?'current':'','Remove '+resName(a)+' to '+resName(b))).join('')}</div></section>
 <section class="report" aria-live="polite"><div class="between"><h3>Flow report</h3>${btn('Hint','buildHint()','more')}</div>
 ${trace.length?trace.map((t,i)=>`<div class="log ${t.bad?'bad':t.ok?'good':''}"><b>${t.bad?'Check this step':t.ok?'Scenario solved':(i+1)+' · '+resName(t.id)}</b><small>${t.msg}</small></div>`).join(''):`<p>${suggestion|| (source?catalog[source].short+'. '+catalog[source].body:'Start with '+resName(m.start)+'. Each arrow represents a call or a message. Run your design at any time to check the next step.')}</p>`}
 ${last?.ok?onward(mission<3?'Next scenario':'Back to first','switchBuild('+(mission+1)%4+')'):''}</section></div>`
 $('.drawing .more').disabled=!d.history.length
 wireDiagram()
 if(trace.length)$(".report").scrollTop=$(".report").scrollHeight
 main.onpointerdown=beginMove
}
function buildHint(){
 const next=evaluateBuild().at(-1)
 halt();suggestion=next.bad?next.msg:'All the connections are ready. Run the design to follow the flow.';builder()
}
function beginMove(e){
 const button=e.target.closest('[data-add],[data-piece]')
 if(!button||button.disabled||e.button!==0||!e.isPrimary)return
 const id=button.dataset.add||button.dataset.piece,x=e.clientX,y=e.clientY
 let ghost
 function move(ev){
  if(!ghost&&Math.hypot(ev.clientX-x,ev.clientY-y)<7)return
  if(!ghost){ghost=document.createElement('div');ghost.className='ghost';ghost.textContent=resName(id);document.body.append(ghost)}
  ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px'
  document.querySelector('.targetSlot')?.classList.remove('targetSlot')
  document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.slot')?.classList.add('targetSlot')
 }
 function end(ev){
  window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',end);window.removeEventListener('pointercancel',end)
  if(!ghost)return
  ghost.remove();document.querySelector('.targetSlot')?.classList.remove('targetSlot')
  const prevent=click=>{if(click.target.closest("button")===button){click.preventDefault();click.stopImmediatePropagation()}}
  window.addEventListener('click',prevent,{capture:true,once:true});setTimeout(()=>window.removeEventListener('click',prevent,true),50)
  const target=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.slot')
  if(target&&ev.type==='pointerup'){
   const other=target.querySelector('[data-piece]')?.dataset.piece
   if(other&&other!==id&&button.dataset.piece){source=id;linkTo(other)}
   else place(id,+target.dataset.slot)
  }
 }
 window.addEventListener('pointermove',move);window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end)
}
