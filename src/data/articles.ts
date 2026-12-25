export type Block = { h?: string; p?: string[]; list?: string[]; code?: string };
export type Article = { slug: string; title: string; date: string; excerpt: string; tags: string[]; glyph: string; featured?: boolean; service: string; project: string; body: Block[] };
const date = "2026-12-24";

export const articles: Article[] = [
  { slug: "signalr-or-rabbitmq", title: "SignalR or RabbitMQ? Usually Both", date, glyph: "101010101", featured: true, service: "real-time-access-control", project: "unifiaccess", tags: ["Real-Time", ".NET", "Architecture"],
    excerpt: "They both move messages, but they solve different problems. Here is how I decide what goes where.",
    body: [
      { p: ["SignalR and RabbitMQ often come up in the same conversation, as if you had to pick one. I use both in the same system, because they answer different questions.", "SignalR answers: who is connected right now, and what should they see? RabbitMQ answers: what work must happen, even if nobody is ready for it yet?"] },
      { h: "SignalR Is for Now", p: ["SignalR keeps a connection open and pushes messages to it. That suits a dashboard, where the newest state is the only one that matters. If a browser misses an update, it can load the current state when it reconnects."], code: "public class GateHub : Hub\n{\n    public Task JoinFacility(string facilityId) =>\n        Groups.AddToGroupAsync(Context.ConnectionId, facilityId);\n}\n\n// Only the people watching this facility get the update\nawait hub.Clients.Group(facilityId)\n    .SendAsync(\"GateChanged\", gateId, state);" },
      { h: "RabbitMQ Is for Certain", p: ["A queue holds on to a message until something has handled it. That suits a transaction, which must be recorded even if the service restarted a second ago.", "For that to be true, the queue has to be durable, the messages persistent, and the acknowledgement sent only after the work is finished."], code: "await channel.BasicConsumeAsync(queue, autoAck: false, consumer);\n\n// After the work has been saved, not before\nawait channel.BasicAckAsync(args.DeliveryTag, multiple: false);" },
      { h: "Handle the Same Message Twice", p: ["If a consumer finishes its work and stops before acknowledging, the message comes back. So a handler must be safe to run twice. The simplest protection is a unique event ID with a unique index in the database."] },
      { h: "How They Fit Together", list: ["The device event goes into the queue", "A consumer saves it to the database", "After the save, SignalR tells the dashboard"] },
      { p: ["The order matters. If you notify first and save second, the screen can show something that never happened."] },
      { h: "A Quick Test", p: ["Ask what happens if the message is lost. If the answer is that the next one will fix it, use SignalR. If the answer is that someone has to explain it to a customer, put it in a queue."] },
    ] },
  { slug: "rtl-is-not-a-css-fix", title: "Right to Left Is Not a CSS Fix", date, glyph: "001011001", featured: true, service: "ecommerce-payments", project: "nuvar-coffee", tags: ["Arabic", "CSS", "UX"],
    excerpt: "Setting dir=\"rtl\" gets you most of the way. The rest is what Arabic readers notice first.",
    body: [
      { p: ["Setting the direction on a page flips the text and most of the layout. It looks finished in a screenshot. Then someone who reads Arabic uses it, and the small things start to show."] },
      { h: "Use Logical Properties", p: ["If a style says left, it will be wrong in one of the two languages. Logical properties describe the start and end of the line instead, so the same rule works for both."], code: "/* Wrong in Arabic */\n.card { margin-left: 16px; text-align: left; }\n\n/* Right in both */\n.card { margin-inline-start: 16px; text-align: start; }" },
      { h: "Know What Not to Mirror", list: ["Mirror arrows, back buttons, progress bars and sliders", "Leave logos, media controls and clocks alone", "Leave phone numbers and code left to right"] },
      { h: "Isolate Mixed Text", p: ["A plate number, order ID or English name inside an Arabic sentence can pull the punctuation to the wrong side. Wrap it in a bdi element and the browser keeps it separate."], code: "<p>رقم الطلب: <bdi>#UB-2041</bdi></p>" },
      { h: "Mirror the Motion Too", p: ["If a panel slides in from the right in English, it should come from the left in Arabic. On my bilingual landing pages, that includes sliding panels and the direction of hover movement. It's a detail nobody asks for, and people feel it when it's missing."] },
      { h: "Don't Forget the PDF", p: ["Invoices and reports are part of the interface. Test them in Arabic with real data, long names and mixed numbers, because that is where exports usually break."] },
    ] },
  { slug: "clean-architecture-without-the-ceremony", title: "Clean Architecture Without the Ceremony", date, glyph: "111000111", featured: true, service: "backend-api-development", project: "laysenvalley", tags: [".NET", "Architecture", "Decision Making"],
    excerpt: "The point is which way the dependencies go, not how many projects are in the solution.",
    body: [
      { p: ["It's easy to copy the folder structure of Clean Architecture and miss the idea. You end up with more files, and the same problems as before."] },
      { h: "One Rule Matters Most", p: ["Dependencies point inward. The business rules don't know about the database, the web framework or the SMS provider. Everything else in the pattern exists to protect that rule."], list: ["Core holds entities, rules and interfaces", "Service holds the use cases", "Data implements the interfaces with EF Core", "Presentation deals with HTTP and screens"] },
      { h: "Interfaces Belong to the Inside", p: ["The interface lives with the code that needs it, not with the code that implements it. That is what turns the dependency around."], code: "// Core: says what it needs\npublic interface IMovementReader\n{\n    Task<Page<Movement>> SearchAsync(MovementFilter filter);\n}\n\n// Data: decides how\npublic class SqlMovementReader(ParkingDb db) : IMovementReader\n{\n    // EF Core query here\n}" },
      { h: "Where It Pays Off", p: ["On LaysenValley, the parking database belonged to another system, and I couldn't change it. Keeping it behind an interface meant its naming and structure stayed in the data layer instead of spreading through the whole application."] },
      { h: "When I'd Skip It", p: ["A small tool with a few screens and one database doesn't need four layers. Start with clear folders. Split them into projects when the rules become worth protecting."] },
    ] },
  { slug: "customize-erpnext-safely", title: "Customize ERPNext Without Breaking Upgrades", date, glyph: "110101011", featured: true, service: "erpnext-customization", project: "permission-delegation", tags: ["ERPNext", "Frappe", "Process"],
    excerpt: "The fastest way to change ERPNext is to edit its source. It's also the change you'll regret at the next upgrade.",
    body: [
      { p: ["ERPNext is open source, so when a form doesn't fit, it's tempting to open the file and change it. It works immediately. Then the next update overwrites it, or conflicts with it."] },
      { h: "Work From the Outside In", p: ["Try the options in this order, and stop at the first one that works."], list: ["Settings and roles", "Custom fields and property setters", "Workflows and reports", "Client and server scripts", "A custom Frappe app"] },
      { h: "Put Real Logic in an App", p: ["Once the logic matters, it belongs in your own app, under version control. Hooks let you react to ERPNext's documents without touching its code."], code: "# hooks.py in your own app\ndoc_events = {\n    \"Sales Invoice\": {\n        \"validate\": \"my_app.sales.check_credit_limit\",\n    }\n}\n\nfixtures = [\"Custom Field\", \"Property Setter\"]" },
      { h: "Export What You Click", p: ["Custom fields created on a live site exist only on that site. Fixtures export them to files, so the test site and the live one can match."] },
      { h: "Talk to the People Using It", p: ["At Techno Builders I trained 50+ end users. Training is a good place to hear what people really need. Sometimes the answer is a clearer label or a better report, not a new module."] },
    ] },
  { slug: "verify-payments-on-the-server", title: "Never Trust the Payment Redirect", date, glyph: "010101010", service: "ecommerce-payments", project: "ubox-ksa", tags: ["Payments", "Security", ".NET"],
    excerpt: "A customer landing on your success page doesn't prove that they paid.",
    body: [
      { p: ["After a payment, the gateway sends the customer back to your site. It's natural to mark the order as paid at that point. But that redirect passes through the customer's browser, so it can be repeated, edited or never arrive."] },
      { h: "Ask the Gateway", p: ["When the customer returns, use the payment ID to ask the gateway for the status, from your server. Compare the amount, the currency and the order as well, not only the word paid."], code: "var charge = await gateway.GetChargeAsync(chargeId);\n\nvar paid = charge.Status == \"CAPTURED\"\n        && charge.Amount == order.Total\n        && charge.Currency == order.Currency\n        && charge.Reference == order.Id;" },
      { h: "Handle the Customer Who Never Returns", p: ["People close the tab. The gateway's webhook tells your server about the payment anyway. Verify its signature, then run the same check as above."] },
      { h: "Expect Both, Twice", p: ["The redirect and the webhook can arrive together, and webhooks are often sent more than once. Make the change from pending to paid happen only once, and send the invoice and SMS from that single step."] },
      { h: "The Short Version", list: ["The browser is a hint, not proof", "Check the amount as well as the status", "Handle repeated notifications safely"] },
    ] },
  { slug: "ef-core-with-real-data", title: "EF Core Is Fast Until You Have Real Data", date, glyph: "111010000", service: "backend-api-development", project: "unifiaccess", tags: ["EF Core", "SQL Server", "Performance"],
    excerpt: "Four habits that keep queries quick when the table stops being small.",
    body: [
      { p: ["With fifty rows, every query is fast. That's why these problems show up after launch. None of the fixes are complicated, and they are easier to do from the start."] },
      { h: "Select Only What You Show", p: ["Loading whole entities to fill a table with five columns wastes work on both sides. Project into the shape you need. Queries that project into a DTO aren't tracked either."], code: "var rows = await db.Movements\n    .Where(m => m.FacilityId == facilityId)\n    .OrderByDescending(m => m.EnteredAt)\n    .Select(m => new MovementRow(m.Plate, m.EnteredAt, m.LeftAt))\n    .Take(50)\n    .ToListAsync();" },
      { h: "Page in the Database", p: ["Filtering, sorting and paging belong in SQL Server. If ToListAsync comes before Where, the whole table travels to your application first."] },
      { h: "Watch for the Loop", p: ["A query inside a loop turns one page into a hundred round trips. Turn on SQL logging in development and read it. The repeated line is easy to spot."] },
      { h: "Index for the Question", p: ["An index should match how people search. If every report filters by facility and date, index those columns together, in that order."] },
    ] },
];
export const minutes = (a: Article) => Math.max(1, Math.round(a.body.flatMap((b) => [b.h, ...(b.p ?? []), ...(b.list ?? []), b.code]).join(" ").split(/\s+/).length / 200));
export const long = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
export const brief = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
