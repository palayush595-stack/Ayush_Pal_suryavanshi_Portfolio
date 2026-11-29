const currentYear = document.getElementById("current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const projects = [
  {
    code: "PH", kind: "MBA team research · QTTM 509", title: "Maternal & Infant Mortality Trends in India",
    subtitle: "Implications for the Market for Maternal & Child Healthcare",
    summary: "Studies long-term movement in India’s maternal and child mortality indicators and considers what those trends may mean for healthcare services and planning.",
    objective: "Review India’s maternal mortality ratio (MMR), infant mortality rate (IMR) and under-five mortality rate (U5MR) from 2000 onward, summarize the data statistically, and interpret the trends in a healthcare-market context.",
    scope: "India-wide indicators from 2000 to the latest official periods available in the report, using government and international publications.",
    approach: "The team used published government and international secondary data, organized it for comparison, calculated descriptive statistics in Microsoft Excel, and created charts to communicate change over time.",
    contribution: "Contributed as an MBA team member to secondary-data sourcing, spreadsheet analysis, chart preparation and translating public-health trends into business context.",
    takeaway: "The report discusses planning implications for hospitals, clinics, insurers, diagnostics, medical-device firms and public-health decision-makers. It is an exploratory academic study, not a market-size forecast.",
    tools: ["Excel", "Secondary data", "Descriptive statistics", "Charts"],
    href: "QTTM%20CA%202.pdf", linkLabel: "Read the full report"
  },
  {
    code: "CF", kind: "MBA team research · FINM 542", title: "Sources of Finance: HUL, ITC & P&G India",
    subtitle: "A comparative corporate-finance study",
    summary: "Compares how three Indian consumer and healthcare businesses finance their operations, with attention to internal cash generation, borrowing and capital structure.",
    objective: "Examine Hindustan Unilever Limited’s financing pattern and compare it with ITC Limited and Procter & Gamble Hygiene and Health Care Limited.",
    scope: "Three Indian listed businesses, internal and external funding sources, capital-structure concepts and company-specific financial reporting context.",
    approach: "The report reviews secondary financial information and company disclosures, distinguishes internal funding from external finance, and uses corporate-finance theories to frame the comparison.",
    contribution: "Co-authored as part of the student team named on the report. The analysis treats the companies as educational case comparisons, not as investment recommendations.",
    takeaway: "The report highlights company-specific differences and flags an important comparability caveat: P&G’s FY 2024–25 reporting period covered nine months after a change in its financial year-end.",
    tools: ["Corporate finance", "Financial statements", "Comparative analysis", "Secondary research"],
    href: "CorporateFinanceCA.pdf", linkLabel: "Read the full report"
  },
  {
    code: "KM", kind: "Individual MBA research · ACCM 506", title: "KM Sugar Mills: Financial Performance & Ratio Analysis",
    subtitle: "Three-year review with Triveni Engineering as peer benchmark",
    summary: "Evaluates the financial position of K.M. Sugar Mills Ltd. in the context of India’s integrated sugar, distillery and co-generation industry.",
    objective: "Assess financial performance and identify areas of strength and risk across liquidity, profitability, solvency and operating efficiency.",
    scope: "KM Sugar Mills compared with Triveni Engineering & Industries across FY 2022–23, FY 2023–24 and FY 2024–25.",
    approach: "The report uses a comparative longitudinal design across FY 2022–23, FY 2023–24 and FY 2024–25, drawing on audited statements and annual reports for KM Sugar Mills and Triveni Engineering & Industries.",
    contribution: "Prepared as an individual MBA research report, including company and industry context, ratio analysis, interpretation, recommendations and conclusion.",
    takeaway: "The analysis connects ratio movements with sector realities such as seasonal working-capital needs, sugar operations, ethanol production and co-generation. The report supplies the detailed calculations and discussion.",
    tools: ["Financial statement analysis", "Ratio analysis", "Peer benchmarking", "Three-year comparison"],
    href: "KM%20Sugar%20Mills%20Report.pdf", linkLabel: "Read the full report"
  },
  {
    code: "RE", kind: "Individual MBA research paper · MGNM 500", title: "Renewable & Clean Energy",
    subtitle: "Impact of non-renewable energy on the environment and human life",
    summary: "Explores the environmental and human consequences associated with non-renewable energy, alongside the role and context of renewable and clean-energy alternatives.",
    objective: "Examine how energy choices connect to environmental change, public health and human wellbeing, and consider the significance of cleaner energy options.",
    scope: "Environmental impacts, effects on human life, clean-energy alternatives, published literature and field perspectives acknowledged in the report.",
    approach: "The research paper combines a review of published material with field-research perspectives; the report acknowledges input from energy professionals and survey respondents.",
    contribution: "Prepared as an individual MBA research paper for the Career Planning course, with sources and data acknowledged in the report.",
    takeaway: "The paper brings together environmental impacts—including pollution and climate-related concerns—and the human-life implications of energy systems.",
    tools: ["Research paper", "Literature review", "Field research", "Energy & sustainability"],
    href: "Carrer%20Planning%20CA-2.pdf", linkLabel: "Read the full paper"
  },
  {
    code: "TA", kind: "Team marketing project · MKTM 503", title: "Tote Ally: Brand the Unbranded",
    subtitle: "A campus-focused reusable canvas tote concept",
    summary: "Develops a brand and go-to-market concept for durable, hand-customized canvas totes positioned as a practical, reusable alternative to disposable carry bags.",
    objective: "Define a clear audience and value proposition for students, young professionals and eco-conscious shoppers seeking a useful, distinctive everyday bag.",
    scope: "A reusable canvas tote concept, audience segmentation, campus reach, brand identity, product decisions, packaging and modelled unit economics.",
    approach: "The team developed segmentation, targeting and positioning, brand identity, product and packaging choices, campus selling and basic unit economics. The report lists an illustrative selling price of ₹300 and estimated per-unit costs totaling ₹155.",
    contribution: "Co-created the marketing assignment with the student team listed in the report, connecting customer needs, product attributes, brand story and channel choices.",
    takeaway: "The report positions durability, hand-applied design, reusable materials and direct campus reach as differentiators. Its unit economics are presented as the assignment’s model, not a verified ongoing business result.",
    tools: ["STP strategy", "Brand positioning", "Product concept", "Unit economics"],
    href: "Tote_Ally_CA_Report.pdf", linkLabel: "Read the full report"
  },
  {
    code: "SP", kind: "Exploratory research & evaluation report", title: "Sun Pharma: Research & Evaluation",
    subtitle: "Survey findings, organizational behaviour and HRM solutions",
    summary: "A three-page research-poster report organized around problem diagnosis, quantitative and survey findings, organizational-behaviour dimensions, and a human-resources response roadmap.",
    objective: "Structure an exploratory evaluation of the case through research questions, survey evidence and organizational context.",
    scope: "Problem diagnosis, quantitative and survey findings, organizational-behaviour dimensions, VUCA context, HRM interventions and managerial takeaways.",
    approach: "The report outlines a methodological framework, a quantitative data and survey-findings section, a VUCA-based discussion of organizational-behaviour dimensions, and an HRM solutions roadmap.",
    contribution: "The supplied report documents the research and evaluation framework; individual contribution details are not specified in the file.",
    takeaway: "The work connects diagnosis and evidence to practical people-management interventions, with managerial implications and MBA takeaways.",
    tools: ["Exploratory research", "Survey analysis", "Organizational behaviour", "HRM"],
    href: "pharma/Sun%20Pharma%20Poster%20Report.pdf", linkLabel: "Read the full report",
    posterHref: "pharma/POSTER%20SUN%20PHARMA.jpeg"
  }
];

const projectGrid = document.getElementById("project-grid");
const projectPosition = document.getElementById("project-position");
const projectCarousel = document.getElementById("project-carousel");
let activeProjectIndex = 0;

function renderProject(index, direction = "right") {
  if (!projectGrid) return;

  const project = projects[index];
  if (!project) return;

  projectGrid.innerHTML = `
    <article class="project-card project-card-${index} project-entering-from-${direction}">
      <header class="project-card-header">
        <span class="project-symbol" aria-hidden="true">${project.code}</span>
        <span class="project-kind">${project.kind}</span>
      </header>
      <h3>${project.title}</h3>
      <p class="project-card-subtitle">${project.subtitle}</p>
      <p class="project-card-summary">${project.summary}</p>
      <div class="project-card-tags">${project.tools.map((tool) => `<span>${tool}</span>`).join("")}</div>
      <div class="project-key-points">
        <h4>Five key points</h4>
        <ol>
          <li>
            <span class="project-point-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4V2M20 12h2M12 20v2M4 12H2"/></svg></span>
            <strong>Objective</strong><p>${project.objective}</p>
          </li>
          <li>
            <span class="project-point-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 6.5c3.8 2.2 12.9 2.2 16.8 0M5.6 17.5c3.8-2.2 12.9-2.2 16.8 0"/></svg></span>
            <strong>Scope</strong><p>${project.scope}</p>
          </li>
          <li>
            <span class="project-point-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 17c4 0 4-10 8-10s4 10 8 10"/><circle cx="4" cy="17" r="2"/><circle cx="20" cy="17" r="2"/><path d="M12 7V3"/></svg></span>
            <strong>Approach</strong><p>${project.approach}</p>
          </li>
          <li>
            <span class="project-point-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20c0-4 2.4-6 6-6s6 2 6 6M14 15c3.8 0 6 1.7 6 5"/></svg></span>
            <strong>Contribution</strong><p>${project.contribution}</p>
          </li>
          <li>
            <span class="project-point-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 4h8v4a4 4 0 0 1-8 0V4Z"/><path d="M8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 12v4M8 20h8M9 16h6v4H9z"/></svg></span>
            <strong>Outcome &amp; relevance</strong><p>${project.takeaway}</p>
          </li>
        </ol>
      </div>
      <div class="project-resource-links">
        <a class="project-report-link" href="${project.href}" target="_blank" rel="noopener noreferrer">
          ${project.linkLabel} <span aria-hidden="true">↗</span>
        </a>
        ${project.posterHref ? `<a class="project-report-link project-poster-link" href="${project.posterHref}" target="_blank" rel="noopener noreferrer">View project poster <span aria-hidden="true">↗</span></a>` : ""}
      </div>
    </article>`;

  activeProjectIndex = index;
  if (projectPosition) {
    projectPosition.textContent = `${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
  }

  const card = projectGrid.querySelector(".project-card");
  requestAnimationFrame(() => requestAnimationFrame(() => card?.classList.add("is-visible")));
}

function changeProject(direction) {
  const step = direction === "right" ? 1 : -1;
  const nextIndex = (activeProjectIndex + step + projects.length) % projects.length;
  renderProject(nextIndex, direction);
}

document.getElementById("project-previous")?.addEventListener("click", () => changeProject("left"));
document.getElementById("project-next")?.addEventListener("click", () => changeProject("right"));
projectCarousel?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") changeProject("left");
  if (event.key === "ArrowRight") changeProject("right");
});

renderProject(activeProjectIndex);

const certificates = [
  {
    title: "Microsoft Excel Beginners To Advanced",
    code: "EX", category: "data", categoryLabel: "Microsoft Excel", issuer: "Skill Course",
    date: "October 15, 2026", duration: "Skill course", image: "MS_EXCEL.jpeg",
    summary: "Completed structured Microsoft Excel training covering spreadsheet operations from foundational techniques to advanced practical use.",
    area: "Data & spreadsheets", skills: ["Microsoft Excel", "Data analysis", "Pivot charts", "Spreadsheets"]
  },
  {
    title: "Agentic AI",
    code: "AA", category: "technology", categoryLabel: "Artificial intelligence", issuer: "Ernst & Young",
    date: "November 19, 2026", duration: "2 hours", image: "AGENTIC_AI.jpeg",
    summary: "Completed an applied learning program on agentic artificial intelligence concepts and practical AI-driven workflows.",
    area: "Agentic AI", skills: ["Agentic AI", "AI workflows", "Automation", "Digital productivity"]
  },
  {
    title: "AI Literacy Essentials",
    code: "AL", category: "technology", categoryLabel: "Artificial intelligence", issuer: "Ernst & Young",
    date: "September 14, 2026", duration: "2 hours", image: "AI_literacy_Essentials.jpeg",
    summary: "Built foundational knowledge of artificial intelligence, responsible use and practical workplace applications.",
    area: "AI literacy", skills: ["AI fundamentals", "Responsible use", "Digital literacy", "Innovation"]
  },
  {
    title: "AI Powered Cybersecurity",
    code: "CS", category: "technology", categoryLabel: "Cybersecurity", issuer: "Ernst & Young",
    date: "October 16, 2026", duration: "2 hours", image: "AI_CYBERSECURITY.jpeg",
    summary: "Explored AI-powered cybersecurity concepts and how technology supports risk awareness and digital safety.",
    area: "Cybersecurity", skills: ["Cybersecurity", "AI security", "Risk awareness", "Digital safety"]
  },
  {
    title: "AI Creativity",
    code: "AC", category: "technology", categoryLabel: "Artificial intelligence", issuer: "Ernst & Young",
    date: "Date not visible", duration: "2 hours", image: "AI_CREATIVITY.jpeg",
    summary: "Developed an understanding of using artificial intelligence as a creative tool for ideation and content development.",
    area: "AI creativity", skills: ["Generative AI", "Ideation", "Creative thinking", "Content"]
  },
  {
    title: "AI for Career Readiness",
    code: "CR", category: "professional", categoryLabel: "Career development", issuer: "Ernst & Young",
    date: "November 25, 2026", duration: "2 hours", image: "AI_CARRER.jpeg",
    summary: "Explored how AI capabilities can support career preparation, professional communication and workplace readiness.",
    area: "Career readiness", skills: ["Career readiness", "AI tools", "Professional skills", "Communication"]
  },
  {
    title: "Responsible AI & Ethics",
    code: "AE", category: "professional", categoryLabel: "Responsible technology", issuer: "Ernst & Young",
    date: "November 24, 2026", duration: "2 hours", image: "AI&ETHICS.jpeg",
    summary: "Learned core principles for responsible and ethical AI use, including trust, accountability and informed decision-making.",
    area: "AI ethics", skills: ["Responsible AI", "Ethics", "Trust", "Accountability"]
  },
  {
    title: "Design Thinking & UX/UI Fundamentals",
    code: "UX", category: "professional", categoryLabel: "Design", issuer: "Ernst & Young",
    date: "October 29, 2026", duration: "2 hours", image: "DESIGN_UI&UX.jpeg",
    summary: "Introduced design thinking and UX/UI fundamentals for understanding users and developing thoughtful digital experiences.",
    area: "UX/UI design", skills: ["Design thinking", "UX/UI", "User research", "Wireframing"]
  },
  {
    title: "AI in Spreadsheets",
    code: "AS", category: "data", categoryLabel: "Artificial intelligence", issuer: "Ernst & Young",
    date: "October 7, 2026", duration: "2 hours", image: "AI_SPEARDSHEET.jpeg",
    summary: "Applied AI-enhanced spreadsheet capabilities to improve data work, analysis and spreadsheet productivity.",
    area: "AI & spreadsheets", skills: ["AI spreadsheets", "Data analysis", "Automation", "Excel"]
  },
  {
    title: "AI for Productivity",
    code: "AP", category: "technology", categoryLabel: "Artificial intelligence", issuer: "Ernst & Young",
    date: "September 18, 2026", duration: "2 hours", image: "Ai_PRODCUTIVITY_.jpeg",
    summary: "Used artificial intelligence tools and methods to improve efficiency across common study and professional tasks.",
    area: "AI productivity", skills: ["AI tools", "Prompting", "Automation", "Workflows"]
  },
  {
    title: "Environmental, Social, and Governance (ESG) Disclosure for Financial Decision-Making",
    code: "ES", category: "business", categoryLabel: "ESG", issuer: "LinkedIn Learning",
    date: "November 3, 2026", duration: "50 minutes", image: "ESG.jpeg",
    summary: "Examined ESG disclosure concepts and their relevance to financial decision-making and organizational evaluation.",
    area: "ESG & finance", skills: ["ESG", "Financial decisions", "Governance", "Sustainability"]
  },
  {
    title: "Entrepreneurship & Innovation",
    code: "EI", category: "business", categoryLabel: "Entrepreneurship", issuer: "Ernst & Young",
    date: "November 22, 2026", duration: "2 hours", image: "ENTERPRENEURSHIP.jpeg",
    summary: "Explored principles of entrepreneurship and innovation for identifying opportunities and developing new solutions.",
    area: "Entrepreneurship", skills: ["Entrepreneurship", "Innovation", "Opportunity analysis", "Strategy"]
  },
  {
    title: "Information & Media Literacy",
    code: "ML", category: "professional", categoryLabel: "Media literacy", issuer: "Ernst & Young",
    date: "October 30, 2026", duration: "2 hours", image: "INFORMATION_MEDIA.jpeg",
    summary: "Built skills to evaluate media information, recognize reliable sources and communicate findings responsibly.",
    area: "Media literacy", skills: ["Critical thinking", "Source evaluation", "Communication", "Fact checking"]
  },
  {
    title: "Prompt Engineering for Study and Work",
    code: "PE", category: "technology", categoryLabel: "Generative AI", issuer: "Ernst & Young",
    date: "October 1, 2026", duration: "2 hours", image: "PRMT_ENG_STUDY.jpeg",
    summary: "Learned structured prompt engineering methods for generating clearer and more useful results in study and work contexts.",
    area: "Prompt engineering", skills: ["Prompt design", "Generative AI", "Context", "AI workflows"]
  },
  {
    title: "Sales Forecasting",
    code: "SF", category: "business", categoryLabel: "Sales analytics", issuer: "LinkedIn Learning",
    date: "November 28, 2026", duration: "49 minutes", image: "SALES_FORECASTING.jpeg",
    summary: "Completed learning on sales forecasting approaches used to estimate demand and support planning decisions.",
    area: "Sales forecasting", skills: ["Sales forecasting", "Demand analysis", "Planning", "Analytics"]
  },
  {
    title: "Operations Management Foundations",
    code: "OM", category: "business", categoryLabel: "Operations", issuer: "LinkedIn Learning",
    date: "November 27, 2026", duration: "2 hours 13 minutes", image: "OPERATION_MANGEMENT_SYSTEM.jpeg",
    summary: "Learned core operations management concepts for organizing processes, resources and organizational performance.",
    area: "Operations", skills: ["Operations management", "Process planning", "Resources", "Efficiency"]
  },
  {
    title: "Community Work Certificate",
    code: "CW", category: "professional", categoryLabel: "Community service", issuer: "DEV Foundation",
    date: "October 10, 2026", duration: "13 days", image: "Screenshot 2026-11-29 185012.png",
    summary: "Recognized for supporting community welfare activities and social awareness campaigns as a volunteer support worker at DEV Foundation.",
    area: "Community service", skills: ["Volunteer work", "Social awareness", "Public relations", "Community engagement"]
  }
];

const certificateGrid = document.getElementById("certificate-grid");
const certificateModal = document.getElementById("certificate-modal");

function renderCertificates(filter = "all") {
  if (!certificateGrid) return;

  certificateGrid.innerHTML = certificates
    .map((certificate, index) => {
      const hidden = filter !== "all" && certificate.category !== filter;
      return `
        <li class="cert-card cert-card-${certificate.category}${hidden ? " is-hidden" : ""}">
          <div class="cert-card-top">
            <span class="cert-code">${certificate.code}</span>
          </div>
          <div>
            <span class="cert-category">${certificate.categoryLabel}</span>
            <h3>${certificate.title}</h3>
            <p>${certificate.summary}</p>
          </div>
          <button class="cert-view" type="button" data-certificate="${index}" aria-label="View details for ${certificate.title}">
            View certificate <span aria-hidden="true">↗</span>
          </button>
        </li>`;
    })
    .join("");
}

function openCertificate(index) {
  const certificate = certificates[index];
  if (!certificate || !certificateModal) return;

  document.getElementById("certificate-modal-category").textContent = certificate.categoryLabel;
  document.getElementById("certificate-modal-title").textContent = certificate.title;
  document.getElementById("certificate-modal-summary").textContent = certificate.summary;
  document.getElementById("certificate-modal-area").textContent = certificate.area;
  document.getElementById("certificate-modal-preview").src = certificate.image;
  document.getElementById("certificate-modal-preview").alt = `${certificate.title} certificate`;
  document.getElementById("certificate-modal-issuer").textContent = certificate.issuer;
  document.getElementById("certificate-modal-date").textContent = certificate.date;
  document.getElementById("certificate-modal-duration").textContent = certificate.duration;
  document.getElementById("certificate-modal-skills").innerHTML = certificate.skills
    .map((skill) => `<span>${skill}</span>`)
    .join("");

  if (typeof certificateModal.showModal === "function") {
    certificateModal.showModal();
  } else {
    certificateModal.setAttribute("open", "");
  }
}

renderCertificates();

document.querySelectorAll(".cert-filter").forEach((filterButton) => {
  filterButton.addEventListener("click", () => {
    document.querySelectorAll(".cert-filter").forEach((button) => button.classList.remove("is-active"));
    filterButton.classList.add("is-active");
    renderCertificates(filterButton.dataset.filter);
  });
});

certificateGrid?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-certificate]");
  if (button) openCertificate(Number(button.dataset.certificate));
});

certificateModal?.querySelector(".certificate-modal-close")?.addEventListener("click", () => certificateModal.close());
document.getElementById("certificate-modal-preview")?.addEventListener("click", (event) => {
  if (event.currentTarget.src) window.open(event.currentTarget.src, "_blank", "noopener,noreferrer");
});
certificateModal?.addEventListener("click", (event) => {
  if (event.target === certificateModal) certificateModal.close();
});

const experienceLetterModal = document.getElementById("experience-letter-modal");

document.getElementById("experience-letter-open")?.addEventListener("click", () => {
  experienceLetterModal?.showModal();
});
experienceLetterModal?.querySelector(".experience-letter-modal-close")?.addEventListener("click", () => {
  experienceLetterModal.close();
});
experienceLetterModal?.addEventListener("click", (event) => {
  if (event.target === experienceLetterModal) experienceLetterModal.close();
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll([
    ".section-head",
    ".about-grid > *",
    ".timeline li",
    ".extracurricular-card",
    ".competitive-exam-card",
    ".skill-category",
    ".project-controls",
    ".cert-toolbar",
    ".cert-card",
    ".contact-box",
    ".footer-contact-heading",
    ".footer-contact-links a",
  ].join(","));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

  document.documentElement.classList.add("has-scroll-reveal");
  revealTargets.forEach((target, index) => {
    target.classList.add("scroll-reveal");
    target.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
    revealObserver.observe(target);
  });
}