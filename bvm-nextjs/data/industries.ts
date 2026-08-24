export type IndustryItem = {
  id: string;
  title: string;
  icon: string;
  sector: string;
  desc: string;
  tags: string[];
  img: string;
  badgeNum: string;
  badgeLabel: string;
  cta: string;
  reverse: boolean;
  accent: string;
  badgeAccent: string;
};

export const industries: IndustryItem[] = [
  {
    "id": "healthcare",
    "title": "Healthcare & HealthTech",
    "icon": "fa-solid fa-heart-pulse",
    "sector": "SECTOR 01",
    "desc": "DHA and DOH compliant EMRs, telemedicine apps, AI diagnostic triage, and clinic management portals built for high patient velocity in Abu Dhabi & Dubai.",
    "tags": [
      "DHA Interoperability",
      "Telehealth",
      "E-Prescriptions"
    ],
    "img": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    "badgeNum": "DHA & DOH",
    "badgeLabel": "Compliant Portals",
    "cta": "Explore Healthcare Solutions",
    "reverse": false,
    "accent": "text-cyan",
    "badgeAccent": "text-cyan"
  },
  {
    "id": "finance",
    "title": "Finance & Fintech",
    "icon": "fa-solid fa-building-columns",
    "sector": "SECTOR 02",
    "desc": "UAE Central Bank compliant digital wallet cores, micro-lending platforms, automated KYC/AML verification, and peer-to-peer payment engines.",
    "tags": [
      "Central Bank Ready",
      "KYC / AML Pipelines",
      "Multi-Currency"
    ],
    "img": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
    "badgeNum": "AED 5B+",
    "badgeLabel": "Transactions Processed",
    "cta": "Explore Fintech Solutions",
    "reverse": true,
    "accent": "text-red",
    "badgeAccent": "text-red"
  },
  {
    "id": "real-estate",
    "title": "Real Estate & PropTech",
    "icon": "fa-solid fa-city",
    "sector": "SECTOR 03",
    "desc": "Tenant self-service apps, automated Ejari lease management, facility maintenance dispatch, and escrow tracking for developers in Dubai & Sharjah.",
    "tags": [
      "Property Portals",
      "Ejari Sync",
      "Tenant Portals"
    ],
    "img": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    "badgeNum": "EJARI",
    "badgeLabel": "Automated Sync",
    "cta": "Explore PropTech Solutions",
    "reverse": false,
    "accent": "text-cyan",
    "badgeAccent": "text-cyan"
  },
  {
    "id": "retail",
    "title": "Retail & E-commerce",
    "icon": "fa-solid fa-bag-shopping",
    "sector": "SECTOR 04",
    "desc": "Omnichannel POS inventory synchronization, buy-now-pay-later integrations (Tabby, Tamara), and high-conversion localized shopping platforms.",
    "tags": [
      "BNPL Ready",
      "Omnichannel POS",
      "Localized Checkout"
    ],
    "img": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    "badgeNum": "BNPL",
    "badgeLabel": "Tabby & Tamara",
    "cta": "Explore Retail Solutions",
    "reverse": true,
    "accent": "text-red",
    "badgeAccent": "text-red"
  },
  {
    "id": "construction",
    "title": "Construction & Engineering",
    "icon": "fa-solid fa-helmet-safety",
    "sector": "SECTOR 05",
    "desc": "Subcontractor payment valuation, material procurement tracking, site safety logs, and project milestone ERPs for large GCC contractors.",
    "tags": [
      "Procurement ERP",
      "Site Tracking",
      "Valuation Software"
    ],
    "img": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    "badgeNum": "GCC ERP",
    "badgeLabel": "Procurement Systems",
    "cta": "Explore Construction Solutions",
    "reverse": false,
    "accent": "text-cyan",
    "badgeAccent": "text-cyan"
  },
  {
    "id": "education",
    "title": "Education & EdTech",
    "icon": "fa-solid fa-graduation-cap",
    "sector": "SECTOR 06",
    "desc": "ADEK & KHDA compliant Student Information Systems (SIS), automated tuition fee collection, parent portals, and interactive e-learning LMS platforms.",
    "tags": [
      "KHDA Sync",
      "Automated Tuition",
      "Parent Portals"
    ],
    "img": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    "badgeNum": "KHDA & ADEK",
    "badgeLabel": "Compliant SIS",
    "cta": "Explore EdTech Solutions",
    "reverse": true,
    "accent": "text-red",
    "badgeAccent": "text-red"
  },
  {
    "id": "logistics",
    "title": "Logistics & Supply Chain",
    "icon": "fa-solid fa-truck-fast",
    "sector": "SECTOR 07",
    "desc": "Real-time vehicle GPS tracking, dynamic AI route optimization, cross-border customs documentation, and warehouse inventory management.",
    "tags": [
      "Route AI",
      "Fleet GPS",
      "Customs E-Filing"
    ],
    "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    "badgeNum": "20% FUEL",
    "badgeLabel": "Cost Reduction",
    "cta": "Explore Logistics Solutions",
    "reverse": false,
    "accent": "text-cyan",
    "badgeAccent": "text-cyan"
  },
  {
    "id": "manufacturing",
    "title": "Manufacturing & Production",
    "icon": "fa-solid fa-industry",
    "sector": "SECTOR 08",
    "desc": "Shop-floor IoT sensors, raw material MRP tracking, batch quality assurance, and automated VAT e-invoicing for GCC industrial plants.",
    "tags": [
      "Shop-Floor MRP",
      "Batch Control",
      "E-Invoicing"
    ],
    "img": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    "badgeNum": "FTA READY",
    "badgeLabel": "VAT E-Invoicing",
    "cta": "Explore Industrial Solutions",
    "reverse": true,
    "accent": "text-red",
    "badgeAccent": "text-red"
  }
];
