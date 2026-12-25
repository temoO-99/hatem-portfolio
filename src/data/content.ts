// All facts come from the CV, hatem-portfolio-jade.vercel.app, github.com/temoO-99 and its READMEs.
export const site = "https://hatem-portfolio-jade.vercel.app";
export const contact = {
  email: "hatemmohamed9009@gmail.com",
  whatsapp: "https://api.whatsapp.com/send?phone=201282122931",
  linkedin: "https://www.linkedin.com/in/hatem-mohamed-4b5785175/",
  github: "https://github.com/temoO-99",
  x: "https://x.com/z__hatem",
  instagram: "https://www.instagram.com/z___hatem",
  facebook: "https://www.facebook.com/hatem.mohamed.52643821/",
  cv: "/Hatem_Mohamed_FullStack_Software_Engineer_CV.pdf",
};
export const availability = "Based in Cairo, open to relocation and remote work";

export const nav = [
  ["home", "/"], ["about", "/about"], ["work", "/portfolio"],
  ["services", "/services"], ["writing", "/articles"], ["reach out", "/contact"],
] as const;

// ---------- Home ----------
export const problems = [
  ["Gates can't wait for a slow system", "Parking and access hardware needs an answer now. A delay of a few seconds is a queue of cars."],
  ["Every integration speaks its own language", "Mobile apps, payment gateways, plate recognition, NFC, QR and RFID, each with its own format and failures."],
  ["Reports take too long to produce", "Operators need today's numbers, in Arabic and in English, not a waiting screen."],
  ["Manual work eats the day", "Data gets typed twice, approvals live in chat, and the ERP doesn't match how the company works."],
];
export const homeFacts = [
  ["50K+ daily", "Transactions handled by UnifiAccess, across 10+ facilities"],
  ["60% faster", "Report generation, after building RDLC and Telerik reports"],
  ["15+ modules", "ERPNext customizations across 5+ client deployments"],
];

// ---------- About ----------
export const aboutFacts = [
  ["3+ years", "Building business web applications with C#, ASP.NET Core and SQL Server"],
  ["50K+ daily", "Transactions handled by UnifiAccess"],
  ["40% less", "Manual processing time after custom ERPNext workflows and reports"],
  ["50+ users", "Trained on the ERP systems I customized"],
];
export const story = [
  "I studied computer and systems engineering at Al-Azhar University in Cairo. While I was there I taught myself front-end work, took the ITI web development scholarship in 2020, and built 10+ single-page templates from scratch.",
  "My first full-time role was at Techno Builders, customizing ERPNext. I worked on finance, inventory, sales and HR modules for 5+ client deployments, wrote workflows and reports that cut manual processing time by 40%, and trained 50+ people to use them.",
  "Since June 2025 I've been at Qudra Tech, where I build and maintain UnifiAccess, a multi-tenant parking and vehicle access control system. It serves 10+ facilities and handles over 50K transactions a day. I work across all of it: APIs, data layer, real-time device messaging, the bilingual dashboard and the reports.",
  "Alongside that I've built an e-commerce platform for a Saudi company, a parking reporting system, and a set of bilingual concept sites. Lately I'm connecting AI assistants to the same kind of business data, starting with ERPNext.",
];
export const ticker = ["C#", ".NET 8", "ASP.NET Core", "EF Core", "SQL Server", "SignalR", "RabbitMQ", "Hangfire", "Telerik UI", "Angular", "Vue.js", "TypeScript", "Next.js", "ERPNext", "Frappe", "Python", "Swagger", "Git"];
export const recognition = [
  { title: "Web Development Scholarship", source: "ITI, 2020", text: "Selected for the Information Technology Institute's web development scholarship while still at university.", glyph: "010010010", color: "orange" },
  { title: "B.Eng. Computer and Systems", source: "Al-Azhar University, 2017 to 2022", text: "Bachelor of Engineering in Computer and Systems Engineering, Cairo.", glyph: "101010101", color: "orange" },
  { title: "Frontend Development", source: "Udemy, 2019", text: "Where it started: HTML, CSS, JavaScript and a lot of templates.", glyph: "111101111", color: "orange" },
];
export const values = [
  { title: "Structure before features", text: "Clear layers and the repository pattern mean the next feature has an obvious place to go.", glyph: "010111010", color: "blue" },
  { title: "Real time means reliable", text: "A message a device never received is worse than a slow one. Queues and background jobs carry the load.", glyph: "101010101" },
  { title: "Both languages, properly", text: "Arabic is not a translated afterthought. Layouts, reports and exports work right to left too.", glyph: "111101111" },
  { title: "Stay after launch", text: "Training, support and troubleshooting are part of the work. Software only counts if people use it.", glyph: "100010001" },
];
export const notDo = [
  "Skip the database design to get to the screens faster",
  "Ship an API without authentication and documentation",
  "Treat right-to-left as a CSS fix at the end",
  "Hand over a system nobody has been trained to use",
];
export type Commit = { glyph: string; year: string; title: string; head?: boolean; text: string; added: string[]; changed: string[]; removed?: string[] };
export const career: Commit[] = [
  { year: "2025", title: "Full-Stack Software Developer @ Qudra Tech", glyph: "111111111", head: true,
    text: "I build and maintain UnifiAccess, a multi-tenant parking and vehicle access control system serving 10+ facilities with over 50K transactions a day.",
    added: ["20+ REST endpoints for mobile apps, payments and integrations", "Real-time device messaging, 1K+ events/minute (SignalR, RabbitMQ)", "Bilingual MVC dashboard for 100+ concurrent admins (Telerik UI)", "JWT authentication and Swagger documentation"],
    changed: ["Data layer for 100K+ records → EF Core + repository pattern", "Report generation time (60% faster)"] },
  { year: "2023", title: "ERPNext Developer @ Techno Builders", glyph: "111010111",
    text: "I customized ERPNext for clients across finance, inventory, sales and HR, then trained and supported the people using it.",
    added: ["15+ customized ERPNext modules", "3+ third-party integrations", "Training for 50+ end users", "Ongoing support, 30+ issues resolved a month"],
    changed: ["Custom workflows and reports"], removed: ["40% of manual processing time"] },
  { year: "2022", title: "Online clothing store in Vue.js", glyph: "101010101",
    text: "A complete store front end, built in the year I graduated.",
    added: ["Product catalog and shopping cart", "Multi-step checkout", "Order management"], changed: ["Vuex for shared state"] },
  { year: "2017", title: "B.Eng. Computer and Systems Engineering @ Al-Azhar University", glyph: "010111010",
    text: "Five years of engineering in Cairo, with web development on the side.",
    added: ["ITI web development scholarship (2020)", "Frontend development course (2019)", "10+ responsive single-page templates"], changed: ["HTML and CSS → JavaScript, Bootstrap, jQuery"] },
];

// ---------- Services ----------
export type Service = {
  slug: string; title: string; short: string; glyph: string; color: "blue" | "orange" | "ink"; tagline: string; text: string; story: "request" | "gate" | "cart" | "blocks"; bg: "cascade" | "build" | "runner" | "network";
  intro: string; problems: [string, string][]; note: string; outcomes: string[]; deliverables: [string, string][]; fit: string[]; notFit: string[]; proof: [string, string, string]; cta: string;
};
export const services: Service[] = [
  { slug: "backend-api-development", short: "back-end & apis", title: "Back-End & API Development", glyph: "101000101", color: "blue", story: "request", bg: "cascade",
    tagline: "APIs other teams can build on", text: "I build REST APIs with ASP.NET Core, EF Core and SQL Server, secured with JWT and documented with Swagger.",
    intro: "Most back-end trouble doesn't start as a bug. It starts as a shortcut in the data model that every later feature has to work around.",
    problems: [["The mobile team keeps asking what an endpoint returns", "There is no documentation, or it stopped matching the code a while ago"], ["Adding one field means touching six files", "Business rules, queries and responses are all mixed in the controllers"], ["It was fast until we had real data", "Queries were never checked against a table with a hundred thousand rows"], ["Nobody is sure who can call what", "Authentication was added per endpoint, by hand, by different people"]],
    note: "If that sounds familiar, the fix is usually structure rather than more servers.",
    outcomes: ["Endpoints with a consistent shape and predictable errors", "Swagger documentation generated from the code", "A data layer with migrations you can run and roll back", "JWT authentication and role-based authorization in one place", "Clear layers, so new features have an obvious home"],
    deliverables: [["API Design", "Resources, routes, errors and versioning agreed before the code is written."], ["Data Layer", "EF Core models, migrations and repositories on SQL Server."], ["Secure Endpoints", "JWT authentication, roles and input validation, with Swagger docs."], ["Integrations", "Payment gateways, SMS providers and other third-party services."]],
    fit: ["Teams building a mobile app that needs a solid API behind it", "Companies with an existing SQL Server database to build on", "Products that need payment, SMS or hardware integrations", "Teams already working with .NET"],
    notFit: ["Projects that need native mobile development", "Systems that must stay on a non-.NET back end", "Work where the data model is not open to discussion"],
    proof: ["20+ endpoints", "Built for UnifiAccess, serving mobile apps, Geidea and SurePay payments, and third-party integrations.", "unifiaccess"], cta: "Talk About Your API" },
  { slug: "real-time-access-control", short: "real-time systems", title: "Real-Time & Access Control", glyph: "000111000", color: "orange", story: "gate", bg: "build",
    tagline: "Devices and servers that stay in step", text: "I connect devices, servers and dashboards with SignalR, RabbitMQ and Hangfire, on multi-tenant platforms.",
    intro: "Hardware doesn't wait politely. When a car is at the gate, the system has to answer, record what happened and tell the dashboard, all at once.",
    problems: [["The dashboard says open, the gate says closed", "Screens poll the server instead of being told when something changes"], ["Events vanish when the network drops", "Devices send once, and nothing is queued for later"], ["One busy site slows down all the others", "Tenants share everything, with no separation of data or load"], ["Every reader needs its own code path", "Plate cameras, NFC, QR and RFID were each bolted on separately"]],
    note: "These are design problems first. The hardware is usually fine.",
    outcomes: ["Live dashboards that update without a refresh", "Device messages that are queued instead of lost", "Slow work moved to background jobs", "One access model for plates, NFC, QR and RFID", "Tenants kept apart, with their own facilities, rates and users"],
    deliverables: [["Device Messaging", "Device-to-server communication over SignalR and RabbitMQ."], ["Background Jobs", "Scheduled and retried work with Hangfire."], ["Admin Dashboard", "A bilingual dashboard for monitoring, rates, users and roles."], ["Operational Reports", "RDLC and Telerik reports for the people running the site."]],
    fit: ["Parking and facility operators", "Companies connecting hardware to a web platform", "Multi-tenant products with sites in different places", "Teams that need Arabic and English from day one"],
    notFit: ["Firmware or embedded development", "Hardware supply and on-site installation", "Simple sites that don't need live data"],
    proof: ["1K+ events/minute", "Processed by the real-time messaging I implemented for UnifiAccess with SignalR and RabbitMQ.", "unifiaccess"], cta: "Describe Your Setup" },
  { slug: "ecommerce-payments", short: "e-commerce", title: "E-Commerce & Payments", glyph: "000010000", color: "ink", story: "cart", bg: "runner",
    tagline: "From catalog to compliant invoice", text: "I build stores from catalog to checkout, with local payment gateways, SMS verification and e-invoicing.",
    intro: "A store is easy to start and hard to finish. The difficult part is everything after the customer presses pay.",
    problems: [["Customers leave at the payment step", "Their preferred method, such as Apple Pay or Tabby, isn't there"], ["Orders are marked paid when they aren't", "The gateway's response is trusted without being verified"], ["Invoices don't meet the rules", "ZATCA requirements were left until after launch"], ["The Arabic store feels broken", "The layout was mirrored, but the details were not"]],
    note: "Payments, invoices and languages are cheaper to design in than to add later.",
    outcomes: ["A catalog, cart and checkout that work on a phone", "Payment methods customers already use", "Sign-in by one-time code over SMS", "Invoices with QR codes, ready for ZATCA", "Full right-to-left support across the store"],
    deliverables: [["Storefront", "Product catalog, cart and checkout, in Arabic and English."], ["Payment Integration", "Tap, Geidea or SurePay, including Apple Pay and Tabby through Tap."], ["E-Invoicing", "Generated PDF invoices with QR codes."], ["SMS Verification", "One-time passwords through providers such as Msegat."]],
    fit: ["Companies selling in Saudi Arabia", "Businesses that need local payment methods", "Stores that must work in Arabic and English", "Teams that want to own their platform"],
    notFit: ["Theme changes on a hosted store builder", "Marketplaces needing a large team from the start", "Stores without a product catalog ready"],
    proof: ["UBOX KSA", "A full e-commerce platform for a Saudi company, with Tap payments, OTP sign-in and ZATCA-compliant invoices.", "ubox-ksa"], cta: "Plan Your Store" },
  { slug: "erpnext-customization", short: "erpnext", title: "ERPNext & Frappe Customization", glyph: "100010001", color: "ink", story: "blocks", bg: "network",
    tagline: "An ERP that fits how you work", text: "I customize ERPNext modules, workflows and reports for finance, inventory, sales and HR, and train the people using them.",
    intro: "ERPNext does a lot out of the box. The trouble starts where your company does things differently, and people go back to spreadsheets.",
    problems: [["We have an ERP, but we still use Excel", "The standard screens don't match the way the team works"], ["Approvals happen in chat", "No workflow was ever set up for them"], ["The report we need doesn't exist", "The data is there, but no one has built the view"], ["Only two people know how to use it", "The system went live without proper training"]],
    note: "Most of this can be solved inside ERPNext, without replacing it.",
    outcomes: ["Modules that follow your process", "Approvals with a clear path and history", "Reports people can open themselves", "Other systems connected to the ERP", "A team that knows how to use it"],
    deliverables: [["Custom Modules", "Fields, forms and Frappe apps for finance, inventory, sales and HR."], ["Workflows & Reports", "Approval flows and reports built around your real process."], ["Integrations", "Connections to the other applications you rely on."], ["Training & Support", "Sessions for end users, then help when questions come up."]],
    fit: ["Companies already running ERPNext", "Teams moving off spreadsheets", "Managers who need better reports", "Businesses with a process the standard modules don't cover"],
    notFit: ["Other ERP products", "Accounting or legal advice", "Projects with no one available to explain the process"],
    proof: ["40% less manual work", "The result of custom workflows and reports I built for clients at Techno Builders.", ""], cta: "Tell Me About Your ERP" },
];
export const whyMe = [
  { title: "Full-Stack Range", text: "Database, API, background jobs, dashboard and reports. One person who understands how they connect.", glyph: "010111010", color: "blue" },
  { title: "Real Scale", text: "UnifiAccess serves 10+ facilities and handles over 50K transactions a day.", glyph: "111101111" },
  { title: "Arabic and English", text: "Native Arabic, professional English, and software that works properly in both directions.", glyph: "101010101" },
  { title: "Support Included", text: "I've trained 50+ end users and resolved 30+ technical issues a month.", glyph: "100010001" },
];
export const engagement = [
  { title: "Full-Time Role", text: "I join your team as a full-stack .NET engineer and work across the whole feature, from the data model to the interface.", tag: "Relocation or remote", glyph: "101000101", color: "blue" },
  { title: "Project Build", text: "A defined system built from start to finish: requirements, database, API, interface, deployment and handover.", tag: "Fixed scope", glyph: "000111000", color: "orange" },
  { title: "Customization & Support", text: "Changes to something you already run, such as ERPNext modules, new reports or an extra integration.", tag: "As needed", glyph: "000010000" },
];
