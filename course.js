const catalog={}, labs=[]
function group(category,rows){
 for(let line of rows.trim().split('\n')){
 let [id,name,art,short,body,url]=line.split('|')
 catalog[id]={id,name,art,short,body,category,url:'https://learn.microsoft.com/en-us/azure/'+url}
 }
}
group('Application',`
ui|Frontend|laptop|The interface people use|A browser or mobile app renders data and sends requests. A static host can serve HTML, CSS and JavaScript, but anyone can inspect those files. Keep credentials and authorization decisions on the server.|static-web-apps/overview
edge|Front Door|globe|Global web entry point|Azure Front Door terminates HTTPS at the edge and selects a healthy origin using routing rules. A web application firewall can filter suspicious traffic. Cache public assets and exclude personal responses from shared caches.|frontdoor/front-door-overview
apim|API Management|gate|A gateway for APIs|The gateway matches a route to an operation and runs policies before forwarding a call. It can validate a token, limit requests and transform headers. A valid token alone cannot prove ownership of a record.|api-management/api-management-key-concepts
bff|BFF|braces|Backend for frontend|A client-specific service combines API results and returns a shape tailored to one screen. A phone might need three fields where a desktop needs thirty. Skip this layer if a single API already fits every client.|architecture/patterns/backends-for-frontends
api|Backend API|server|Business rules and access|A domain API owns decisions such as whether a reservation is allowed. Check permissions against the requested object and enforce invariants inside the write transaction. All clients then follow the same rules.|architecture/microservices/design/api-design
app|App Service|server|Managed web hosting|Deploy a web app or API as code or a container. Azure manages the host. The App Service plan supplies compute capacity. Apps in a plan can compete for that capacity, so isolate workloads that scale differently.|app-service/overview
static|Static Web Apps|laptop|Hosting for browser assets|Publish prebuilt pages and scripts from a repository. Connect an API for dynamic operations. Deploying a new page does not update its database schema, so keep API changes compatible with older clients.|static-web-apps/overview
`)
group('Data & automation',`
db|PostgreSQL|db|Relational data and transactions|Azure Database for PostgreSQL Flexible Server runs a managed relational engine. Use tables, constraints and transactions for linked records and reliable updates. Index frequent lookups and limit connection pools as compute scales out.|postgresql/flexible-server/overview
blob|Blob Storage|box|Object storage for files|A storage account can contain containers of blobs such as photos, exports or workflow inputs. Keep file metadata in a database when you need relational queries. Use lifecycle rules to move older objects to cooler tiers.|storage/blobs/storage-blobs-introduction
bus|Service Bus|queue|Durable work queue|A producer sends a message and a consumer locks it while it works. Completing the message removes it. A lost lock can cause redelivery, so make repeated processing safe. Inspect the dead-letter queue for repeated failures.|service-bus-messaging/service-bus-queues-topics-subscriptions
logic|Logic Apps|flow|Workflow orchestration|Start a workflow on a schedule, HTTP call or connector event. Chain actions, conditions and retries. Inspect run history for failed actions and restrict sensitive inputs and outputs. Use a Function when a step needs custom code.|logic-apps/logic-apps-overview
fn|Functions|bolt|Code that runs on a trigger|A Function App hosts functions that react to HTTP calls, timers or messages. Bindings can move data in or out. Choose a hosting plan with suitable scaling, timeout and networking support for the work.|azure-functions/functions-overview
event|Event Grid|flow|Event routing|Publish a fact such as “a blob was created” to interested subscribers. Filter by path to avoid triggering on output files. Delivery can repeat or arrive out of order. Use a queue when one worker should take a specific job.|event-grid/overview
notify|Connectors|mail|Links to external services|A connector lets a workflow call another service, for example to stage rows in a spreadsheet or send mail. Give its connection only the access it needs. Keep the official record separate from editable views.|connectors/introduction
`)
group('Network & identity',`
vnet|Virtual network|flow|Private address space|A virtual network divides an Azure address range into subnets. Routes determine where packets go. Network security groups filter allowed traffic. For supported apps, VNet integration enables outbound calls into the network.|app-service/overview-vnet-integration
dns|Private DNS|globe|Names to private addresses|Link a private DNS zone to the client network so a service hostname resolves to the private endpoint IP. With custom DNS, configure forwarding. Check resolution from the actual caller before changing firewall rules.|private-link/private-endpoint-dns
pe|Private endpoint|gate|A private IP for a service|Private Link places a network interface in your subnet for a supported service or subresource. A blob endpoint targets blobs. Other storage services may need their own endpoints. Restrict public access separately.|private-link/private-endpoint-overview
id|Managed identity|key|An identity for Azure code|An enabled workload asks Azure for a short-lived token for a target service. Assign an appropriate data role at the narrowest useful scope. Identity proves who called, while permissions decide what they can do.|active-directory/managed-identities-azure-resources/overview
vault|Key Vault|key|Secrets, keys and certificates|Use a managed identity to retrieve a required third-party secret at runtime. Limit access, rotate secrets and avoid writing values to telemetry. Prefer direct identity-based access when both services support it.|key-vault/general/overview
entra|Microsoft Entra ID|key|User and workload sign-in|An identity provider authenticates callers and issues tokens. An API should validate the access token’s signature, issuer, audience and lifetime, then enforce the required scopes or roles.|active-directory/fundamentals/whatis
`)
group('Operations',`
monitor|Application Insights|chart|Tracing and diagnosis|This Azure Monitor feature links instrumented requests, dependencies and exceptions by trace context. Compare failed and successful calls to find the slow or broken dependency. Sampling can omit traces, so keep durable audit records separately.|azure-monitor/app/app-insights-overview
rg|Resource groups|box|A management boundary|A subscription provides a billing and management scope. Group resources with a shared lifecycle inside it. Keep shared networks separate from disposable labs. Deleting a group deletes its contents. A group does not isolate network traffic.|azure-resource-manager/management/overview
bicep|Bicep|braces|Infrastructure as code|Declare Azure resources and their properties in files. Parameter files let environments use different names and sizes. Review a what-if preview before applying changes. Provisioning a host and publishing application code are distinct steps.|azure-resource-manager/bicep/overview
ci|GitHub Actions|flow|Automated build and release|A repository event starts a workflow on a runner. Test code, package it once and promote that artifact across environments. Environment protection rules can gate production deployments on review.|azure-resource-manager/bicep/deploy-github-actions
oidc|OIDC federation|key|Short-lived deployment access|Configure an Entra federated credential to trust a particular repository and branch or environment. The runner presents a GitHub-issued identity token to get Azure access without storing a long-lived client secret. Scope the deployment role separately.|developer/github/connect-from-azure-openid-connect
`)
function lab(name,desc,fault,at,why,question,options,correct,reason,rows){
labs.push({name,desc,fault,at,why,question,options:options.split('|'),correct,reason,steps:rows.trim().split('\n').map(row=>{let [id,title,body,trace]=row.split('|');return {...catalog[id],title,body,trace}})})}
lab('Web app request','Follow a request from the browser to the database and back.','Expired token',2,'The gateway rejects the expired token with 401. Sign in again to obtain a fresh access token. No backend call was made.','Where should you enforce that a user can only read their own orders?','Frontend|Backend API|Front Door',1,'The domain API checks ownership on every request, even if someone bypasses the screen.',`
ui|A user opens a page|Imagine opening your order history. The browser asks for your latest orders over HTTPS and includes an access token so the API can identify you.|GET /api/me/orders
edge|The request reaches the edge|Azure Front Door accepts HTTPS, applies the configured firewall rules and forwards this private response request to the API gateway without caching it.|/api/* → API gateway
apim|The gateway checks access|API Management validates the access token and checks the request limit. It routes this browser request to the web app’s backend for frontend.|JWT valid · quota available
bff|One call serves one screen|The BFF runs on App Service. It asks the orders API for recent purchases with the caller’s delegated identity. It will trim the response for a compact list.|GET /orders?limit=5
api|Business rules apply|The backend checks the caller’s permissions and derives the owner from the verified identity. It passes that owner to a parameterized query.|owner = verified user
db|The response heads back|PostgreSQL returns matching rows. The API maps them to orders and the BFF keeps only the date, total and status. The browser receives JSON through the gateway and renders the list.|200 OK · 5 orders
`)
lab('Background job','Queue a report and let a worker build it while the user moves on.','Worker offline',3,'The queue holds pending messages until a worker resumes or messages expire. Restore the consumer and check the backlog and dead-letter queue.','Why return 202 before the file exists?','The report is ready|The file is cached|Work was accepted',2,'The client can poll a status URL while a separate worker generates the file.',`
ui|Request an export|A reader asks for a year of activity as a file. A large export could outlive a normal browser request.|POST /exports
api|Accept a job|The API verifies access and assigns a stable job ID. It will return a status link once the queue accepts the message.|job = export-42
bus|Buffer the work|Service Bus stores a small job message. The API can now return 202 Accepted. A burst of requests grows the queue instead of overwhelming the renderer.|202 · /exports/42
fn|Build the report|A queue-triggered function locks the message. It checks the job ID for prior completion and generates the file from authorized data.|export-42 · processing
blob|Save the result|The worker writes to a stable private blob path, records completion and settles the message. The user can request the result through an authorized download endpoint.|exports/42.csv
monitor|Measure delays|Correlate the API call and worker trace with the job ID. Track queue age alongside function failures to distinguish a backlog from a slow download.|export-42 · completed
`)
lab('Scheduled automation','Reconcile pending changes with an official record and send a confirmation.','Record mismatch',4,'Read-back differs from the requested value. Mark the row for review and alert an operator. Check for a concurrent edit before retrying.','A write timed out. What should a retry do first?','Read the current state|Send confirmation|Create another record',0,'A timeout can follow a successful write. Check the stable request ID and actual state to avoid duplicates.',`
api|Validate the submission|A team member requests a change to a delivery window. The API checks permissions and the permitted time range before accepting it.|PATCH window → 14:00
db|Stage the change|Store the request and an audit entry in one transaction. A unique request ID protects against duplicate submissions. An optional spreadsheet view shows pending changes.|change-8 · pending
logic|Find pending rows|A recurring Logic Apps workflow claims pending rows in a batch. A time-limited claim prevents overlapping runs from doing the same work.|timer · every 15 min
fn|Adapt the data|A Function converts the time to the destination format. It uses managed identity to read an external API credential from Key Vault and sends the update.|change-8 · write sent
api|Verify the official record|The destination API exposes the saved window. The workflow reads it back, compares it with the request and records a verified result in PostgreSQL.|expected 14:00 = saved 14:00
notify|Send the outcome|A mail connector sends confirmation only after verification. A separate failure branch alerts operators. Track notification status so a mail retry never repeats the write.|change-8 · notified
`)
lab('Private networking','Read a private file from an app using a hostname and a managed identity.','Missing DNS link',2,'The hostname resolves publicly while public storage access is disabled. Link the private DNS zone to the calling network and verify the answer from the app.','What gives the storage service a private IP in your subnet?','Managed identity|Private endpoint|Resource group',1,'A private endpoint provides the address. DNS locates it and the data role permits the operation.',`
app|Start from the host|A web API on App Service needs a private image. It uses the normal storage hostname so HTTPS can validate the certificate.|GET /images/cover.png
id|Obtain a token|The app requests a storage token using its managed identity. An administrator has granted it Storage Blob Data Reader on the container.|audience · Azure Storage
dns|Resolve the name|The integrated app uses DNS linked to its virtual network. The blob hostname resolves through a private zone to an address inside the network.|blob host → 10.0.2.4
vnet|Route outbound traffic|App Service VNet integration lets the outbound connection enter a dedicated integration subnet. This setting alone does not make the website private.|10.0.1.0/24 → 10.0.2.4
pe|Reach the private interface|The private endpoint in a separate subnet connects this address to the blob service over Private Link. Public network access is disabled separately.|10.0.2.4 · TCP 443
blob|Authorize the read|Storage checks the token and data role. The private route provides reachability while the role grants read access. The file returns along the connection.|200 OK · image/png
`)
lab('Release pipeline','Promote a tested workflow from development to production.','Trust mismatch',2,'The token subject names a different environment. Align the approved environment and federated credential subject before retrying sign-in.','How should a runner access Azure without storing a client secret?','Embed a password|Use a public endpoint|Federate with OIDC',2,'Entra checks the trusted GitHub identity before issuing temporary access. Azure roles still limit deployment scope.',`
bicep|Describe the environment|Put workflow code and Bicep in version control. Declare a workflow host and storage. Reference the existing shared subnet and logging workspace.|main.bicep + dev parameters
ci|Build once|A GitHub Actions workflow runs tests, validates templates and packages the workflow. Keep this exact artifact for the release.|tests passed · build 18
oidc|Sign in for development|The runner obtains a GitHub identity token. Microsoft Entra ID checks the issuer, audience and subject before issuing Azure access for the development deployment.|environment = development
rg|Apply development settings|Review the planned changes. Deploy into a development resource group and publish the workflow package. Use isolated test data and verify the trigger state.|dev · smoke test passed
ci|Approve production|In this example an environment reviewer approves release. A separately scoped production identity applies production parameters and publishes the same tested artifact.|production · build 18
monitor|Verify a real run|Check the workflow state and run a safe test. Inspect correlated traces and run history. If errors rise, pause triggers and restore the previous compatible package.|workflow enabled · run passed
`)
lab('Event-driven upload','Create thumbnails when new photos arrive in storage.','Output loop',2,'The subscription also matches thumbnails. Restrict it to the originals path and ignore generated files in the handler before resuming.','How can you prevent thumbnails from triggering more thumbnails?','Filter events by source path|Scale up compute|Increase retries',0,'An input-only filter stops output writes from entering the same processing path.',`
ui|Choose a photo|A user submits a photo to an authenticated upload API. The API checks size and file type and writes it to a private container.|POST /photos
blob|Store the original|Blob Storage saves the original and emits a creation event. The event describes the object, so subscribers can fetch bytes only when needed.|originals/sky.jpg
event|Route the event|An Event Grid subscription selects blob creation under originals. A second subscriber could independently index the photo.|BlobCreated · originals/
fn|Resize once per version|A function checks the object version and uses managed identity to fetch the image. A deterministic output key makes a duplicate delivery safe.|resize → 320 px
blob|Write to a separate path|The function writes a small preview under thumbnails. The event filter excludes this location. The original stays intact.|thumbnails/sky-v1.jpg
monitor|Check processing time|Compare upload time to preview creation. Inspect failures by event ID and monitor undelivered events to find missing previews.|preview ready · 320 px
`)
