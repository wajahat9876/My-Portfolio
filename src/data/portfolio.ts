export type Project = {
  id: string;
  name: string;
  category: string;
  stack: string[];
  highlights: string[];
  screenshot?: string;
  github?: string;
  demo?: string;
  /** Which homepage section the project belongs to. */
  kind?: "app" | "web" | "game";
  /** Frame used to present the screenshot: browser chrome vs. phone body. */
  frame?: "browser" | "phone";
  /** Address shown in the mock browser bar. */
  domain?: string;
  /** Tailwind gradient stops for the banner backdrop behind the frame. */
  accent?: string;
  /** Longer write-up shown on the project detail page. */
  overview?: string;
  /** What was actually built, as bullets on the detail page. */
  contributions?: string[];
  /** Extra screenshots for the detail page gallery. Empty = placeholders. */
  gallery?: string[];
  /** Demo video, detail page only. Needs a poster frame beside it. */
  video?: { src: string; poster: string };
};

export const personalInfo = {
  name: "Wajahat Hassan",
  title: "Full-Stack Developer — Web, Mobile & Backend",
  email: "wajahathassan9876@gmail.com",
  phone: "+923043630295",
  github: "https://github.com/wajahat9876",
  linkedin: "https://linkedin.com/in/wajahat-hassan-321aa2264",
  summary:
    "Results-driven Full-Stack Developer with 4+ years of experience shipping web applications, cross-platform mobile apps, and the backends behind them. Proven expertise in React, Next.js, React Native, TypeScript, Node.js, Redux Toolkit, Expo, Supabase, and Firebase. Comfortable owning a feature end to end — API and database design, responsive UI, automated and manual QA, and release to production on Vercel, the App Store, and Google Play. Works fluently with AI-assisted tooling such as Claude Code and Cursor to move faster without giving up code quality.",
};

export const skillCategories = [
  {
    title: "Languages & Frameworks",
    skills: [
      "React",
      "React Native",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux",
      "Redux Toolkit",
      "Expo Router",
      "Node.js",
      "SQL",
    ],
  },
  {
    title: "Web Development",
    skills: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive Design",
      "Framer Motion",
      "Component Architecture",
      "RESTful APIs",
      "SEO-Friendly UI",
    ],
  },
  {
    title: "Mobile & UI Development",
    skills: [
      "React Navigation",
      "Modular Architecture",
      "Reanimated",
      "Gesture Handler",
      "FlashList",
      "Skia",
      "Vision Camera",
      "Cross-Platform UI",
    ],
  },
  {
    title: "Backend & Databases",
    skills: [
      "Node.js",
      "Express",
      "REST API Design",
      "Supabase",
      "PostgreSQL",
      "Firebase",
      "Edge Functions",
      "JWT Authentication",
      "Row Level Security",
      "Secure Storage (MMKV)",
    ],
  },
  {
    title: "Quality Assurance (SQA)",
    skills: [
      "Manual QA",
      "Test Planning & Strategy",
      "Test Case Design",
      "Regression Testing",
      "Functional Testing",
      "Smoke & Sanity Testing",
      "Exploratory Testing",
      "API Testing (Postman)",
      "Cross-Device Testing",
      "Cross-Browser Testing",
      "Bug Reporting & Triage",
      "Defect Lifecycle Management",
      "Agile / Scrum QA",
      "JIRA",
      "Monday.com",
    ],
  },
  {
    title: "Test Automation",
    skills: [
      "Playwright",
      "End-to-End Testing",
      "Argent AI",
      "Mobile Test Automation",
      "Jest",
      "React Testing Library",
      "Postman / Newman",
      "CI Test Pipelines",
      "Visual Regression Testing",
    ],
  },
  {
    title: "AI Quality Engineering",
    skills: [
      "Testing AI-Driven Features",
      "Claude",
      "Argent AI",
      "LLM Output Validation",
      "Prompt Testing & Red-Teaming",
      "Non-Deterministic Test Design",
      "AI-Assisted Test Generation",
      "Model Behaviour Regression",
      "Hallucination & Bias Checks",
      "Evaluation Criteria Design",
    ],
  },
  {
    title: "AI-Assisted Development",
    skills: [
      "Claude Code",
      "Cursor",
      "GitHub Copilot",
      "Prompt Engineering",
      "AI Code Review",
      "LLM API Integration",
    ],
  },
  {
    title: "DevOps & Deployment",
    skills: [
      "Git/GitHub",
      "CI/CD",
      "Vercel",
      "EAS Build & Submit",
      "OTA Updates (Expo)",
      "App Store & Play Store Releases",
      "Environment Management",
      "RevenueCat",
      "In-App Purchases",
      "Push Notifications",
    ],
  },
  {
    title: "Remote & Soft Skills",
    skills: [
      "Slack",
      "Zoom",
      "Trello",
      "Jira",
      "Agile Workflow",
      "Cross-Timezone Coordination",
      "Time Management",
    ],
  },
];

export const experience = [
  {
    role: "Web & Mobile App Engineer",
    company: "Anemoia Pvt Ltd",
    location: "Wah Cantt, Pakistan (Remote)",
    type: "Contract · Remote",
    period: "Feb 2023 – Present",
    highlights: [
      "Web: build React and Next.js websites and admin dashboards for users, KYC, moderation and subscriptions.",
      "App: led development of 6 production React Native apps shipped to the App Store and Play Store.",
      "Integrate Node.js, Express and Supabase REST APIs with Redux Toolkit; optimisation cut load times by ~30%.",
      "Implemented JWT, OTP and biometric authentication with secure token storage — login failures down 25%.",
      "Built reusable TypeScript component libraries shared across web and mobile, reducing duplicate UI code by 40%.",
      "Own CI/CD, Vercel deploys, EAS builds, TestFlight and OTA releases — production bugs down 20%.",
    ],
  },
  {
    role: "Senior SQA AI Engineer",
    company: "TenTwenty Digital Services",
    location: "Islamabad, Pakistan",
    type: "Full-time · Onsite",
    period: "Nov 2026 – Dec 2026",
    highlights: [
      "Senior SQA role in the Islamabad office: test planning, Playwright automation and AI-assisted test design for client web and mobile products.",
      "Built end-to-end Playwright suites for client web products, and used Argent for mobile test flows.",
      "Used Claude and Cursor to generate and triage test cases, speeding up coverage without lowering the bar on quality.",
      "Ran API and cross-device testing, tracking defects through to resolution in JIRA and Monday.com.",
    ],
  },
  {
    role: "Associate App Engineer",
    company: "Spire Host SMC-Private",
    location: "Islamabad, Pakistan",
    type: "Full-time · Onsite",
    period: "Dec 2021 – Feb 2023",
    highlights: [
      "Built UI features and REST API integrations for client web and mobile (iOS / Android) products.",
      "Gained expertise in state management, debugging, and CI/CD workflows.",
      "Debugged state and rendering issues; performance work improved app responsiveness by 15%.",
    ],
  },
];

/** Client mobile apps. */
export const appProjects = () => projects.filter((p) => p.kind === "app");

/** Client websites and dashboards. */
export const webProjects = () => projects.filter((p) => p.kind === "web");

/** Games — personal builds, web and mobile alike. */
export const gameProjects = () => projects.filter((p) => p.kind === "game");

export const projects: Project[] = [
  {
    id: "sunset-rush",
    kind: "game",
    name: "Sunset Rush",
    category: "Web Game",
    stack: ["HTML5 Canvas", "JavaScript", "Web Audio", "Vercel"],
    highlights: [
      "Retro synthwave endless racer — dodge traffic down a neon highway and pass close for a bonus.",
      "Runs in the browser on desktop and mobile, with a pick-your-colour car and a saved best score.",
    ],
    screenshot: "/projects/screenshots/sunset-rush.jpg",
    frame: "browser",
    domain: "sunset-rush-qk.vercel.app",
    demo: "https://sunset-rush-qk.vercel.app",
    accent: "from-fuchsia-500/25 via-purple-600/10 to-transparent",
    overview:
      "An endless arcade racer built for the browser. The road, horizon and traffic are drawn frame by frame on an HTML5 canvas, with a synthwave sunset backdrop that scrolls as speed builds. Players pick a car colour, then score by surviving and by passing other cars closely enough to earn a near-miss bonus.",
    contributions: [
      "Wrote the game loop, pseudo-3D road projection and collision detection in plain JavaScript on a canvas.",
      "Built the near-miss bonus system that rewards passing traffic closely instead of simply avoiding it.",
      "Added car colour selection and persistent best-score tracking in the browser.",
      "Tuned controls for both keyboard and touch, and deployed to Vercel.",
    ],
  },
  {
    id: "glow-jelly",
    kind: "game",
    name: "Glow Jelly",
    category: "Web Game",
    stack: ["HTML5 Canvas", "JavaScript", "Web Audio", "Vercel"],
    highlights: [
      "Underwater one-tap diver — guide a glowing jellyfish down to collect pearls while avoiding urchins.",
      "Soft particle lighting and layered parallax water, running entirely on canvas.",
    ],
    screenshot: "/projects/screenshots/glow-jelly.jpg",
    frame: "browser",
    domain: "glow-jelly-qk.vercel.app",
    demo: "https://glow-jelly-qk.vercel.app",
    accent: "from-cyan-500/25 via-blue-600/10 to-transparent",
    overview:
      "A calm one-tap arcade game set underwater. Tapping pushes the jellyfish down through drifting light shafts and seaweed; releasing lets it float back up. The player collects pearls for score while avoiding urchins, with the difficulty rising as the dive gets deeper.",
    contributions: [
      "Built the buoyancy-style movement so a single tap controls the whole dive.",
      "Implemented pearl pickups, urchin hazards and progressive difficulty scaling with depth.",
      "Drew the glow, particle trails and parallax water layers on canvas for the underwater look.",
      "Deployed to Vercel as a static, install-free web game.",
    ],
  },
  {
    id: "bank-shot",
    kind: "game",
    name: "Bank Shot",
    category: "Web Game",
    stack: ["HTML5 Canvas", "JavaScript", "Physics", "Vercel"],
    highlights: [
      "Aim-and-shoot arcade puzzler — take down drones, where shots banked off walls score triple.",
      "Portrait-first layout, so it plays the same on a phone as in a desktop browser.",
    ],
    screenshot: "/projects/screenshots/bank-shot.jpg",
    frame: "browser",
    domain: "bank-shot-qk.vercel.app",
    demo: "https://bank-shot-qk.vercel.app",
    accent: "from-indigo-500/25 via-violet-600/10 to-transparent",
    overview:
      "A precision shooting game played in a tall portrait arena. The player aims and holds to charge a shot at moving drones; a direct hit scores, but a shot bounced off a wall first scores triple, so the interesting play is always the harder angle.",
    contributions: [
      "Implemented aim-and-hold charging with trajectory preview and wall-bounce reflection.",
      "Built the scoring rule that pays triple for banked shots, which drives how the game is played.",
      "Added drone spawning and movement patterns that ramp up over a run.",
      "Designed a portrait-first canvas layout so phone and desktop play identically.",
    ],
  },
  {
    id: "ecc",
    kind: "web",
    name: "Easy Cash Card (ECC)",
    category: "Fintech Website",
    stack: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Responsive UI",
    ],
    highlights: [
      "Corporate fintech website with business account onboarding, login/signup flows, and product showcase.",
      "Responsive React UI with secure authentication and multi-currency business account features.",
    ],
    screenshot: "/projects/screenshots/ecc.png",
    frame: "browser",
    domain: "easycashcard.com",
    accent: "from-red-500/25 via-rose-600/10 to-transparent",
  },
  {
    id: "easy-e-money",
    kind: "app",
    name: "Easy E Money",
    category: "Fintech App",
    stack: [
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "Expo Router",
      "React Navigation",
    ],
    highlights: [
      "Digital transactions with multi-currency management and real-time push notifications.",
      "OTP & biometric login, reducing user login issues by 30%.",
    ],
    screenshot: "/projects/screenshots/easy-e-money.jpg",
    frame: "phone",
    accent: "from-blue-500/25 via-indigo-600/10 to-transparent",
    github: "https://github.com/anemoia-dev/easyemoney-app-v2/tree/sdk_54",
  },
  {
    id: "lava-e-remit",
    kind: "web",
    name: "Lava e Remit",
    category: "Fintech Website",
    stack: [
      "React",
      "TypeScript",
      "Next.js",
      "RESTful APIs",
      "Responsive UI",
    ],
    highlights: [
      "International money transfer platform with live currency conversion and transfer calculator.",
      "Built with React for fast, responsive UX across send money, tracking, and contact flows.",
    ],
    screenshot: "/projects/screenshots/lava-e-remit.png",
    frame: "browser",
    domain: "lavaeremit.com",
    accent: "from-orange-500/25 via-rose-600/10 to-transparent",
  },
  {
    id: "muslim-hearts",
    kind: "app",
    name: "Muslim Hearts",
    category: "Dating App",
    stack: [
      "React Native",
      "Supabase",
      "Redux Toolkit",
      "Expo Router",
      "Reanimated",
      "FlashList",
      "Vision Camera",
    ],
    highlights: [
      "Cross-platform matchmaking with secure onboarding, messaging, subscriptions, and trust flows.",
      "Supabase backend and RevenueCat monetization, boosting in-app revenue by 10%.",
    ],
    screenshot: "/projects/screenshots/muslim-hearts.jpg",
    frame: "phone",
    accent: "from-rose-500/25 via-pink-600/10 to-transparent",
    gallery: [
      "/projects/gallery/muslim-hearts/discover.jpg",
      "/projects/gallery/muslim-hearts/compatibility.jpg",
      "/projects/gallery/muslim-hearts/signature.jpg",
      "/projects/gallery/muslim-hearts/nudge.jpg",
      "/projects/gallery/muslim-hearts/filters.jpg",
      "/projects/gallery/muslim-hearts/verification.jpg",
    ],
  },
  {
    id: "onetrionix",
    kind: "app",
    name: "OneTronix",
    category: "Solar Energy App",
    stack: [
      "React Native",
      "Node.js",
      "TypeScript",
      "Redux Toolkit",
      "React Navigation",
    ],
    highlights: [
      "Solar monitoring with real-time energy analytics and interactive animated UI.",
      "Secure login and settings management across iOS and Android.",
    ],
    screenshot: "/projects/screenshots/onetrionix.jpg",
    frame: "phone",
    accent: "from-emerald-500/25 via-teal-600/10 to-transparent",
    github: "https://github.com/wajahat9876/OneTronix/tree/demo",
  },
  {
    id: "flappy-bird",
    kind: "game",
    name: "Flappy Bird",
    category: "Game App",
    stack: ["React Native", "Expo", "TypeScript", "Reanimated", "Gesture Handler"],
    highlights: [
      "Classic Flappy Bird gameplay rebuilt with smooth animations and responsive touch controls.",
      "Cross-platform mobile game with score tracking and polished UI.",
    ],
    screenshot: "/projects/screenshots/flappy-bird.jpg",
    frame: "phone",
    accent: "from-sky-500/25 via-cyan-600/10 to-transparent",
    github: "https://github.com/wajahat9876/flappy-bird",
    overview:
      "A faithful rebuild of Flappy Bird in React Native, written to explore game-loop timing and gesture-driven physics on mobile. The bird, pipes, parallax ground and collision detection all run on the UI thread through Reanimated, so the frame rate holds steady while JavaScript handles scoring and game state.",
    contributions: [
      "Built the game loop and gravity/flap physics with Reanimated worklets, keeping animation off the JS thread.",
      "Implemented pixel-accurate collision detection between the bird and procedurally spawned pipe pairs.",
      "Added score tracking, a Get Ready state, and game-over/restart flow.",
      "Recreated the original sprite art and parallax scrolling background for an authentic feel.",
    ],
    video: {
      src: "/projects/videos/flappy-bird.mp4",
      poster: "/projects/videos/flappy-bird-poster.jpg",
    },
  },
];

export const education = [
  {
    degree: "BS Computer Science",
    institution: "University of Wah, Pakistan",
    period: "May 2021",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  /** Thumbnail of the certificate's first page. */
  image: string;
  /** The original PDF, opened when the card is clicked. */
  pdf: string;
  /** Issuer's public verification page, when one exists. */
  verifyUrl?: string;
};

export const certificates: Certificate[] = [
  {
    title: "Cybersecurity",
    issuer: "Asian Development Bank Institute (ADBI)",
    date: "September 2026",
    credentialId: "195098-178-987-1642",
    image: "/certificates/adbi-cybersecurity.jpg",
    pdf: "/certificates/adbi-cybersecurity.pdf",
    verifyUrl:
      "https://elearning-adbi.org/certificate-verifier/?&code=195098-178-987-1642",
  },
  {
    title: "Critical Thinking in the AI Era",
    issuer: "HP LIFE — HP Foundation",
    date: "June 2026",
    credentialId: "72d80ace-45cf-4b40-abea-3324e809e2e2",
    image: "/certificates/hp-life-critical-thinking-ai.jpg",
    pdf: "/certificates/hp-life-critical-thinking-ai.pdf",
  },
];

export const stats = [
  { label: "Years Experience", value: "4+" },
  { label: "Apps & Websites", value: "5+" },
  { label: "Faster Load Times", value: "30%" },
  { label: "Fewer Production Bugs", value: "20%" },
];
