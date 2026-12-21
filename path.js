const units=[],journey=[]
function unit(title,medal,color,entries){
 const u={title,medal,color,entries,n:units.length}
 for(const s of entries){s.u=u;s.n=journey.length;journey.push(s)}
 units.push(u)
}
function entry(name,url,key,pic,goal,xp=10){return {name,url,key,pic,goal,xp}}
unit('Web basics','First connection','#265bde',lessons.map((name,i)=>entry(name,'basics/'+(i+1),i===3?'basics':'web'+i,['laptop','mail','braces','bolt'][i],['Follow an order from the browser to the database and back.','Inspect all nine parts of an HTTP exchange.','Send a successful request to the shop.','Solve six questions about HTTP.'][i])))
unit('Meet Azure','Cloud explorer','#087c76',concepts.map(([name,q],i)=>entry(name,'azure/'+(i+1),'topic'+i,['box','server','globe','chart'][i],q)))
const resourceTasks={
 ui:'Draw clickable buttons and display the user’s orders.',
 edge:'Route visitors around the world to a healthy web origin close to them.',
 apim:'Apply a request limit in one gateway before calls reach different APIs.',
 bff:'Combine results into a response shaped for one mobile screen.',
 api:'Enforce ownership of records for every client, including direct callers.',
 app:'Run a web API on a managed host with a dedicated hosting plan.',
 static:'Publish a prebuilt website from a repository with preview environments.',
 db:'Keep linked reservations and guest records consistent in a transaction.',
 blob:'Store uploaded photos as individual objects and move older files to a cooler tier.',
 bus:'Hold a print job until one worker claims it and confirms completion.',
 logic:'Coordinate scheduled actions and conditions using a visual workflow.',
 fn:'Run a small custom code handler when a timer fires.',
 event:'Route a file-created notification to several subscribers using path filters.',
 notify:'Give a workflow a ready-made action for sending email through an external provider.',
 vnet:'Divide a private network address range into subnets.',
 dns:'Resolve a storage hostname to its internal address in a linked network.',
 pe:'Give the storage service a private IP address in a subnet.',
 id:'Let an Azure workload obtain a token without saving its own password.',
 vault:'Keep an external service’s password in a protected secret store.',
 entra:'Authenticate users and issue access tokens for your organization.',
 monitor:'Trace a slow request from a web server to a database dependency.',
 rg:'Organize test services so they can be retired together.',
 bicep:'Declare cloud infrastructure in reusable Azure templates.',
 ci:'Start tests on a runner every time a change reaches a repository.',
 oidc:'Let a deployment runner exchange a trusted identity token for short-lived access.'
}
const colors=['#6242ce','#096f9b','#087c76','#974295']
;[...new Set(Object.values(catalog).map(s=>s.category))].forEach((category,i)=>{
 unit(category,['App designer','Automation ace','Network scout','Release captain'][i],colors[i],Object.values(catalog).filter(s=>s.category===category).map(s=>entry(s.name,'resource/'+s.id,'read-'+s.id,s.art,resourceTasks[s.id])))
})
unit('Flow lab','Flow detective','#265bde',labs.map((l,i)=>entry(l.name,'lab/'+(i+1),'flow'+i,['laptop','queue','flow','key','braces','box'][i],l.desc,20)))
levels.forEach((level,k)=>unit(level+' builds',['First architect','Systems thinker','Cloud architect'][k],['#087c76','#6242ce','#a34321'][k],missions.slice(4*k,4*k+4).map((m,j)=>{
 const i=k*4+j
 if(drafts[i].solved)achievements['solved'+i]=true
 return entry(m.title,'builder/'+(i+1),'solved'+i,['globe','key','mail','flow','queue','box','db','bolt','gate','braces','server','chart'][i],m.brief,30+10*k)
})))
const passed=s=>!!achievements[s.key],unitDone=u=>u.entries.every(passed)
const firstOpen=items=>items.find(s=>!passed(s))||items[0]
function stats(){return {total:journey.filter(passed).length,xp:journey.reduce((v,s)=>v+(passed(s)?s.xp:0),0),badges:units.filter(unitDone).length}}
let mapFocus='',seenParts=new Set(),visitedSteps=labs.map(()=>new Set()),toastTimer
try{mapFocus=localStorage.getItem('azureLastStop')||''}catch{}
function activeStop(){
 const key={basics:'basics/'+(chapter+1),azure:'azure/'+(topic+1),builder:'builder/'+(mission+1),lab:'lab/'+(index+1),resource:location.hash.slice(1)}[page]
 return journey.find(s=>s.url===key)
}
function earn(key){
 if(achievements[key])return
 achievements[key]=true
 try{localStorage.setItem('azureJourney',JSON.stringify(achievements))}catch{}
 const s=journey.find(s=>s.key===key)
 if(!s)return
 drawTrail()
 const badge=unitDone(s.u)
 const toast=$('#reward')
 toast.innerHTML=`<strong>+${s.xp} XP</strong><span>${badge?'Badge earned · '+s.u.medal:'Completed · '+s.name}</span><a href="#home">Map ${icon('next')}</a>`
 toast.hidden=false
 if(badge&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(let i=0;i<24;i++){
   const spark=document.createElement('i')
   spark.className='spark'
   spark.style.background=['#ffb51f','#34c599','#6fbaff','#b57afa'][i%4]
   document.body.append(spark)
   const dx=(i%2===0?-1:1)*(30+Math.random()*320)
   spark.animate([{transform:'translate(0,0)'},{transform:'translate('+dx+'px,-'+(140+Math.random()*220)+'px) rotate(260deg)',offset:.5},{transform:'translate('+dx*1.3+'px,90px) rotate(540deg)',opacity:0}],{duration:900+Math.random()*700,easing:'ease-out'}).finished.then(()=>spark.remove())
  }
 }
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,4200)
}
function drawTrail(){
 const trail=$('#trail'),home=page==='home',s=activeStop()
 document.body.classList.toggle('onMap',home)
 if(home){trail.innerHTML='';return}
 if(s){mapFocus=s.url;try{localStorage.setItem('azureLastStop',mapFocus)}catch{}}
 const list=s?s.u.entries:[]
 trail.innerHTML=`<a class="returnMap" href="#home">${icon('back')} Roadmap</a>
 <span class="currentStep">${s?'Stop '+(s.n+1)+' of '+journey.length:'Resource library'} · ${stats().xp} XP</span>
 <div class="pathTrail"><b>${s?s.u.title:'Find a lesson'}</b>
 ${list.map(t=>`<a href="#${t.url}" ${t===s?'aria-current="step"':''} class="${passed(t)?'visited':''}"><i>${passed(t)?'✓':t.n+1}</i><span>${t.name}</span></a>`).join('')}
 <a href="#library">${icon('book')} Library</a></div>`
}
function badgeIcon(n){
 return `<svg viewBox="0 0 62 72" aria-hidden="true"><path d="M14 38L8 69l15-7 8 8 5-29M48 38l6 31-15-7-8 8-5-29" fill="currentColor"/><circle cx="31" cy="29" r="27" fill="#f49d24"/><circle cx="31" cy="26" r="24" fill="#ffdc61" stroke="#ffefad" stroke-width="3"/><path d="M31 8l5 11 13 2-9 9 2 12-11-6-11 6 2-12-9-9 13-2Z" fill="#c47013"/><text x="31" y="32" font-size="13" font-weight="800" fill="white" text-anchor="middle">${n+1}</text></svg>`
}
function awards(){
 openBox('Badge collection',units.map(u=>`<button class="row badgeRow ${unitDone(u)?'won':''}" style="color:${u.color}" onclick="modal.close();goUnit(${u.n})">${badgeIcon(u.n)}<div>${u.medal}<small>${u.title} · ${u.entries.filter(passed).length}/${u.entries.length} complete</small></div>${icon('next')}</button>`).join(''))
}
function goUnit(i){
 const row=$('#unit'+i)
 row.scrollIntoView({block:'start'})
 row.querySelector('.waypoint').focus({preventScroll:true})
}
function chapters(){
 openBox('Jump to a section',units.map(u=>btn('<strong>'+(u.n+1)+'</strong><div>'+u.title+'<small>'+u.entries.filter(passed).length+' of '+u.entries.length+' stops</small></div>'+icon(unitDone(u)?'check':'next'),'modal.close();goUnit('+u.n+')','row')).join(''))
}
function mascot(){
 return `<svg class="bot" viewBox="0 0 152 162" aria-hidden="true"><ellipse cx="75" cy="149" rx="40" ry="7" fill="#386dc9" opacity=".13"/><g stroke="#174591" stroke-width="3.5" stroke-linejoin="round">
 <path d="M53 91Q13 94 10 118Q6 139 24 128L48 112M104 94Q125 95 129 74Q135 55 145 71Q153 108 106 115" fill="#7cbcf9"/>
 <path d="M42 82Q32 146 78 138Q115 136 107 83" fill="white"/><path d="M65 111l12-7 13 7-13 8Z" fill="#4373f2"/>
 <g transform="rotate(-7 77 58)"><path d="M75 31V12"/><circle cx="75" cy="11" r="8" fill="#ffce39"/>
 <rect x="17" y="26" width="118" height="72" rx="32" fill="#abd9ff"/><rect x="17" y="21" width="118" height="70" rx="32" fill="white"/>
 <rect x="30" y="35" width="92" height="47" rx="22" fill="#173777"/>
 <path d="M50 53v8m50-8v8M68 61q7 11 15 0" stroke="#67fff5" stroke-width="6" stroke-linecap="round" fill="none"/></g></g></svg>`
}
function sectionMap(u,next){
 const n=u.entries.filter(passed).length
 const wave=[0,-1,-1,0,1,1,0]
 const coords=u.entries.map((s,i)=>[50+wave[i]*17*(u.n%2?-1:1),85+132*i])
 const height=coords.length*132+38
 const curve=coords.map(([x,y],i)=>i?'C'+coords[i-1][0]+' '+(y-60)+' '+x+' '+(y-72)+' '+x+' '+y:'M'+x+' '+y).join(' ')
 return `<section id="unit${u.n}" class="unit" style="--tint:${u.color}">
 <div class="unitTitle"><div><span>SECTION ${u.n+1} / ${units.length}</span><h2>${u.title}</h2></div><button onclick="awards()" aria-label="View badges">${badgeIcon(u.n)}${n}/${u.entries.length}</button></div>
 <div class="winding" style="height:${height}px">
 <svg viewBox="0 0 100 ${height}" preserveAspectRatio="none" aria-hidden="true"><path d="${curve}" stroke="#fff" stroke-width="25"/><path d="${curve}" stroke="#a4bde2" stroke-width="4" stroke-dasharray="7 11"/></svg>
 <div class="buddy ${u.n%2?'flip':''}">${mascot()}</div>
 <i class="puff"></i><i class="puff second"></i>
 ${u.entries.map((s,i)=>`<a id="stop${s.n}" href="#${s.url}" class="waypoint ${passed(s)?'complete':next===s?'recommended':''} ${coords[i][0]>50?'labelLeft':''}" style="top:${coords[i][1]}px;left:${coords[i][0]}%" aria-label="Stop ${s.n+1}, ${s.name}, ${passed(s)?'completed':s.xp+' XP'}">
 <span class="pad">${art(s.pic)}<i>${passed(s)?'✓':s.n+1}</i></span>
 <span class="caption"><b>${s.name}</b><small>${passed(s)?'Review':next===s?'Play now · '+s.xp+' XP':'+'+s.xp+' XP'}</small></span></a>`).join('')}
 </div><button class="prize ${unitDone(u)?'won':''}" onclick="awards()">${badgeIcon(u.n)}<span>${u.medal}<small>${unitDone(u)?'Badge earned':(u.entries.length-n)+' more to unlock'}</small></span>${icon('next')}</button></section>`
}
function roadmap(){
 const {total,xp,badges}=stats(),next=firstOpen(journey),all=total===journey.length
 const focus=journey.find(s=>s.url===mapFocus)
 const resume=focus?journey.slice(focus.n).find(t=>!passed(t))||next:next
 const action=all?null:resume
 main.innerHTML=`<div class="expedition"><div class="mapPanel">
 <div class="between"><strong class="brand"><img src="logo.svg" alt="">Azure Playground</strong><button class="xp" onclick="awards()">★ ${xp} XP</button></div>
 <h1>${all?'Path complete!':'Your cloud journey'}</h1>
 <div class="progressLine"><i style="width:${100*total/journey.length}%"></i></div>
 <div class="between counters"><span>${total} of ${journey.length} stops</span><button onclick="awards()">${badges} / ${units.length} badges ${icon('next')}</button></div>
 <div class="resumeCard"><span class="kicker">${all?'REPLAY':'STOP '+(resume.n+1)+' · '+resume.u.title.toUpperCase()}</span><h2>${resume.name}</h2><p>${resume.goal}</p><a class="primary" href="#${resume.url}">${all?'Play again':total||focus?'Continue':'Start learning'} ${icon('next')}</a></div>
 <div class="mapActions">${btn(icon('lab')+'Sections','chapters()','border')}<a href="#library" class="border">${icon('book')} Library</a></div>
 <div class="medals">${units.map(u=>btn(badgeIcon(u.n),'awards()',unitDone(u)?'won':'',u.medal)).join('')}</div></div>
 <div class="coursePath"><button class="jumpMap" onclick="chapters()">${icon("lab")} Sections</button>${units.map(u=>sectionMap(u,action)).join('')}</div></div>`
 if(focus||total){
  const dest=resume
  requestAnimationFrame(()=>{if(page==='home'&&dest.n>1)$('#stop'+dest.n)?.scrollIntoView({block:'center'})})
 }
}
function resourceLesson(){
 const s=activeStop(),id=s.url.split('/')[1],r=catalog[id]
 const options=[id,...Object.keys(catalog).filter(k=>k!==id).sort(()=>Math.random()-.5).slice(0,2)].sort(()=>Math.random()-.5)
 main.innerHTML=`<h1>${r.name}</h1><p>${r.category}</p><div class="pair miniLesson"><article><div class="about">${art(r.art)}<b>${r.short}</b></div><p>${r.body}</p><a class="more" href="${r.url}" target="_blank" rel="noopener">Microsoft Learn ${icon('out')}</a></article>
 <article><span class="kicker">QUICK CHECK · ${s.xp} XP</span><h2>Which job fits ${r.name}?</h2>${options.map(k=>btn(resourceTasks[k],"checkResource('"+k+"')",'option border')).join('')}<div id="feedback" aria-live="polite"></div></article></div>`
}
function checkResource(k){
 const t=activeStop(),ok=t.url==='resource/'+k
 if(ok)earn(t.key)
 $('#feedback').innerHTML=ok?'<p class="good">Correct. '+catalog[k].name+' fits this task.</p><a class="primary" href="#'+journey[t.n+1].url+'">Next lesson '+icon('next')+'</a>':'<p>That job fits '+catalog[k].name+'. Try again.</p>'
}
window.addEventListener('scroll',()=>document.body.classList.toggle('hasScrolled',scrollY>320),{passive:true})
