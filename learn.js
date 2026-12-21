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
function budget(h){
 const cost=h*30*.1
 $('#estimate').innerHTML='<b>'+h+' hours × 30 days × $0.10 = $'+cost.toFixed(2)+'</b><small>Example compute rate · $45 alert '+(cost>=45?'triggered. The app keeps running.':'not reached.')+'</small>'
}
