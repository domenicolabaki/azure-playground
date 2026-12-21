# Azure Playground

[Start on the roadmap](https://domenicolabaki.github.io/azure-playground/)

Learn how a browser request reaches the cloud, follow it through Azure services, and build a working diagram for a fictional business problem.

- [Web basics](https://domenicolabaki.github.io/azure-playground/#basics) introduces HTTP with an order lookup and an editable shop.
- [Meet Azure](https://domenicolabaki.github.io/azure-playground/#azure) covers resource organization, hosting, availability and cost.
- [Resources](https://domenicolabaki.github.io/azure-playground/#library) explains 25 concepts and links to Microsoft Learn.
- [Flow lab](https://domenicolabaki.github.io/azure-playground/#lab) follows six flows and shows what happens when a step fails.
- [Beginner builds](https://domenicolabaki.github.io/azure-playground/#builder/1) cover a café menu, private booking lookup, quote request and morning reminders.
- [Intermediate builds](https://domenicolabaki.github.io/azure-playground/#builder/5) cover a print rush, photo delivery, shipment corrections and a flash sale.
- [Advanced builds](https://domenicolabaki.github.io/azure-playground/#builder/9) cover confidential files, safe releases, ticket reservations and storm claims.

The illustrated roadmap has 51 stops across ten sections. The 25 resource lessons combine a worked example, an ordering puzzle, a matching round and a typed blank. Move tiles by dragging or by selecting a tile and a numbered space. Select any stop to play, open Sections to jump ahead, or use Continue to resume. Each completed section earns a badge.

Web, Azure and resource lessons earn 10 XP each. Flows earn 20 XP for completing the practice activities after the diagram. Beginner, intermediate and advanced builds earn 30, 40 and 50 XP respectively. Each stop awards points once, for a total of 930 XP. Progress is saved per browser.

The six design questions appear after their related builds. Solving the architecture completes the scenario, and the follow-up questions are optional.

## Building a diagram

Drag a resource into an empty space or select it to place it automatically. Drag between two resources or select the sender and then the receiver. Select a connection below the diagram to remove it. Run the design to see the first missing or incorrect step. Undo reverses the latest edit.

The builder matches directed connections against alternative designs for each scenario. It evaluates the diagram, assuming each service is configured for its assigned role. It supports a limited set of designs and does not provision Azure services. Progress is stored in the current browser. Diagrams and practice orders reset on reload.

## Development

Open index.html or serve the repository root with a static server. GitHub Pages serves main. No build step is required.

- path.js controls the roadmap, badges and scoring.
- activities.js contains the interactive lessons, ordering and matching exercises, feedback and scoring handoff.
- learn.js contains the interactive Azure lessons.
- missions.js defines business briefs, alternative paths and resource roles.
- builder.js contains the diagram controls, simulation and feedback.
- basics.js contains the HTTP lessons and order simulation.
- course.js contains the resource entries, flows, faults and questions.
- art.js draws the illustrations and icons.
- app.js controls navigation and flow playback.
- style.css defines desktop and mobile layouts.

See MDN’s [HTTP methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods) and [status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) for further reading.
