export type BlogCategory =
  | "ai-automation"
  | "enterprise-erp"
  | "uae-compliance"
  | "mobile-arch"
  | "custom-software"
  | "fintech"
  | "web-performance";

export type BlogBodyBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "blockquote"; text: string }
  | { type: "li"; text: string };

export type BlogTakeaway = {
  title: string;
  desc: string;
  iconClass: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  categoryLabel: string;
  category: BlogCategory;
  /** Anchor id on listing page when present in static source */
  anchorId?: string;
  readTime: string;
  date: string;
  author: string;
  authorRole?: string;
  authorImg?: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  takeaways?: BlogTakeaway[];
  body?: BlogBodyBlock[];
};

export const blogNavPills = [
  { href: "#all-articles", label: "All Articles" },
  { href: "#erp-insights", label: "Enterprise ERP" },
  { href: "#ai-automation", label: "AI & Automation" },
  { href: "#mobile-arch", label: "Mobile Architecture" },
  { href: "#uae-compliance", label: "UAE Compliance" },
] as const;

export const blogPosts: BlogPost[] = [
  {
    slug: "ai-agentic-workflows-uae-enterprises",
    title:
      "How AI & Agentic Workflows Are Transforming UAE Enterprise Operations",
    categoryLabel: "AI & AUTOMATION",
    category: "ai-automation",
    anchorId: "ai-automation",
    readTime: "6 Min Read",
    date: "July 2026",
    author: "Tejraj Singh",
    authorRole: "Founder & MD",
    authorImg: "/images/tm1.png",
    excerpt:
      "A technical guide for CTOs and COOs in Dubai and Abu Dhabi on integrating autonomous AI agents into legacy ERP, healthcare, and logistics workflows while maintaining 100% compliance with UAE Data Sovereignty laws.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "AI & Agentic Workflows for UAE Enterprises",
    featured: true,
    takeaways: [
      {
        title: "40% Operational Overhead Reduction",
        desc: "Autonomous AI agents replace manual invoice reconciliation, medical triage, and document verification routines.",
        iconClass: "text-cyan",
      },
      {
        title: "Local UAE Data Sovereignty Compliance",
        desc: "All LLM inference endpoints must be hosted on local cloud infrastructure (AWS me-central-1 or Azure UAE) under strict data laws.",
        iconClass: "text-red",
      },
      {
        title: "Zero-Hallucination RAG Architecture",
        desc: "Retrieval-Augmented Generation (RAG) locks AI agent responses strictly to verified corporate database records.",
        iconClass: "text-cyan",
      },
      {
        title: "Seamless Legacy ERP Integration",
        desc: "AI agents operate as microservices API layers connecting directly to legacy SAP, Oracle, or SQL databases without rewriting core systems.",
        iconClass: "text-red",
      },
    ],
    body: [
      {
        type: "p",
        text: "As UAE enterprises accelerate their digital transformation under the Dubai Paperless Strategy and UAE National AI Strategy 2031, traditional static software is giving way to dynamic, agentic AI workflows.",
      },
      {
        type: "p",
        text: "Unlike basic chatbots or static rule-based scripts, **Agentic AI Workflows** possess the autonomous ability to evaluate complex operational data, execute multi-step tasks across disparate databases, and request human-in-the-loop sign-off only when exceptions occur.",
      },
      {
        type: "h2",
        text: "1. The Shift From Static ERPs to Autonomous AI Agents",
      },
      {
        type: "p",
        text: "For decades, Middle Eastern organizations relied on traditional ERP and CRM software that required manual data entry at every touchpoint. In a logistics supply chain or hospital network, a single purchase order or patient booking required staff to navigate through multiple screens to verify compliance.",
      },
      {
        type: "blockquote",
        text: "The true value of AI in GCC enterprise tech isn't generating text—it's executing complex, multi-system operational tasks with sub-second accuracy.",
      },
      {
        type: "h2",
        text: "2. Three-Phase Architecture for Zero-Hallucination AI Deployments",
      },
      {
        type: "p",
        text: "When engineering AI workflows for financial institutions, healthcare providers, and real estate groups in Dubai, security and accuracy are paramount. BVM deploys a proven 3-phase technical framework:",
      },
      {
        type: "li",
        text: "PHASE 01 RAG Data Vectorization (Retrieval-Augmented Generation) Corporate SOPs, FTA VAT tax codes, patient records, and inventory SKUs are converted into high-density vector embeddings stored in encrypted local databases.",
      },
      {
        type: "li",
        text: "PHASE 02 Agentic Decision Routing & API Webhooks AI agents evaluate incoming triggers (e.g. an emailed PDF invoice or WhatsApp patient inquiry) and execute API webhooks directly into SAP, Oracle, or custom BVM ERPs.",
      },
      {
        type: "li",
        text: "PHASE 03 Human-in-the-Loop (HITL) Guardrails If an action exceeds pre-set financial thresholds or regulatory ambiguity limits, the agent routes the transaction to an executive dashboard for 1-click human sign-off.",
      },
      {
        type: "h2",
        text: "3. Navigating UAE Data Sovereignty Laws",
      },
      {
        type: "p",
        text: "Under UAE Data Protection Laws, sensitive corporate financial data and patient health records must not leave national borders during LLM processing. To comply, BVM hosts dedicated open-source LLMs (such as Llama-3 and Falcon) on local AWS Middle East (me-central-1) and Azure UAE servers with AES-256 encryption.",
      },
    ],
  },
  {
    slug: "off-the-shelf-erp-uae-seat-fees",
    title:
      "Why Off-the-Shelf ERPs Cost UAE Businesses Millions in User Seat Fees",
    categoryLabel: "ENTERPRISE ERP",
    category: "enterprise-erp",
    anchorId: "erp-insights",
    readTime: "5 Min Read",
    date: "June 2026",
    author: "Mark Roberts — CTO",
    excerpt:
      "How custom ERP architectures eliminate per-user monthly subscription fees while delivering 100% compliance with local UAE regulations.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Enterprise ERP architecture UAE",
  },
  {
    slug: "fta-vat-e-invoicing-data-residency-dubai",
    title:
      "Navigating FTA VAT E-Invoicing & Local Data Residency Rules in Dubai",
    categoryLabel: "UAE COMPLIANCE",
    category: "uae-compliance",
    anchorId: "uae-compliance",
    readTime: "7 Min Read",
    date: "May 2026",
    author: "Tariq Mansoor — Cloud Head",
    excerpt:
      "A breakdown of Federal Tax Authority 5% VAT invoice regulations and AWS Middle East data residency compliance for corporate software platforms.",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
    imageAlt: "FTA VAT e-invoicing compliance Dubai",
  },
  {
    slug: "swift-vs-flutter-gcc-mobile-stack",
    title:
      "Native Swift vs Flutter 60 FPS: Choosing the Right Mobile Stack for GCC Apps",
    categoryLabel: "MOBILE ARCH",
    category: "mobile-arch",
    anchorId: "mobile-arch",
    readTime: "4 Min Read",
    date: "May 2026",
    author: "Sarah Jenkins — VP Product",
    excerpt:
      "Comparing performance, development velocity, Apple Pay integration, and total cost of ownership for Middle East consumer and enterprise mobile applications.",
    image: "/images/p1.png",
    imageAlt: "Mobile architecture Flutter vs Swift",
  },
  {
    slug: "microservices-vs-monoliths-refactoring",
    title:
      "Microservices vs Monoliths: Refactoring Legacy Software Without Downtime",
    categoryLabel: "CUSTOM SOFTWARE",
    category: "custom-software",
    readTime: "6 Min Read",
    date: "April 2026",
    author: "Vikram Chaturvedi — CTO",
    excerpt:
      "How to decouple outdated enterprise codebases into containerized Docker microservices while maintaining 24/7 operational continuity.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Microservices refactoring architecture",
  },
  {
    slug: "central-bank-compliant-digital-wallets-me",
    title:
      "Building Central Bank Compliant Digital Wallets in the Middle East",
    categoryLabel: "FINTECH",
    category: "fintech",
    readTime: "8 Min Read",
    date: "March 2026",
    author: "Tejraj Singh — Founder & MD",
    excerpt:
      "Key security architectures, automated UAE Pass KYC pipelines, AES-256 token encryption, and real-time transaction processing for GCC fintech platforms.",
    image: "/images/p3.png",
    imageAlt: "Digital wallet fintech architecture Middle East",
  },
  {
    slug: "nextjs-core-web-vitals-headless-cms",
    title:
      "Achieving 95+ Google Core Web Vitals with Next.js & Headless CMS",
    categoryLabel: "WEB PERFORMANCE",
    category: "web-performance",
    readTime: "5 Min Read",
    date: "February 2026",
    author: "Sarah Jenkins — VP Product",
    excerpt:
      "Optimizing server-side rendering (SSR), image CDN delivery, and bilingual Arabic RTL layouts for sub-second page loads in the UAE.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Next.js Core Web Vitals optimization",
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  return blogPosts.filter((p) => p.slug !== slug && !p.featured).slice(0, limit);
}

export const listingPosts = blogPosts.filter((p) => !p.featured);
export const featuredPost = blogPosts.find((p) => p.featured)!;
