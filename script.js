/* Diego Orellana — Portfolio · "Dark rate board"
   Reusa la lógica del sitio actual y añade: filtros, contador de stats,
   tarjetas de proyecto, formulario vía mailto. */

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const EMAIL = "daorellanamgt@gmail.com";

/* ============ Data (de los case studies publicados) ============ */
const PROJECTS = [
  {
    id: "portal-archivo", date: "2026-03", code: "AR", cat: "gov", catLabel: "Operations",
    title: "Portal Archivo", sub: "Document management platform", year: "2026",
    role: "Lead Designer", scope: "UX UI · Product Design",
    tags: ["UX Research", "Web", "Responsive", "Product Design"],
    desc: "A digital interface that automates manual archival processes into integrated workflows — end-to-end management, traceability, and compliance for physical and digital documents.",
    video: "assets/portal-archivo.mp4", image: "assets/portal-archivo.png",
    dur: "0:12",
    short: "Digital archive with traceable loans.",
    cover: "assets/covers/portal-archivo.jpg",
    ratio: "1350 / 916",
    shots: [
      { src: "assets/shots/portal-archivo-1.jpg", cap: "Sign-in to the Portal de Archivo" },
      { src: "assets/shots/portal-archivo-2.jpg", cap: "Loan tracking dashboard: pending, overdue and lent requests at a glance" },
      { src: "assets/shots/portal-archivo-3.jpg", cap: "Filtered to overdue requests, with the status highlighted" },
      { src: "assets/shots/portal-archivo-4.jpg", cap: "Request detail with a four-step progress bar: Sent, In progress, Validation, Archived" }
    ],
    sections: {
      Overview: "Portal Archivo is a digital document management platform designed to transform manual archival processes into a centralized, traceable, and fully digital workflow. The product enables end-to-end management of document storage, loans, returns, and access control for both physical and digital files, ensuring operational efficiency and regulatory compliance. The platform guides users through each step of the document lifecycle, reducing friction while maintaining strict control over sensitive information.",
      Challenge: "Document management processes were fragmented and heavily dependent on manual steps, creating inefficiencies, limited traceability, and high operational risk. The lack of a unified system made it difficult to manage document storage, track physical movements, and control access across different user roles. Additionally, users with low system experience needed an intuitive solution that could guide them through complex workflows without increasing training overhead.",
      Approach: "I designed a role-based experience that guides users through each operational flow, including document storage, digital and physical loans, extensions, and returns. Each process was broken into clear, guided steps with intuitive forms, status visibility, and structured validations. The solution prioritized clarity, traceability, and flexibility — allowing administrators to control access periods, approval states, and operational rules, while maintaining a simple and accessible experience for requesters.",
      Outcome: "Portal Archivo unified document storage, loan, and return processes into a single role-based platform, significantly improving traceability and operational control across both digital and physical documents. The solution reduced manual handling, minimized errors, and provided clear visibility into document status throughout the entire lifecycle, while remaining flexible to adapt to future policy and access control changes."
    }
  },
  {
    id: "fondo-de-ahorro", date: "2026-04-13", requested: "2026-03-16", code: "FA", cat: "fintech", catLabel: "Fintech",
    title: "Fondo de Ahorro Digital", sub: "Digital account · savings product", year: "2026",
    role: "Lead Designer", scope: "UX UI · Product Design",
    tags: ["UX UI Design", "Web", "Responsive", "Product Design"],
    desc: "An optional savings fund offered at the end of the digital account opening flow — a guided offer, a live growth simulator and a short setup form, all without leaving the journey.",
    video: "assets/fondo-ahorro.mp4", image: "assets/fondo-ahorro.png", poster: "assets/shots/fondo-ahorro-1.jpg",
    dur: "0:19",
    short: "Open a savings fund right after your account.",
    cover: "assets/covers/fondo-ahorro.jpg",
    shots: [
      { src: "assets/shots/fondo-ahorro-1.jpg", cap: "The offer: three-step progress, a success message and an interactive growth simulator" },
      { src: "assets/shots/fondo-ahorro-2.jpg", cap: "The setup: debit account, contribution, first payment date, frequency and term" },
      { src: "assets/shots/fondo-ahorro-3.jpg", cap: "The receipt: the account and the new fund summarized in one voucher" },
      { src: "assets/shots/fondo-ahorro-4.jpg", view: "mobile", cap: "Responsive: the offer, the setup and the receipt on mobile" },
      { src: "assets/shots/fondo-ahorro-5.jpg", view: "mobile", cap: "The mobile receipt, from the confirmation to the next steps" }
    ],
    sections: {
      Overview: "Fondo de Ahorro Digital is a savings product that Banco G&T Continental offers at the end of its Cuenta Digital opening flow. The experience lets a new customer discover the product, simulate how a deposit could grow over time, and open the fund in a few minutes, without leaving the flow or providing additional documents.",
      Challenge: "The savings fund needed a natural place inside the account opening flow, right after the account is created, without becoming an interruption; customers who decline can still find it later in online banking. The offer had to feel like a natural next step rather than an interruption: it needed to communicate value quickly, add no friction to the main account opening, and cover several paths, such as customers who decline or who use different currencies, while reusing the visual language and components of the existing flow.",
      Approach: "I designed a post-creation moment that confirms the account is ready, shows a three-step progress indicator, and presents an interactive simulator where the customer enters an amount, in quetzales or dollars, and sees the projected growth across three terms. A clear decision between declining and continuing keeps the main journey intact, with a reminder that the benefit stays available in online banking. For those who continue, a guided form captures the debit account, contribution, first payment date, frequency and term, with a live projection, optional additional protection, beneficiaries reused from the account flow, terms and a contract preview. The final receipt brings the account and the fund together, and declining leads to the same receipt without the fund.",
      Outcome: "The flow integrates the savings fund as an optional step of Cuenta Digital, giving customers an immediate, low-friction way to start saving while preserving the original account opening journey. The project was delivered with a complete hand-off: a screen-by-screen breakdown, validation rules, responsive versions and an updated UI kit, ready for development.",
      Note: "All names, account numbers, amounts and rates shown in these screens are fictitious sample data used for the design."
    }
  },
  {
    id: "accesibilidad-centro-control", date: "2026-06-22", requested: "2026-05-08", code: "AC", cat: "fintech", catLabel: "Fintech",
    title: "Accessibility & Control Center", sub: "Floating component · accessibility", year: "2026",
    role: "Lead Designer", scope: "UX UI · Product Design",
    tags: ["UX UI Design", "Accessibility", "Responsive", "Product Design"],
    desc: "A single floating bubble that brings a new accessibility panel together with the site's quick actions, designed for both customer segments on desktop and mobile.",
    video: "assets/accesibilidad-centro-control.mp4", image: "assets/accesibilidad-centro-control.png", poster: "assets/shots/accesibilidad-centro-control-hero.jpg",
    dur: "0:19",
    short: "One bubble for accessibility and quick help.",
    cover: "assets/covers/accesibilidad-centro-control.jpg",
    shots: [
      { src: "assets/shots/accesibilidad-centro-control-1.jpg", cap: "The floating bubble: accessibility on top, control center below, visible while the user navigates" },
      { src: "assets/shots/accesibilidad-centro-control-2.jpg", cap: "The control center open over the full site: exchange rate, locations, phone and chat" },
      { src: "assets/shots/accesibilidad-centro-control-hero.jpg", cap: "Accessibility panel on the right, adapted to the bank's brand" },
      { src: "assets/shots/accesibilidad-centro-control-5.jpg", view: "mobile", cap: "Responsive: the same component on mobile, with the accessibility panel as a full-width sheet" },
      { src: "assets/shots/accesibilidad-centro-control-6.jpg", view: "mobile", cap: "Responsive: the bubble collapsed, and the control center open over the full site" }
    ],
    sections: {
      Overview: "This project designed a persistent floating component for the bank's website that groups two things in one place: a new accessibility button and a consolidated control center with the quick actions users already rely on, exchange rate, locations, the 1718 phone line and chat. It was designed for the Personas and Empresas segments, on desktop and responsive.",
      Challenge: "The site needed to add accessibility options without adding clutter to a screen that already surfaced several quick actions. The new component had to stay visible at all times, coexist with the panels those actions open, and behave consistently across two customer segments and screen sizes. The accessibility features themselves come from a third-party provider, so the design also had to work with whichever functions the bank decides to contract.",
      Approach: "I designed a single vertical bubble anchored to the bottom right corner, with the accessibility button on top and the control center button below, joined by a thin line that reads as one component. The control center expands into the four actions and follows one simple rule: experiences that open their own panel, such as exchange rate and chat, close the control center and move it to the background, while those that navigate or trigger an external action, such as locations and calling, keep the current behavior. The accessibility panel opens on the right without covering the header, adapted to the corporate identity in its tab, background and main button, with room for any set of features. The same component serves desktop and responsive, changing only its position.",
      Outcome: "The result is one consistent entry point for accessibility and quick help across both segments and screen sizes. The project was delivered with a full hand-off covering the component anatomy, sizes and colors, the behavior of each action, and a panel prepared to host the accessibility features the bank contracts."
    }
  },
  {
    id: "cuenta-digital-mejoras", date: "2026-06-18", requested: "2026-06-08", code: "CD", cat: "fintech", catLabel: "Fintech",
    title: "Cuenta Digital Improvements", sub: "Digital account · opening flow", year: "2026",
    role: "Lead Designer", scope: "UX UI · Product Design",
    tags: ["UX UI Design", "Web", "Responsive", "Product Design"],
    desc: "End-to-end improvements to the bank's 100% digital account opening: location permission recovery, smarter biometric guidance, standardized popups and a redesigned welcome email.",
    video: "assets/cuenta-digital-mejoras.mp4", image: "assets/cuenta-digital-mejoras.png", poster: "assets/shots/cuenta-digital-mejoras-hero.jpg",
    dur: "0:23",
    short: "A clearer, smoother digital account opening.",
    cover: "assets/covers/cuenta-digital-mejoras.jpg",
    shots: [
      { src: "assets/shots/cuenta-digital-mejoras-1.jpg", cap: "Onboarding carousel: three rotating slides, each highlighting one benefit of the account" },
      { src: "assets/shots/cuenta-digital-mejoras-hero.jpg", cap: "Location guides on desktop: a pre-prompt and recovery steps for Chrome, Edge and Safari" },
      { src: "assets/shots/cuenta-digital-mejoras-3.jpg", cap: "Standardized popups: four error states under one structure" },
      { src: "assets/shots/cuenta-digital-mejoras-m.jpg", view: "mobile", cap: "Location guides on mobile: step-by-step recovery for iOS and Android" },
      { src: "assets/shots/cuenta-digital-mejoras-6.jpg", view: "mobile", cap: "Mobile onboarding: the same carousel, with a swipe-up guide to reveal the form" }
    ],
    sections: {
      Overview: "Cuenta Digital is the bank's 100% digital account opening flow. This project improved it end to end, from a redesigned onboarding carousel and a clearer location permission experience to smarter biometric guidance, standardized popups and a redesigned welcome email.",
      Challenge: "Location is required to verify an account request, but browsers handle the permission differently on desktop, Android and iOS, and a blocked permission left customers stuck without a clear way out. Marketing analysis also showed drop-off among users arriving from social media ads, whose in-app browsers handle location permission poorly. The flow had smaller inconsistencies too: a single static message on the first screen, an incorrect version of the brand logo, errors designed in different ways, no feedback while the system validated data, token messages that caused confusion, and a welcome email that did not follow the bank's other communications.",
      Approach: "On the first screen I replaced the static message with a carousel of three slides that rotates every five seconds, each one highlighting a benefit: an active, fast, secure and 100% digital account, free membership with promotions, and transfers and payments from the first day with alerts. For location, I mapped every scenario and designed a screen for each: an explanation of why the location is needed when the customer closes the browser prompt without deciding, and a recovery guide when it is blocked, tailored to Chrome and Edge, Safari, Android and iOS, with three steps on desktop and four on mobile, plus an animated browser mockup on mobile that changes every four seconds. Biometric messages react to real conditions during the scan, such as low light or glasses, instead of following a timer. Four error states were standardized under one structure, and I added a loading screen, clearer token and benefit messages, consistent form labels, the correct logo across the flow, and a welcome email for desktop and mobile. For ads opened inside social media browsers I recommended an external link icon and a fallback guide to open the page in the default browser.",
      Outcome: "The flow now opens with a clearer value proposition, offers a path forward in every permission scenario and gives consistent feedback at each step, while the popups and the email follow the bank's visual language. The project was delivered with a full hand-off that documents each scenario by browser, device and operating system."
    }
  },
  {
    id: "calculadoras-financieras", date: "2026-06-18", requested: "2026-04-23", code: "CF", cat: "fintech", catLabel: "Fintech",
    title: "Financial Calculators", sub: "Landing · calculators · product pages", year: "2026",
    role: "Lead Designer", scope: "UX UI · Product Design",
    tags: ["UX UI Design", "Web", "Responsive", "Product Design"],
    desc: "A single home for the bank's financial calculators, their integration into every product page, and a new look and input system for each existing calculator, delivered in three MVPs.",
    video: "assets/calculadoras-financieras.mp4", image: "assets/calculadoras-financieras.png", poster: "assets/shots/calculadoras-financieras-1.jpg",
    dur: "0:26",
    short: "One home for every financial calculator.",
    cover: "assets/covers/calculadoras-financieras.jpg",
    shots: [
      { src: "assets/shots/calculadoras-financieras-1.jpg", cap: "Landing: hero, category tabs and an intro carousel that rotates every 10 seconds" },
      { src: "assets/shots/calculadoras-financieras-2.jpg", cap: "Calculator: setup panel on the left, live projection and installment table on the right" },
      { src: "assets/shots/calculadoras-financieras-3.jpg", cap: "Product page: a banner invites customers to calculate without leaving the page" },
      { src: "assets/shots/calculadoras-financieras-4.jpg", cap: "Standardized inputs: radio buttons for single choices, chips for short lists and dropdowns for terms" },
      { src: "assets/shots/calculadoras-financieras-5.jpg", cap: "Downloadable quote: brand header, configuration summary and installment table" },
      { src: "assets/shots/calculadoras-financieras-6.jpg", view: "mobile", cap: "Mobile: the landing hero and the projection, collapsed with See more and expanded with See less" },
      { src: "assets/shots/calculadoras-financieras-7.jpg", view: "mobile", cap: "Mobile: setup and the collapsed projection with a See more link" },
      { src: "assets/shots/calculadoras-financieras-8.jpg", view: "mobile", cap: "Mobile: the calculator below the category tabs, then the projection and installment table" },
      { src: "assets/shots/calculadoras-financieras-9.jpg", view: "mobile", cap: "Mobile: the landing, from the hero and intro carousel to the contact channels" }
    ],
    sections: {
      Overview: "Financial Calculators is a redesign of how the bank presents its simulators: a dedicated landing, an entry point inside every product page, and a new look and structure for each existing calculator. It was delivered in three MVPs for the Personas and Empresas segments, on desktop and mobile.",
      Challenge: "Calculators were reached one product at a time and had grown on their own, with different input patterns for similar data. The goal was to give them a single home, bring them to the product pages where customers make decisions, and make every calculator, each with its own financial parameters such as ISR, IVA, down payment or fees, feel like one system. On mobile, the projection had to fit a small screen without hiding the number that matters most.",
      Approach: "MVP 1 created the landing: a hero, tabs for the macro categories and an intro carousel that rotates every ten seconds, so no product is selected by default. Choosing a category replaces the carousel with a setup panel, Configúralo a tu manera, and a live estimated projection with its installment table and a Solicitar button. It is reachable from the Productos y servicios menu and from the footer, renamed Calculadoras Financieras for Personas and Calculadoras Empresariales for Empresas. MVP 2 added a banner to each product page whose Calcular ahora button opens the same calculator below it, without leaving the page. MVP 3 redesigned every existing calculator on the new system and standardized its inputs by the kind of data: chips for short lists that used to be dropdowns, dropdowns for terms and installments that used to be chips of uneven size, and radio buttons for single choices such as currency. The downloadable quote was redesigned too, with the bank's header, a summary of the configuration and the installment table. On mobile the projection collapses to the total with a See more link, and in product pages the calculator opens as a bottom sheet.",
      Outcome: "The calculators now share one home, one structure and one set of input patterns, reachable from the menu, the footer and every product page, on desktop and mobile. The project was delivered as three MVPs with a hand-off that covers both segments, every calculator and the mobile behavior."
    }
  },
  {
    id: "marketplace-vehiculos", date: "2025-11", code: "MV", cat: "fintech", catLabel: "Fintech",
    title: "Marketplace de Vehículos", sub: "Vehicle marketplace · prequalification", year: "2025",
    role: "Lead Designer", scope: "UX UI · Product Design",
    tags: ["UX UI Design", "Web", "Responsive", "Product Design"],
    desc: "An interactive vehicle marketplace within gtc.com.gt — from browsing the landing page to selecting a vehicle, requesting a quote, and completing an immediate prequalification.",
    video: "assets/marketplace-vehiculos.mp4", image: "assets/marketplace-vehiculos.png",
    dur: "0:29",
    short: "Browse, get a quote and prequalify in one flow.",
    cover: "assets/covers/marketplace-vehiculos.jpg",
    shots: [
      { src: "assets/shots/marketplace-vehiculos-1.jpg", cap: "Search by vehicle type, year, fuel and dealership, with multi-select options" },
      { src: "assets/shots/marketplace-vehiculos-2.jpg", cap: "Brand shortcuts and the most searched vehicles" },
      { src: "assets/shots/marketplace-vehiculos-3.jpg", cap: "Vehicle detail: price and an instant payment calculator" },
      { src: "assets/shots/marketplace-vehiculos-4.jpg", cap: "Specifications and dealership details, with a button to schedule an appointment" }
    ],
    sections: {
      Overview: "The Vehicle Marketplace is a visual and interactive experience designed within gtc.com.gt to allow users to fully explore the vehicle purchasing journey — from initial browsing to quotation and immediate prequalification. The platform supports both exploratory users with no purchase intent and users ready to select a vehicle and start a financial process. The solution prioritizes clarity, personalization, and guided decision-making across the entire experience.",
      Challenge: "Users interested in purchasing a vehicle faced fragmented journeys, limited financial visibility, and unclear paths between exploration and formal acquisition. There was a need to validate whether users could confidently move from browsing to prequalification without friction, confusion, or easy abandonment. Additionally, the marketplace needed to support multiple user intents — casual exploration, comparison, financial simulation, and formal acquisition — within a single coherent experience.",
      Approach: "I designed a flexible, scenario-based experience that adapts to different levels of user intent. The platform guides users through vehicle discovery using relevant filters, detailed listings, and comparison tools, while enabling quota simulations and immediate prequalification at multiple points in the journey. Complementary flows were also designed to support the ecosystem, including onboarding forms for partner dealerships and appointment scheduling with advisors, ensuring a connected and scalable marketplace experience.",
      Outcome: "The Vehicle Marketplace unified vehicle discovery, financial simulation, and immediate prequalification into a single digital flow, improving lead qualification and accelerating user decision-making. By providing early visibility into pricing and financing options, the platform reduced friction in the acquisition process and enabled more informed conversations between users, advisors, and partner dealerships."
    }
  },
  {
    id: "vivienda-gtc", date: "2025-09", code: "VG", cat: "realestate", catLabel: "Real estate",
    title: "Vivienda GTC", sub: "Real estate · digital mortgage", year: "2025",
    role: "Lead Designer", scope: "UX UI · Product Design",
    tags: ["UX UI Design", "Web", "Responsive", "Product Design"],
    desc: "A real estate landing that centralizes 280+ projects in Guatemala with a fast, personalized experience and 100% digital mortgage prequalification.",
    video: "assets/vivienda-gtc.mp4", image: "assets/vivienda-gtc.png", poster: "assets/shots/vivienda-gtc-hero.jpg",
    dur: "0:25",
    short: "280+ projects with digital mortgage prequalification.",
    cover: "assets/covers/vivienda-gtc.jpg",
    shots: [
      { src: "assets/shots/vivienda-gtc-1.jpg", cap: "Landing: a search-led hero to find a property" },
      { src: "assets/shots/vivienda-gtc-2.jpg", cap: "Search filters: department, municipality, zone, property type and monthly payment" },
      { src: "assets/shots/vivienda-gtc-3.jpg", cap: "Results: property cards with price, location and key specs" },
      { src: "assets/shots/vivienda-gtc-4.jpg", cap: "Project detail: floor plans by unit" },
      { src: "assets/shots/vivienda-gtc-5.jpg", cap: "Mortgage calculator: credit type, currency, income and term, with an estimated payment panel" }
    ],
    sections: {
      Overview: "Vivienda GTC is a real estate landing page designed to centralize over 280 housing projects across Guatemala, offering users a fast, accessible, and personalized browsing experience. The platform connects qualified prospects directly with developers while enabling 100% digital mortgage prequalification through Banco G&T Continental. The solution aims to simplify property discovery and accelerate access to financing opportunities in a single digital experience.",
      Challenge: "Real estate discovery was fragmented across multiple sources, making it difficult for users to explore available projects, compare options, and understand financing possibilities early in the journey. There was a need to create a centralized experience that could scale content, support different search behaviors, and reduce friction between exploration and financial decision-making. Additionally, the platform needed to provide immediate feedback through mortgage simulations and prequalification, while ensuring clarity and accessibility across devices.",
      Approach: "I designed a search-driven landing experience structured around real user navigation patterns, including generic searches, filtered exploration, and empty-state scenarios with cross-selling recommendations. The experience was built with modular components such as property cards, project detail views, and a dynamic form that enables real-time quota estimation and prequalification. The solution was optimized for desktop while maintaining consistent interactions and flows across devices, ensuring users could seamlessly move from discovery to contact and financing initiation.",
      Outcome: "Vivienda GTC centralized the real estate search and financing journey into a single digital platform, improving lead acquisition and accelerating mortgage prequalification. By combining fast property discovery with real-time financial estimation, the solution increased user confidence, reduced friction in early decision-making, and supported growth in the mortgage portfolio through qualified, high-intent prospects."
    }
  },
  {
    id: "tipo-de-cambio", date: "2025-06", code: "TC", cat: "fintech", catLabel: "Fintech",
    title: "Tipo de Cambio", sub: "Real-time USD → GTQ", year: "2025",
    role: "Lead Designer", scope: "UX UI · Product Design",
    tags: ["UX UI Design", "Web", "Responsive", "Product Design"],
    desc: "A dedicated section displaying the real-time USD → GTQ exchange rate, with clear and accessible currency conversion information.",
    video: "assets/tipo-de-cambio.mp4", image: "assets/tipo-de-cambio.png", poster: "assets/shots/tipo-de-cambio-hero.jpg",
    dur: "0:17",
    short: "Real-time USD to GTQ rate and converter.",
    cover: "assets/covers/tipo-de-cambio.jpg",
    shots: [
      { src: "assets/shots/tipo-de-cambio-1.jpg", cap: "Entry point: a floating Tipo de Cambio button available across the site" },
      { src: "assets/shots/tipo-de-cambio-2.jpg", cap: "Quick converter: USD to GTQ with buy and sell rates for digital banking and branch" },
      { src: "assets/shots/tipo-de-cambio-3.jpg", cap: "In-page section: the exchange rate card with the same converter" }
    ],
    sections: {
      Overview: "The Exchange Rate project focused on designing a dedicated section that allows users to view the real-time exchange rate from US dollars (USD) to Guatemalan quetzals (GTQ). The solution provides clear, reliable, and easily accessible currency information within the platform. The feature supports users who require quick financial reference as part of broader decision-making and transactional flows.",
      Challenge: "Users needed a simple and trustworthy way to check the current exchange rate without leaving the platform or navigating complex financial tools. Existing solutions were either hidden, unintuitive, or overloaded with unnecessary information. The main challenge was to surface critical exchange rate data clearly, ensuring accuracy, readability, and contextual relevance without adding friction to the user experience.",
      Approach: "I designed a focused, low-friction interface that prioritizes clarity and visibility of the exchange rate. The section was structured to present essential information at a glance, using clear hierarchy, concise labeling, and consistent formatting aligned with the overall product design system. The solution was built to integrate seamlessly into the platform, supporting future scalability and potential expansion into additional currencies or financial tools.",
      Outcome: "The Exchange Rate section provided users with fast and reliable access to USD-GTQ conversion data, reducing dependency on external tools and improving confidence in financial decision-making. The solution strengthened the platform's value as a centralized financial reference while maintaining a lightweight, easy-to-use experience."
    }
  }
];

/* Desktop screens first, then responsive ones */
PROJECTS.forEach((p) => { p.shots = [...p.shots.filter((x) => x.view !== "mobile"), ...p.shots.filter((x) => x.view === "mobile")]; });

/* Newest first, by delivery date from each project report (ties broken by request date); refs are numbered by that order */
PROJECTS.sort((a, b) => b.date.localeCompare(a.date) || (b.requested || "").localeCompare(a.requested || ""));
PROJECTS.forEach((p, i) => { p.ref = `${p.code}-${p.year}-${String(i + 1).padStart(2, "0")}`; });

/* ============ Live clock (GMT-6, sin DST) ============ */
function tickClock() {
  const t = new Intl.DateTimeFormat("en-GB", {
    timeZone: "America/Guatemala", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
  }).format(new Date());
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set("clock", t); set("clock-footer", t.slice(0, 5)); set("clock-board", t.slice(0, 5));
}
tickClock();
setInterval(tickClock, 1000);

/* ============ Split-flap roles ============ */
const ROLES = ["Product Designer", "UX·UI Designer", "Web Designer"];
(function flapLoop() {
  const viewport = document.querySelector(".flap__viewport");
  if (!viewport || reducedMotion) return;
  let i = 0;
  setInterval(() => {
    i = (i + 1) % ROLES.length;
    const current = viewport.querySelector(".flap__item");
    const next = document.createElement("span");
    next.className = "flap__item flap-in";
    next.textContent = ROLES[i];
    current.classList.remove("is-current", "flap-in");
    current.classList.add("flap-out");
    current.addEventListener("animationend", () => current.remove(), { once: true });
    viewport.appendChild(next);
  }, 3200);
})();

/* ============ Ticker ============ */
(function ticker() {
  const track = document.querySelector(".ticker__track");
  if (track) track.appendChild(track.firstElementChild.cloneNode(true));
})();

/* ============ Project cards ============ */
const cards = document.getElementById("cards");
PROJECTS.forEach((p, idx) => {
  const li = document.createElement("li");
  li.className = "pcard reveal";
  li.dataset.cat = p.cat;
  li.style.setProperty("--d", `${idx * 0.08}s`);
  li.innerHTML = `
    <button class="pcard__btn" data-project="${idx}" data-cursor-view aria-haspopup="dialog" aria-label="${p.title}, ${p.catLabel}, ${p.year}. ${p.short || p.sub}">
      <div class="pcard__media">
        <div class="pcard__art" aria-hidden="true">
          <div class="pcard__badges"><span class="badge">${p.catLabel}</span><span class="badge">${p.year}</span></div>
          <span class="pcard__refbig">${p.code}</span>
        </div>
        ${p.image ? `<img src="${p.image}" alt="" loading="lazy" onload="this.classList.add('is-loaded')" onerror="this.remove()">` : `<video src="${p.video}#t=0.5" muted playsinline preload="metadata" tabindex="-1" aria-hidden="true" onloadeddata="this.classList.add('is-loaded')" onerror="this.remove()"></video>`}
      </div>
      <div class="pcard__body">
        <div class="pcard__top"><span>${p.ref}</span><span>${p.role}</span></div>
        <div class="pcard__meta"><span class="pcard__yr">${p.year}</span><span class="pcard__sector">${p.catLabel}</span></div>
        <h3 class="pcard__title">${p.title}</h3>
        <span class="pcard__sub">${p.sub}</span>
        <p class="pcard__desc">${p.desc}</p>
        <p class="pcard__short">${p.short || p.sub}</p>
        <ul class="pcard__tags">${p.tags.slice(0, 3).map(t => `<li>${t}</li>`).join("")}</ul>
        <span class="pcard__view">View case study
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </div>
      <svg class="pcard__go" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>`;
  cards.appendChild(li);
});

/* ============ Filters ============ */
document.querySelectorAll(".filter").forEach((b) => {
  const f = b.dataset.filter, n = f === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === f).length;
  const c = b.querySelector(".count"); if (c) c.textContent = n;
});
document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  document.querySelectorAll(".filter").forEach((b) => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
  const f = btn.dataset.filter;
  cards.querySelectorAll(".pcard").forEach((c) => c.classList.toggle("is-hidden", f !== "all" && c.dataset.cat !== f));
  showAll = false;
  applyLimit();
  cfSetFilter();
});

/* On phones the list shows the first 6 projects, then a "Show all" button */
const mqPhone = window.matchMedia("(max-width: 640px)");
const PHONE_LIMIT = 6;
const moreEl = document.getElementById("cards-more");
moreEl.innerHTML = '<button type="button" class="more__btn" data-cursor></button>';
const moreBtn = moreEl.firstElementChild;
let showAll = false;
function applyLimit() {
  const visible = [...cards.querySelectorAll(".pcard:not(.is-hidden)")];
  cards.querySelectorAll(".pcard").forEach((c) => c.classList.remove("is-over"));
  const capped = mqPhone.matches && visible.length > PHONE_LIMIT;
  if (capped && !showAll) visible.slice(PHONE_LIMIT).forEach((c) => c.classList.add("is-over"));
  moreEl.hidden = !capped;
  if (capped) {
    moreBtn.textContent = showAll ? "Show fewer" : `Show all ${visible.length} projects`;
    moreBtn.setAttribute("aria-expanded", String(showAll));
  }
}
moreEl.addEventListener("click", (e) => {
  if (!e.target.closest(".more__btn")) return;
  showAll = !showAll;
  applyLimit();
  if (!showAll) cards.scrollIntoView({ block: "start", behavior: reducedMotion ? "auto" : "smooth" });
});
mqPhone.addEventListener("change", () => { showAll = false; applyLimit(); });
applyLimit();

/* ============ Phone cover flow ============ */
const cfFlow = document.getElementById("cf-flow"), cfDots = document.getElementById("cf-dots");
const cfTitle = document.getElementById("cf-title"), cfChip = document.getElementById("cf-chip"), cfShort = document.getElementById("cf-short");
let cfList = PROJECTS.map((_, i) => i), cfCur = 0, cfMoved = false;
const cfCovers = PROJECTS.map((p, idx) => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "cf__cover"; b.dataset.project = idx;
  b.setAttribute("aria-label", `${p.title}, ${p.catLabel}, ${p.year}`);
  b.innerHTML = `<img src="${p.cover}" alt="" loading="lazy" draggable="false">`;
  b.addEventListener("click", () => {
    if (cfMoved) { cfMoved = false; return; }
    if (cfList.indexOf(idx) === cfCur) openCase(idx);
  });
  cfFlow.appendChild(b);
  return b;
});
function cfBuildDots() {
  cfDots.innerHTML = "";
  cfList.forEach((idx, pos) => {
    const d = document.createElement("button");
    d.type = "button"; d.className = "cf__dot"; d.setAttribute("aria-label", `Go to ${PROJECTS[idx].title}`);
    d.addEventListener("click", () => cfGo(pos));
    cfDots.appendChild(d);
  });
}
function cfLayout() {
  const n = cfList.length, step = window.innerWidth < 420 ? 78 : 96;
  cfCovers.forEach((b, idx) => {
    const pos = cfList.indexOf(idx);
    b.hidden = pos === -1;
    if (pos === -1) return;
    let o = pos - cfCur;
    if (o > n / 2) o -= n; else if (o < -n / 2) o += n;
    const a = Math.abs(o), s = Math.sign(o);
    /* when the ring wraps, a cover jumps to the other side: skip its transition so it does not sweep across */
    const jump = b._o !== undefined && Math.abs(o - b._o) > 1.5;
    b._o = o;
    if (jump) b.style.transition = "none";
    b.style.transform = o === 0 ? "translateZ(60px)"
      : `translateX(${s * (step + (a - 1) * 38)}%) translateZ(${-60 - a * 70}px) rotateY(${-s * 52}deg) scale(${1 - a * .04})`;
    b.style.zIndex = String(10 - a);
    b.style.opacity = a > 2 ? 0 : 1;
    b.style.filter = o === 0 ? "none" : `brightness(${0.6 - a * .1})`;
    b.style.pointerEvents = a > 2 ? "none" : "auto";
    b.tabIndex = o === 0 ? 0 : -1;
    b.setAttribute("aria-current", o === 0 ? "true" : "false");
    if (jump) { void b.offsetWidth; b.style.transition = ""; }
  });
  [...cfDots.children].forEach((d, i) => d.setAttribute("aria-current", i === cfCur ? "true" : "false"));
  const p = PROJECTS[cfList[cfCur]];
  if (p) { cfTitle.textContent = p.title; cfChip.textContent = `${p.catLabel} · ${p.year}`; cfShort.textContent = p.desc; }
  document.getElementById("cf").classList.toggle("is-single", n < 2);
}
function cfGo(pos) { const n = cfList.length; if (!n) return; cfCur = (pos + n) % n; cfLayout(); }
function cfSetFilter() {
  cfList = PROJECTS.map((_, i) => i).filter((i) => !cards.children[i].classList.contains("is-hidden"));
  cfCur = 0; cfBuildDots(); cfLayout();
}
document.getElementById("cf-prev").addEventListener("click", () => cfGo(cfCur - 1));
document.getElementById("cf-next").addEventListener("click", () => cfGo(cfCur + 1));
document.getElementById("cf-open").addEventListener("click", () => { if (cfList.length) openCase(cfList[cfCur]); });
document.getElementById("cf").addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") { cfGo(cfCur - 1); e.preventDefault(); }
  else if (e.key === "ArrowRight") { cfGo(cfCur + 1); e.preventDefault(); }
});
window.addEventListener("resize", cfLayout);
(function cfSwipe() {
  const stage = document.getElementById("cf-stage");
  let x0 = null;
  stage.addEventListener("pointerdown", (e) => { x0 = e.clientX; cfMoved = false; });
  stage.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { cfMoved = true; setTimeout(() => { cfMoved = false; }, 400); cfGo(cfCur + (dx < 0 ? 1 : -1)); return; }
    /* a tap beside the front cover brings the neighbour forward */
    if (Math.abs(dx) <= 10 && !e.target.closest(".cf__cover")) {
      cfMoved = true; setTimeout(() => { cfMoved = false; }, 400); /* swallow the click that follows */
      const r = stage.getBoundingClientRect();
      cfGo(cfCur + (e.clientX < r.left + r.width / 2 ? -1 : 1));
    }
  });
  stage.addEventListener("pointercancel", () => { x0 = null; });
})();
cfSetFilter();

/* ============ Case overlay ============ */
const caseEl = document.getElementById("case");
const caseScroll = caseEl.querySelector(".case__scroll");
let activeCase = -1, lastFocus = null, readyTimer = null, hideTimer = null, nextTimer = null;

/* ----- Walkthrough player: poster + play button (no autoplay, nothing heavy loads until asked) ----- */
function renderPlayer(p) {
  const media = document.getElementById("case-media");
  media.innerHTML = "";
  const box = document.createElement("div");
  box.className = "player";
  if (p.ratio) box.style.aspectRatio = p.ratio;
  box.innerHTML = `${(p.poster || p.image) ? `<img class="player__poster" src="${p.poster || p.image}" alt="">` : ""}
    <button class="player__play" type="button" aria-label="Play ${p.title} walkthrough" data-cursor-view>
      <span class="player__pill">
        <span class="player__icon"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>
        <span class="player__label">Play walkthrough<small>${p.dur}</small></span>
      </span>
    </button>`;
  media.appendChild(box);
  box.querySelector(".player__play").addEventListener("click", () => {
    const v = document.createElement("video");
    v.src = p.video; v.controls = true; v.loop = true; v.playsInline = true; v.autoplay = true; v.preload = "auto";
    v.setAttribute("aria-label", `${p.title} interface walkthrough`);
    if (p.poster || p.image) v.poster = p.poster || p.image;
    box.replaceChildren(v);
    v.focus({ preventScroll: true });
    v.play().catch(() => {});
  });
}

/* ----- Key screens gallery ----- */
const shotsEl = document.getElementById("case-shots");
function renderShots(p) {
  if (!p.shots || !p.shots.length) { shotsEl.hidden = true; shotsEl.innerHTML = ""; return; }
  shotsEl.hidden = false;
  const item = (s, i) => `
      <li><button class="shot" type="button" data-i="${i}" aria-label="Open screen ${i + 1} of ${p.shots.length}: ${s.cap}">
        <span class="shot__img"><img src="${s.src}" alt="" loading="lazy" decoding="async"></span>
        <span class="shot__cap">${s.cap}</span>
      </button></li>`;
  const idx = p.shots.map((s, i) => ({ s, i }));
  const desk = idx.filter((x) => x.s.view !== "mobile"), mob = idx.filter((x) => x.s.view === "mobile");
  const nav = `<span class="shots__nav"><button type="button" class="shots__arrow" data-dir="-1" aria-label="Previous screens">\u2190</button><button type="button" class="shots__arrow" data-dir="1" aria-label="Next screens">\u2192</button></span>`;
  const group = (label, list, cls) => !list.length ? "" : `
    <div class="shots__group"><h4>${label}</h4><span class="shots__count">${list.length} ${list.length === 1 ? "screen" : "screens"}</span>${nav}</div>
    <ul class="shots ${cls}" role="list" data-n="${list.length}">${list.map((x) => item(x.s, x.i)).join("")}</ul>`;
  shotsEl.innerHTML = `<div class="shots__head"><h3>Key screens</h3><span>${p.shots.length} screens · tap to zoom</span></div>${group("Desktop", desk, "")}${group("Responsive", mob, "shots--r")}`;
}
function updateShotNav() {
  shotsEl.querySelectorAll(".shots").forEach((u) => {
    const nv = u.previousElementSibling && u.previousElementSibling.querySelector(".shots__nav");
    if (nv) nv.style.visibility = u.scrollWidth > u.clientWidth + 2 ? "" : "hidden";
  });
}
window.addEventListener("resize", updateShotNav);
shotsEl.addEventListener("click", (e) => {
  const arrow = e.target.closest(".shots__arrow");
  if (arrow) {
    const list = arrow.closest(".shots__group").nextElementSibling;
    const card = list.querySelector("li");
    list.scrollBy({ left: +arrow.dataset.dir * (card.offsetWidth + 16), behavior: reducedMotion ? "auto" : "smooth" });
    return;
  }
  const b = e.target.closest(".shot");
  if (b) openLightbox(activeCase, +b.dataset.i, b);
});

/* ----- Lightbox ----- */
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector(".lightbox__img");
const lbCap = lb.querySelector(".lightbox__cap");
const lbCount = lb.querySelector(".lightbox__count");
let lbProject = -1, lbIdx = 0, lbOpener = null;
function showShot(i) {
  const list = PROJECTS[lbProject].shots;
  lbIdx = (i + list.length) % list.length;
  lbImg.src = list[lbIdx].src;
  lbImg.alt = list[lbIdx].cap;
  lbCap.textContent = list[lbIdx].cap;
  lbCount.textContent = `${lbIdx + 1} / ${list.length}`;
  [lbIdx + 1, lbIdx - 1].forEach((j) => { new Image().src = list[(j + list.length) % list.length].src; });
}
function openLightbox(pi, i, opener) {
  lbProject = pi; lbOpener = opener;
  lb.hidden = false;
  showShot(i);
  lb.querySelector(".lightbox__close").focus({ preventScroll: true });
}
function closeLightbox() {
  lb.hidden = true; lbProject = -1;
  lbImg.removeAttribute("src");
  if (lbOpener) lbOpener.focus({ preventScroll: true });
}
lb.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
lb.querySelector(".lightbox__prev").addEventListener("click", () => showShot(lbIdx - 1));
lb.querySelector(".lightbox__next").addEventListener("click", () => showShot(lbIdx + 1));
lb.querySelector(".lightbox__stage").addEventListener("click", (e) => { if (e.target === e.currentTarget) closeLightbox(); });
(function swipe() {
  const stage = lb.querySelector(".lightbox__stage");
  let x0 = null;
  const down = new Set();
  stage.addEventListener("pointerdown", (e) => { down.add(e.pointerId); x0 = down.size === 1 ? e.clientX : null; });
  stage.addEventListener("pointerup", (e) => {
    down.delete(e.pointerId);
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) showShot(lbIdx + (dx < 0 ? 1 : -1));
  });
  stage.addEventListener("pointercancel", (e) => { down.delete(e.pointerId); x0 = null; });
})();

function trapTab(e, container) {
  const f = [...container.querySelectorAll("button, a[href]")].filter((el) => !el.disabled && el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

function openCase(idx, { focus = true } = {}) {
  clearTimeout(hideTimer); clearTimeout(nextTimer);
  const p = PROJECTS[idx];
  activeCase = idx;
  document.getElementById("case-ref").textContent = `${String(idx + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")} — ${p.ref}`;
  document.getElementById("case-title").textContent = p.title;
  document.getElementById("case-year").textContent = p.year;
  document.getElementById("case-role").textContent = p.role;
  document.getElementById("case-scope").textContent = p.scope;
  document.getElementById("case-platform").textContent = p.platform || "Desktop · Responsive";
  document.getElementById("case-tags").innerHTML = p.tags.map((t) => `<li>${t}</li>`).join("");

  renderPlayer(p);
  renderShots(p);

  document.getElementById("case-body").innerHTML = Object.entries(p.sections)
    .map(([h, body]) => `<section class="case__section"><h3>${h}</h3><p>${body}</p></section>`).join("");
  document.getElementById("case-next-title").textContent = PROJECTS[(idx + 1) % PROJECTS.length].title;

  caseEl.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(updateShotNav));
  requestAnimationFrame(() => requestAnimationFrame(() => caseEl.classList.add("is-open")));
  document.body.classList.add("case-open");
  document.documentElement.classList.add("case-open");
  /* once the overlay has finished sliding in, hide the page behind it so nothing of it can show through gaps */
  clearTimeout(readyTimer);
  readyTimer = setTimeout(() => document.body.classList.add("case-ready"), 650);
  caseScroll.scrollTop = 0;
  if (focus) lastFocus = document.activeElement;
  document.getElementById("case-close").focus({ preventScroll: true });
}
function closeCase() {
  clearTimeout(readyTimer); clearTimeout(nextTimer);
  document.body.classList.remove("case-ready");
  document.documentElement.classList.remove("case-open");
  caseEl.classList.remove("is-open");
  document.body.classList.remove("case-open");
  const media = document.getElementById("case-media");
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => { if (activeCase === -1) { caseEl.hidden = true; media.innerHTML = ""; } }, 650);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
  activeCase = -1;
}
cards.addEventListener("click", (e) => { const b = e.target.closest(".pcard__btn"); if (b) openCase(+b.dataset.project); });
document.getElementById("case-close").addEventListener("click", closeCase);
document.getElementById("case-next").addEventListener("click", () => {
  const n = (activeCase + 1) % PROJECTS.length;
  clearTimeout(readyTimer);
  document.body.classList.remove("case-ready");
  caseEl.classList.remove("is-open");
  clearTimeout(nextTimer);
  nextTimer = setTimeout(() => openCase(n, { focus: false }), 620);
});
document.addEventListener("keydown", (e) => {
  if (lbProject !== -1) {
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") showShot(lbIdx + 1);
    else if (e.key === "ArrowLeft") showShot(lbIdx - 1);
    else if (e.key === "Tab") trapTab(e, lb);
    return;
  }
  if (activeCase === -1) return;
  if (e.key === "Escape") { closeCase(); return; }
  if (e.key === "Tab") trapTab(e, caseEl);
});

/* ============ Scroll reveals + stat counters ============ */
function countUp(el) {
  const target = +el.dataset.count, suffix = el.dataset.suffix || "";
  if (reducedMotion) { el.textContent = target + suffix; return; }
  const start = performance.now(), dur = 1200;
  (function step(now) {
    const k = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (k < 1) requestAnimationFrame(step);
  })(start);
}
const io = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in-view");
  en.target.querySelectorAll("[data-count]").forEach(countUp);
  io.unobserve(en.target);
}), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ============ Contact form (mailto — sin backend) ============ */
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target; let ok = true;
  ["name", "email", "message"].forEach((n) => {
    const el = f.elements[n];
    const bad = !el.value.trim() || (n === "email" && !/^\S+@\S+\.\S+$/.test(el.value));
    el.classList.toggle("is-invalid", bad); if (bad) ok = false;
  });
  if (!ok) return;
  const subject = f.elements.subject.value.trim() || "Project inquiry";
  const body = `${f.elements.message.value}\n\n— ${f.elements.name.value} (${f.elements.email.value})`;
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

/* ============ Custom cursor ============ */
const cursor = document.querySelector(".cursor");
if (finePointer && !reducedMotion) {
  document.body.classList.add("has-cursor");
  let cx = -100, cy = -100, tx = -100, ty = -100;
  document.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; });
  (function frame() {
    cx += (tx - cx) * 0.35; cy += (ty - cy) * 0.35;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(frame);
  })();
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("[data-cursor-view]")) { cursor.classList.add("is-view"); cursor.classList.remove("is-hover"); }
    else if (e.target.closest("a, button, [data-cursor]")) { cursor.classList.add("is-hover"); cursor.classList.remove("is-view"); }
    else cursor.classList.remove("is-hover", "is-view");
  });

  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.style.transition = "transform .4s cubic-bezier(0.22, 1, 0.36, 1)";
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = "translate(0,0)"; });
  });
}
