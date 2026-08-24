export type ProjectStat = {
  value: string;
  label: string;
};

export type ProjectFilter =
  | "all"
  | "fintech"
  | "healthcare"
  | "logistics"
  | "real-estate"
  | "custom-software"
  | "mobile";

export type CaseStudyPainPoint = {
  title: string;
  desc: string;
};

export type CaseStudyModule = {
  icon: string;
  iconClass: string;
  title: string;
  desc: string;
};

export type CaseStudyDetail = {
  headerCategory: string;
  titleLine1: string;
  titleLine2: string;
  summary: string;
  trustTags: { icon: string; text: string }[];
  floatingPills: { position: string; icon: string; text: string }[];
  challengeBadge: string;
  challengeTitle: string;
  challengeIntro: string[];
  painPoints: CaseStudyPainPoint[];
  solutionBadge: string;
  solutionTitle: string;
  solutionSubtitle: string;
  solutionVisual: {
    badge: string;
    title: string;
    desc: string;
    img: string;
    imgAlt: string;
    overlay: string;
  };
  modules: CaseStudyModule[];
  impactBadge: string;
  impactTitle: string;
  impactMetrics: { target: string; suffix: string; label: string; color: string }[];
};

export type Project = {
  slug: string;
  name: string;
  shortName: string;
  categories: ProjectFilter[];
  indexCode: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  stats: ProjectStat[];
  floatingBadge: { num: string; label: string };
  reverse: boolean;
  accent: "cyan" | "red";
  caseStudy?: CaseStudyDetail;
};

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "fintech", label: "Fintech" },
  { id: "healthcare", label: "Healthcare" },
  { id: "logistics", label: "Logistics" },
  { id: "real-estate", label: "Real Estate" },
  { id: "custom-software", label: "Custom Software" },
  { id: "mobile", label: "Mobile Apps" },
];

export const projects: Project[] = [
  {
    slug: "mediconnect",
    name: "MediConnect — Patient Booking Platform",
    shortName: "MediConnect",
    categories: ["healthcare", "mobile"],
    indexCode: "01 / HEALTHCARE",
    description:
      "Developed a secure, DHA-compliant healthcare booking platform that simplified appointment scheduling, doctor availability, patient records, and digital consultations across Abu Dhabi & Dubai.",
    image: "/images/p1.png",
    imageAlt: "MediConnect Patient Booking Platform",
    technologies: ["Flutter", "Laravel", "MySQL", "Firebase"],
    stats: [
      { value: "50%", label: "Faster Appointment Velocity" },
      { value: "35%", label: "Reduction in No-Show Rates" },
    ],
    floatingBadge: {
      num: "50% FASTER",
      label: "Appointment Booking Velocity",
    },
    reverse: false,
    accent: "cyan",
    caseStudy: {
      headerCategory: "CASE STUDY / HEALTHCARE & MOBILE",
      titleLine1: "MediConnect - Digitizing Patient",
      titleLine2: "Booking Across the UAE.",
      summary:
        "A DHA-compliant mobile app and doctor management portal delivered in 8 agile sprints for one of the UAE's fastest-growing clinic networks in Abu Dhabi and Dubai.",
      trustTags: [
        { icon: "fa-solid fa-hospital text-cyan", text: "MediConnect UAE" },
        { icon: "fa-solid fa-clock text-red", text: "8 Weeks to Launch" },
        {
          icon: "fa-solid fa-code text-cyan",
          text: "Flutter & Laravel",
        },
      ],
      floatingPills: [
        {
          position: "pill-top",
          icon: "fa-solid fa-bolt text-cyan",
          text: "50% Faster Booking",
        },
        {
          position: "pill-bottom-left",
          icon: "fa-solid fa-shield-halved text-red",
          text: "DHA & DOH Compliant",
        },
        {
          position: "pill-bottom-right",
          icon: "fa-solid fa-user-check text-cyan",
          text: "35% Fewer No-Shows",
        },
      ],
      challengeBadge: "THE OPERATIONAL CHALLENGE",
      challengeTitle: "Eliminating Patient Booking Bottlenecks in the UAE.",
      challengeIntro: [
        "MediConnect operates a rapidly growing network of multi-specialty clinics in Abu Dhabi and Dubai. Prior to partnering with BVM, manual scheduling systems and disconnected clinic databases were severely limiting growth.",
        "Clinic receptionists spent over 15 minutes per booking call, while specialists suffered from uncoordinated calendars and a 35% patient no-show rate.",
      ],
      painPoints: [
        {
          title: "Fragmented Booking & High No-Shows",
          desc: "Manual phone scheduling caused a 35% no-show rate and lost revenue from unfulfilled specialist slots.",
        },
        {
          title: "Isolated Clinic Data Silos",
          desc: "Patient medical histories were trapped across legacy clinic databases, preventing cross-branch record sync.",
        },
        {
          title: "DHA Compliance & Telehealth Gap",
          desc: "Patients lacked a secure mobile app for virtual video consultations and e-prescription downloads.",
        },
      ],
      solutionBadge: "THE TECHNICAL SOLUTION",
      solutionTitle: "A Synchronized Patient App & Enterprise Healthcare Core.",
      solutionSubtitle:
        "BVM engineered an end-to-end healthcare ecosystem comprising a high-velocity Flutter mobile application for patients and a high-speed Laravel backend portal for clinic staff.",
      solutionVisual: {
        badge: "PLATFORM ARCHITECTURE",
        title: "Patient-Centric Telehealth Mobile App",
        desc: "Engineered with Flutter for native 60fps performance on iOS and Android.",
        img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
        imgAlt: "MediConnect Patient Mobile Interface",
        overlay: "DHA Encrypted Real-Time Sync",
      },
      modules: [
        {
          icon: "fa-solid fa-mobile-screen-button",
          iconClass: "text-cyan",
          title: "Flutter Patient App",
          desc: "3-step instant appointment booking, specialist filtering, and automated SMS/push reminders.",
        },
        {
          icon: "fa-solid fa-user-doctor",
          iconClass: "text-red",
          title: "Doctor & Staff Portal",
          desc: "Laravel dashboard for real-time queue management, schedule overrides, and patient history access.",
        },
        {
          icon: "fa-solid fa-file-medical",
          iconClass: "text-cyan",
          title: "DHA Compliant EMR",
          desc: "Encrypted health record database architecture fully compliant with UAE health data residency laws.",
        },
        {
          icon: "fa-solid fa-video",
          iconClass: "text-red",
          title: "WebRTC Telehealth",
          desc: "Integrated HD video consultations with instant e-prescription generation and download.",
        },
      ],
      impactBadge: "AUDITED TELEMETRY & RESULTS",
      impactTitle: "Quantifiable ROI Delivered in 8 Weeks",
      impactMetrics: [
        {
          target: "50",
          suffix: "%",
          label: "Faster Appointment Booking",
          color: "text-cyan",
        },
        {
          target: "35",
          suffix: "%",
          label: "Reduction in No-Show Rates",
          color: "text-red",
        },
        {
          target: "120",
          suffix: "k+",
          label: "Active UAE Monthly Patients",
          color: "text-white",
        },
        {
          target: "99.99",
          suffix: "%",
          label: "System Infrastructure Uptime",
          color: "text-cyan",
        },
      ],
    },
  },
  {
    slug: "apex-logistics",
    name: "Apex Logistics — Fleet Tracking Portal",
    shortName: "Apex Logistics",
    categories: ["logistics", "custom-software"],
    indexCode: "02 / LOGISTICS",
    description:
      "Engineered a real-time vehicle tracking and route optimization software solution that integrated dynamic GPS algorithms to cut fuel consumption and optimize GCC delivery timelines.",
    image: "/images/p2.png",
    imageAlt: "Apex Logistics Fleet Tracking Portal",
    technologies: ["React", "Laravel", "AWS", "PostgreSQL"],
    stats: [
      { value: "40%", label: "Fleet Efficiency Increase" },
      { value: "20%", label: "Fuel Cost Savings" },
    ],
    floatingBadge: {
      num: "20% FUEL",
      label: "Cost Savings via GPS AI",
    },
    reverse: true,
    accent: "red",
  },
  {
    slug: "paysafe",
    name: "PaySafe — Digital Wallet Core",
    shortName: "PaySafe",
    categories: ["fintech", "custom-software"],
    indexCode: "03 / FINTECH",
    description:
      "Built a highly secure, transaction-heavy financial platform supporting localized digital wallets, instant peer-to-peer transfers, automated micro-loans, and Central Bank compliance.",
    image: "/images/p3.png",
    imageAlt: "PaySafe Digital Wallet Core",
    technologies: ["Vue.js", "Python", "Django", "Postgres"],
    stats: [
      { value: "99.99%", label: "Core System Uptime" },
      { value: "4.8M+", label: "Transactions Processed" },
    ],
    floatingBadge: {
      num: "99.99%",
      label: "System Core Uptime",
    },
    reverse: false,
    accent: "cyan",
  },
  {
    slug: "proptech-dubai",
    name: "PropTech Dubai — Lease Portal",
    shortName: "PropTech Dubai",
    categories: ["real-estate", "custom-software"],
    indexCode: "04 / REAL ESTATE",
    description:
      "Architected a high-concurrency real estate platform integrating automated Ejari lease registration, tenant payment collection, and developer escrow tracking across Dubai & Sharjah.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "PropTech Dubai Lease Portal",
    technologies: ["Next.js", "Node.js", "Docker", "Azure"],
    stats: [
      { value: "AED 2.5B+", label: "Lease Volume Handled" },
      { value: "100%", label: "Automated Ejari Sync" },
    ],
    floatingBadge: {
      num: "AED 2.5B+",
      label: "Ejari Lease Value Handled",
    },
    reverse: true,
    accent: "red",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project | undefined {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx < 0) return undefined;
  return projects[(idx + 1) % projects.length];
}

export const projectsFaq = [
  {
    q: "Can we request live walkthroughs or sandbox demos of these platforms?",
    a: "Yes. Under a mutual Non-Disclosure Agreement (NDA), we arrange live screen-share walkthroughs of non-proprietary staging environments and feature modules with our Senior Solution Architect in Dubai.",
  },
  {
    q: "Are the reported client ROI metrics and transaction numbers verified?",
    a: "All reported performance metrics (e.g., 50% faster booking velocity, 20% fuel savings, 99.99% system uptime) are audited and verified directly by client engineering and operations teams during post-launch telemetry sign-off.",
  },
  {
    q: "Can you build a similar system for our specific company in the UAE?",
    a: "Yes. We do not use cookie-cutter templates. Our Dubai engineering team uses modular core components (API gateways, security layers, role permissions) to accelerate custom software development tailored to your exact business rules.",
  },
  {
    q: "What NDA and IP protection standards apply to project discussions?",
    a: "Intellectual property protection is paramount. We execute a mutual Non-Disclosure Agreement (NDA) prior to any discovery call, ensuring your proprietary ideas, data models, and business logic remain 100% confidential.",
  },
];
