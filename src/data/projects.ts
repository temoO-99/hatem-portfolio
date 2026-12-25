export type Section = { h: string; p?: string[]; list?: string[]; image?: [string, string]; pair?: [string, string][]; pages?: boolean };
export type Project = {
  slug: string; title: string; year: string; category: string; role: string; subtitle: string; text: string;
  features: string[]; tags: string[]; glyph: string; featured?: boolean; badge?: string;
  image?: string; art?: "access" | "commerce" | "reports"; demo?: string; code?: string; page?: boolean; body: Section[];
};
const gh = (r: string) => `https://github.com/temoO-99/${r}`;

// Each landing page: slug, name, kind of business, city, languages, glyph, tagline, look, layout, motion.
type Page = [string, string, string, string, string, string, string, string, string, string];
const pages: Page[] = [
  ["burjara-burgers", "Burjara", "Burger restaurant", "Jeddah", "Arabic and English", "111010101", "A heritage window in deep green and gold", "Deep green and gold, built around the shape of a traditional carved window.", "Long editorial columns with a side label that stays in view", "Cards that tilt and glow under the pointer"],
  ["frondelle-cafe", "Frondelle", "Café", "Al Khobar", "Arabic and English", "010111000", "Palm leaves on warm paper", "Warm paper tones with palm leaves drawn in SVG.", "A split hero, with oversized type on one side and artwork on the other", "A headline that arrives word by word as you scroll"],
  ["copperline-barbers", "Copperline Barbers", "Barbershop", "Ras Al Khaimah", "English and Arabic", "110110010", "A barber pole in rose gold", "Dark, with rose-gold metal and a layered barber pole.", "A bento grid with tiles of different sizes", "Layers of the pole that move at different speeds"],
  ["chromeway-tyres", "Chromeway", "Tyre center", "Abu Dhabi", "English and Arabic", "111101111", "Chrome, and one very large wheel", "Retro-future chrome around a wheel that fills the hero.", "A full-screen hero with a centred name", "A running ticker and buttons that lean toward the pointer"],
  ["rizosombra", "Rizosombra", "Hair salon", "Barcelona", "Spanish and English", "010101111", "A sun hat covered in vines", "Soft botanical colors and a sun hat growing vines.", "Cards that stack on top of each other as you scroll", "Sections that open through a moving mask"],
  ["jamr-alwadi-grill", "Jamr Al-Wadi", "Barbecue restaurant", "Riyadh", "Arabic and English", "000010111", "Smoke lines over charcoal", "Close to empty: thin smoke lines rising over charcoal.", "A full-screen hero with a centred name", "A running ticker and buttons that lean toward the pointer"],
  ["luminasa-restaurant", "Luminasa", "Filipino restaurant", "Salalah", "English and Arabic", "101111101", "A shell window that opens onto the page", "A dark room lit by a window made of capiz shell.", "Cards that stack on top of each other as you scroll", "The window opens, and the page is behind it"],
  ["torqline-tyres", "Torqline", "Auto repair shop", "Abu Dhabi", "English and Arabic", "010101010", "A lit wheel in a dark showroom", "A dark showroom with one lit wheel behind the name.", "A full-screen hero with a centred name", "A running ticker and buttons that lean toward the pointer"],
  ["vaela-hair-studio", "Vaela Hair Studio", "Hair salon", "Dallas", "English", "110101011", "A magazine cover drawn in hair", "A magazine cover with strands of hair drawn in SVG.", "A bento grid with tiles of different sizes", "Strands that drift apart as you scroll"],
  ["nuvar-coffee", "Nuvar Coffee", "Coffee shop", "Dammam", "Arabic and English", "101010101", "Terracotta and cobalt, tile by tile", "Terracotta and cobalt tiles, all built in SVG.", "Long editorial columns with a side label that stays in view", "Cards that tilt and glow under the pointer"],
  ["notaluna-cafe", "Notaluna", "Café", "Dammam", "Arabic and English", "100110111", "Opening hours on a piano roll", "Pop art colors, with the opening hours drawn as a piano roll.", "A split hero, with oversized type on one side and artwork on the other", "A headline that arrives word by word as you scroll"],
  ["oreva-brasserie", "Oreva", "Café", "Dubai", "English and Arabic", "011110110", "A map cut out of paper", "A warm paper collage with a hand-drawn map of the Palm.", "A split hero, with oversized type on one side and artwork on the other", "A headline that arrives word by word as you scroll"],
  ["velvet-comet-salon", "Velvet Comet", "Beauty salon", "Muscat", "English and Arabic", "101011101", "A vintage barbershop poster", "A vintage barbershop poster, broken into tiles.", "A bento grid with tiles of different sizes", "Artwork in layers that move at different speeds"],
  ["noorva-salon", "NOORVA", "Hair and beauty salon", "Muscat", "English and Arabic", "111000111", "Black, white and hot pink", "A brutalist grid in black, white and hot pink.", "A band that scrolls sideways inside the page", "A pinned section where the rating counts up"],
  ["brillo-taller", "Brillo Taller", "Car wash", "Madrid", "Spanish and English", "011011011", "Stencil type and sideways panels", "Industrial, with stencil lettering.", "Panels that scroll sideways inside the page", "A gauge that fills up to the rating"],
];
const landing: Project[] = pages.map(([slug, title, kind, city, langs, glyph, subtitle, look, layout, motion]) => ({
  slug, title, year: "2026", category: "Landing page", role: "Design & Development", glyph, subtitle, page: true, image: `${slug}.jpg`,
  demo: `https://landing-pages-one-bay.vercel.app/${slug}/`,
  code: gh(`landing-pages/tree/HEAD/sites/${slug}`),
  text: `A landing page for a fictional ${kind.toLowerCase()} in ${city}${langs.includes(" and ") ? `, in ${langs}` : ""}.`,
  features: [langs, layout, motion], tags: ["Next.js", "Tailwind CSS", "GSAP", "Framer Motion"],
  body: [
    { h: "What It Is", p: [`${title} is a fictional business. The page is a concept demo, so its name, ratings and contact details are samples.`] },
    { h: "The Look", p: [look] },
    { h: "How It Moves", list: [layout, motion, "Smooth scrolling, turned off for visitors who prefer less motion"] },
  ],
}));

export const projects: Project[] = [
  { slug: "unifiaccess", title: "UnifiAccess", year: "2025", category: "Full-stack", role: "Full-Stack Software Developer", glyph: "010111010", featured: true, art: "access",
    subtitle: "Every car at the gate is a request that can't wait",
    text: "A multi-tenant parking and vehicle access control system serving 10+ facilities and over 50K transactions a day. I build its APIs, data layer, real-time messaging and bilingual dashboard.",
    features: ["50K+ Daily Transactions", "20+ REST Endpoints", "1K+ Events per Minute", "Bilingual Admin Dashboard"], tags: ["ASP.NET Core", "SignalR", "RabbitMQ", "SQL Server"],
    body: [
      { h: "What UnifiAccess Is", p: ["UnifiAccess is Qudra Tech's core product: one platform for managing parking and vehicle access across many facilities. Each tenant has its own carparks, devices, rates and users.", "Drivers can be recognized by plate (LPR/ANPR), NFC, QR code or RFID. Behind that sit rate schemes, ticketing, reservations and payments."] },
      { h: "The Challenge", p: ["A gate is an unforgiving client. The system has to recognize the vehicle, decide, record the transaction and update the dashboard while someone is waiting. It also has to do that for several facilities at once, without one tenant affecting another."] },
      { h: "How I Approached It", p: ["The work is split into clear layers, so devices, mobile apps and the dashboard all use the same rules."], list: ["ASP.NET Core Web APIs with JWT authentication and Swagger documentation", "A services layer covering access methods, rates, tickets and reservations", "An EF Core data layer on SQL Server with the repository pattern and automated migrations"] },
      { h: "Real-Time Messaging", p: ["Devices talk to the server over SignalR and RabbitMQ, handling more than 1K events a minute. Work that doesn't need an immediate answer goes to Hangfire background jobs."] },
      { h: "The Dashboard", p: ["The management dashboard is an ASP.NET Core MVC application with Telerik UI, used by 100+ concurrent administrators in English and Arabic. It covers facilities, device monitoring, live tracking, rates, users and roles.", "I also built the operational reports with RDLC and Telerik Reporting, which cut report generation time by 60%."] },
      { h: "Payments and Integrations", p: ["I've developed 20+ REST endpoints for the mobile apps, the Geidea and SurePay payment gateways, and other third-party systems."] },
    ] },
  { slug: "ubox-ksa", title: "UBOX KSA", year: "2026", category: "E-commerce", role: "Full-Stack Developer", glyph: "111010111", featured: true, art: "commerce",
    subtitle: "The hard part of a store starts after the customer presses pay",
    text: "A full-stack e-commerce platform for a Saudi company, with a product catalog, cart, Tap payments, one-time-code sign-in and compliant e-invoicing.",
    features: ["Apple Pay and Tabby via Tap", "OTP Sign-In by SMS", "ZATCA-Compliant E-Invoices", "Full RTL Localization"], tags: ["ASP.NET Core 8", "EF Core", "Tap Payments", "QuestPDF"],
    body: [
      { h: "What UBOX Is", p: ["UBOX KSA is an online store for a company in Saudi Arabia. I architected the web application from the catalog through to the invoice, between January and March 2026."] },
      { h: "The Challenge", p: ["Selling in Saudi Arabia comes with firm expectations: Arabic first, familiar payment methods, and e-invoices that meet ZATCA requirements. None of those work well as late additions, so they shaped the design from the start."] },
      { h: "Checkout and Payments", p: ["Payments run through the Tap gateway, which provides Apple Pay and buy now, pay later with Tabby. Customers sign in with a one-time password sent through the Msegat SMS API, so there is no password to forget."] },
      { h: "E-Invoicing", p: ["Invoices are generated as PDFs with QuestPDF and carry a QR code created with QRCoder, following ZATCA's e-invoicing rules."] },
      { h: "Under the Hood", list: ["C# and ASP.NET Core 8 with EF Core and SQL Server", "Bootstrap, jQuery and AJAX on the front end", "Serilog for structured logging", "Right-to-left layout throughout the store"] },
    ] },
  { slug: "laysenvalley", title: "LaysenValley", year: "2025", category: "Reporting", role: "Full-Stack Developer", glyph: "001011111", featured: true, art: "reports",
    subtitle: "The data was already there. No one could read it",
    text: "A parking reporting system built from scratch on ASP.NET Core 8. It tracks contract parker movements from an existing database, with filtering and bilingual exports.",
    features: ["Clean Architecture, 7 Projects", "Contract Parker Tracking", "Bilingual PDF and Excel Exports", "JWT REST API and Audit Log"], tags: [".NET 8", "Clean Architecture", "RDLC", "JWT"],
    body: [
      { h: "What It Does", p: ["LaysenValley already had a parking system collecting data. This application sits next to it and turns that data into something people can search, filter and export."] },
      { h: "The Challenge", p: ["The parking database belonged to another system, so I couldn't change its structure. I connected to it database-first and kept users and permissions in a separate Identity database."] },
      { h: "How It's Built", p: ["The solution is split into 7 projects following Clean Architecture, with Core, Service, Data and Presentation layers."], list: ["Server-side tables, so large result sets stay responsive", "JWT authentication and role-based authorization", "A documented REST API alongside the MVC interface", "Email and SMS notifications", "Audit logging"] },
      { h: "Reports in Two Languages", p: ["Reports are built with RDLC in English and Arabic, and export to PDF and Excel with the current filters applied."] },
    ] },
  { slug: "dropflow", title: "DropFlow", year: "2026", category: "Personal project", role: "Creator & Developer", glyph: "010010111", featured: true, image: "dropflow.svg",
    subtitle: "Every layer has one job, and the parcel passes through all of them",
    text: "A dropshipping platform on .NET 10, built in separate API, Application, Domain and Infrastructure layers with MediatR and EF Core. The source isn't public yet.",
    features: ["Four Separate Layers", "MediatR Request Handling", "EF Core Persistence", "Built on .NET 10"], tags: [".NET 10", "MediatR", "EF Core", "Clean Architecture"],
    body: [
      { h: "What DropFlow Is", p: ["DropFlow is a dropshipping platform I'm building on .NET 10. It is also where I practice keeping a system properly separated as it grows."] },
      { h: "The Structure", list: ["API: receives requests and returns responses", "Application: use cases, handled through MediatR", "Domain: the business rules, with no dependency on the other layers", "Infrastructure: EF Core and everything external"] },
      { h: "Where It Stands", p: ["The source isn't public yet. The animation above is an illustration of the layers, not a screenshot."] },
    ] },
  { slug: "erpnext-ai-agent", title: "ERPNext AI Agent", year: "2026", category: "In progress", role: "Creator & Developer", glyph: "101010111", featured: true, image: "ai-agent.svg", badge: "In progress",
    subtitle: "Ask the ERP a question, in Arabic or English",
    text: "An assistant that answers questions about ERPNext data in Arabic or English. It can read the data but never change it.",
    features: ["Questions in Arabic or English", "Read-Only by Design", "Works on ERPNext Data", "In Active Development"], tags: ["ERPNext", "Frappe", "Python", "AI"],
    body: [
      { h: "The Idea", p: ["Most people who need an answer from the ERP don't want to build a report. They want to ask which invoices are overdue and get a reply. The agent lets them do that in the language they work in."] },
      { h: "Read, Never Write", p: ["The agent can read ERPNext data but can't change it. An assistant that misunderstands a question should give a wrong answer at worst, not a wrong entry in the books."] },
      { h: "Where It Stands", p: ["This is still in progress and the source isn't public yet. The animation above is an illustration, not a screenshot."] },
    ] },
  { slug: "permission-delegation", title: "Permission Delegation", year: "2026", category: "Frappe app", role: "Creator & Developer", glyph: "111101010", featured: true, image: "permissions.svg",
    subtitle: "Managing users shouldn't require the keys to everything",
    text: "A Frappe app that lets a users manager set role permissions without being given System Manager access.",
    features: ["Delegated Role Permissions", "No System Manager Access Needed", "Installs as a Frappe App"], tags: ["Frappe", "ERPNext", "Python"],
    body: [
      { h: "The Problem", p: ["In ERPNext, changing role permissions normally calls for System Manager, which also opens up almost everything else. Companies end up giving one person far more access than the job needs."] },
      { h: "What the App Does", p: ["Permission Delegation gives a users manager a way to set role permissions, while System Manager access stays locked."] },
      { h: "Where It Stands", p: ["The source isn't public yet. The animation above is an illustration, not a screenshot."] },
    ] },
  { slug: "landing-pages", title: "Fifteen Landing Pages", year: "2026", category: "Collection", role: "Design & Development", glyph: "111111111", featured: true, image: "nuvar-coffee.jpg", code: gh("landing-pages"),
    subtitle: "Fifteen businesses that don't exist, each with its own look",
    text: "Landing pages for cafés, salons, restaurants and garages across the Gulf, Spain and the US. Each has its own layout and motion idea, and fourteen of them come in two languages.",
    features: ["15 Separate Designs", "Arabic, English and Spanish", "A Live Demo for Every Page", "A Motion Idea per Page"], tags: ["Next.js", "Tailwind CSS", "GSAP", "Framer Motion"],
    body: [
      { h: "What It Is", p: ["A collection of fifteen landing pages. All the businesses are fictional, and their names, ratings and contact details are samples."] },
      { h: "A Different Idea Each Time", p: ["The aim was to avoid building the same page fifteen times. Every page started with its own art direction, layout and one motion idea, and the artwork is drawn in SVG and CSS instead of stock photos."] },
      { h: "The Pages", pages: true },
    ] },
  ...landing,
  { slug: "online-store", title: "Online Clothing Store", year: "2022", category: "Vue.js app", role: "Frontend Developer", glyph: "110110011", image: "ecommerce1.png", demo: "https://online-store-gilt-ten.vercel.app/", code: gh("Online-Store"),
    subtitle: "The first complete store I built", text: "An online clothing store with a product catalog, cart, multi-step checkout and order management.",
    features: ["Catalog and Cart", "Multi-Step Checkout", "Order Management"], tags: ["Vue.js 3", "Vuex", "Bootstrap"],
    body: [{ h: "What It Is", p: ["A clothing store front end built with Vue.js in 2022, the year I graduated. It covers the whole customer path, from browsing to placing an order."] }, { h: "Details", list: ["Vue 3 with Vue Router for navigation", "Vuex for the cart and shared state", "Bootstrap and jQuery for the interface"] }] },
  { slug: "memory-game", title: "Memory Card Game", year: "2021", category: "Game", role: "Frontend Developer", glyph: "101000101", image: "interactive4.png", demo: "https://hatemgame1.netlify.app/", code: gh("Memory-Gamee"),
    subtitle: "Flip two, remember both", text: "A card-matching game in plain HTML, CSS and JavaScript.",
    features: ["No Framework", "Card Flip Interaction", "Playable in the Browser"], tags: ["HTML", "CSS", "JavaScript"],
    body: [{ h: "What It Is", p: ["A small memory game: turn over two cards, and keep them if they match. It uses no framework, only HTML, CSS and JavaScript."] }] },
];
