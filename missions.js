// Each path describes directed calls. Reused roles bind to the same service
// across branches. A scenario can accept several different path structures.
const levels=['Beginner','Intermediate','Advanced']
const missions=[
 {
 title:'Open for business',start:'ui',intro:'A visitor opens the café menu.',
 brief:'A café wants a public menu with pictures and prices. Everyone sees the same page. Visitors should be able to open it without signing in.',
 options:'db static app bus blob edge',designs:['ui site','ui edge site'],
 roles:{site:'static app blob'},
 why:{site:'The browser needs a public host that can serve a finished page. A database alone cannot display a menu.'},
 result:'Visitors can read the menu. Static hosting keeps this simple. A full web host also works if the café expects to add ordering later.'
 },
 {
 title:'Find my booking',start:'ui',intro:'A traveler asks for booking 42.',old:0,quiz:0,
 brief:'A traveler needs to see their reservation and nobody else’s. Check who is asking before reading the booking. Staff need to search the same records by date, guest and room.',
 options:'db blob app apim fn bus',designs:['ui code db','ui apim code db'],
 why:{code:'Run the ownership check somewhere the traveler cannot modify it. A shared entrance can check a sign-in, but the booking code still decides who owns the row.',db:'Store linked records so staff can search bookings by date, guest and room.'},
 result:'The traveler sees only their booking. A shared gateway can enforce sign-in policies across several apps. A single backend can also validate the sign-in itself.'
 },
 {
 title:'Ask for a quote',start:'ui',intro:'A visitor requests a repair estimate.',
 brief:'A repair shop wants a contact form. Reject submissions without a phone number and email valid requests to the owner. Keep the owner’s mail credentials out of the visitor’s browser.',
 options:'app logic notify db fn blob',designs:['ui intake notify','ui code logic notify'],
 why:{intake:'Check the submitted fields on the server before sending anything.',notify:'The owner needs an email. Connect an approved mail delivery action after validation.'},
 result:'Only valid leads reach the owner. A single workflow can handle both steps, while separate code makes custom validation easier to test.'
 },
 {
 title:'Morning reminders',start:'app',intro:'The existing appointment site accepts a booking.',old:2,
 brief:'A clinic already has a booking website. Keep appointments searchable by date. Every morning, look up today’s visits and email each patient, even if nobody is using the website.',
 options:'logic db notify bus blob fn',designs:['app db,clock db,clock notify','app db,fn db,fn logic notify'],
 why:{clock:'Something must wake up on a schedule even when the website is idle. It needs to read the appointments itself.',db:'Store searchable appointments. The website writes them and a separate morning task reads them.'},
 result:'The website and the reminder task run at different times. Both use the same appointment records.'
 },
 {
 title:'Print rush',start:'app',intro:'An existing shop accepts a print request.',old:1,quiz:1,
 brief:'A print shop promises an immediate receipt even during holiday rushes. Keep accepted jobs safe if the printer stops for an hour. When work resumes, create a PDF for each job and keep it for private download.',
 options:'fn db event bus blob vault logic',designs:['app bus fn blob','app bus logic fn blob','app bus logic blob'],
 why:{bus:'A worker may be offline. Accepted jobs must wait durably until someone claims them.',fn:'Run the PDF conversion after accepting the order.',blob:'The finished PDF needs a private file location.'},
 result:'The shop can acknowledge a job before printing. A workflow can use a document conversion action or call custom code. Reuse the job ID on retries to avoid duplicate PDFs.'
 },
 {
 title:'Photo delivery',start:'blob',intro:'A photographer saves a new original.',old:3,quiz:5,
 brief:'On each new photo, create a thumbnail and email an upload receipt. The receipt must still go out if resizing fails. Ignore thumbnails when looking for new originals. Show how work reaches each team.',
 options:'bus logic fn notify event db app',designs:['blob event fn, event logic notify','blob event fn,event bus logic notify','blob event bus fn,event logic notify'],
 why:{event:'Both teams need to hear about each new original. Filter the incoming path so previews never trigger another round.',fn:'The thumbnail worker must be independent of the email action.',logic:'Give the receipt its own delivery path. Waiting for the thumbnail would block mail on failure.'},
 result:'The two teams work independently. A queue on either branch can absorb delays. Filter the original folder and handle duplicate deliveries.'
 },
 {
 title:'Correct a shipment',start:'app',intro:'A dispatcher submits a new delivery window.',quiz:2,
 brief:'A warehouse needs to keep an audit history of requested changes. A separate scheduled task must check pending requests, update the carrier using its private credential, and email confirmation only after verifying the saved value.',
 options:'db fn vault logic notify blob apim bus',designs:['app db,clock db,clock vault,clock notify','app db,logic db,logic fn,fn vault,logic notify'],
 why:{clock:'A scheduled task must find pending rows even when dispatchers are offline.',vault:'The carrier requires a credential. Keep it outside the application code and restrict who can read it.',notify:'The component coordinating the verified change should send the confirmation.'},
 result:'The task reads the carrier’s value back before confirming. If a write times out, compare the stored value before retrying.'
 },
 {
 title:'Flash sale',start:'ui',intro:'A shopper requests the sale catalog.',
 brief:'An international retailer wants shoppers routed to a nearby healthy entrance. Limit repeated calls per shopper before expensive searches. Check live inventory by product and warehouse. Operators need a way to trace slow searches.',
 options:'edge db apim fn app monitor blob bus',designs:['ui edge apim code db,code monitor','ui edge code db,code monitor','ui edge apim code db,apim monitor,code monitor'],
 why:{edge:'Route global traffic before doing search work.',monitor:'Instrument the code running the search so a slow query can be traced.',db:'The stock lookup joins product and warehouse records.'},
 result:'Enforce a per-user limit at the gateway or in the backend with shared counters. Trace the database call and avoid caching private inventory responses.'
 },
 {
 title:'Confidential reports',start:'ui',intro:'An employee requests a private PDF.',quiz:3,
 brief:'Staff must download reports through a company portal. Check each employee’s access. The file store must reject public traffic. Show how the portal gets its own temporary proof of access and reaches the files over a private network.',
 options:'app fn id vnet pe blob apim vault',designs:['ui code,code id,code vnet pe blob','ui apim code,code id,code vnet pe blob'],
 why:{id:'The server needs its own identity to obtain temporary access without a saved password.',vnet:'Give the host an outbound route into the company network.',pe:'The file service needs a private address inside that network.',blob:'The private address must point to the actual file store.'},
 result:'Use a hosting plan with network integration. Link private DNS, disable public storage access and grant the workload a scoped read role. Employee authorization is a separate check.'
 },
 {
 title:'Safe releases',start:'ci',intro:'The release runner receives a tested change.',quiz:4,
 brief:'A retailer already tests each change automatically. Release the public site without a permanent deployment password. Recreate the environment from versioned definitions, publish the site and collect evidence that the new version works.',
 options:'oidc app static bicep monitor vault fn rg',designs:['ci oidc,ci bicep web,ci web,web monitor','ci oidc,ci bicep rg,rg web,ci web,web monitor'],
 roles:{web:'app static'},
 why:{oidc:'The release process needs temporary access tied to the approved repository.',bicep:'Keep the environment definition alongside the code so it can be recreated.',web:'Provision the host and publish the tested build to that same destination. Those are separate actions.',monitor:'Collect traces from the new version so operators can verify the release.'},
 result:'Use environment approval before releasing. The template provisions the host and the runner publishes the package. For a static site, instrument the browser code to verify page loads.'
 },
 {
 title:'Festival tickets',start:'ui',intro:'A fan submits a seat request.',
 brief:'Fans must receive a tracking number immediately. Hold every accepted request through outages. A separate worker must reserve a seat only once, record the booking, email a result after the reservation commits, and let operators trace failed reservations.',
 options:'app fn logic bus db monitor notify apim',designs:['ui code bus worker db,worker notify,worker monitor','ui code bus worker db,worker mail notify,worker monitor','ui apim code bus worker db,worker notify,worker monitor'],
 roles:{worker:'fn app logic',mail:'logic'},
 why:{bus:'The intake service must hand off accepted requests durably before replying.',worker:'Use a separate consumer so the customer can leave while work continues.',db:'Reserve seats in a transaction with a unique seat constraint.',notify:'Send the result only after the worker commits the reservation.',monitor:'Trace the consumer that makes the reservation, not just the incoming request.'},
 result:'Enforce a unique seat constraint and use a request ID for retries. A durable outbox can keep confirmations from being lost if a worker stops after committing.'
 },
 {
 title:'Claims after a storm',start:'blob',intro:'An adjuster uploads a damage report.',
 brief:'After a storm, every new report needs two independent outcomes. Email an immediate receipt even if assessment is offline. Keep each assessment request safe during outages. A worker must use a protected partner credential, save searchable decisions and report failed assessments to operators.',
 options:'event fn app logic bus db vault notify monitor',designs:['blob event logic notify,event bus assess,assess vault,assess db,assess monitor','blob event bus assess,assess vault,assess db,assess monitor,event fn notify'],
 roles:{assess:'fn app'},
 why:{event:'One upload must start two independent paths.',bus:'The assessment request has to survive a worker outage.',assess:'A separate worker must take each waiting assessment.',vault:'Only the assessment worker needs the partner credential.',db:'Keep searchable assessment records linked to the report ID.',monitor:'Collect failures from the assessment worker so operators know where processing stopped.'},
 result:'Use stable claim IDs, filter duplicate events and alert on undelivered work. Receipts remain independent of processing. A hosted background worker and an event-triggered function are both viable.'
 }
]
const commonRoles={code:'app fn',intake:'app logic fn',clock:'logic fn'}
const notes={
 site:'The host serves the menu page.',edge:'Traffic reaches a nearby healthy entrance.',code:'Server code checks the request and applies the business rules.',apim:'Shared access policies run before the request goes further.',web:'The website gets a deployment target.',intake:'Server-side validation rejects incomplete submissions.',clock:'A scheduled task starts without a visitor.',db:'The service accesses the relevant records.',notify:'The mail service delivers the message.',bus:'Work waits safely until a consumer is ready.',logic:'A workflow coordinates the next action.',fn:'A function runs the custom processing step.',blob:'The file is saved or retrieved privately.',event:'Matching uploads are forwarded to independent subscribers.',vault:'The workload retrieves the protected credential.',monitor:'Operators receive diagnostic traces.',id:'The host obtains temporary proof of identity.',vnet:'Outbound traffic enters the private network.',pe:'The service name resolves to a private address.',oidc:'The runner exchanges its trusted identity for temporary access.',bicep:'The release applies versioned infrastructure definitions.',rg:'Resources are grouped for deployment.',worker:'The worker claims the waiting reservation.',assess:'The assessment worker claims the report.',mail:'A separate workflow prepares the confirmation.'
}
const guidance={
 code:'Run the business rules on a trusted server.',apim:'Apply shared access checks before processing the request.',bus:'Keep work safe while its consumer is unavailable.',notify:'Deliver the message after the required checks.',logic:'A workflow can coordinate the next action.',db:'Keep records that can be searched and updated together.',monitor:'Collect traces from the component doing the work.',blob:'Provide storage for the file.',rg:'Group the resources that are deployed together.',mail:'Hand off the result for email delivery.'
}
// Expand role assignments once. A resource can fill one role, and each
// named role is consistent across every branch of the same design.
function expandDesigns(m){
 const alternatives=[]
 for(const pattern of m.designs){
  const paths=pattern.split(',').map(s=>s.trim().split(' '))
  const roles=[...new Set(paths.flat())]
  function assign(i,map){
   const role=roles[i]
   if(role){
    for(const id of (m.roles?.[role]||commonRoles[role]||role).split(' ')){
     if(!Object.values(map).includes(id))assign(i+1,{...map,[role]:id})
    }
    return
   }
   const edges=[]
   for(const path of paths)for(let j=1;j<path.length;j++){
    const from=path[j-1],to=path[j],a=map[from],b=map[to]
    if(!edges.some(x=>x.a===a&&x.b===b))edges.push({a,b,from,to})
   }
   alternatives.push({edges,ids:Object.values(map)})
  }
  assign(0,{})
 }
 return alternatives
}

missions.forEach(m=>{
 m.plans=expandDesigns(m)
 m.options=m.options.split(' ').sort((a,b)=>catalog[a].name.localeCompare(catalog[b].name)).join(' ')
})
