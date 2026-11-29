export interface Project {
  name: string;
  category: string;
  desc: string;
  tags: string[];
  section: "website" | "web3" | "other" | "github";
  githubUrl?: string;
  liveUrl?: string;
  chains?: string[];
  isPrivate?: boolean;
  featured?: boolean;
  isMain?: boolean;
}

// ── The First 4 Headline Showcase Projects ────────────────────────────────────
export const topFourProjects: Project[] = [
  {
    name: "Growth Network",
    category: "COMMUNITY · PLATFORM",
    desc: "Operating system for small business growth — one platform combining software, design, automation, and operations. Client dashboard with live project tracking, social media scheduling, growth analytics, and CRM. Built on Supabase with row-level security and full multi-tenant isolation.",
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "OAuth"],
    liveUrl: "https://growth-network.pxxlspace.cv/",
    section: "website",
    featured: true,
    isMain: true,
  },
  {
    name: "ChainCodeCamp",
    category: "WEB3 · EDUCATION",
    desc: "Smart contract security education platform built around a 10-section audit training curriculum, structured after Cyfrin-style, hands-on EVM security teaching. Covers EVM internals, Solidity mastery, Yul/assembly, Foundry testing, and protocol security end to end.",
    tags: ["Next.js", "Supabase", "MDX", "Solidity", "Foundry"],
    githubUrl: "https://github.com/GoodnessFx/ChainCodeCamp",
    liveUrl: "https://chain-code-camp.vercel.app/",
    section: "web3",
    featured: true,
    isMain: true,
  },
  {
    name: "BuySmart Procurement",
    category: "CLIENT · PROCUREMENT",
    desc: "Website and digital growth system for a Lagos procurement and logistics company. Built around a certification and proof-of-work angle that shortened the buyer decision cycle — organic traffic to direct inquiry.",
    tags: ["React", "Vite", "Tailwind CSS", "SEO"],
    liveUrl: "https://buysmartprocurement.com/",
    section: "website",
    featured: true,
    isMain: true,
  },
  {
    name: "Prof. R.I.S. Agbede Foundation",
    category: "NONPROFIT · DONATION PLATFORM",
    desc: "Non-profit website with integrated donation flows across Paystack, Flutterwave, and crypto rails — giving the foundation a single trusted place to receive support from NGN, USD, and crypto donors worldwide.",
    tags: ["React", "TypeScript", "Paystack", "Flutterwave", "Crypto Wallet"],
    githubUrl: "https://github.com/GoodnessFx/Professor-R.I.S-Agbede-Foundation",
    liveUrl: "https://prisafoundation.org/",
    section: "website",
    featured: true,
    isMain: true,
  },
];

// ── Additional Main Commercial Websites & Engineered Builds ─────────────────
export const additionalMainProjects: Project[] = [
  {
    name: "DABZ Global",
    category: "E-COMMERCE · GADGETS",
    desc: "Conversion-focused gadget storefront built for rapid product discovery, interactive cart flow, and WhatsApp-first checkout for a live retail business.",
    tags: ["React", "Vite", "Tailwind CSS", "WhatsApp Commerce"],
    githubUrl: "https://github.com/GoodnessFx/DABZ-GLOBAL",
    liveUrl: "https://dabz-global.vercel.app/",
    section: "website",
    featured: true,
    isMain: true,
  },
  {
    name: "Blindy Choice",
    category: "INTERACTIVE · DECISION FLOW",
    desc: "Interactive recommendation and curated decision engine offering dynamic preference matching, smooth filter flows, and personalized choice selections.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Interactive UI"],
    section: "website",
    featured: true,
    isMain: true,
  },
  {
    name: "Souledia",
    category: "CREATIVE MEDIA · AGENCY",
    desc: "Digital media and creative production studio platform engineered for bold visual storytelling, client portfolio showcases, and high-conversion enquiries.",
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    section: "website",
    featured: true,
    isMain: true,
  },
  {
    name: "Affordable One Stop Cars",
    category: "AUTOMOTIVE · MARKETPLACE",
    desc: "All-in-one automotive marketplace and vehicle inventory platform built for streamlined browsing, instant test-drive scheduling, and direct buyer inquiries.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Automotive Portal"],
    section: "website",
    featured: true,
    isMain: true,
  },
  {
    name: "Arrisitao App",
    category: "MOBILE APP · ON-DEMAND",
    desc: "Mobile-first on-demand service and lifestyle booking application featuring real-time provider discovery, calendar syncing, and in-app checkout.",
    tags: ["React Native", "TypeScript", "Tailwind CSS", "PWA"],
    section: "other",
    featured: true,
    isMain: true,
  },
  {
    name: "EasyOwn",
    category: "FINTECH · RENT-TO-OWN",
    desc: "Fintech platform for flexible vehicle and asset financing, automating micro-installment tracking, lease agreements, and transparent ownership transfers.",
    tags: ["React", "TypeScript", "Node.js", "Payment Escrow"],
    section: "other",
    featured: true,
    isMain: true,
  },
  {
    name: "Export Trade Africa",
    category: "CLIENT · GLOBAL TRADE",
    desc: "Trade and commodity platform highlighting agricultural and mineral export opportunities across Africa with clear lead-capture workflows.",
    tags: ["React", "Vite", "Tailwind CSS", "MUI"],
    githubUrl: "https://github.com/GoodnessFx/Export-trade",
    liveUrl: "https://export-trade-pi.vercel.app/",
    section: "website",
    featured: true,
    isMain: true,
  },
  {
    name: "Sahn Plumbing",
    category: "CLIENT · EMERGENCY SERVICES",
    desc: "Service business website focused on rapid emergency contact, trust-building testimonials, and immediate quotation requests for clients.",
    tags: ["React", "Vite", "Tailwind CSS", "MUI"],
    githubUrl: "https://github.com/GoodnessFx/Sah-Dams-Plumbing-Solution",
    liveUrl: "https://sah-dams-plumbing-solution.vercel.app/",
    section: "website",
    featured: true,
    isMain: true,
  },
  {
    name: "365 Fashion for Africa",
    category: "LUXURY FASHION · BRAND",
    desc: "Luxury African fashion brand website built to showcase bespoke collections, runway lookbooks, and high-end editorial brand identity with responsive design.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    githubUrl: "https://github.com/GoodnessFx/365-Fashion-for-Africa-",
    liveUrl: "https://365-fashion-for-africa-psi.vercel.app/",
    section: "website",
    featured: true,
    isMain: true,
  },
  {
    name: "Drip Community",
    category: "COMMUNITY · SOCIAL PRODUCT",
    desc: "Community-driven product site featuring responsive social feeds, interactive discussion hubs, and real-time Supabase cloud database backend.",
    tags: ["React", "Vite", "Tailwind CSS", "Supabase"],
    githubUrl: "https://github.com/GoodnessFx/Drip-Community",
    liveUrl: "https://drip-community.vercel.app/",
    section: "website",
    featured: true,
    isMain: true,
  },
  {
    name: "VIBRANIUM",
    category: "WEB3 · AUTONOMOUS SECURITY",
    desc: "Autonomous smart contract guardian monitoring mempools for malicious exploits and executing emergency pauses on vulnerable protocol code.",
    tags: ["Solidity", "Next.js 14", "GPT-4o", "BullMQ", "Prisma"],
    githubUrl: "https://github.com/GoodnessFx/VIBRRANIUM",
    section: "web3",
    chains: ["Ethereum", "Base", "Arbitrum", "Polygon", "BSC"],
    featured: true,
    isMain: true,
  },
  {
    name: "SHERLOCK",
    category: "AI · MULTI-AGENT INTELLIGENCE",
    desc: "Multi-agent AI platform for market forecasting using Bayesian belief networks, real-time signal processing, and interactive Three.js graph visualization.",
    tags: ["LangGraph", "Claude 3.5", "ChromaDB", "Three.js"],
    githubUrl: "https://github.com/GoodnessFx/SHERLOCK",
    section: "other",
    featured: true,
    isMain: true,
  },
  {
    name: "LockIn",
    category: "AI · MOBILE GROWTH & HABIT",
    desc: "AI-adaptive mobile performance and personal accountability app featuring dynamic curriculum pacing, habit streaks, and goal-tracking loops.",
    tags: ["React Native", "Expo", "OpenAI API", "Supabase"],
    githubUrl: "https://github.com/GoodnessFx/LockInWeb",
    section: "other",
    featured: true,
    isMain: true,
  },
  {
    name: "AnyPay",
    category: "WEB3 · CROSS-BORDER PAYMENTS",
    desc: "Universal value routing concept bridging fiat currency, crypto tokens, airtime credits, and mobile money for frictionless cross-border payments.",
    tags: ["React", "Solidity", "Escrow", "Offline-First"],
    githubUrl: "https://github.com/GoodnessFx/AnyPay",
    section: "web3",
    chains: ["Polygon", "Celo"],
    featured: true,
    isMain: true,
  },
  {
    name: "UpNext",
    category: "WEB3 · TOKENIZED TALENT",
    desc: "Tokenized talent investment platform engineered around revenue-sharing ERC-721 contracts and AI-assisted performance scoring.",
    tags: ["Solidity", "Polygon", "React", "AI Scoring"],
    githubUrl: "https://github.com/GoodnessFx/UpNext",
    section: "web3",
    chains: ["Polygon"],
    featured: true,
    isMain: true,
  },
];

// Main projects array starting with top 4
export const mainProjects: Project[] = [
  ...topFourProjects,
  ...additionalMainProjects,
];

// Secondary Builds
export const secondaryProjects: Project[] = [
  {
    name: "Grind",
    category: "WEB3 · BASE L2 · CAMPUS MARKETPLACE",
    desc: "On-chain escrow campus gig marketplace on Base L2, with cNGN payments and on-chain reputation via GrindScore and GrindDID smart contracts. Every gig completed builds an immutable work history — a verifiable on-chain resume for Nigerian university students.",
    tags: ["Solidity", "Base L2", "cNGN", "wagmi", "React", "TypeScript", "Supabase", "Foundry"],
    githubUrl: "https://github.com/GoodnessFx/Grind",
    liveUrl: "https://grind-server.vercel.app/",
    section: "web3",
    chains: ["Base"],
    featured: true,
  },
  {
    name: "Hamdan Integrated Services",
    category: "CLIENT · EXPORT TRADE",
    desc: "Production website for an import/export trading company, built to convert organic search traffic into direct buyer inquiries. Clean information architecture, SEO-first structure, and a credibility-first layout.",
    tags: ["React", "Tailwind CSS", "SEO", "Vercel"],
    liveUrl: "http://www.hamdanexport.com/",
    section: "website",
  },
  {
    name: "Goodman & Goldsmith",
    category: "CLIENT · CORPORATE",
    desc: "Company website built and deployed end to end — React frontend through hosting and deployment. Clean brand presentation, professional layout, and production-ready delivery.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/GoodnessFx/goodman",
    liveUrl: "https://www.goodmanandgoldsmith.com/",
    section: "website",
  },
  {
    name: "Vibe District",
    category: "E-COMMERCE · FASHION",
    desc: "Premium streetwear e-commerce storefront — product showcase, streamlined ordering, and a strong branded shopping experience. Mobile-first, conversion-focused, built for real product movement.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    githubUrl: "https://github.com/GoodnessFx/Vibe-District",
    liveUrl: "https://vibe-district.vercel.app/",
    section: "website",
  },
  {
    name: "TOBI",
    category: "AI · PERSONAL OPERATOR · PWA",
    desc: "Personal AI assistant that connects to a user's work and personal life to remember context and actively assist day to day. Developer mode turns it into an in-context coding companion. Persistent memory across sessions, multi-tier LLM routing, and agentic tool-calling.",
    tags: ["React", "Vite", "Hono", "Supabase", "Claude API", "TypeScript"],
    githubUrl: "https://github.com/GoodnessFx/Tobi",
    liveUrl: "https://github.com/GoodnessFx/Tobi",
    section: "other",
    featured: true,
  },
  {
    name: "GatePass",
    category: "WEB3 · NFT TICKETING",
    desc: "Decentralized NFT ticketing system featuring on-chain access validation, wallet-based auth, and integrated Paystack fiat-to-ticket rails.",
    tags: ["Solidity", "ERC-721", "React", "Paystack", "WalletConnect"],
    githubUrl: "https://github.com/GoodnessFx/GatePass",
    liveUrl: "https://gate-pass-sric.vercel.app/",
    section: "web3",
    chains: ["Ethereum", "Polygon"],
  },
  {
    name: "TrustCore",
    category: "WEB3 · SMART CONTRACT ESCROW",
    desc: "Cross-industry multi-chain escrow protocol with zero-knowledge verification workflows and automated milestone dispute resolution.",
    tags: ["Solidity", "ZK", "React", "Supabase", "Hono"],
    githubUrl: "https://github.com/GoodnessFx/TrustCore",
    section: "web3",
    chains: ["Ethereum", "Polygon", "Base", "Arbitrum", "Optimism"],
  },
  {
    name: "K9",
    category: "WEB3 · ON-CHAIN INTELLIGENCE",
    desc: "AI-powered on-chain intelligence platform for smart contract scanning, mempool rug-pull detection, and automated trading signal alerts.",
    tags: ["React", "Viem", "TanStack Query", "Framer Motion"],
    githubUrl: "https://github.com/GoodnessFx/K9",
    liveUrl: "https://k9-91b4.vercel.app/",
    section: "web3",
    chains: ["Ethereum", "Base"],
  },
  {
    name: "Jeshub International Ltd",
    category: "CLIENT · CORPORATE CONSULTING",
    desc: "Corporate business website designed for institutional branding, transparent service communication, and polished responsive frontend.",
    tags: ["React", "Vite", "Tailwind CSS", "TanStack Start"],
    githubUrl: "https://github.com/GoodnessFx/Jeshub-International-Ltd",
    liveUrl: "https://jeshub-international-ltd-rq76.vercel.app/",
    section: "website",
  },
  {
    name: "FastiDent Dental Website",
    category: "HEALTHCARE · CLINICAL PORTAL",
    desc: "Modern clinic and healthcare portal with interactive appointment booking, procedure walkthroughs, and accessible responsive design.",
    tags: ["React", "Vite", "Tailwind CSS", "MUI"],
    githubUrl: "https://github.com/GoodnessFx/FastiDent-Dental-Website",
    liveUrl: "https://fasti-dent-dental-website.vercel.app/",
    section: "website",
  },
  {
    name: "Aura by Temi",
    category: "BEAUTY & WELLNESS · APPOINTMENT",
    desc: "Luxury beauty brand website built for appointment booking, service catalogues, and WhatsApp conversion flow.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    githubUrl: "https://github.com/GoodnessFx/Aura-by-Temi",
    liveUrl: "https://aura-by-temi.vercel.app/",
    section: "website",
  },
  {
    name: "Mercy's Kitchen",
    category: "CULINARY · CATERING PORTAL",
    desc: "Food ordering and catering portal featuring interactive digital menus, responsive mobile flow, and direct WhatsApp enquiry conversion.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    githubUrl: "https://github.com/GoodnessFx/Mercy-s-Kitchen",
    liveUrl: "https://mercy-s-kitchen.vercel.app/",
    section: "website",
  },
  {
    name: "OLakanmbe Stores POS",
    category: "ENTERPRISE · WHOLESALE POS",
    desc: "Full wholesale and retail POS system for a multi-branch enterprise. Multi-role auth, tiered volume pricing engine, and cross-branch sales analytics.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Multi-role Auth"],
    isPrivate: true,
    section: "other",
  },
  {
    name: "Mr. Money",
    category: "AI · TRADING AUTOMATION",
    desc: "Institutional-style AI trading execution engine using computer-use tooling for real-time chart pattern analysis and risk management.",
    tags: ["Claude API", "Playwright", "OANDA", "Bayesian Math"],
    githubUrl: "https://github.com/GoodnessFx/Mr-Money",
    section: "other",
  },
];

// All Curated Projects: Top 4 first, then additional main, then secondary
export const allCuratedProjects: Project[] = [
  ...topFourProjects,
  ...additionalMainProjects,
  ...secondaryProjects,
];

export const websiteProjects: Project[] = allCuratedProjects.filter(
  (p) => p.section === "website"
);

export const web3Projects: Project[] = allCuratedProjects.filter(
  (p) => p.section === "web3"
);

export const otherProjects: Project[] = allCuratedProjects.filter(
  (p) => p.section === "other"
);

const githubRepo = (
  name: string,
  githubUrl: string,
  tags: string[],
  liveUrl?: string,
): Project => ({
  name,
  category: "Open Source · Repo",
  desc: liveUrl
    ? "Public GitHub repository with a live deployment available for review."
    : "Public GitHub repository available for code review and implementation walkthroughs.",
  tags,
  githubUrl,
  liveUrl,
  section: "github",
});

export const githubArchiveProjects: Project[] = [
  githubRepo("Tobi", "https://github.com/GoodnessFx/Tobi", ["Python", "GitHub"]),
  githubRepo("Grind", "https://github.com/GoodnessFx/Grind", ["TypeScript", "GitHub"]),
  githubRepo("OUI Market", "https://github.com/GoodnessFx/OUI-Market", ["TypeScript", "GitHub"]),
  githubRepo("Stamped", "https://github.com/GoodnessFx/Stamped", ["TypeScript", "GitHub"]),
  githubRepo("Solana Smart Stack", "https://github.com/GoodnessFx/solana-smart-stack", ["TypeScript", "GitHub"]),
  githubRepo("Recall", "https://github.com/GoodnessFx/Recall", ["TypeScript", "GitHub"]),
  githubRepo("CryptoSkope", "https://github.com/GoodnessFx/CryptoSkope", ["TypeScript", "GitHub"]),
  githubRepo("Ghost", "https://github.com/GoodnessFx/Ghost", ["TypeScript", "GitHub"]),
  githubRepo("Nostalgia", "https://github.com/GoodnessFx/Nostalgia", ["TypeScript", "GitHub"]),
  githubRepo("LyricFlow", "https://github.com/GoodnessFx/LyricFlow", ["JavaScript", "GitHub"]),
  githubRepo("Found", "https://github.com/GoodnessFx/Found", ["JavaScript", "GitHub"]),
  githubRepo("Shipr", "https://github.com/GoodnessFx/Shipr", ["TypeScript", "GitHub"]),
  githubRepo("GoodnessFx Profile", "https://github.com/GoodnessFx/GoodnessFx", ["GitHub"]),
  githubRepo("GENSIS", "https://github.com/GoodnessFx/GENSIS", ["TypeScript", "GitHub"]),
  githubRepo("ClientChain", "https://github.com/GoodnessFx/ClientChain", ["TypeScript", "GitHub"]),
  githubRepo("Ops", "https://github.com/GoodnessFx/Ops", ["TypeScript", "GitHub"]),
  githubRepo("GENESIS ENGINE", "https://github.com/GoodnessFx/GENESIS-ENGINE", ["TypeScript", "GitHub"]),
  githubRepo("Nightshift AI", "https://github.com/GoodnessFx/Nightshift-AI", ["TypeScript", "GitHub"]),
  githubRepo("SYNC", "https://github.com/GoodnessFx/SYNC", ["TypeScript", "GitHub"]),
  githubRepo("Oya", "https://github.com/GoodnessFx/Oya", ["TypeScript", "GitHub"]),
  githubRepo("Daniel Adeboye Website", "https://github.com/GoodnessFx/DanielAdeboyeWebsite", ["TypeScript", "GitHub"]),
  githubRepo("Manifold", "https://github.com/GoodnessFx/Manifold", ["GitHub"]),
  githubRepo("ChopLife", "https://github.com/GoodnessFx/ChopLife", ["JavaScript", "GitHub"]),
  githubRepo("Tersor Concept", "https://github.com/GoodnessFx/TersorConcept", ["TypeScript", "GitHub"]),
  githubRepo("EasyBuild", "https://github.com/GoodnessFx/EasyBuild", ["TypeScript", "GitHub"]),
  githubRepo("SELLFORCE", "https://github.com/GoodnessFx/SELLFORCE", ["TypeScript", "GitHub"]),
  githubRepo("GlowUp", "https://github.com/GoodnessFx/GlowUp", ["TypeScript", "GitHub"]),
  githubRepo("IGFOLIO", "https://github.com/GoodnessFx/IGFOLIO", ["JavaScript", "GitHub"]),
  githubRepo("DApplify", "https://github.com/GoodnessFx/DApplify", ["TypeScript", "GitHub"]),
  githubRepo("OffSend", "https://github.com/GoodnessFx/OffSend", ["TypeScript", "GitHub"]),
  githubRepo("Ruguard", "https://github.com/GoodnessFx/Ruguard", ["TypeScript", "GitHub"]),
  githubRepo("LinkUp", "https://github.com/GoodnessFx/LinkUp", ["TypeScript", "GitHub"]),
  githubRepo("ledgex", "https://github.com/GoodnessFx/ledgex", ["HTML", "GitHub"]),
  githubRepo("alx-zero_day", "https://github.com/GoodnessFx/alx-zero_day", ["Shell", "GitHub"]),
  githubRepo("alx-pre_course", "https://github.com/GoodnessFx/alx-pre_course", ["Shell", "GitHub"]),
  githubRepo("alx-low_level_programming", "https://github.com/GoodnessFx/alx-low_level_programming", ["C", "GitHub"]),
  githubRepo("alx-system_engineering-devops", "https://github.com/GoodnessFx/alx-system_engineering-devops", ["Shell", "GitHub"]),
  githubRepo("zero_day", "https://github.com/GoodnessFx/zero_day", ["GitHub"]),
];

export const projects: Project[] = [
  ...allCuratedProjects,
  ...githubArchiveProjects,
];
