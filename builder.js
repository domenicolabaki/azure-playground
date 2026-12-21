const drafts=missions.map(m=>({nodes:{[m.start]:0},links:[],history:[],solved:!!(achievements['solved'+missions.indexOf(m)]||m.old!==undefined&&achievements['build'+m.old])}))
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
function switchBuild(i){
 const target='#builder/'+(i+1)
 if(location.hash===target)render()
 else location.hash=target
}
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
function evaluateBuild(){
 const m=scenario(),d=current(),steps=[{id:m.start,msg:m.intro}]
 const linked=(a,b)=>d.links.some(([x,y])=>x===a&&y===b)
 const ranked=m.plans.map(plan=>{
  const extra=d.links.filter(([a,b])=>!plan.edges.some(e=>e.a===a&&e.b===b))
  const missing=plan.edges.filter(e=>!linked(e.a,e.b))
  const spare=Object.keys(d.nodes).filter(k=>!plan.ids.includes(k))
  const absent=plan.ids.filter(k=>!(k in d.nodes))
  return {plan,extra,missing,spare,cost:extra.length*6+missing.length*2+spare.length*3+absent.length}
 }).sort((a,b)=>a.cost-b.cost)
 const {plan,extra,spare}=ranked[0]
 const fail=(msg,id,edge,hint='')=>steps.concat({id,msg,edge,bad:true,hint})
 for(const {a,b,from,to} of plan.edges){
  if(!linked(a,b)){
   const reverse=linked(b,a),wrong=extra.find(([x])=>x===a)
   const reason=m.why[to]||m.why[from]||guidance[to]||guidance[from]||'This step must reach the next part of the business process.'
   const clue=!(a in d.nodes)||!(b in d.nodes)?'Look for a missing capability in the resource list.':'Check which component initiates the work and which one receives it.'
   if(reverse)return fail('Check the direction of this call. '+reason,a,b+'-'+a,clue)
   if(wrong){
    const id=wrong[1]
    const note=a==='ui'&&id==='db'?'A direct connection from the browser would bypass server-side access checks.':resName(id)+' handles '+catalog[id].short.toLowerCase()+'.'
    return fail(resName(a)+' → '+resName(id)+' skips a required step. '+note+' '+reason,a,wrong.join('-'),clue)
   }
   if(!(a in d.nodes))return fail('A separate action is missing. '+(m.why[from]||reason),b,null,clue)
   return fail('The flow stops at '+resName(a)+'. '+reason,a,null,clue)
  }
  let msg=notes[to]||catalog[b].short
  if((from==='clock'||a==='logic'&&m.quiz===2)&&to==='db')msg='The scheduled task reads the records that are due.'
  if(to==='db'&&m.quiz===2&&a==='app')msg='The dispatcher’s request and an audit entry are saved.'
  if(from==='ci'&&to==='web')msg='The runner publishes the tested package.'
  if(to==='db'&&m.quiz===0)msg='Only the traveler’s matching reservation is returned.'
  steps.push({id:b,edge:a+'-'+b,msg:resName(a)+' → '+resName(b)+'. '+msg})
 }
 if(extra.length){
  const [a,b]=extra[0]
  return fail('Review '+resName(a)+' → '+resName(b)+'. '+(linked(b,a)?'Replies follow the existing connection. A reverse arrow starts a second operation.':'The required work already has a delivery path. This additional call is outside the supported designs for this brief.'),a,a+'-'+b,'Remove the additional link below the canvas.')
 }
 if(spare.length)return fail(resName(spare[0])+' is unused. Every required action already has a path.',spare[0],null,'Remove the disconnected resource.')
 return steps.concat({ok:true,msg:m.result})
}
const reviewBlanks=[
 ['Check booking ownership on the __, where visitors cannot change the rules.','backend|server|backend api','The server checks ownership before reading a booking, even when someone edits the request.'],
 ['The shop accepts a job before the PDF is ready. Return HTTP __ Accepted.','202','The job is in line. The customer can check its status later.'],
 ['A write timed out. Before trying again, __ the current value from the carrier.','read|check|verify|fetch|retrieve','The first write may already have succeeded. Verify the result to avoid duplicate changes.'],
 ['Give storage an internal IP with a private __.','endpoint','The endpoint provides the address. DNS finds it and the data role grants access.'],
 ['Use the four-letter abbreviation for OpenID Connect. The runner signs in with __.','oidc','The runner exchanges identity proof for temporary access.'],
 ['Prevent previews from triggering new previews. Filter events by the source __.','path|folder|prefix|directory','Only uploads in the original folder should trigger a new thumbnail.']
]
function reviewQuestion(){
 const q=scenario().quiz
 if(q===undefined)return ''
 return `<details class="review" ${done.includes(q)?'':'open'}><summary>${done.includes(q)?'✓ ':''}Design check</summary><form onsubmit="event.preventDefault();reviewAnswer(this)"><label>${reviewBlanks[q][0].replace('__','<input required autocomplete="off" aria-label="Missing term" placeholder="Type here">')}</label><button class="primary">Check answer</button></form><div id="reviewAnswer" aria-live="polite"></div></details>`
}
function reviewAnswer(form){
 const q=scenario().quiz,[prompt,words,why]=reviewBlanks[q],answers=words.split('|')
 const ok=answers.includes(form.querySelector('input').value.toLowerCase().trim())
 if(ok){
  if(!done.includes(q))done.push(q)
  try{localStorage.setItem('azureLabProgress',JSON.stringify(done))}catch{}
  $('.review summary').textContent='✓ Design check'
 }
 $('#reviewAnswer').textContent=ok?'Correct. '+why:[
  'Which side of the application can a visitor control?',
  'Think of a success code for work that is still pending.',
  'A timeout can happen after a successful write. How can you avoid repeating it?',
  'Think about what gives the service an address inside your network.',
  'Recall the protocol that replaces a long-lived deployment password.',
  'How can you tell an original file apart from a generated preview?'
 ][q]
 $('#reviewAnswer').className=ok?'good':'bad'
}
function simulateBuild(){
 halt()
 let steps=evaluateBuild()
 function advance(){
  const step=steps.shift()
  highlight=step.id;activeLink=step.edge;trace.push(step)
  if(step.ok){current().solved=true;earn('solved'+mission)}
  runTimer=steps.length?setTimeout(advance,1050):null
  builder()
 }
 advance()
}
function builder(){
 const m=scenario(),d=current(),nodes=Object.keys(d.nodes),last=trace.at(-1)
 const level=Math.floor(mission/4)
 main.innerHTML=`<div class="between buildTitle"><h1>Architecture builder</h1><span>${drafts.filter(x=>x.solved).length} of ${missions.length} solved</span></div>
 <div class="tiers">${levels.map((label,i)=>btn(label+' · '+drafts.slice(4*i,4*i+4).filter(d=>d.solved).length+'/4','switchBuild('+4*i+')',level===i?'chosen':'')).join('')}</div>
 <div class="lessonTabs missions">${missions.map((x,i)=>Math.floor(i/4)===level?btn('<span>'+(drafts[i].solved?'✓':i+1)+'</span>'+x.title,'switchBuild('+i+')',mission===i?'chosen':''):'').join('')}</div>
 <div class="brief between"><p>${m.brief}</p>${btn(runTimer?icon('pause')+'Stop':icon('play')+'Run design',runTimer?'halt();builder()':'simulateBuild()','primary')}</div>
 <div class="workspace"><section class="palette"><h3>Resources</h3><small>Drag or tap to add</small><div>${m.options.split(' ').map(id=>`<button data-add="${id}" onclick="place('${id}')" ${id in d.nodes?'disabled':''}>${art(catalog[id].art)}${resName(id)}</button>`).join('')}</div></section>
 <section class="drawing"><div class="between"><b>${source?'From '+resName(source):'Your design'}</b><div>${btn('Undo','undoBuild()','more')}${btn(icon('reset'),'change(d=>{d.nodes={[scenario().start]:0};d.links=[]})','square','Clear design')}</div></div>
 <div id="diagram"><svg id="wires" aria-hidden="true"></svg>${Array.from({length:9},(_,i)=>{
 const id=nodes.find(k=>d.nodes[k]===i)
 return `<div class="slot" data-slot="${i}">${id?`<div class="tile ${source===id||highlight===id?'focusTile':''} ${highlight===id&&last?.bad?'wrongTile':''}"><button data-piece="${id}" onclick="linkTo('${id}')" aria-pressed="${source===id}">${art(catalog[id].art)}${resName(id)}</button>${id!==m.start?btn('×',"dropNode('"+id+"')",'remove','Remove '+resName(id)):''}</div>`:'<span>+</span>'}</div>`
 }).join('')}</div><small>${source?'Select the destination. Repeat a connection to remove it.':'Drag between resources or select the sender, then the receiver.'}</small>
 <div class="connections">${d.links.map(([a,b],i)=>btn(resName(a)+' → '+resName(b)+' ×','change(d=>d.links.splice('+i+',1))',activeLink===a+'-'+b?'current':'','Remove '+resName(a)+' to '+resName(b))).join('')}</div></section>
 <section class="report" aria-live="polite"><div class="between"><h3>Flow report</h3>${btn('Hint','buildHint()','more')}</div>
 ${trace.length?trace.map((t,i)=>`<div class="log ${t.bad?'bad':t.ok?'good':''}"><b>${t.bad?'Check this step':t.ok?'Scenario solved':(i+1)+' · '+resName(t.id)}</b><small>${t.msg}</small></div>`).join(''):`<p class="${suggestion?'hintText':''}">${suggestion|| (source?catalog[source].short+'. '+catalog[source].body:'Start with '+resName(m.start)+'. Draw an arrow for each action or handoff. Several designs can work. Run yours to check it.')}</p>`}
 ${last?.ok?onward(mission<11?'Next scenario':'View roadmap',mission<11?'switchBuild('+(mission+1)+')':'location.hash="home"'):''}</section></div>
 ${d.solved?reviewQuestion():''}`
 $('.drawing .more').disabled=!d.history.length
 wireDiagram()
 if(trace.length||suggestion)$(".report").scrollTop=$(".report").scrollHeight
 main.onpointerdown=beginMove
}
function buildHint(){
 const next=evaluateBuild().at(-1)
 halt();suggestion=next.bad?next.msg+' '+next.hint:'All the connections are ready. Run the design to follow the flow.';builder()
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
