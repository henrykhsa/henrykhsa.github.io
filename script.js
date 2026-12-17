/* Henrique S. Araújo — Portfólio
   - PT/EN language toggle (dictionary)
   - Scroll reveal animations (IntersectionObserver)
   - Dynamic footer year
*/
(function () {
  "use strict";

  /* ---------- English dictionary (PT is the default in the HTML) ---------- */
  var EN = {
    skip: "Skip to content",
    nav_laurus: "Laurus",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_experience: "Experience",
    nav_contact: "Contact",

    hero_status: "Open to junior full-stack and internship roles · remote or hybrid",
    hero_role: "<em>Full Stack</em> Developer",
    hero_pitch: "I build complete web products — from the database to the interface. My main project is <strong>Laurus</strong>, a modular SaaS platform I created on my own that is already in production.",
    cta_laurus: "See Laurus live",
    cta_contact: "Get in touch",
    hero_location: "Sumaré, São Paulo — Brazil",
    hero_education: "Computer Science (Estácio, 2024–2027)",

    laurus_eyebrow: "Case study · Featured project",
    laurus_badge: "in production",
    laurus_lead: "A multi-tenant SaaS that connects lodging, dining, delivery and billing in a single operation. I designed and built the entire product on my own — it evolved from my earlier project, Hotel SaaS PMS — with automated production deploys and 360+ commits of continuous evolution.",
    laurus_problem_title: "The problem",
    laurus_problem_text: "Lodging and food operations live fragmented: reservations in spreadsheets and notebooks, paper order slips that go missing, delivery orders lost in WhatsApp, and a cash register that never balances on the first count. Every area in a different place means double-checking, rework and lost orders.",
    laurus_solution_title: "The solution",
    laurus_solution_text: "One single operation, straight in the browser: reservations, housekeeping and finance in the same panel; tables, order slips and cash shifts with end-of-shift reconciliation; delivery orders that alert the panel until accepted; and dining consumption posted straight to the guest's bill. Companies join through an approval-based onboarding and access the modules they subscribed to. Each module works on its own — and gets better together.",
    laurus_modules_title: "Three modules, one product",
    mod_pms_name: "Lodging management",
    mod_pms_1: "Reservation map with check-in and check-out in seconds",
    mod_pms_2: "Housekeeping: daily cleaning and maintenance queue",
    mod_pms_3: "Cash shifts, night audit and full traceability",
    mod_pos_name: "Dining & counter",
    mod_pos_1: "Tables, order slips and orders connected to the register",
    mod_pos_2: "Opening, closing and reconciliation of every shift",
    mod_pos_3: "Dining consumption posted straight to the guest's bill",
    mod_del_1: "New orders alert the panel until someone accepts them",
    mod_del_2: "Same product catalog across POS, counter and delivery",
    mod_del_3: "Fewer lost orders, more completed sales",
    laurus_eng_title: "Engineering highlights",
    eng_1_title: "Modular multi-tenant architecture",
    eng_1_text: "PMS, POS, delivery, billing and payments modules on multi-schema PostgreSQL (auth, pms, pos, delivery, billing, payments), with per-company data isolation and per-tenant configuration.",
    eng_2_title: "Server-validated RBAC",
    eng_2_text: "Role permissions checked on the server for every action, with a documented permission matrix — and sensitive actions, such as deleting a guest, require password reconfirmation.",
    eng_3_title: "Security and audit",
    eng_3_text: "An audit trail of who did what and when, sessions invalidated on password change, password reset with hashed short-lived tokens, rate limiting on public routes, and internal security audits with fixes applied.",
    eng_4_title: "Connected delivery",
    eng_4_text: "Public per-store menu, online checkout and order tracking, with panel alerts until acceptance and webhook integration with order reconciliation.",
    eng_5_title: "Transactional, tested finance",
    eng_5_text: "Database transactions across folio, cash-register and payment flows, encrypted gateway credentials, and unit tests (Vitest) over fee, routing, split and payout rules — the payments architecture is ready for gateway integration.",
    eng_6_title: "Automated production deploys",
    eng_6_text: "GitHub Actions publishes on every push: a standalone Next.js build in Docker, running on Oracle Cloud. Day to day, it runs in the browser on computer, tablet and phone, with nothing to install.",
    laurus_stack_label: "Stack",
    laurus_note: "Status: in production, constantly evolving. Current roadmap: CI quality gates, versioned migrations and a real payment-gateway integration.",
    cta_visit: "Visit uselaurus.com",

    projects_eyebrow: "More code",
    projects_title: "Other projects",
    projects_lead: "Public and study projects on my GitHub — APIs, interfaces and programming fundamentals.",
    proj1_title: "Pokémon data API",
    proj1_text: "An application that consumes a public Pokémon data API, with search and information display — practice with REST API consumption, JSON handling and dynamic interfaces.",
    proj_link: "View on GitHub",
    proj2_title: "AI Web Assistant",
    proj2_text: "A web assistant built with pure HTML, CSS and JavaScript, no frameworks — a chat interface with AI integration in the browser.",
    proj_link2: "View on GitHub",
    proj3_title: "Academic & practice projects",
    proj3_text: "Coursework and continuous-study projects — programming logic, object-oriented programming and fundamentals in C, Java and TypeScript.",
    proj_link3: "View on GitHub",
    proj4_title: "Zun — delivery ecosystem",
    proj4_text: "A growing set of delivery applications: customer web, driver app, dashboard and merchant area, backend, and a React Native/Expo customer mobile app connected to the Laurus ecosystem.",
    proj_link4: "View on GitHub",

    skills_eyebrow: "Toolbox",
    skills_title: "Skills",
    skills_main: "Main stack",
    skills_additional: "Additional knowledge",
    skills_additional_note: "Foundation from studies and academic projects.",
    skills_languages: "Languages",
    lang_pt: "Portuguese",
    lang_pt_level: "Native",
    lang_en: "English",
    lang_en_level: "Professional working",
    lang_es: "Spanish",
    lang_es_level: "Elementary",

    exp_eyebrow: "Journey",
    exp_title: "Experience",
    exp_lead: "Before code, I operated the systems: PMS end-of-day closing and revenue reconciliation, reservation mapping, IT technical support and team training. That real-operations experience is what guides what I build today.",
    exp1_date: "2026 — present",
    exp1_text: "Logistics operation in Sumaré/SP: order checking, picking, labeling, dispatch and organization of a high-volume operation.",
    exp2_text: "Reservation mapping in a PMS system and IT technical support for the hotel; later, reception and team-training assistance.",
    exp3_role: "Logistics assistant",
    exp3_text: "Stock organization, order picking, cargo movement control, invoice issuing and delivery tracking in Campinas/SP.",
    exp4_text: "Front desk in Campinas/SP: guest service, receiving payments, selling stays and packages, and problem-solving.",
    exp5_role: "Night auditor",
    exp5_text: "Daily PMS end-of-day closing, revenue reconciliation across departments and payment methods, discrepancy correction, and nightly revenue, occupancy, ADR and RevPAR reports.",
    exp6_role: "Service lead",
    exp6_text: "Team organization, restaurant setup and closing, customer service, sales and problem-solving in Porto Seguro/BA.",
    exp7_text: "Customer service and reception, beverage sales and event-organization support in Trancoso/BA.",
    edu_title: "Education",
    edu_degree: "Bachelor's in Computer Science",
    edu_status: "(in progress)",

    contact_eyebrow: "Let's talk",
    contact_title: "Open to junior and internship roles in IT",
    contact_lead: "I'm looking for an opportunity as a junior full-stack developer or intern — remote or hybrid. If your team builds products with TypeScript, Next.js and Node.js, I want to be part of it.",

    footer_note: "Built with HTML, CSS and JavaScript — no frameworks, straight on GitHub Pages."
  };

  var TITLES = {
    pt: "Henrique S. Araújo — Desenvolvedor Full Stack",
    en: "Henrique S. Araújo — Full Stack Developer"
  };

  /* Store the original PT strings from the DOM */
  var nodes = document.querySelectorAll("[data-i18n]");
  var PT = {};
  nodes.forEach(function (el) {
    PT[el.getAttribute("data-i18n")] = el.innerHTML;
  });

  var toggle = document.getElementById("langToggle");
  var labels = document.querySelectorAll("[data-lang-label]");
  var current = "pt";

  try {
    var saved = window.localStorage.getItem("portfolio-lang");
    if (saved === "en" || saved === "pt") current = saved;
  } catch (e) { /* localStorage unavailable (e.g. some file:// contexts) */ }

  function applyLang(lang) {
    current = lang;
    var dict = lang === "en" ? EN : PT;
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.title = TITLES[lang];
    labels.forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-lang-label") === lang);
    });
    if (toggle) {
      toggle.setAttribute(
        "aria-label",
        lang === "en" ? "Mudar idioma para português" : "Switch language to English"
      );
    }
    try { window.localStorage.setItem("portfolio-lang", lang); } catch (e) {}
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      applyLang(current === "pt" ? "en" : "pt");
    });
  }
  if (current === "en") applyLang("en");

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
