import type {
  Education,
  Experience,
  Profile,
  Project,
  ProjectCategory,
  SkillGroup,
} from "@/types/portfolio";

export const profile: Profile = {
  name: "Ismail Daheeye",
  displayName: "IsmailDaheeye",
  title: "Software Developer",
  location: "Ottawa, ON, Canada",
  specialties: [
    "Full-Stack Products",
    "Client Systems",
    "Backend Services",
    "Testing",
    "Diagnostics",
  ],
  headline:
    "Building software where performance, reliability, and product craft come together.",
  summary:
    "I ship production systems across streaming clients, emergency-communications platforms, and full-stack products — from the Max app’s Nanite engine at Warner Bros. Discovery to a roommate-matching application built with React, Node.js, and MongoDB.",
  about: [
    "I’m a software developer with a Bachelor of Computer Science Honours (Co-op) from Carleton University. I work across client engines, backend services, and product interfaces, and I care about making complex systems easier to observe, test, and trust.",
    "At Warner Bros. Discovery I was a Software Developer Intern on the Lightbeam-Nanite team, contributing to Nanite, the client-side engine of the Max app: expanding test coverage, improving runtime performance, and shipping the App Initialisation Time Report so teams could catch startup regressions earlier. At Solacom I turned noisy, multi-file call logs and unstructured error handling into tools engineers could actually use.",
    "I combine systems thinking with hands-on full-stack craft — C++, C#, Python, React, TypeScript, and data stores — and I like work that has a clear user on the other side of the stack.",
  ],
  focusAreas: [
    "Client performance & observability",
    "Backend services & data modeling",
    "Full-stack product design",
    "Test suites & reliability",
    "Log analysis & diagnostics",
    "Matching and recommendation systems",
  ],
  github: "https://github.com/daheeye1011",
  linkedin: "https://linkedin.com/in/ismail-daheeye-32427822a",
  email: "Daheeye1011@gmail.com",
  resumeUrl: "/Ismail_Daheeye_Resume.pdf",
};

export const projects: Project[] = [
  {
    slug: "nanite-init-time-report",
    number: "01",
    featured: true,
    title: "Nanite App Initialisation Time Report",
    subtitle: "Flagship project",
    organization: "Warner Bros. Discovery · Max",
    year: "2024",
    status: "Shipped",
    description:
      "A production observability feature for Nanite, the client-side engine of the Max app. I designed and integrated the App Initialisation Time Report — services, command handlers, unit tests, and UI output — so teams could monitor startup performance and detect regressions faster.",
    longDescription: [
      "Warner Bros. Discovery’s Max app depends on Nanite, a C++ client engine where startup time is a product metric, not just an engineering concern. I joined the Ottawa Lightbeam-Nanite team as a Software Developer Intern and focused on making that engine more testable, more observable, and more stable at release.",
      "The App Initialisation Time Report connected new services and command handlers to UI output so engineers could see how long initialization took, where time was spent, and when a change had made things worse. I paired that with GTest coverage and cleanup across the Verification Suite.",
      "The work sat at the intersection of systems programming and product reliability: fewer silent regressions, faster diagnosis, and a clearer picture of how the client actually boots.",
    ],
    role: "Software Developer Intern",
    statValue: "8 mo",
    statLabel:
      "On the Lightbeam-Nanite team in Ottawa, from test suites to a shipped init-time report",
    tags: ["C++", "GTest", "Performance", "Observability"],
    categories: ["Professional", "Systems"],
    stack: ["C++", "GTest", "Git", "Client engine"],
    highlights: [
      "Built the Nanite App Initialisation Time Report end-to-end: services, command handlers, tests, and UI output.",
      "Improved test coverage and runtime performance of the Nanite client with refined GTest suites.",
      "Resolved critical bugs and removed redundant code in the Verification Suite.",
    ],
    href: "https://www.wbd.com/",
    accent: "#c45c26",
  },
  {
    slug: "iqscript-log-analysis",
    number: "02",
    featured: true,
    title: "IQscript Log Analysis Tool",
    subtitle: "Shipped",
    organization: "Solacom Technologies",
    year: "2023",
    status: "Shipped",
    description:
      "A Python search tool that parses and indexes multi-file IQscript logs so engineers can trace call interactions that were nearly impossible to locate by hand.",
    longDescription: [
      "Emergency-communications platforms generate dense, multi-file logs. Finding a single call path across them was slow enough that issues hid in the noise.",
      "I built a Python tool that parsed IQscript logs, indexed the relevant fields, and correlated entries across tens of thousands of records so engineers could follow a call from start to finish.",
      "The result was faster issue identification, more accurate troubleshooting, and a shorter path from a reported call-quality problem to a root cause.",
    ],
    role: "Junior Software Engineer",
    statValue: "10k+",
    statLabel: "Log records correlated across files to reconstruct call paths",
    tags: ["Python", "Log analysis", "Search", "Diagnostics"],
    categories: ["Professional", "Tools"],
    stack: ["Python", "Indexing", "Log parsing"],
    highlights: [
      "Parsed and indexed multi-file IQscript logs into a searchable tool.",
      "Correlated entries across tens of thousands of records.",
      "Reduced time spent diagnosing call-related issues.",
    ],
    href: "https://www.solacom.com/",
    accent: "#2f5d50",
  },
  {
    slug: "error-handling-platform",
    number: "03",
    featured: true,
    title: "Structured Error Handling Platform",
    subtitle: "Shipped",
    organization: "Solacom Technologies",
    year: "2023",
    status: "Shipped",
    description:
      "A reworked error-handling model in C# / .NET and MySQL, surfaced through Elasticsearch and Kibana, so support teams saw precise, grouped, actionable feedback instead of unstructured noise.",
    longDescription: [
      "The existing system treated errors as a flat stream. Patterns existed in the logs, but they were not modeled, stored, or shown in a way that helped anyone act.",
      "I analyzed system errors, grouped them by behavior, and defined a restructuring plan. Then I reworked the backend and MySQL schema so those groups were stored and tracked consistently, and exposed frontend-facing messages through Elasticsearch and Kibana.",
      "Support and engineering could finally see what kind of error they were looking at — and what to do next.",
    ],
    role: "Junior Software Engineer",
    statValue: "Grouped",
    statLabel:
      "Errors categorized, stored, and surfaced instead of left as unstructured logs",
    tags: ["C#", ".NET", "MySQL", "Elasticsearch"],
    categories: ["Professional", "Systems"],
    stack: ["C#", ".NET", "MySQL", "Elasticsearch", "Kibana"],
    highlights: [
      "Identified error patterns and defined a restructuring plan.",
      "Reworked backend and MySQL storage for consistent error groups.",
      "Surfaced actionable messages in Elasticsearch and Kibana.",
    ],
    href: "https://www.solacom.com/",
    accent: "#1e3a5f",
  },
  {
    slug: "roommate-matching",
    number: "04",
    featured: true,
    title: "Roommate Matching System",
    subtitle: "Full-stack product",
    organization: "Personal · GitHub",
    year: "2025",
    status: "Portfolio",
    description:
      "A full-stack roommate-matching application that evaluates compatibility through questionnaire analysis, weighted similarity scoring, and commute-based filtering — then lets people message, rate matches, and see where their commutes actually overlap.",
    longDescription: [
      "Roommate Matching System (May 2025 – Aug 2025) is a full-stack product built with React, TypeScript, Node.js, MongoDB, and Heroku. The goal was not a directory of listings. It was a three-step process that could tell two people whether sharing a home was realistic.",
      "I designed a structured 14-factor Likert-scale questionnaire covering lifestyle, habits, and living preferences, so comparisons were consistent instead of anecdotal. Those answers feed a weighted similarity score, then commute-based filtering cuts the list down to people whose days can actually line up.",
      "On top of ranking, the product includes real-time messaging, match-rating tools, and isochrone-intersection views from the TravelTime API — overlapping reachable areas on a map, so a “good match” also has to be a reachable one.",
    ],
    role: "Full-Stack Developer",
    statValue: "14-factor",
    statLabel:
      "Likert-scale questionnaire feeding weighted similarity and commute filtering",
    tags: ["React", "TypeScript", "Node.js", "MongoDB"],
    categories: ["Full-Stack"],
    stack: ["React", "TypeScript", "Node.js", "MongoDB", "Heroku", "TravelTime API"],
    highlights: [
      "Built a three-step matching flow: questionnaire analysis, weighted similarity scoring, and commute-based filtering.",
      "Designed a 14-factor Likert-scale questionnaire covering lifestyle, habits, and living preferences.",
      "Implemented real-time messaging, match-rating tools, and isochrone-intersection views using TravelTime geospatial commute data.",
    ],
    href: "https://github.com/daheeye1011/roommate-matching",
    accent: "#2c4a6b",
  },
  {
    slug: "retailflow",
    number: "05",
    featured: false,
    title: "RetailFlow",
    subtitle: "Full-stack product",
    organization: "Personal · Devpost",
    year: "2023",
    status: "Portfolio",
    description:
      "Retail management software for store operations, inventory, and sales — a React client paired with a dedicated server so teams can keep the floor and the back office in one workflow.",
    longDescription: [
      "RetailFlow is a full-stack product for independent retail operations: inventory, sales, and day-to-day store workflow in one place.",
      "The React UI is built for the floor — scannable, task-oriented, and fast to update. The server holds the operational model so inventory and sales stay consistent as the store moves.",
      "It was built as a complete client/server split, the same shape as production software: a UI that can evolve independently of the API that owns the data.",
    ],
    role: "Full-Stack Developer",
    statValue: "2 apps",
    statLabel: "React UI and Node server, designed as a paired product",
    tags: ["React", "Node", "Inventory", "Operations"],
    categories: ["Full-Stack"],
    stack: ["React", "Node.js", "REST APIs"],
    highlights: [
      "Designed store operations around inventory, sales, and workflow.",
      "Built a React client for day-to-day retail tasks.",
      "Paired it with a dedicated server for consistent operational data.",
    ],
    href: "https://github.com/daheeye1011/RetailFlow-react-ui",
    accent: "#8a3b2c",
  },
  {
    slug: "restaurant-ordering",
    number: "06",
    featured: false,
    title: "Restaurant Ordering System",
    subtitle: "Web product",
    organization: "Personal",
    year: "2023",
    status: "Portfolio",
    description:
      "A web ordering system for restaurant menus, carts, and order flow — built to take a guest from browsing to a confirmed order without a phone call in between.",
    longDescription: [
      "The Restaurant Ordering Web System is a guest-facing flow: browse a menu, build a cart, and place an order through the browser.",
      "The emphasis was on a clear information hierarchy — categories, items, modifiers — and a checkout path that does not lose state halfway through.",
      "It is a compact full-stack exercise in the same problems restaurants actually have: accuracy, speed, and a menu that stays readable on a phone.",
    ],
    role: "Full-Stack Developer",
    statValue: "End-to-end",
    statLabel: "Menu, cart, and order confirmation in one web flow",
    tags: ["Web", "Ordering", "UX", "Full-stack"],
    categories: ["Full-Stack"],
    stack: ["JavaScript", "HTML", "CSS"],
    highlights: [
      "Modeled menu browsing, cart, and order confirmation as one journey.",
      "Designed the interface for phone-first restaurant guests.",
      "Kept order state consistent from selection to checkout.",
    ],
    href: "https://github.com/daheeye1011/Restaurant-Ordering-Web-System",
    accent: "#6b4a2b",
  },
  {
    slug: "monopoly-deal",
    number: "07",
    featured: false,
    title: "Monopoly Deal",
    subtitle: "Game systems",
    organization: "Personal",
    year: "2022",
    status: "Portfolio",
    description:
      "A digital take on Monopoly Deal: card rules, turn state, and player actions encoded so the game can be played without a table — and without arguing about the rulebook.",
    longDescription: [
      "Monopoly Deal is a rules-heavy card game. Encoding it in software means turn order, property sets, action cards, and win conditions have to be explicit.",
      "This project was a systems problem disguised as a game: state machines, validation, and an interface that makes legal moves obvious.",
      "It was a way to practice modeling messy real-world rules in code without leaving the player to debug the deck.",
    ],
    role: "Software Developer",
    statValue: "Rules engine",
    statLabel: "Turn state, card actions, and win conditions modeled in code",
    tags: ["Game logic", "State", "UI"],
    categories: ["Full-Stack", "Systems"],
    stack: ["JavaScript", "Game state"],
    highlights: [
      "Encoded Deal rules as explicit game state rather than informal logic.",
      "Built player actions around legal moves instead of hidden exceptions.",
      "Practiced state-machine thinking in a familiar ruleset.",
    ],
    href: "https://github.com/daheeye1011/monoply-deal",
    accent: "#3d5a3a",
  },
  {
    slug: "voltroute-dynamics",
    number: "08",
    featured: false,
    title: "VoltRoute Dynamics",
    subtitle: "Routing systems",
    organization: "Personal",
    year: "2023",
    status: "Portfolio",
    description:
      "A routing and dynamics project focused on path-finding and operational flow — turning a network of points into a plan a vehicle, or a user, can actually follow.",
    longDescription: [
      "VoltRoute Dynamics explores routing: given a set of locations and constraints, produce a path that respects the model instead of a static list of stops.",
      "The interesting part is not drawing a line on a map. It is keeping the route honest as conditions change — order, distance, and the next best move.",
      "It sits in the same family of problems as logistics software: represent the world, then help someone move through it.",
    ],
    role: "Software Developer",
    statValue: "Network",
    statLabel: "Locations, constraints, and a path that can be recomputed",
    tags: ["Routing", "Algorithms", "Systems"],
    categories: ["Systems", "Tools"],
    stack: ["JavaScript", "Algorithms"],
    highlights: [
      "Modeled locations and constraints as a routing problem.",
      "Focused on recomputable paths rather than a single static itinerary.",
      "Treated logistics as a software design problem, not just a map.",
    ],
    href: "https://github.com/daheeye1011/voltroute-dynamics",
    accent: "#4a3d6b",
  },
];

export const experience: Experience[] = [
  {
    order: 1,
    company: "Warner Bros. Discovery",
    role: "Software Developer Intern · Lightbeam-Nanite Team",
    period: "Jan 2024 — Aug 2024",
    location: "Ottawa, ON",
    chapter: "Client systems",
    title: "Shipping inside the Max engine",
    summary:
      "Worked on Nanite, the client-side engine of the Max app: test coverage, runtime performance, a new initialisation-time report, and Verification Suite reliability.",
    bullets: [
      "Improved Nanite test coverage and runtime performance with C++ and GTest.",
      "Built and integrated the Nanite App Initialisation Time Report with services, command handlers, unit tests, and UI output.",
      "Resolved critical bugs and removed redundant code in the Verification Suite.",
      "Used Git branching, merging, and code integration in a collaborative engineering setting.",
    ],
  },
  {
    order: 2,
    company: "Solacom Technologies Inc.",
    role: "Junior Software Engineer",
    period: "May 2023 — Aug 2023",
    location: "Gatineau, QC",
    chapter: "Diagnostics",
    title: "Making call logs searchable",
    summary:
      "Built a Python tool that parsed and indexed multi-file IQscript logs, correlating tens of thousands of records so engineers could trace call interactions that were previously almost impossible to find.",
    bullets: [
      "Developed a searchable Python tool over multi-file IQscript logs.",
      "Correlated log entries across tens of thousands of records.",
      "Shortened the path from a call-quality issue to a traceable interaction.",
    ],
  },
  {
    order: 3,
    company: "Solacom Technologies Inc.",
    role: "Junior Software Engineer",
    period: "Jan 2023 — Apr 2023",
    location: "Gatineau, QC",
    chapter: "Platform quality",
    title: "Giving errors a structure",
    summary:
      "Analyzed system errors, grouped them by pattern, and reworked the C# / .NET backend and MySQL model so those groups could be stored, tracked, and shown in Elasticsearch and Kibana.",
    bullets: [
      "Mapped error patterns and defined a restructuring plan for handling.",
      "Reworked backend and MySQL storage for consistent error groups.",
      "Implemented frontend-facing messages with Elasticsearch and Kibana.",
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    name: "Languages",
    items: ["Java", "JavaScript", "Python", "C", "C++", "C#", "SQL"],
  },
  {
    name: "Web & frameworks",
    items: [
      "HTML5",
      "CSS3",
      "Bootstrap",
      "React",
      "TypeScript",
      "AJAX",
      "Node.js",
      ".NET",
      "REST API",
      "MongoDB",
    ],
  },
  {
    name: "Tools",
    items: [
      "Git",
      "IntelliJ IDEA",
      "Visual Studio Code",
      "Visual Studio",
      "Docker Desktop",
      "Chrome DevTools",
      "MySQL",
    ],
  },
  {
    name: "OS",
    items: ["iOS", "Windows", "Linux"],
  },
  {
    name: "Productivity",
    items: ["Microsoft Word", "Excel", "PowerPoint"],
  },
];

export const education: Education[] = [
  {
    school: "Carleton University",
    degree: "Bachelor of Computer Science Honours, Co-op Option",
    field: "Computer Science",
    location: "Ottawa, ON",
    period: "Sept 2020 — Nov 2025",
    notes: [
      "CGPA: 9.52 / 12 (A-)",
      "The Clarence C. Gibson Scholarship",
    ],
  },
];

export function getProjects(category?: ProjectCategory): Project[] {
  if (!category) return projects;
  return projects.filter((project) => project.categories.includes(category));
}

export function getProjectBySlug(slug: string): Project | null {
  return projects.find((project) => project.slug === slug) ?? null;
}

export function getPortfolio() {
  return { profile, projects, experience, skills, education };
}
