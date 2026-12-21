# Azure Playground

[Start on the roadmap](https://domenicolabaki.github.io/azure-playground/)

Learn how a browser request reaches the cloud, follow it through Azure services, and build a working diagram for a fictional business problem.

- [Web basics](https://domenicolabaki.github.io/azure-playground/#basics) introduces HTTP with an order lookup and an editable shop.
- [Meet Azure](https://domenicolabaki.github.io/azure-playground/#azure) covers resource organization, hosting, availability and cost.
- [Resources](https://domenicolabaki.github.io/azure-playground/#library) explains 25 concepts and links to Microsoft Learn.
- [Flow lab](https://domenicolabaki.github.io/azure-playground/#lab) follows six flows and shows what happens when a step fails.
- [Builder](https://domenicolabaki.github.io/azure-playground/#builder) lets you assemble a booking lookup, print queue, reminder workflow or photo processing pipeline.
- [Challenges](https://domenicolabaki.github.io/azure-playground/#challenges) tests one decision from each Azure flow.

## Building a diagram

Drag a resource into an empty space or select it to place it automatically. Drag between two resources or select the sender and then the receiver. Select a connection below the diagram to remove it. Run the design to see the first missing or incorrect step. Undo reverses the latest edit.

The builder checks directed connections against the requirements of each scenario. It supports a limited set of designs and does not provision Azure services. Progress is stored in the current browser. Diagrams and practice orders reset on reload.

## Development

Open index.html or serve the repository root with a static server. GitHub Pages serves main. No build step is required.

- learn.js contains the roadmap and interactive Azure lessons.
- builder.js contains the scenarios, diagram controls and validation rules.
- basics.js contains the HTTP lessons and order simulation.
- course.js contains the resource entries, flows, faults and questions.
- art.js draws the illustrations and icons.
- app.js controls navigation and flow playback.
- style.css defines desktop and mobile layouts.

See MDN’s [HTTP methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods) and [status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) for further reading.
