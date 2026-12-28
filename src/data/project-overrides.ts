import type { ProjectCategory, ProjectStatus, StudioProject } from "@/types/project";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "AI & Machine Learning",
  "SaaS & Education",
  "Mobile Applications",
  "Business & Commerce",
  "Community & Creative",
  "Developer Tools",
  "Experiments & Research",
];

export interface ProjectOverride extends Partial<StudioProject> {
  slug: string;
  name: string;
  customTitle: string;
  tagline: string;
  description: string;
  primaryCategory: ProjectCategory;
  secondaryCategories?: ProjectCategory[];
  technologies: string[];
  status: ProjectStatus;
  featured?: boolean;
  liveUrl?: string;
  lastUpdated: string;
}

export const PROJECT_OVERRIDES: Record<string, ProjectOverride> = {
  findora_ai: {
    slug: "findora-ai",
    name: "findora_ai",
    customTitle: "Findora AI",
    tagline: "Campus recovery intelligence powered by AI matching.",
    description:
      "An intelligent campus lost-and-found and recovery platform leveraging AI-assisted item matching, structured reporting, and real-time search.",
    primaryCategory: "AI & Machine Learning",
    secondaryCategories: ["SaaS & Education"],
    technologies: ["TypeScript", "Next.js", "AI/ML", "Tailwind CSS"],
    status: "Active Development",
    featured: true,
    lastUpdated: "2026-12-23",
    problem:
      "Campus lost-and-found systems rely on fragmented notice boards and manual spreadsheets, resulting in low recovery rates.",
    solution:
      "Designed Findora AI to structure item metadata and apply intelligent matching between lost reports and found inventory.",
    features: [
      "AI-assisted item similarity and recovery matching",
      "Structured lost/found intake workflows",
      "TypeScript-first full-stack architecture",
    ],
    architecture:
      "TypeScript web platform with AI matching pipeline and structured item registry.",
    verifiedOutcomes: [
      "Active codebase with full documentation and architecture specs",
    ],
  },
  fluxa: {
    slug: "fluxa",
    name: "fluxa",
    customTitle: "Fluxa",
    tagline: "Cross-platform Flutter learning product with a full-stack system.",
    description:
      "Fluxa is a cross-platform Flutter learning product backed by a full-stack system, combining structured learning workflows with modern interface primitives.",
    primaryCategory: "SaaS & Education",
    secondaryCategories: ["Mobile Applications"],
    technologies: ["Flutter", "Dart", "TypeScript", "Full-Stack"],
    status: "Active Development",
    featured: true,
    lastUpdated: "2026-12-18",
    problem:
      "Learners need cohesive cross-platform mobile and web experiences with synchronized progress and structured curricula.",
    solution:
      "Built a cross-platform Flutter learning product integrated with a full-stack backend system.",
    features: [
      "Cross-platform Flutter client architecture",
      "Full-stack synchronization and learning modules",
      "Modular brand and design system",
    ],
  },
  mern_edu: {
    slug: "stackforge-mern-edu",
    name: "mern_edu",
    customTitle: "STACKFORGE",
    tagline: "Beginner-first MERN engineering accelerator platform.",
    description:
      "A structured learning and engineering accelerator platform designed to take developers from fundamentals to full-stack MERN production.",
    primaryCategory: "SaaS & Education",
    technologies: ["TypeScript", "MongoDB", "Express", "React", "Node.js"],
    status: "Active Development",
    featured: true,
    lastUpdated: "2026-12-19",
  },
  "ATELIER-COAT": {
    slug: "atelier-coat",
    name: "ATELIER-COAT",
    customTitle: "Atelier Coat",
    tagline: "Contemporary outerwear & editorial fashion house experience.",
    description:
      "An editorial digital flagship for Atelier Coat, designed around tactile garment presentation, minimalist grids, and fluid page transitions.",
    primaryCategory: "Business & Commerce",
    technologies: ["TypeScript", "React", "Tailwind CSS", "Vercel"],
    status: "Live",
    featured: true,
    liveUrl: "https://client-flame-nu-12.vercel.app",
    lastUpdated: "2026-12-26",
  },
  artofcoffee: {
    slug: "art-of-coffee",
    name: "artofcoffee",
    customTitle: "The Art of Coffee",
    tagline: "An editorial, sensory 3D café web experience.",
    description:
      "From bean to bliss — a world within every cup. An editorial, sensory 3D café web experience combining spatial depth with specialty coffee storytelling.",
    primaryCategory: "Business & Commerce",
    secondaryCategories: ["Experiments & Research"],
    technologies: ["TypeScript", "Three.js", "React", "Vercel"],
    status: "Live",
    featured: true,
    liveUrl: "https://artofcoffee-iota.vercel.app",
    lastUpdated: "2026-12-13",
  },
  sidhivinayak_jwellers: {
    slug: "sidhivinayak-jwellers",
    name: "sidhivinayak_jwellers",
    customTitle: "Sidhivinayak Jewellers",
    tagline: "Luxury jewelry digital flagship with bespoke editorial presentation.",
    description:
      "A high-craft digital storefront and brand showcase engineered for Sidhivinayak Jewellers, pairing refined typography with responsive product discovery.",
    primaryCategory: "Business & Commerce",
    technologies: ["TypeScript", "Next.js", "Tailwind CSS", "Vercel"],
    status: "Live",
    featured: true,
    liveUrl: "https://aathvinayakjwellers.vercel.app",
    lastUpdated: "2026-12-27",
  },
  grillcraft_co: {
    slug: "grillcraft-co",
    name: "grillcraft_co",
    customTitle: "Grill Craft Co.",
    tagline: "Sensory hospitality & culinary brand experience.",
    description:
      "A bold, atmospheric website for Grill Craft Co., featuring custom visual storytelling, menu architecture, and reservation-ready UX.",
    primaryCategory: "Business & Commerce",
    technologies: ["JavaScript", "React", "CSS", "Vercel"],
    status: "Live",
    liveUrl: "https://grillcraftco.vercel.app",
    lastUpdated: "2026-12-24",
  },
  gary_fitness: {
    slug: "gary-fitness",
    name: "gary_fitness",
    customTitle: "Roar Extreme / Gary Fitness",
    tagline: "High-energy fitness & performance club platform.",
    description:
      "Digital platform for Roar Extreme / Gary Fitness featuring program showcases, membership flows, and bold athletic visual identity.",
    primaryCategory: "Business & Commerce",
    technologies: ["TypeScript", "Next.js", "Tailwind CSS", "Vercel"],
    status: "Live",
    liveUrl: "https://roarextreme.vercel.app",
    lastUpdated: "2026-12-19",
  },
  "stunning-octo-giggle": {
    slug: "fold-momos",
    name: "stunning-octo-giggle",
    customTitle: "FOLD — Hand-Folded Momos",
    tagline: "Hand-folded. Steamed fresh. Zero shortcuts. (Pune, India)",
    description:
      "Single-page culinary brand experience for FOLD in Pune, India, built with crisp HTML/CSS and focused conversion.",
    primaryCategory: "Business & Commerce",
    technologies: ["HTML", "CSS", "JavaScript", "Vercel"],
    status: "Live",
    liveUrl: "https://stunning-octo-giggle-six.vercel.app",
    lastUpdated: "2026-12-19",
  },
  ELIVAAS: {
    slug: "elivaas",
    name: "ELIVAAS",
    customTitle: "ELIVAAS FOOD (Igatpuri)",
    tagline: "ELIVAAS FOOD website for Igatpuri.",
    description:
      "Web experience crafted for ELIVAAS FOOD in Igatpuri, presenting local culinary offerings with clean responsive layout.",
    primaryCategory: "Business & Commerce",
    technologies: ["HTML", "CSS", "JavaScript", "Vercel"],
    status: "Live",
    liveUrl: "https://elivaas-sand.vercel.app",
    lastUpdated: "2026-12-19",
  },
  tomato_trade: {
    slug: "tomato-trade",
    name: "tomato_trade",
    customTitle: "Indian Tomato Trade",
    tagline: "Flutter mobile platform for agricultural trade operations.",
    description:
      "A comprehensive Flutter application for managing tomato trading operations in India, built for mandi workflows, lot tracking, and trade clarity.",
    primaryCategory: "Mobile Applications",
    technologies: ["Dart", "Flutter", "Mobile"],
    status: "Active Development",
    lastUpdated: "2025-12-16",
  },
  "corbon-footprint": {
    slug: "carbon-footprint",
    name: "corbon-footprint",
    customTitle: "Carbon Footprint Estimator",
    tagline: "Flutter application to estimate CO₂ emissions from daily activity.",
    description:
      "Lightweight Flutter mobile application to estimate carbon footprint from travel distance and electricity consumption.",
    primaryCategory: "Mobile Applications",
    technologies: ["Flutter", "Dart"],
    status: "Prototype",
    lastUpdated: "2025-10-12",
  },
  bharat_breed_ai: {
    slug: "bharat-breed-ai",
    name: "bharat_breed_ai",
    customTitle: "Bharat Breed AI",
    tagline: "Flutter + AI mobile application (pending manual feature verification).",
    description:
      "Cross-platform Flutter mobile application exploring AI breed identification. Repository currently has no README; features require manual verification.",
    primaryCategory: "AI & Machine Learning",
    secondaryCategories: ["Mobile Applications"],
    technologies: ["Dart", "Flutter", "AI/ML"],
    status: "Prototype",
    lastUpdated: "2026-02-28",
  },
  "Data-Poisoning-Simulation-Defense": {
    slug: "data-poisoning-defense",
    name: "Data-Poisoning-Simulation-Defense",
    customTitle: "Dataset Poisoning Simulation & Defense",
    tagline: "Learning & research demonstration of adversarial data poisoning.",
    description:
      "Academic/research ML demonstration illustrating dataset poisoning vulnerabilities and defensive sanitization techniques.",
    primaryCategory: "AI & Machine Learning",
    secondaryCategories: ["Experiments & Research"],
    technologies: ["Python", "Scikit-Learn", "ML Security"],
    status: "Research",
    lastUpdated: "2026-10-05",
  },
  "Loan-Repayment-Prediction-System": {
    slug: "loan-repayment-prediction",
    name: "Loan-Repayment-Prediction-System",
    customTitle: "Loan Repayment Prediction System",
    tagline: "Predictive ML pipeline trained on synthetic data.",
    description:
      "B.Tech AIML mini-project implementing classification models to predict loan repayment likelihood using synthetic borrower datasets.",
    primaryCategory: "AI & Machine Learning",
    technologies: ["Python", "Pandas", "Scikit-Learn"],
    status: "Research",
    lastUpdated: "2026-10-05",
  },
  hactober2026: {
    slug: "echo-game",
    name: "hactober2026",
    customTitle: "ECHO",
    tagline: "Experimental browser game that learns how you play.",
    description:
      "ECHO is an experimental adaptive browser game where the system observes player patterns and evolves its mechanics in real time.",
    primaryCategory: "AI & Machine Learning",
    secondaryCategories: ["Experiments & Research"],
    technologies: ["TypeScript", "Canvas", "Game AI", "Vercel"],
    status: "Live",
    liveUrl: "https://hactober2026.vercel.app",
    lastUpdated: "2026-10-06",
  },
  Note_Nest: {
    slug: "note-nest",
    name: "Note_Nest",
    customTitle: "NoteNest",
    tagline: "Student PDF notes-sharing platform.",
    description:
      "Collaborative academic platform enabling students to upload, discover, and share PDF study notes.",
    primaryCategory: "SaaS & Education",
    technologies: ["JavaScript", "React", "Node.js"],
    status: "Active Development",
    lastUpdated: "2026-10-15",
  },
  king_supremacy: {
    slug: "king-supremacy",
    name: "king_supremacy",
    customTitle: "King Supremacy",
    tagline: "Unofficial concept web platform.",
    description:
      "Unofficial concept TypeScript web platform deployed on Vercel.",
    primaryCategory: "Community & Creative",
    technologies: ["TypeScript", "Next.js", "Vercel"],
    status: "Concept",
    liveUrl: "https://kingsupremacy.vercel.app",
    lastUpdated: "2026-12-14",
  },
  mlsckbtcoe: {
    slug: "mlsc-kbtcoe",
    name: "mlsckbtcoe",
    customTitle: "MLSC KBTCOE",
    tagline: "Scrollytelling web experience for Microsoft Learn Student Community.",
    description:
      "Immersive scrollytelling web experience built for the Microsoft Learn Student Community at KBTCOE.",
    primaryCategory: "Community & Creative",
    technologies: ["TypeScript", "React", "Scrollytelling"],
    status: "Active Development",
    lastUpdated: "2026-10-04",
  },
  devfest: {
    slug: "code-roaster",
    name: "devfest",
    customTitle: "Code Roaster (Desi Edition)",
    tagline: "AI-assisted code review application built for DevFest.",
    description:
      "AI-assisted code review application — paste your code, get roasted, and walk away with actionable fixes.",
    primaryCategory: "Developer Tools",
    technologies: ["TypeScript", "Next.js", "AI", "Vercel"],
    status: "Live",
    liveUrl: "https://devfest-psi.vercel.app",
    lastUpdated: "2026-09-29",
  },
  Zenith_Crypto: {
    slug: "zenith-crypto",
    name: "Zenith_Crypto",
    customTitle: "Zenith Crypto",
    tagline: "React cryptocurrency dashboard & multi-module workspace.",
    description:
      "Cryptocurrency analytics dashboard built with React, featuring market tracking and modular workspace architecture.",
    primaryCategory: "Developer Tools",
    technologies: ["JavaScript", "React", "Crypto APIs"],
    status: "Prototype",
    lastUpdated: "2026-10-04",
  },
  File_Encryptor: {
    slug: "file-encryptor",
    name: "File_Encryptor",
    customTitle: "File Encryptor",
    tagline: "Java Swing desktop utility for directory browsing & basic file encryption.",
    description:
      "Desktop learning utility built with Java Swing for browsing local directories and applying basic file encryption (not intended as production-grade security).",
    primaryCategory: "Developer Tools",
    technologies: ["Java", "Java Swing"],
    status: "Prototype",
    lastUpdated: "2026-10-01",
  },
  aiml_sumago: {
    slug: "aiml-sumago",
    name: "aiml_sumago",
    customTitle: "AIML Python Practice",
    tagline: "Foundational Python & machine learning exercises.",
    description:
      "Structured Python practice repository covering core AI/ML algorithms, data preprocessing, and model evaluation.",
    primaryCategory: "Experiments & Research",
    technologies: ["Python", "NumPy", "Pandas"],
    status: "Learning / Archive",
    lastUpdated: "2026-12-11",
  },
  "VSEC_PRAC-ft-123": {
    slug: "vsec-practicals",
    name: "VSEC_PRAC-ft-123",
    customTitle: "VSEC Practical Assignments",
    tagline: "Structured JavaScript coursework and practical implementations.",
    description:
      "Collection of VSEC practical assignments organized by module.",
    primaryCategory: "Experiments & Research",
    technologies: ["JavaScript", "HTML", "CSS"],
    status: "Learning / Archive",
    lastUpdated: "2026-10-15",
  },
  ui_ux: {
    slug: "ui-ux-experiments",
    name: "ui_ux",
    customTitle: "UI/UX Experiments",
    tagline: "Rapid interface and layout explorations.",
    description:
      "Collection of HTML/CSS interface prototypes and layout studies.",
    primaryCategory: "Experiments & Research",
    technologies: ["HTML", "CSS"],
    status: "Learning / Archive",
    lastUpdated: "2026-10-15",
  },
  portfolio: {
    slug: "vite-portfolio-template",
    name: "portfolio",
    customTitle: "Vite TypeScript Portfolio",
    tagline: "Minimal React + TypeScript + Vite portfolio starter.",
    description:
      "Lightweight portfolio architecture built with React, TypeScript, and Vite.",
    primaryCategory: "Experiments & Research",
    technologies: ["TypeScript", "React", "Vite"],
    status: "Learning / Archive",
    lastUpdated: "2026-10-04",
  },
  port_om: {
    slug: "port-om",
    name: "port_om",
    customTitle: "Om Pawar Portfolio",
    tagline: "Minimal, typography-led personal engineering portfolio.",
    description:
      "Personal portfolio for Om Devidas Pawar — Full-stack, Flutter & AI/ML Developer.",
    primaryCategory: "Experiments & Research",
    technologies: ["TypeScript", "Next.js", "Tailwind CSS", "Vercel"],
    status: "Live",
    liveUrl: "https://port-om.vercel.app",
    lastUpdated: "2026-12-19",
  },
  "gary-production-ft": {
    slug: "gary-production-profile",
    name: "gary-production-ft",
    customTitle: "Gary Production GitHub Identity",
    tagline: "Studio & founder GitHub profile architecture.",
    description:
      "GitHub profile repository and visual assets for Om Pawar / Gary Production.",
    primaryCategory: "Experiments & Research",
    technologies: ["JavaScript", "SVG", "Markdown"],
    status: "Active Development",
    lastUpdated: "2026-12-23",
  },
};
