export type FaqItem = { q: string; a: string };
export type FaqCategory = {
  id: string;
  badge: string;
  title: string;
  glow: "left" | "right";
  glowImg: string;
  items: FaqItem[];
};

export const faqCategories: FaqCategory[] = [
  {
    "id": "faq-pricing",
    "badge": "PRICING & TIMELINES",
    "title": "Pricing, Timelines & Agile Sprints",
    "glow": "right",
    "glowImg": "/images/2.png",
    "items": [
      {
        "q": "How long does a typical enterprise software project take?",
        "a": "Typical custom enterprise software and ERP projects range from 8 to 16 weeks. We work in 2-week agile sprints, giving you clickable staging builds at the end of each sprint to track in real-time."
      },
      {
        "q": "How do fixed-price proposals work if our scope evolves mid-project?",
        "a": "Every proposal is backed by a detailed discovery matrix locking down deliverables. If priorities evolve, we reprioritize the sprint backlog collaboratively before writing new code, ensuring zero unexpected invoices."
      },
      {
        "q": "What is the minimum budget required to build custom software?",
        "a": "Dedicated software platforms, MVPs, and custom ERP/CRM integrations start from $15,000 (AED 55,000). We provide a detailed fixed quote after our initial 20-minute discovery call."
      },
      {
        "q": "How quickly can project development begin after executing an NDA?",
        "a": "Once a mutual NDA is signed, our Dubai architectural team conducts a discovery workshop within 48 hours and delivers a technical roadmap within 24 business hours."
      }
    ]
  },
  {
    "id": "faq-compliance",
    "badge": "UAE & GCC COMPLIANCE",
    "title": "UAE & GCC Regulatory Compliance",
    "glow": "left",
    "glowImg": "/images/1.png",
    "items": [
      {
        "q": "How do you ensure local UAE data sovereignty and cloud compliance?",
        "a": "We deploy all client enterprise platforms on localized UAE cloud infrastructure (AWS Middle East - me-central-1 or Azure UAE). Your operational data remains stored strictly within UAE borders."
      },
      {
        "q": "Are your ERP and invoicing platforms certified for Federal Tax Authority (FTA) VAT?",
        "a": "Yes. All custom ERP, accounting, and billing systems engineered by BVM feature built-in 5% VAT calculations, multi-currency reporting, and automated e-invoicing pipelines meeting FTA e-invoicing standards."
      },
      {
        "q": "How do your fintech and healthcare solutions meet Central Bank and DHA rules?",
        "a": "Our healthtech platforms feature NABIDH/DHA interoperable database pipelines, while our fintech wallet engines incorporate automated UAE Pass KYC verification and Central Bank AML audit logs."
      },
      {
        "q": "Do your systems support Arabic localization and right-to-left (RTL) interfaces?",
        "a": "Yes. Every mobile app, web portal, and dashboard we build includes native multi-language architecture with full English and Arabic (RTL) interface switching."
      }
    ]
  }
];

export const faqNav = [
  { href: "#faq-pricing", label: "Pricing & Timelines" },
  { href: "#faq-compliance", label: "UAE & GCC Compliance" },
  { href: "#faq-ownership", label: "Code Ownership & Security" },
  { href: "#faq-onboarding", label: "Client Onboarding" },
] as const;
