const lessons=['Your first click','Inside a request','Try the methods','Check your skills']
let chapter=0, scene=0, partIndex=0, method='GET', issue='', task=0, orders, selected, nextId
function resetOrders(){
  orders=[{id:1,item:'Notebook',quantity:2},{id:2,item:'Pencil',quantity:4}]
  selected=1;nextId=3;issue=''
}
resetOrders()
const story=[
 ['You open a shop in your browser','The browser is a client, a program that asks another program for something. The buttons and text you see are the frontend. Suppose you’re signed in and want to check an order.','View my order','My orders','One order waiting'],
 ['Your click sends a request','A request is a message asking for something. The browser uses HTTP (Hypertext Transfer Protocol), a set of rules for exchanging messages on the web. HTTPS is the secure version that encrypts messages in transit.','Follow the request','Loading…','GET /orders/1'],
 ['The server checks your request','A server is a program that receives requests and replies. Its behind-the-scenes code is the backend. A web API (application programming interface) defines what you can ask for, how to ask and what answers to expect. Here, GET means read, and /orders/1 identifies order 1.','Look up the order','Order 1','Access allowed'],
 ['The backend reads saved data','A database keeps organized information even after you close the page. The backend checks that the order belongs to you, then looks up the item and quantity. Your browser never needs a database password.','Send the response','Order 1','Notebook × 2'],
 ['The answer comes back','The server sends a response, the reply to the request. It includes 200 OK, which means this request succeeded, and the order data. The browser turns that data into a human-readable line on screen.','Replay the click','Your order','2 × Notebook']
]
function basics(n=chapter){
  chapter=n
  history.replaceState(null,'','#basics/'+(n+1));drawTrail()
  main.innerHTML='<h1>Web basics</h1><p>Start with a click. See how a browser gets data, then send your own practice requests.</p><div class="lessonTabs">'+lessons.map((l,i)=>btn('<span>'+(i+1)+'</span>'+l,'basics('+i+')',n===i?'chosen':'')).join('')+'</div><section id="lesson"></section>'
  ;[firstClick,inspectMessage,workbench,practice][n]()
  scrollTo(0,0)
}
function onward(label='Continue',action='basics(chapter+1)'){
  return '<div class="continue">'+btn(label+icon('next'),action,'primary')+'</div>'
}
function firstClick(){
  if(scene===4)earn("web0")
  let [title,body,action,heading,value]=story[scene]
  $('#lesson').innerHTML=`<div class="pair"><div class="demo">
  <div class="journey ${scene===4?'reply':''}">${['Browser','Server','Database'].map((name,i)=>'<div class="'+([0,0,1,2,0][scene]===i?'lit':'')+'">'+art(['laptop','server','db'][i])+'<b>'+name+'</b></div>').join(icon(scene===4?'back':'next'))}</div>
  <div class="receipt"><b>${heading}</b><div>${value}</div></div>
  ${btn(action+icon(scene===4?'reset':'next'),'scene=(scene+1)%5;firstClick()','primary')}
  </div>
  <article><span class="kicker">STEP ${scene+1} OF 5</span><h2>${title}</h2><p>${body}</p>
  <div class="sceneNav">${story.map((s,i)=>btn(i+1,'scene='+i+';firstClick()',scene===i?'primary':'border',s[0])).join('')}</div>
  ${scene===4?onward('See inside the request'):'<small>Use the blue button in the shop to follow the next step.</small>'}
  </article></div>
  <details><summary>Where does Azure fit in?</summary><p>The cloud means using computers and services over a network. Azure is Microsoft’s cloud platform. App Service can run the server code, Azure Database for PostgreSQL can store orders, and API Management can check requests before they reach the server. In the Flow lab you’ll see why a real app might add more steps.</p></details>`
}
const parts=[
 ['https://','Protocol','HTTPS tells the browser to exchange HTTP messages over an encrypted connection. The entire address is a URL, short for Uniform Resource Locator.'],
 ['shop.example','Host','The host names the service to contact. DNS, the Domain Name System, helps find its network address.'],
 ['/orders','Path','The path identifies the resource, here the collection of orders. A resource is something the API lets you work with. A method plus a route, like GET /orders, identifies an API operation often called an endpoint.'],
 ['?limit=5','Query','A question mark starts optional instructions in this example. The parameter named limit has the value 5. This API uses it to return at most five orders. Use & to separate more parameters.'],
 ['GET','Method','The method tells the server what you want to do. GET asks to read data. The same path can also accept POST to create an order if the API supports it.'],
 ['Accept: application/json','Header','Headers give extra information about a message. Accept says which formats the client understands. Content-Type tells the receiver what format the sender actually used.'],
 ['Authorization: Bearer …','Access token','After sign-in, an app may receive a temporary credential called an access token. The server checks it to identify the caller and decide what they can access. Never paste a real token into a practice tool.'],
 ['200 OK','Status code','The first digit groups replies. 1xx gives interim information, 2xx signals success, 3xx concerns redirection or reuse of a saved response, 4xx indicates a problem with the request or access, and 5xx means the server failed to fulfill it.'],
 ['[{"id":1,"item":"Notebook","quantity":2}]','Response body','The body carries data. JSON (JavaScript Object Notation) is a text format. Square brackets hold a list. Braces hold an object with named fields. Here item is text and quantity is a number. This GET sends no body. A POST often sends a body with new values.']
]
function inspectMessage(){
  seenParts.add(partIndex);if(seenParts.size===parts.length)earn("web1")
  const token=i=>btn(parts[i][0],'partIndex='+i+';inspectMessage();if(innerWidth<861)document.querySelector(\"#lesson article:last-child\").scrollIntoView()',partIndex===i?'picked':'')
  $('#lesson').innerHTML=`<div class="pair"><article class="message"><h2>Read an HTTP exchange</h2><p>Select any part of these simplified messages to see what it means.</p>
  <h3>Address</h3><div>${[0,1,2,3].map(token).join('')}</div>
  <h3>Browser → Server</h3><div>${token(4)} /orders?limit=5</div><div>${token(5)}</div><div>${token(6)}</div>
  <h3>Server → Browser</h3><div>${token(7)}</div><div>${token(8)}</div></article>
  <article aria-live="polite"><span class="kicker">PART ${partIndex+1} OF 9</span><h2>${parts[partIndex][1]}</h2><p>${parts[partIndex][2]}</p>
  ${partIndex<8?onward('Next part','partIndex++;inspectMessage();if(innerWidth<861)document.querySelector(".message").scrollIntoView()'):onward('Try a request')}</article></div>`
}
const methods={
 GET:['Read','Look up one order without changing it.'],
 POST:['Create','Send a new order to the collection. The server assigns an ID, a unique number. Sending twice creates two orders here.'],
 PUT:['Replace','Replace the whole editable order at this address. This API requires both fields. Some APIs also let PUT create a resource at a chosen address.'],
 PATCH:['Edit','Change only the quantity. Fields you leave out stay the same in this API.'],
 DELETE:['Remove','Remove this order. Try GET on the same ID afterward to see what changed.'],
 HEAD:['Check','Ask for the same status and headers as GET without downloading the body.'],
 OPTIONS:['Discover','Ask which methods this endpoint supports. Browsers also use OPTIONS to check permissions for certain requests to another site.']
}
const problems={'':'Normal request',400:'400 · Invalid input',401:'401 · Signed out',403:'403 · No permission',404:'404 · Missing order',405:'405 · Unsupported method',429:'429 · Too many requests',500:'500 · Server error',503:'503 · Service unavailable'}
const meanings={
 200:'OK. The server handled the request successfully.',201:'Created. The response includes the assigned order ID.',204:'No Content. The request succeeded with no response body.',
 400:'Bad Request. The server could not read the input. Check the format and required fields.',
 401:'Unauthorized. This API needs valid sign-in credentials. Sign in and try again.',
 403:'Forbidden. You are signed in but lack permission. Ask for access or choose an order you own.',
 404:'Not Found. There is no order at this address. Check the ID or create an order.',
 405:'Method Not Allowed. Check the allowed methods for this address with OPTIONS.',
 429:'Too Many Requests. Wait before trying again. Look for a Retry-After header.',
 500:'Internal Server Error. Something went wrong in the server code. Check whether the change was saved before repeating a write.',
 503:'Service Unavailable. The service may be busy or offline. Check its status and try later.'
}
function workbench(){
  let post=method==='POST',all=post||method==='PUT',write=all||method==='PATCH'
  $('#lesson').innerHTML=`<div class="methods">${Object.entries(methods).map(([m,[verb]])=>btn(m+'<small>'+verb+'</small>',"method='"+m+"';issue='';workbench()",method===m?'chosen':'border')).join('')}</div>
  <div class="pair"><article class="builder"><h2>${methods[method][0]} an order</h2><p>${methods[method][1]}</p>
  ${post?'':'<label>Order ID<select id="orderId" onchange="selected=+this.value;workbench()">'+[...new Set([...orders.map(o=>o.id),selected])].map(id=>'<option '+(id===selected?'selected':'')+'>'+id+'</option>').join('')+'</select></label>'}
  ${all?'<label>Item<select id="item">'+['Notebook','Pencil','Folder'].map(x=>'<option '+(orders.find(o=>o.id===selected)?.item===x&&!post?'selected':'')+'>'+x+'</option>').join('')+'</select></label>':''}
  ${write?'<label>Quantity<input id="qty" type="number" min="1" max="99" value="3"></label>':''}
  <label>Simulation<select id="issue">${Object.entries(problems).map(([k,v])=>'<option value="'+k+'" '+(k===issue?'selected':'')+'>'+v+'</option>').join('')}</select></label>
  <pre id="request"></pre>${btn('Send request'+icon('next'),'sendOrder()','primary')}
  </article>
  <article><h2>Server response</h2><div id="reply" aria-live="polite"><p>Send a request to see the status code and any data returned.</p></div>
  <hr><div class="between"><h3>Saved orders</h3>${btn(icon('reset')+'Reset','resetOrders();workbench()','more')}</div><div id="saved"></div></article></div>
  <details><summary>Why can’t I use any method on any address?</summary><p>The API designer decides the rules. In this shop, POST /orders creates an order, while PATCH /orders/1 edits one. A form can send either request. The label on a button doesn’t determine the HTTP method. APIs can also exchange files, form fields or plain text.</p></details>
  ${onward('Check your skills')}`
  $('.builder').oninput=preview
  preview();showOrders()
}
function showOrders(){
  $('#saved').innerHTML=orders.map(o=>'<div class="between"><b>#'+o.id+' · '+o.item+'</b>Quantity '+o.quantity+'</div>').join('')||'<p>No orders left. Try POST to add one.</p>'
}
function preview(){
  issue=$('#issue').value
  const data=$('#qty')?{...($('#item')?{item:$('#item').value}:{}),quantity:Number($('#qty').value)}:null
  $('#request').textContent=method+' /orders'+(method==='POST'?'':'/'+selected)+(data?'\nContent-Type: application/json\n\n'+JSON.stringify(data):'\n(no request body)')
  $('#reply').innerHTML='<p>Send the request to see the reply.</p>'
  return data
}
function sendOrder(){
  const data=preview(),o=orders.find(x=>x.id===selected)
  let code=Number(issue),result,headers=''
  if(!code){
    if(data&&(!Number.isInteger(data.quantity)||data.quantity<1||data.quantity>99))code=400
    else if(method==='POST'){result={id:nextId++,...data};orders.push(result);selected=result.id;code=201;headers='Location: /orders/'+selected}
    else if(method==='OPTIONS'){code=204;headers='Allow: GET, HEAD, PUT, PATCH, DELETE, OPTIONS'}
    else if(!o)code=404
    else if(method==='DELETE'){orders=orders.filter(x=>x!==o);code=204}
    else {code=200;if(data)Object.assign(o,data);if(method!=='HEAD')result=o}
  }
  if(code<300)earn('web2')
  if(code===401)headers='WWW-Authenticate: Bearer'
  if(code===405)headers='Allow: '+(method==='POST'?'GET':'OPTIONS')
  if(code===429)headers='Retry-After: 60'
  if(result||method==='HEAD'&&code===200)headers+='\nContent-Type: application/json'
  $('#reply').innerHTML='<p class="'+(code>=400?'bad':'good')+'"><b>'+code+'</b> '+meanings[code]+'</p><pre></pre>'+(code>=400?'<p>'+(issue?'Choose Normal request to try again.':code===400?'Enter a whole quantity from 1 to 99.':'Choose another ID or use POST.')+'</p>':'')
  $('#reply pre').textContent=(headers.trim()+'\n'+(result?JSON.stringify(result,null,2):'(no response body)')).trim()
  showOrders()
  if(innerWidth<861)$('#reply').scrollIntoView({block:'center'})
}
const checks=[
 ['What does a web API define?',['How programs can ask for data or actions','How a button looks','Where your screen is located'],0,'The API describes requests and possible replies. The frontend decides how to display them.'],
 ['Which request reads order 1 without changing it?',['DELETE /orders/1','GET /orders/1','POST /orders'],1,'GET reads the resource at the address you supply.'],
 ['You want a new order with a server-assigned ID. Which request fits?',['PUT /orders/1','GET /orders','POST /orders'],2,'POST to this collection creates an order from the body.'],
 ['Only the quantity should change. Which method fits this shop?',['PATCH','PUT','HEAD'],0,'PATCH accepts a partial edit here. PUT expects all editable fields.'],
 ['You get 401 after your sign-in expires. What should you try?',['Delete the order','Sign in again','Change the quantity'],1,'401 means this request lacks valid credentials. A signed-in user without permission might instead see 403.'],
 ['You deleted order 1. What does GET /orders/1 return now?',['201 Created','200 OK','404 Not Found'],2,'The server received the request, but that order no longer exists.']
]
function practice(){
  const [q,choices,correct,why]=checks[task]
  $('#lesson').innerHTML='<article class="practice"><span class="kicker">QUESTION '+(task+1)+' OF '+checks.length+'</span><h2>'+q+'</h2>'+choices.map(t=>'<button class="option border">'+t+'</button>').join('')+'<div aria-live="polite" id="feedback"></div></article>'
  document.querySelectorAll('.option').forEach((b,i)=>b.onclick=()=>{
    const ok=i===correct
    if(ok&&task===checks.length-1)earn("basics")
    document.querySelectorAll('.option').forEach(x=>x.className='option border')
    b.classList.add(ok?'good':'bad')
    $('#feedback').innerHTML='<p><b>'+(ok?'Correct. ':'Try again. ')+'</b>'+why+'</p>'+(ok?(task<checks.length-1?onward('Next question','task++;practice()'):onward('Meet Azure','task=0;location.hash="azure/1"')):'')
  })
}
const simple=[
 ['You tap “My orders.” The page asks for your purchases and sends proof of sign-in with the request.','Front Door is the public entrance. It checks incoming traffic for suspicious patterns and sends your request to the right service.','The API gateway is a checkpoint. It checks your sign-in proof and whether you’ve sent too many requests. JWT is one format for that proof.','BFF means backend for frontend. This server code gathers what one screen needs. Here it asks for just five orders. A phone screen might need fewer details than a desktop.','The orders service checks whose purchases you can read. Changing a number in your browser should never give you someone else’s data.','The database finds your orders. The answer travels back through the same services. The browser receives a list and draws it on screen.'],
 ['You request a large download. Creating it takes longer than you want to wait on the page.','The service checks your access and gives the task a tracking number.','A queue is a waiting line for work. The server replies 202, meaning your task is in line, even though the file is not ready.','A worker is code that takes a job from the line. It checks the tracking number to avoid doing the same work twice.','A blob is a stored object, such as a file. The worker saves the file privately and marks the task complete.','Monitoring lets you see how long the job waited and how long the worker took.'],
 ['The server checks a requested time change before saving it for later.','A transaction saves related changes together or cancels them together. An audit entry records what happened.','A workflow is a series of automated steps. A timer starts this one every 15 minutes. It reserves waiting changes so two runs do not process the same change.','A small program translates the time into a format another service understands. It gets the required secret from protected storage.','Reconciliation means checking that what actually got saved matches what you asked for.','A connector lets the workflow use a mail service. Only verified changes get a confirmation.'],
 ['The website’s server needs a file that the general public cannot reach.','The app has its own sign-in identity. It gets temporary proof of that identity and has permission to read files.','DNS translates the storage name into a private network address, like looking up a contact’s phone number.','A virtual network is a private network in Azure. A subnet is one section of it. The app uses this network to reach the file.','The private endpoint gives storage a local address inside that network. The connection uses HTTPS on port 443, the usual numbered entry for encrypted web traffic.','Reaching the address is only the first step. Storage checks whether the caller may read the file before sending it.'],
 ['Deployment means making software available to run. A Bicep file describes which cloud services should exist.','A repository stores code and its history. An automated runner tests the code and creates a package to install.','OIDC stands for OpenID Connect. Azure checks proof that the automated job comes from a trusted source and gives it temporary access.','Development is a safe place to try changes with test data. A smoke test checks that essential features work.','Production is the version people actually use. A reviewer approves installing the package tested earlier.','Check a real run for errors. If it fails, you may need to pause automation and restore the earlier working version.'],
 ['The user sends a photo. The app checks that it can accept the file.','An event is a message that something happened. Storage announces that the photo was saved.','Event Grid forwards matching announcements to interested programs. Here only originals should trigger work.','A small program makes a preview. It uses a predictable filename so a repeated announcement won’t create extra copies.','Keeping previews elsewhere prevents creating a preview of a preview forever.','Check how long each preview took and whether any photos were skipped.']
]
