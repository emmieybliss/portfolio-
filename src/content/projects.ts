import type { Project } from "@/lib/types";

/**
 * Projects shown on the site.
 * - Add a project by appending an object to this array (its slug becomes /projects/<slug>).
 * - Change `status` to "live" or "in-development".
 * - Add a real screenshot to /public/images/projects/ and set `screenshot`.
 * - Only list `technologies` you want to publicly confirm. Empty lists are hidden.
 */
export const projects: Project[] = [
  {
    slug: "allbiohub",
    name: "AllBioHub Media",
    tagline: "Digital media and publishing for African personalities, founders and innovation.",
    category: "Digital Media & Publishing",
    status: "live",
    url: "https://allbiohub.com",
    role: ["Founder", "Product Developer", "Media Operator"],
    summary:
      "A digital media and publishing platform covering personalities, entertainment, biographies, technology, startups, entrepreneurs and innovation.",
    description: [
      "AllBioHub Media is a digital media and publishing platform covering personalities, entertainment, biographies, technology, startups, entrepreneurs and innovation.",
      "The platform aims to build a strong digital publishing presence while giving African businesses, founders and personalities greater visibility.",
    ],
    keyAspects: [
      "Digital publishing",
      "Editorial content management",
      "Media and content distribution",
      "Startup discovery directory",
      "Sponsored publications",
      "Audience development",
      "Digital media monetisation",
    ],
    contributions: [
      "Founded the platform",
      "Led product development and digital strategy",
      "Managed platform growth and development",
      "Explored monetisation and advertising systems",
      "Developed its expansion into startup and founder coverage",
    ],
    technologies: ["WordPress", "PHP", "Flutter"],
    screenshot: "/images/projects/allbiohub.jpg",
    accent: "#2563eb",
    featured: true,
    caseStudy: [
      {
        heading: "The opportunity",
        body: [
          "Many African businesses, founders and personalities have compelling stories but limited visibility in the digital spaces where audiences, partners and investors look for information.",
          "AllBioHub Media was created to close that gap: a publishing platform that documents people, companies and ideas, and gives them a credible place to be discovered.",
        ],
      },
      {
        heading: "The product",
        body: [
          "AllBioHub covers personalities, entertainment, biographies, technology, startups, entrepreneurs and innovation. Over time the platform grew beyond general publishing to include dedicated coverage of startups and founders, along with a startup discovery directory.",
        ],
      },
      {
        heading: "What the platform brings together",
        list: [
          "Editorial publishing and content management",
          "Media and content distribution",
          "A startup discovery directory",
          "Sponsored publications for brands and businesses",
          "Audience development",
          "Digital media monetisation",
        ],
      },
      {
        heading: "My role",
        body: [
          "As founder, I own the product end to end: product development, digital strategy and the platform's growth. I explored monetisation and advertising systems to make the platform sustainable, and led its expansion into startup and founder coverage.",
        ],
      },
      {
        heading: "What it demonstrates",
        body: [
          "Running a live media platform combines product thinking with operations: content workflows, audience growth, and a business model that has to work in practice. AllBioHub is where I apply both sides every day.",
        ],
      },
    ],
  },
  {
    slug: "blisslyng",
    name: "BlissLyng",
    tagline: "Link management, analytics and bio-link pages for creators and businesses.",
    category: "SaaS · Link Management",
    status: "live",
    url: "https://blisslyng.com",
    role: ["Founder", "Software Developer", "Product Architect"],
    summary:
      "A digital platform combining link management, URL shortening, link analytics, bio-link pages and creator-focused commerce capabilities.",
    description: [
      "BlissLyng is a digital platform combining link management, URL shortening, link analytics, bio-link pages and creator-focused commerce capabilities.",
      "The objective is to give creators, individuals and businesses the tools to manage their digital presence and share their online destinations more effectively.",
    ],
    keyAspects: [
      "URL shortening",
      "Link management",
      "Analytics",
      "Bio-link pages",
      "Custom domains",
      "Digital storefront capabilities",
      "Subscription-based SaaS model",
    ],
    contributions: [
      "Product conception",
      "Platform development",
      "Technical architecture",
      "Feature planning",
      "Integration planning",
      "Product strategy",
    ],
    technologies: ["Laravel", "PHP"],
    screenshot: "/images/projects/blisslyng.jpg",
    accent: "#7c3aed",
    featured: true,
    caseStudy: [
      {
        heading: "The opportunity",
        body: [
          "Creators, individuals and businesses share links everywhere: social profiles, campaigns, messages and print. Managing those destinations, understanding how they perform and turning attention into action usually requires several separate tools.",
          "BlissLyng brings these needs together in one platform.",
        ],
      },
      {
        heading: "The product",
        body: [
          "BlissLyng combines URL shortening and link management with analytics and bio-link pages, and extends into creator-focused commerce with digital storefront capabilities. It is built as a subscription-based SaaS product.",
        ],
      },
      {
        heading: "Core capabilities",
        list: [
          "URL shortening and link management",
          "Link analytics",
          "Bio-link pages",
          "Custom domains",
          "Digital storefront capabilities",
          "Subscription-based plans",
        ],
      },
      {
        heading: "My role",
        body: [
          "I conceived the product and own it across the stack: platform development, technical architecture, feature planning, integration planning and overall product strategy.",
        ],
      },
      {
        heading: "What it demonstrates",
        body: [
          "BlissLyng reflects how I approach SaaS: a focused core utility, a clear path to recurring value through subscriptions, and an architecture planned to accommodate integrations and new features as the product grows.",
        ],
      },
    ],
  },
  {
    slug: "simvaya",
    name: "Simvaya",
    tagline: "International travel eSIM connectivity, made accessible for Nigerian travellers.",
    category: "Travel Technology",
    status: "live",
    url: "https://simvaya.com",
    role: ["Founder", "Product Developer"],
    summary:
      "A travel technology platform providing international eSIM connectivity, with a focus on making global internet access more accessible to Nigerian travellers.",
    description: [
      "Simvaya is a travel technology platform providing international eSIM connectivity, with a particular focus on making global internet access more accessible to Nigerian travellers.",
      "The platform addresses the difficulty some African travellers experience when purchasing and accessing international connectivity services.",
    ],
    keyAspects: [
      "International travel eSIM",
      "Digital connectivity",
      "Third-party API integration",
      "International product distribution",
      "Travel technology",
      "Payment accessibility",
    ],
    contributions: [
      "Identified the market opportunity",
      "Conducted customer research",
      "Conceived the product",
      "Led product development",
      "Secured an Airalo API/reseller partnership",
      "Developed the business and growth strategy",
    ],
    technologies: ["Airalo API", "Paystack", "Flutterwave"],
    screenshot: "/images/projects/simvaya.jpg",
    accent: "#0891b2",
    featured: true,
    caseStudy: [
      {
        heading: "The problem",
        body: [
          "Staying connected abroad is essential, yet some African travellers find it difficult to purchase and access international connectivity services. Payment accessibility and product availability are real barriers.",
        ],
      },
      {
        heading: "Research and opportunity",
        body: [
          "I identified the market opportunity and conducted customer research to understand how Nigerian travellers currently get connected abroad and where the experience breaks down. That research shaped the product concept.",
        ],
      },
      {
        heading: "The product",
        body: [
          "Simvaya provides international travel eSIM connectivity, distributed through a platform designed with Nigerian travellers in mind and with payment accessibility as a core consideration.",
        ],
        list: [
          "International travel eSIM connectivity",
          "Third-party API integration for product distribution",
          "International product distribution",
          "Accessible payment experience",
        ],
      },
      {
        heading: "Partnership",
        body: [
          "A key milestone was securing an Airalo API/reseller partnership, which enables Simvaya to distribute international eSIM products through a third-party integration.",
        ],
      },
      {
        heading: "My role",
        body: [
          "From opportunity to launch: market research, product conception, leading product development, securing the partnership, and developing the business and growth strategy.",
        ],
      },
    ],
  },
  {
    slug: "atlasnigeria",
    name: "AtlasNigeria",
    tagline: "Making Nigeria easier to explore, understand and discover.",
    category: "Discovery & Information Platform",
    status: "in-development",
    url: null,
    role: ["Founder", "Product Architect", "Software Developer"],
    summary:
      "An upcoming Nigerian digital discovery and information platform, including Atlas Events, a nationwide event discovery and promotion platform covering all industries.",
    description: [
      "AtlasNigeria is an upcoming Nigerian digital discovery and information platform designed to make Nigeria easier to explore, understand and discover.",
      "The broader concept covers Nigerian people, places, culture, history, innovation, opportunities, maps, directories and useful information.",
      "An important component is Atlas Events, a nationwide event discovery and promotion platform covering all industries in Nigeria.",
    ],
    keyAspects: [
      "Event discovery across Nigeria",
      "Event submissions by organisers",
      "Organiser accounts and dashboards",
      "Event promotion and visibility",
      "Ticketing and payment workflows",
      "Organiser earnings and payout requests",
      "Flutterwave payment integration",
      "Bachs.io payment integration",
      "Administrative event management",
      "Admin-managed blog publishing",
      "Nigerian business and information discovery",
    ],
    contributions: ["Product vision and architecture", "Software development", "Platform and feature planning"],
    technologies: ["Next.js", "TypeScript", "Drizzle ORM", "Leaflet", "Flutterwave", "Bachs.io"],
    screenshot: "/images/projects/atlasnigeria.jpg",
    accent: "#059669",
    featured: true,
    caseStudy: [
      {
        heading: "The vision",
        body: [
          "Information about Nigeria — its people, places, culture, history, innovation and opportunities — is scattered. AtlasNigeria is being built as a single place to explore, understand and discover the country.",
        ],
      },
      {
        heading: "Atlas Events",
        body: [
          "An important component of AtlasNigeria is Atlas Events: a nationwide event discovery and promotion platform covering all industries in Nigeria, serving users, event organisers, businesses, communities and organisations.",
        ],
      },
      {
        heading: "Planned capabilities",
        list: [
          "Event discovery across Nigeria",
          "Event submissions by organisers",
          "Organiser accounts and dashboards",
          "Event promotion and visibility",
          "Ticketing and payment workflows",
          "Organiser earnings and payout requests",
          "Flutterwave and Bachs.io payment integrations",
          "Administrative event management",
          "Admin-managed blog publishing",
          "Nigerian business and information discovery",
        ],
      },
      {
        heading: "My role",
        body: [
          "I am the founder, product architect and software developer, responsible for the product's vision, its architecture and its development.",
        ],
      },
      {
        heading: "Status",
        body: [
          "AtlasNigeria is currently in development and has not yet been publicly launched.",
        ],
      },
    ],
  },
  {
    slug: "vendfam",
    name: "VendFam",
    tagline: "A mobile-first business manager for small vendors in Nigeria.",
    category: "Mobile App · Small Business",
    status: "in-development",
    url: null,
    role: ["Founder", "Software Developer"],
    summary:
      "A mobile-first business manager that lets small vendors record orders and payments, track stock, keep customer records and expenses, and see daily sales and estimated profit from their phone.",
    description: [
      "VendFam is a mobile-first business manager for small vendors in Nigeria.",
      "A vendor can record orders and payments, track stock, keep customer records and expenses, and see daily sales and estimated profit from their phone.",
    ],
    keyAspects: [
      "Orders with multi-item cart, discounts and delivery fees",
      "Products, stock levels and low-stock alerts",
      "Stock adjustments with full movement history",
      "Customers, order history and outstanding balances",
      "Expenses by category",
      "Sales, profit and top-product reports",
    ],
    contributions: ["Product design", "Backend API development", "Mobile app development"],
    technologies: ["NestJS", "Prisma", "PostgreSQL", "Expo", "React Native", "TypeScript"],
    screenshot: null,
    accent: "#ea580c",
    featured: false,
    caseStudy: [
      {
        heading: "The problem",
        body: [
          "Many small vendors run their businesses from notebooks and memory. VendFam puts orders, stock, customers and money in one place on the phone they already use.",
        ],
      },
      {
        heading: "What it does",
        list: [
          "Record orders and payments, with payment status and method",
          "Track products, stock levels and low-stock thresholds",
          "Keep customer records with order history and outstanding balances",
          "Log expenses by category",
          "See today, this week and this month at a glance, plus sales and profit reports",
        ],
      },
      {
        heading: "How it's built",
        body: ["A REST API built with NestJS, Prisma and PostgreSQL, and an Android/iOS app built with Expo and React Native in TypeScript."],
      },
      { heading: "Status", body: ["VendFam is currently in development."] },
    ],
  },
  {
    slug: "meter-nepa",
    name: "Meter Nepa",
    tagline: "Smart electricity management for Nigerian homes and businesses.",
    category: "Utilities · Web App",
    status: "in-development",
    url: null,
    role: ["Founder", "Software Developer"],
    summary:
      "Track prepaid meters, get warned before units run out, and understand electricity consumption and spend. Meter Nepa is a working name.",
    description: [
      "Meter Nepa (working name) is a smart electricity management platform for Nigerian homes and businesses.",
      "It helps people track prepaid meters, get warned before units run out, and understand their consumption and spend, with in-app electricity purchases planned for a later phase.",
    ],
    keyAspects: [
      "Multiple meters per user",
      "Balance readings and logged recharges",
      "Run-out prediction with days left",
      "Consumption analytics and period comparison",
      "Low, critical and predicted run-out reminders",
      "In-app and email alerts",
    ],
    contributions: ["Product design", "Full-stack development", "Prediction and analytics features"],
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    screenshot: "/images/projects/meter-nepa.png",
    accent: "#ca8a04",
    featured: false,
    caseStudy: [
      {
        heading: "The problem",
        body: [
          "Prepaid electricity users often find out their units have run out only when the power goes. Meter Nepa is designed to warn them early and help them understand where their money goes.",
        ],
      },
      {
        heading: "What works in the first phase",
        list: [
          "Accounts, email verification and onboarding",
          "Multiple meters per user",
          "Manual balance readings and logged recharges",
          "A statistical engine that estimates balance and days left",
          "Daily and weekly consumption charts with period comparison",
          "Reminders with in-app and email alerts",
        ],
      },
      {
        heading: "Planned",
        body: ["In-app electricity purchases, live meter integrations, SMS and push notifications, and family and landlord workspaces are on the roadmap."],
      },
      { heading: "Status", body: ["Meter Nepa is currently in development. The name is a working name."] },
    ],
  },
  {
    slug: "blissblock",
    name: "BlissBlock",
    tagline: "A lightweight, privacy-first ad and tracker blocker for Chrome.",
    category: "Browser Extension · Privacy",
    status: "in-development",
    url: null,
    role: ["Founder", "Software Developer"],
    summary:
      "A Manifest V3 Chrome extension that blocks ads, trackers and analytics locally, with no account, no backend and no telemetry.",
    description: [
      "BlissBlock is a lightweight, privacy-first ad and tracker blocker for Google Chrome, built on Manifest V3.",
      "It blocks ads, trackers and analytics locally inside Chrome, hides leftover ad containers, and keeps all settings and statistics on the user's device. There is no account, no backend and no telemetry.",
    ],
    keyAspects: [
      "Network blocking with declarativeNetRequest",
      "Bundled ads, trackers and annoyances lists",
      "Cosmetic filtering of leftover ad containers",
      "Element picker",
      "On-device statistics dashboard",
      "No account, backend or telemetry",
    ],
    contributions: ["Product design", "Extension development", "Privacy architecture"],
    technologies: ["TypeScript", "Chrome Manifest V3", "declarativeNetRequest"],
    screenshot: "/images/projects/blissblock.jpg",
    accent: "#4f46e5",
    featured: false,
    caseStudy: [
      {
        heading: "The idea",
        body: ["Most people want a faster, cleaner web without handing their browsing to another company. BlissBlock does its work entirely inside the browser."],
      },
      {
        heading: "What it does",
        list: [
          "Blocks ads, trackers and analytics with Chrome's declarativeNetRequest engine",
          "Hides empty ad containers and cookie banners with CSS",
          "Lets users block any element with a picker",
          "Shows what was blocked, by day, category and domain, counted only on the device",
        ],
      },
      {
        heading: "Privacy model",
        body: ["There is no account, no backend, no telemetry and no remote code. Browsing never goes through a BlissBlock server."],
      },
      { heading: "Status", body: ["Version 1 is a Chrome extension and is currently in development."] },
    ],
  },
  {
    slug: "streets-of-survival",
    name: "Streets of Survival",
    tagline: "An open-world Nigerian driving, survival and rescue game set in Oyo State.",
    category: "Game · Web",
    status: "in-development",
    url: null,
    role: ["Founder", "Developer"],
    summary:
      "The website and browser game for Streets of Survival, an open-world driving, motorcycle, survival and rescue game set in Oyo State, Nigeria. Web first, native apps later.",
    description: [
      "Streets of Survival is an open-world Nigerian driving, motorcycle, survival and rescue game set in Oyo State.",
      "The project includes the official website and a browser version of the game, with an interactive map of Oyo State, missions, vehicles and a development log. It is web first, with native apps planned later.",
    ],
    keyAspects: [
      "Browser game with free roam and missions",
      "Interactive map of Oyo State towns",
      "Vehicles, garage and upgrades",
      "Mission files and development log",
      "Media gallery and brand kit",
      "In-game billboard and radio advertising requests",
    ],
    contributions: ["Game concept", "Website and game development", "World and brand design"],
    technologies: ["React", "TypeScript", "Three.js", "Vite"],
    screenshot: "/images/projects/streets-of-survival.jpg",
    accent: "#c2410c",
    featured: false,
    caseStudy: [
      {
        heading: "The concept",
        body: ["Every road has a story. Every journey has a risk. Streets of Survival brings real Oyo State towns and roads into an open-world driving and rescue game."],
      },
      {
        heading: "What's included",
        list: [
          "A cinematic website with game, world, missions, vehicles, media and updates sections",
          "An interactive map of Oyo State with an atlas of towns",
          "A playable browser game with free roam, missions, garage and settings",
          "Billboard and radio advert requests for brands",
        ],
      },
      { heading: "Status", body: ["Streets of Survival is currently in development, web first with native apps planned later."] },
    ],
  },
  {
    slug: "techpulse-africa",
    name: "TechPulse Africa",
    tagline: "Technology news and startup publication focused on African innovation.",
    category: "Digital Media · WordPress",
    status: "in-development",
    url: null,
    role: ["Developer"],
    summary: "A technology news and startup publication built with WordPress, focused on African innovation and global technology.",
    description: [
      "TechPulse Africa is a technology news and startup publication built with WordPress, focused on African innovation and global technology.",
      "It runs on a custom WordPress theme with sections for AI, fintech, policy, developers and opinion.",
    ],
    keyAspects: ["Custom WordPress theme", "Editorial homepage with breaking news", "Editor's picks and trending stories", "Dark and light modes", "Packaged as an installable theme"],
    contributions: ["Theme design", "WordPress theme development"],
    technologies: ["WordPress", "PHP"],
    screenshot: "/images/projects/techpulse-africa.jpg",
    accent: "#0d9488",
    featured: false,
    caseStudy: [
      {
        heading: "The project",
        body: ["A purpose-built WordPress theme for technology news, designed around an editorial homepage, category sections and readable article pages. The screenshot shows the theme with sample content."],
      },
      { heading: "Status", body: ["TechPulse Africa is currently in development."] },
    ],
  },
  {
    slug: "resumebliss",
    name: "ResumeBliss",
    tagline: "An online builder for professional, ATS-friendly resumes.",
    category: "Web App · Careers",
    status: "in-development",
    url: null,
    role: ["Founder", "Software Developer"],
    summary: "An online resume builder for creating, customising and downloading professional, ATS-friendly resumes.",
    description: ["ResumeBliss is an online resume builder that lets users create, customise and download professional, ATS-friendly resumes through an intuitive, responsive web interface.", "It simplifies resume creation with modern templates and an easy editing experience, helping job seekers prepare polished resumes efficiently."],
    keyAspects: ["ATS-friendly resumes", "Modern templates", "Easy editing experience", "Downloadable resumes", "Responsive interface"],
    contributions: ["Product design", "Full-stack development", "Deployment"],
    technologies: [],
    screenshot: null,
    accent: "#db2777",
    featured: false,
    caseStudy: [
      { heading: "The product", body: ["ResumeBliss is an online resume builder that lets users create, customise and download professional, ATS-friendly resumes through an intuitive, responsive web interface.", "It simplifies resume creation with modern templates and an easy editing experience, helping job seekers prepare polished resumes efficiently."] },
      { heading: "Focus", list: ["ATS-friendly resumes", "Modern templates", "Easy editing experience", "Downloadable resumes", "Responsive interface"] },
    ],
  },
  {
    slug: "tiktok-saver",
    name: "TikTok Saver",
    tagline: "Save public TikTok videos quickly, without watermarks.",
    category: "Web App · Utility",
    status: "in-development",
    url: null,
    role: ["Founder", "Software Developer"],
    summary: "A web-based TikTok video downloader that saves public videos quickly without watermarks, with no installation or sign-up.",
    description: ["TikTok Saver is a web-based TikTok video downloader that lets users save public TikTok videos quickly without watermarks.", "It is built for speed, simplicity and mobile responsiveness, with no software installation or registration required."],
    keyAspects: ["Watermark-free downloads", "Fast and simple flow", "Mobile-responsive", "No installation", "No registration"],
    contributions: ["Product design", "Full-stack development", "Deployment"],
    technologies: [],
    screenshot: null,
    accent: "#0f172a",
    featured: false,
    caseStudy: [
      { heading: "The product", body: ["TikTok Saver is a web-based TikTok video downloader that lets users save public TikTok videos quickly without watermarks.", "It is built for speed, simplicity and mobile responsiveness, with no software installation or registration required."] },
      { heading: "Focus", list: ["Watermark-free downloads", "Fast and simple flow", "Mobile-responsive", "No installation", "No registration"] },
    ],
  },
  {
    slug: "afterlogs-value",
    name: "AfterLogs Value",
    tagline: "Insights, resources and digital content in a clean, fast interface.",
    category: "Web Platform",
    status: "in-development",
    url: null,
    role: ["Founder", "Software Developer"],
    summary: "A modern web platform that delivers insights, resources and digital content through a clean, responsive interface.",
    description: ["AfterLogs Value is a modern web platform designed to deliver insights, resources and digital content through a clean, responsive user interface.", "The project emphasises intuitive user experience, fast performance and scalable front-end development."],
    keyAspects: ["Clean, responsive interface", "Intuitive user experience", "Fast performance", "Scalable front end"],
    contributions: ["Product design", "Full-stack development", "Deployment"],
    technologies: [],
    screenshot: null,
    accent: "#475569",
    featured: false,
    caseStudy: [
      { heading: "The product", body: ["AfterLogs Value is a modern web platform designed to deliver insights, resources and digital content through a clean, responsive user interface.", "The project emphasises intuitive user experience, fast performance and scalable front-end development."] },
      { heading: "Focus", list: ["Clean, responsive interface", "Intuitive user experience", "Fast performance", "Scalable front end"] },
    ],
  },
];

export const liveProjects = projects.filter((p) => p.status === "live");
export const inDevelopmentProjects = projects.filter((p) => p.status === "in-development");
/** Highlighted in-development project(s), shown large under "Currently Building". */
export const spotlightBuilding = inDevelopmentProjects.filter((p) => p.featured);
/** Other work in progress, shown as a grid. */
export const otherBuilding = inDevelopmentProjects.filter((p) => !p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
