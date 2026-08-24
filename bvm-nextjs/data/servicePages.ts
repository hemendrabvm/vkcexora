import type { ServicePageData } from '@/components/services/ServicePage';

export type ServicePageEntry = ServicePageData & { metaTitle: string; metaDesc: string };

export const servicePages: Record<string, ServicePageEntry> = {
  'web-development': {
    metaTitle: 'Website Development UAE | BVM Tech Limited',
    metaDesc: 'High-velocity Next.js platforms, Headless CMS portals, native Arabic RTL interfaces, and custom e-commerce web applications for UAE businesses.',
    header: {
      category: 'SERVICES / WEBSITE DEVELOPMENT',
      titleLine1: 'Enterprise Web Applications',
      titleLine2: 'Built for UAE Speed.',
      summary: 'High-velocity Next.js platforms, Headless CMS portals, native Arabic RTL interfaces, and custom e-commerce web applications engineered for Dubai, Abu Dhabi, and GCC market leaders.',
      trustTags: [
        {
          icon: 'fa-solid fa-gauge-high text-cyan',
          text: 'Core Web Vitals 95+',
        },
        {
          icon: 'fa-solid fa-globe text-red',
          text: 'Arabic RTL Native',
        },
        {
          icon: 'fa-solid fa-bolt text-cyan',
          text: 'Sub-Second Page Loads',
        },
      ],
      floatingPills: [
        {
          position: 'pill-top',
          icon: 'fa-solid fa-bolt text-cyan',
          text: 'Next.js 14 SSR Speed',
        },
        {
          position: 'pill-bottom-left',
          icon: 'fa-solid fa-database text-red',
          text: 'Headless CMS Sync',
        },
        {
          position: 'pill-bottom-right',
          icon: 'fa-solid fa-shield-halved text-cyan',
          text: 'OWASP Security Ready',
        },
      ],
      showcaseImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
      showcaseAlt: 'Enterprise Web Application UI',
    },
    capabilities: {
      badge: 'WEB CAPABILITIES',
      titleLines: [
        'Custom Web Engineering Solutions',
        'Built for High Conversion & Scale',
      ],
      cards: [
        {
          icon: 'fa-solid fa-laptop-code',
          iconBadgeClass: 'flutter-icon text-cyan',
          techBadge: 'NEXT.JS & REACT',
          title: 'Enterprise Web Applications',
          desc: 'High-speed server-side rendered (SSR) web applications engineered with Next.js and TypeScript. Sub-second load speeds, zero latency, and seamless API integrations.',
          tags: [
            'Next.js 14 SSR',
            'TypeScript',
            'Micro-Frontends',
          ],
        },
        {
          icon: 'fa-solid fa-cubes',
          iconBadgeClass: 'ios-icon text-red',
          techBadge: 'HEADLESS ARCHITECTURE',
          title: 'Headless CMS & Portals',
          desc: 'Decoupled content management platforms built on Strapi, Sanity, or Payload CMS. Gives your marketing team instant publishing power without compromising frontend security.',
          tags: [
            'Strapi / Sanity',
            'Decoupled API',
            'Instant Publishing',
          ],
        },
        {
          icon: 'fa-solid fa-cart-shopping',
          iconBadgeClass: 'android-icon text-cyan',
          techBadge: 'BNPL & UAE GATEWAYS',
          title: 'B2B & B2C E-Commerce',
          desc: 'Custom shopping platforms integrated with localized payment gateways (Network International, Telr, Apple Pay) and BNPL services (Tabby, Tamara).',
          tags: [
            'Apple Pay',
            'Tabby / Tamara',
            'ERP Inventory Sync',
          ],
        },
        {
          icon: 'fa-solid fa-gauge-high',
          iconBadgeClass: 'enterprise-icon text-red',
          techBadge: 'CORE WEB VITALS 95+',
          title: 'Performance & SEO Refactoring',
          desc: 'Refactoring slow, monolithic WordPress/legacy websites into lightning-fast Next.js architectures achieving 95+ Google Core Web Vitals scores and top GCC SEO rankings.',
          tags: [
            '0.5s Load Time',
            'Google SEO 95+',
            'PWA Ready',
          ],
        },
      ],
    },
    why: {
      badge: 'WHY BVM TECH',
      titleLines: [
        'Sub-Second Speed.',
        'Native Arabic RTL.',
      ],
      description: 'Slow websites cost Middle East businesses millions in lost conversions. BVM engineers custom web platforms designed for instant sub-second load speeds, top search engine rankings, and flawless Arabic localization.',
      calloutValue: '95+ Google Core Web Vitals',
      calloutLabel: 'Guaranteed page speed and mobile optimization',
      strips: [
        {
          icon: 'fa-solid fa-bolt',
          iconColor: 'text-cyan',
          heading: 'Next.js Server-Side Rendering (SSR)',
          tag: 'SUB-SECOND SPEED',
          tagColor: 'text-cyan',
          sub: 'Pre-rendered HTML pages served instantly across GCC networks for maximum user engagement and search engine indexation.',
        },
        {
          icon: 'fa-solid fa-language',
          iconColor: 'text-red',
          heading: 'Native Arabic & English RTL Switching',
          tag: 'ARABIC NATIVE',
          tagColor: 'text-red',
          sub: 'Flawless right-to-left (RTL) layout switching and localized copy tailored for Middle East audiences.',
        },
        {
          icon: 'fa-solid fa-shield-halved',
          iconColor: 'text-cyan',
          heading: 'Decoupled Headless Security',
          tag: 'OWASP SECURE',
          tagColor: 'text-cyan',
          sub: 'Headless architecture isolates database layers from the public web, eliminating traditional CMS vulnerability exploits.',
        },
        {
          icon: 'fa-solid fa-credit-card',
          iconColor: 'text-red',
          heading: 'UAE Payment & Checkout Gateways',
          tag: 'PAYMENTS READY',
          tagColor: 'text-red',
          sub: 'Pre-built integrations for Network International, Telr, Stripe, Apple Pay, Tabby, and Tamara BNPL.',
        },
      ],
    },
    techTitleLines: [
      'Technologies We Deploy',
      'for Enterprise Web Platforms',
    ],
    projects: {
      badge: 'FEATURED WEB PROJECTS',
      titleLines: [
        'Web Platforms That',
        'Dominated the Market',
      ],
      projects: [
        {
          className: 'p-card-1',
          img: '/images/p1.png',
          alt: 'MediConnect Web Platform',
          tags: [
            'Next.js 14',
            'Node.js',
            'DHA Sync',
            'Arabic RTL',
          ],
          title: 'MediConnect — Telehealth Web Portal',
          desc: 'Engineered a high-concurrency medical portal for Dubai clinics supporting online appointment scheduling, doctor availability, patient portals, and video consultations.',
          stats: [
            {
              type: 'counter',
              target: '50',
              suffix: '%',
              label: 'Faster Booking Velocity',
            },
            {
              type: 'counter',
              target: '95',
              suffix: '+',
              label: 'Google Core Web Vitals',
            },
          ],
        },
        {
          className: 'p-card-2',
          img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
          alt: 'PropTech Real Estate Web Platform',
          tags: [
            'React',
            'Ejari API',
            'TypeScript',
            'AWS UAE',
          ],
          title: 'PropTech Dubai — Lease & Tenant Web Portal',
          desc: 'Architected a real estate web application automating Ejari lease registrations, online rent payment collection, virtual 3D tour scheduling, and tenant service requests.',
          stats: [
            {
              type: 'static',
              value: 'AED 2.5B+',
              label: 'Lease Value Managed',
            },
            {
              type: 'static',
              value: '100%',
              label: 'Ejari Automated Sync',
            },
          ],
        },
      ],
    },
    process: {
      badge: 'WEB LIFECYCLE',
      titleLines: [
        'Six stages. From Figma design',
        'to web launch.',
      ],
      stages: [
        {
          name: 'UX Discovery & Wireframing',
          desc: 'Deep-dive technical workshops in Dubai mapping customer conversion funnels, SEO site trees, and API integrations.',
          num: '1',
          className: 'p-card-1',
        },
        {
          name: 'Figma Design & Arabic RTL System',
          desc: 'Clickable high-fidelity Figma prototypes with native English and Arabic (RTL) design systems validated for high conversion.',
          num: '2',
          className: 'p-card-2',
        },
        {
          name: 'Next.js & Headless Engineering',
          desc: 'Modular frontend development in 14-day sprints. Deploys testable staging builds to your private server every fortnight.',
          num: '3',
          className: 'p-card-3',
        },
        {
          name: 'Performance & Core Web Vitals QA',
          desc: 'Rigorous automated PageSpeed auditing, cross-browser responsiveness testing, payment gateway sandbox tests, and OWASP security scans.',
          num: '4',
          className: 'p-card-4',
        },
        {
          name: 'UAE Cloud & CDN Deployment',
          desc: 'Production launch on local AWS me-central-1 or Azure UAE servers with Cloudflare CDN edge caching for sub-second speeds.',
          num: '5',
          className: 'p-card-5',
        },
        {
          name: '24/7 Support & SEO Growth',
          desc: 'Continuous telemetry monitoring, security patch updates, 15-minute emergency SLAs, and ongoing conversion optimization.',
          num: '6',
          className: 'p-card-6',
        },
      ],
    },
    faq: {
      badge: 'WEB DEVELOPMENT FAQs',
      items: [
        {
          q: 'Why build custom Next.js instead of traditional WordPress?',
          a: 'Traditional WordPress sites suffer from plugin bloat, slow page load speeds, and frequent security vulnerabilities. Next.js delivers sub-second page loads, 95+ Google Core Web Vitals scores, headless security isolation, and enterprise-grade scalability.',
        },
        {
          q: 'How do you handle bilingual English and Arabic right-to-left (RTL) design?',
          a: 'We design natively for both languages. Instead of automated auto-translation, we implement custom RTL stylesheets, localized typography, and mirrored layout switching so Arabic users receive an authentic, premium experience.',
        },
        {
          q: 'Which Middle East payment gateways can you integrate?',
          a: 'We integrate Network International, Telr, Stripe, Checkout.com, Apple Pay, Samsung Pay, and BNPL gateways like Tabby and Tamara with automated 5% UAE VAT invoice generation.',
        },
        {
          q: 'Do you guarantee top Google search engine optimization (SEO) performance?',
          a: 'Yes. Every web platform we engineer includes server-side rendering (SSR), clean schema markup, automated XML sitemaps, Open Graph metadata, and sub-second load speeds guaranteed to score 95+ on Google Lighthouse audits.',
        },
        {
          q: 'What is the typical timeline to design and launch an enterprise website?',
          a: 'Standard enterprise web applications and portals are delivered in 6 to 10 weeks. We work in 14-day agile sprints, giving you staging builds at the end of each sprint to track in real-time.',
        },
      ],
    },
  },
  'mobile-apps': {
    metaTitle: 'Mobile App Development UAE | BVM Tech Limited',
    metaDesc: 'Custom iOS, Android, and Flutter mobile applications engineered for high-frequency engagement, UAE payment gateways, and enterprise-grade biometric security.',
    header: {
      category: 'SERVICES / MOBILE APP DEVELOPMENT',
      titleLine1: 'High-Performance Native',
      titleLine2: 'Mobile Applications.',
      summary: 'Custom iOS, Android, and Flutter mobile applications engineered for high-frequency engagement, seamless UAE payment gateway integrations, and enterprise-grade biometric security.',
      trustTags: [
        {
          icon: 'fa-brands fa-apple text-cyan',
          text: 'Apple & Google Approved',
        },
        {
          icon: 'fa-solid fa-credit-card text-red',
          text: 'UAE Payment Gateways',
        },
        {
          icon: 'fa-solid fa-fingerprint text-cyan',
          text: 'FaceID & Biometrics',
        },
      ],
      floatingPills: [
        {
          position: 'pill-top',
          icon: 'fa-brands fa-apple text-cyan',
          text: 'Native iOS Swift',
        },
        {
          position: 'pill-bottom-left',
          icon: 'fa-brands fa-android text-red',
          text: 'Android Kotlin',
        },
        {
          position: 'pill-bottom-right',
          icon: 'fa-solid fa-layer-group text-cyan',
          text: 'Flutter 60 FPS',
        },
      ],
      showcaseImg: '/images/p1.png',
      showcaseAlt: 'Custom Mobile App UI',
    },
    capabilities: {
      badge: 'CORE CAPABILITIES',
      titleLines: [
        'Mobile Engineering Tailored',
        'for Enterprise Performance',
      ],
      cards: [
        {
          icon: 'fa-brands fa-apple',
          iconBadgeClass: 'ios-icon text-cyan',
          techBadge: 'SWIFT & SWIFTUI',
          title: 'Native iOS Development',
          desc: 'High-performance native iOS applications built with Swift and SwiftUI, optimized for Apple silicon and seamless FaceID / TouchID biometric integration.',
          tags: [
            'Swift / SwiftUI',
            'FaceID / TouchID',
            'App Store Ready',
          ],
        },
        {
          icon: 'fa-brands fa-android',
          iconBadgeClass: 'android-icon text-red',
          techBadge: 'KOTLIN & JETPACK',
          title: 'Native Android Development',
          desc: 'Enterprise Android applications engineered with Kotlin and Jetpack Compose, delivering consistent performance across the fragmented Android device ecosystem.',
          tags: [
            'Kotlin',
            'Jetpack Compose',
            'Play Store Ready',
          ],
        },
        {
          icon: 'fa-solid fa-mobile-screen',
          iconBadgeClass: 'flutter-icon text-cyan',
          techBadge: 'FLUTTER & DART',
          title: 'Cross-Platform Apps',
          desc: 'Single-codebase Flutter applications delivering near-native 60 FPS performance on both iOS and Android, reducing time-to-market without sacrificing quality.',
          tags: [
            'Flutter 3.x',
            '60 FPS UI',
            'Shared Codebase',
          ],
        },
        {
          icon: 'fa-solid fa-building',
          iconBadgeClass: 'enterprise-icon text-red',
          techBadge: 'ENTERPRISE MOBILE',
          title: 'Enterprise Mobile Systems',
          desc: 'Secure, offline-first mobile systems for field teams, logistics, healthcare, and sales — with real-time sync, role-based access, and UAE cloud backends.',
          tags: [
            'Offline-First',
            'Real-Time Sync',
            'RBAC Security',
          ],
        },
      ],
    },
    why: {
      badge: 'WHY BVM MOBILE',
      titleLines: [
        'App Store Guarantees.',
        'Zero Lag Architecture.',
      ],
      description: 'Most mobile apps fail due to sluggish frame rates, broken offline sync, or rejected store submissions. BVM engineers mobile platforms designed for 60 FPS performance, guaranteed store approval, and enterprise-grade security from day one.',
      calloutValue: '100% Store Approval Guarantee',
      calloutLabel: 'Apple App Store and Google Play submission success',
      strips: [
        {
          icon: 'fa-solid fa-store',
          iconColor: 'text-cyan',
          heading: 'Store Launch Guarantee',
          tag: '100% APPROVED',
          tagColor: 'text-cyan',
          sub: 'We handle App Store and Play Store submissions end-to-end, ensuring compliance with Apple and Google guidelines for a successful first-time launch.',
        },
        {
          icon: 'fa-solid fa-credit-card',
          iconColor: 'text-red',
          heading: 'UAE Payment & Biometrics',
          tag: 'PAYMENTS READY',
          tagColor: 'text-red',
          sub: 'Native integrations for Network International, Telr, Apple Pay, Google Pay, Tabby, Tamara, FaceID, and fingerprint authentication.',
        },
        {
          icon: 'fa-solid fa-gauge-high',
          iconColor: 'text-cyan',
          heading: 'Zero-Lag Offline Data Engine',
          tag: '60 FPS SPEED',
          tagColor: 'text-cyan',
          sub: 'Offline-first architecture with background sync ensures your field teams never lose data or wait for connectivity across UAE regions.',
        },
        {
          icon: 'fa-solid fa-shield-halved',
          iconColor: 'text-red',
          heading: 'End-to-End Security & NDA',
          tag: 'ENTERPRISE SECURE',
          tagColor: 'text-red',
          sub: 'Bank-grade encryption, certificate pinning, secure enclave storage, and mutual NDA protection before any code is written.',
        },
      ],
    },
    techTitleLines: [
      'Technologies We Use',
      'for Mobile App Engineering',
    ],
    projects: {
      badge: 'FEATURED MOBILE APPS',
      titleLines: [
        'Mobile Software that',
        'Scaled the Business',
      ],
      projects: [
        {
          className: 'p-card-1',
          img: '/images/p1.png',
          alt: 'MediConnect Patient Booking App',
          tags: [
            'Flutter',
            'iOS & Android',
            'Firebase',
            'Apple Pay',
          ],
          title: 'MediConnect — Patient Booking App',
          desc: 'Engineered a secure, 60 FPS healthcare booking application for Dubai clinics. Features FaceID biometric login, instant doctor scheduling, real-time consultation notifications, and Apple Pay integration.',
          stats: [
            {
              type: 'counter',
              target: '50',
              suffix: '%',
              label: 'Faster Booking Velocity',
            },
            {
              type: 'counter',
              target: '35',
              suffix: '%',
              label: 'Reduction in No-Shows',
            },
          ],
        },
        {
          className: 'p-card-2',
          img: '/images/p2.png',
          alt: 'Apex Logistics Driver App',
          tags: [
            'Native Android',
            'Kotlin',
            'Offline DB',
            'GPS Telematics',
          ],
          title: 'Apex Logistics — Driver Mobility App',
          desc: 'Built an offline-first driver telematics mobile application for a major Abu Dhabi logistics fleet. Supports offline barcode scanning, automated route recalculation, and background GPS location queuing.',
          stats: [
            {
              type: 'counter',
              target: '40',
              suffix: '%',
              label: 'Fleet Operations Efficiency',
            },
            {
              type: 'counter',
              target: '20',
              suffix: '%',
              label: 'Fuel Consumption Saved',
            },
          ],
        },
        {
          className: 'p-card-3',
          img: '/images/p3.png',
          alt: 'PaySafe Mobile Digital Wallet',
          tags: [
            'Swift',
            'Fintech',
            'AES-256',
            'NFC',
          ],
          title: 'PaySafe — Digital Wallet App',
          desc: 'Developed a high-security iOS/Android financial wallet supporting localized P2P transfers, instant QR merchant checkout, and automated micro-loan management across the GCC.',
          stats: [
            {
              type: 'static',
              value: '99.9%',
              label: 'Backend System Uptime',
            },
            {
              type: 'static',
              value: '4.8M',
              label: 'Transactions Processed',
            },
          ],
        },
      ],
    },
    process: {
      badge: 'MOBILE APP LIFECYCLE',
      titleLines: [
        'Six stages. From wireframes',
        'to App Store launch.',
      ],
      stages: [
        {
          name: 'Mobile Discovery & Scope',
          desc: 'Deep-dive workshops in Dubai to outline user personas, technical API requirements, security protocols, and device compatibility.',
          num: '1',
          className: 'p-card-1',
        },
        {
          name: 'Interactive Figma UI/UX',
          desc: 'High-fidelity clickable mobile wireframes and dark/light mode UI components validated against Apple & Google design guidelines.',
          num: '2',
          className: 'p-card-2',
        },
        {
          name: 'Agile Mobile Development',
          desc: 'Native Swift/Kotlin or Flutter coding in 14-day sprints. Delivers testable TestFlight / APK builds every two weeks.',
          num: '3',
          className: 'p-card-3',
        },
        {
          name: 'Security Audits & QA',
          desc: 'Penetration testing, local SQLite encryption audits, SSL pinning validation, and 60 FPS performance profiling across devices.',
          num: '4',
          className: 'p-card-4',
        },
        {
          name: 'App Store & Play Store Launch',
          desc: 'Guaranteed approval process, handling guidelines review, metadata optimization, and production store deployment.',
          num: '5',
          className: 'p-card-5',
        },
        {
          name: '24/7 SLA Support & Updates',
          desc: 'Continuous monitoring, OS version updates (iOS / Android major releases), performance tuning, and new feature iterations.',
          num: '6',
          className: 'p-card-6',
        },
      ],
    },
    faq: {
      badge: 'MOBILE APP FAQs',
      items: [
        {
          q: 'Should I choose Native (iOS/Android) or Cross-Platform (Flutter)?',
          a: 'Native Swift & Kotlin offer maximum raw hardware performance and specialized Bluetooth/sensor access. Cross-platform Flutter delivers 60 FPS performance while sharing 90% of code across iOS & Android—reducing build cost and time-to-market by 40%.',
        },
        {
          q: 'Do you guarantee Apple App Store and Google Play approval?',
          a: 'Yes, 100%. We audit all code against Apple Human Interface Guidelines and Google Material Design principles before submission. Our team handles developer account configuration, test builds, guidelines review response, and store publishing.',
        },
        {
          q: 'How long does it take to build an enterprise mobile app?',
          a: 'A standard MVP mobile application takes 8 to 12 weeks. Large-scale enterprise applications with custom backend APIs, offline synchronization, and ERP/payment integrations typically take 12 to 20 weeks delivered in two-week agile sprints.',
        },
        {
          q: 'Can you integrate local UAE payment gateways & FaceID?',
          a: 'Absolutely. We have extensive experience integrating Apple Pay, Samsung Pay, Network International, Telr, Stripe, and local biometric authentication APIs (Apple FaceID & Android BiometricPrompt) with AES-256 token encryption.',
        },
        {
          q: 'What post-launch support and maintenance do you provide?',
          a: 'We offer 24/7 SLA technical maintenance plans covering OS major updates (iOS 18+ / Android 15+ compatibility), crash monitoring via Firebase Crashlytics, server scaling, and continuous feature updates.',
        },
      ],
    },
  },
  'crm-development': {
    metaTitle: 'CRM Development UAE | BVM Tech Limited',
    metaDesc: 'Bespoke lead management, automated sales pipelines, WhatsApp Business API integration, and client portals engineered for Dubai and GCC sales teams.',
    header: {
      category: 'SERVICES / CRM SYSTEMS DEVELOPMENT',
      titleLine1: 'Custom CRM & Sales Automation',
      titleLine2: 'Built for GCC Pipelines.',
      summary: 'Bespoke lead management, automated sales pipelines, WhatsApp Business API integration, and client portals engineered specifically for Dubai, Abu Dhabi, and regional Middle East sales teams.',
      trustTags: [
        {
          icon: 'fa-brands fa-whatsapp text-cyan',
          text: 'WhatsApp API Ready',
        },
        {
          icon: 'fa-solid fa-chart-line text-red',
          text: 'Automated Lead Scoring',
        },
        {
          icon: 'fa-solid fa-user-check text-cyan',
          text: 'Zero Seat License Fees',
        },
      ],
      floatingPills: [
        {
          position: 'pill-top',
          icon: 'fa-solid fa-filter text-cyan',
          text: 'Automated Lead Pipelines',
        },
        {
          position: 'pill-bottom-left',
          icon: 'fa-brands fa-whatsapp text-red',
          text: 'WhatsApp Business Sync',
        },
        {
          position: 'pill-bottom-right',
          icon: 'fa-solid fa-user-gear text-cyan',
          text: 'Arabic & English RTL',
        },
      ],
      showcaseImg: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
      showcaseAlt: 'Custom CRM Sales Dashboard',
    },
    capabilities: {
      badge: 'CRM CAPABILITIES',
      titleLines: [
        'Tailored Sales & Customer Relationship',
        'Modules for High-Velocity Growth',
      ],
      cards: [
        {
          icon: 'fa-solid fa-filter',
          iconBadgeClass: 'flutter-icon text-cyan',
          techBadge: 'PIPELINE ENGINE',
          title: 'Lead & Pipeline Management',
          desc: 'Custom multi-stage sales pipelines with automated lead scoring, assignment rules, and activity tracking tailored to how your UAE sales team actually closes deals.',
          tags: [
            'Lead Scoring',
            'Auto-Assignment',
            'Activity Timeline',
          ],
        },
        {
          icon: 'fa-brands fa-whatsapp',
          iconBadgeClass: 'ios-icon text-red',
          techBadge: 'WHATSAPP CLOUD API',
          title: 'WhatsApp Sales Automation',
          desc: 'Native WhatsApp Business API integration inside deal cards — reply to leads, send catalogs, and log conversations without leaving the CRM.',
          tags: [
            'WhatsApp Cloud API',
            'Chat Logging',
            'Template Messages',
          ],
        },
        {
          icon: 'fa-solid fa-door-open',
          iconBadgeClass: 'android-icon text-cyan',
          techBadge: 'CLIENT PORTALS',
          title: 'Client Self-Service Portals',
          desc: 'Branded client portals where customers track orders, view invoices, upload documents, and raise tickets — reducing inbound support load.',
          tags: [
            'Branded Portal',
            'Document Upload',
            'Ticket System',
          ],
        },
        {
          icon: 'fa-solid fa-chart-line',
          iconBadgeClass: 'enterprise-icon text-red',
          techBadge: 'SALES ANALYTICS',
          title: 'Sales Analytics & Forecasting',
          desc: 'Real-time dashboards for pipeline health, conversion rates, agent performance, and revenue forecasts designed for Middle East sales cycles.',
          tags: [
            'Live Dashboards',
            'Forecasting',
            'Agent KPIs',
          ],
        },
      ],
    },
    why: {
      badge: 'WHY BVM CRM',
      titleLines: [
        'Zero Salesforce Fees.',
        'Tailored GCC Sales Logic.',
      ],
      description: 'Off-the-shelf CRMs like Salesforce and HubSpot lock your business into expensive per-seat licenses and force generic Western sales workflows. BVM builds CRMs that match how GCC teams actually sell.',
      calloutValue: 'Unlimited Sales Agents Included',
      calloutLabel: 'No per-seat monthly licensing fees ever',
      strips: [
        {
          icon: 'fa-solid fa-users',
          iconColor: 'text-cyan',
          heading: 'Zero Monthly Agent Licensing Fees',
          tag: 'UNLIMITED AGENTS',
          tagColor: 'text-cyan',
          sub: 'Add unlimited sales agents without paying per-seat fees. Your cost is fixed at build time, not locked to headcount growth.',
        },
        {
          icon: 'fa-brands fa-whatsapp',
          iconColor: 'text-red',
          heading: 'Native WhatsApp Business API',
          tag: 'INSTANT LEAD CHAT',
          tagColor: 'text-red',
          sub: 'WhatsApp is the primary sales channel in the UAE. We embed Meta’s official Cloud API directly into deal cards and lead workflows.',
        },
        {
          icon: 'fa-solid fa-language',
          iconColor: 'text-cyan',
          heading: 'Native Arabic & English RTL Interface',
          tag: 'ARABIC READY',
          tagColor: 'text-cyan',
          sub: 'Bilingual interface with proper right-to-left layout so Arabic-speaking agents work natively without translation layers.',
        },
        {
          icon: 'fa-solid fa-link',
          iconColor: 'text-red',
          heading: 'ERP & Financial Ledger Integration',
          tag: 'ERP CONNECTED',
          tagColor: 'text-red',
          sub: 'When a deal is won, push invoices and customer records to your ERP or accounting system automatically via secure APIs.',
        },
      ],
    },
    techTitleLines: [
      'Technologies We Deploy',
      'for Custom CRM Systems',
    ],
    projects: {
      badge: 'FEATURED CRM CASE STUDIES',
      titleLines: [
        'CRM Platforms That Accelerated',
        'Middle East Sales Velocity',
      ],
      projects: [
        {
          className: 'p-card-1',
          img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
          alt: 'PropTech Real Estate CRM',
          tags: [
            'PropTech CRM',
            'WhatsApp API',
            'Ejari Sync',
            'React / Node',
          ],
          title: 'PropTech Dubai — Sales & Tenant CRM',
          desc: 'Engineered a custom sales & tenant portal CRM for a major Dubai developer, integrating automated WhatsApp lead qualification, virtual 3D tour scheduling, and instant Ejari contract generation.',
          stats: [
            {
              type: 'counter',
              target: '50',
              suffix: '%',
              label: 'Faster Lead Response Time',
            },
          ],
        },
        {
          className: 'p-card-2',
          img: '/images/p1.png',
          alt: 'MediConnect Patient CRM',
          tags: [
            'Patient CRM',
            'DHA Sync',
            'Flutter',
            'SMS / Push AI',
          ],
          title: 'MediConnect — Clinic Patient Relationship CRM',
          desc: 'Built an intelligent healthcare CRM managing patient consultation pipelines, automated follow-up SMS reminders, prescription renewals, and doctor appointment scheduling across Abu Dhabi & Dubai.',
          stats: [
            {
              type: 'counter',
              target: '35',
              suffix: '%',
              label: 'Reduction in Patient No-Shows',
            },
          ],
        },
      ],
    },
    process: {
      badge: 'CRM IMPLEMENTATION',
      titleLines: [
        'Six stages. From sales audit',
        'to CRM rollout.',
      ],
      stages: [
        {
          name: 'Sales Pipeline & Funnel Audit',
          desc: 'On-site workshops in Dubai to map lead acquisition channels, sales stages, rep response SLAs, and WhatsApp communication workflows.',
          num: '1',
          className: 'p-card-1',
        },
        {
          name: 'Custom Pipeline Architecture & UI/UX',
          desc: 'Clickable Figma prototypes for lead cards, sales rep dashboards, and client self-service portal workflows validated against sales team needs.',
          num: '2',
          className: 'p-card-2',
        },
        {
          name: 'Agile Sprint Development',
          desc: '14-day sprint cycles. Deploys testable CRM modules (Lead Capture, WhatsApp API, Pipeline BI) to your staging server every fortnight.',
          num: '3',
          className: 'p-card-3',
        },
        {
          name: 'WhatsApp API & ERP Integration',
          desc: 'Rigorous testing of Meta WhatsApp Business API webhook automation, e-signature signing flows, and accounting ERP sync.',
          num: '4',
          className: 'p-card-4',
        },
        {
          name: 'Production Deployment & Staff Training',
          desc: 'Production launch on local AWS me-central-1 cloud servers with hands-on sales team onboarding and manager training sessions.',
          num: '5',
          className: 'p-card-5',
        },
        {
          name: '24/7 SLA Support & Feature Scaling',
          desc: 'Continuous telemetry monitoring, 15-minute emergency incident SLAs, and priority sprint capacity for new marketing integrations.',
          num: '6',
          className: 'p-card-6',
        },
      ],
    },
    faq: {
      badge: 'CRM FAQs',
      items: [
        {
          q: 'Why choose a custom CRM over Salesforce or HubSpot in the UAE?',
          a: 'Salesforce and HubSpot charge expensive monthly subscription fees per user that increase as your team grows. BVM builds your CRM custom with zero per-user seat fees, full source code ownership, and 100% tailored GCC sales workflows.',
        },
        {
          q: 'How does the WhatsApp Business API integration work inside the CRM?',
          a: 'We integrate Meta’s official WhatsApp Cloud API directly into your deal cards. When a new lead inquires, an automated WhatsApp greeting is sent immediately. All rep chat histories, template messages, and document attachments are logged automatically inside the CRM.',
        },
        {
          q: 'Can we import our existing leads and customer database into the new CRM?',
          a: 'Yes. Our team handles complete data sanitization and migration from Excel, Google Sheets, Salesforce, HubSpot, or legacy SQL databases directly into your new custom CRM without losing contact histories or deal notes.',
        },
        {
          q: 'Does the CRM support bilingual English and Arabic right-to-left (RTL) views?',
          a: 'Yes. The interface includes native multi-language architecture, allowing your bilingual UAE sales agents to toggle seamlessly between English and Arabic (RTL) layouts with a single click.',
        },
        {
          q: 'Can the CRM connect to our accounting or ERP software for invoicing?',
          a: 'Yes. When a deal reaches the "Won" stage, the CRM can trigger automated webhook APIs to generate VAT invoices in your ERP system (such as QuickBooks, Zoho, SAP, or a custom BVM ERP) automatically.',
        },
      ],
    },
  },
  'erp-development': {
    metaTitle: 'ERP Development UAE | BVM Tech Limited',
    metaDesc: 'VAT-compliant accounting, multi-currency payroll, inventory, and multi-branch BI systems engineered for UAE and GCC operations.',
    header: {
      category: 'SERVICES / ERP SYSTEMS DEVELOPMENT',
      titleLine1: 'Custom ERP & HRMS Systems',
      titleLine2: 'Built for UAE Control.',
      summary: 'VAT-compliant accounting, multi-currency payroll, inventory management, and multi-branch business intelligence systems engineered for Dubai, Abu Dhabi, and regional GCC operations.',
      trustTags: [
        {
          icon: 'fa-solid fa-file-invoice-dollar text-cyan',
          text: 'FTA E-Invoicing Ready',
        },
        {
          icon: 'fa-solid fa-users text-red',
          text: 'WPS Payroll Compliant',
        },
        {
          icon: 'fa-solid fa-building text-cyan',
          text: 'Multi-Branch Control',
        },
      ],
      floatingPills: [
        {
          position: 'pill-top',
          icon: 'fa-solid fa-calculator text-cyan',
          text: 'UAE VAT & FTA Ready',
        },
        {
          position: 'pill-bottom-left',
          icon: 'fa-solid fa-money-check-dollar text-red',
          text: 'WPS SIF Payroll',
        },
        {
          position: 'pill-bottom-right',
          icon: 'fa-solid fa-warehouse text-cyan',
          text: 'Inventory & Procurement',
        },
      ],
      showcaseImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
      showcaseAlt: 'Custom ERP Dashboard',
    },
    capabilities: {
      badge: 'ERP CAPABILITIES',
      titleLines: [
        'Enterprise Resource Planning Modules',
        'Designed for Middle East Business',
      ],
      cards: [
        {
          icon: 'fa-solid fa-file-invoice-dollar',
          iconBadgeClass: 'flutter-icon text-cyan',
          techBadge: 'UAE VAT & FTA',
          title: 'Financial & VAT Accounting',
          desc: 'Double-entry ledgers, multi-currency books, automated 5% UAE VAT, and Federal Tax Authority e-invoicing compliance built into every financial workflow.',
          tags: [
            'UAE VAT 5%',
            'FTA E-Invoicing',
            'Multi-Currency',
          ],
        },
        {
          icon: 'fa-solid fa-users-gear',
          iconBadgeClass: 'ios-icon text-red',
          techBadge: 'MOHRE & WPS',
          title: 'HRMS & GCC Payroll Core',
          desc: 'End-to-end HRMS with attendance, leave, End of Service gratuity, and WPS-compliant .SIF payroll file generation for UAE banks.',
          tags: [
            'WPS SIF Files',
            'EOS Gratuity',
            'Attendance',
          ],
        },
        {
          icon: 'fa-solid fa-truck',
          iconBadgeClass: 'android-icon text-cyan',
          techBadge: 'SUPPLY CHAIN',
          title: 'Procurement & Supply Chain',
          desc: 'Purchase orders, vendor management, multi-warehouse inventory, and goods-receipt workflows designed for regional logistics complexity.',
          tags: [
            'Multi-Warehouse',
            'PO Workflows',
            'Vendor Portal',
          ],
        },
        {
          icon: 'fa-solid fa-chart-pie',
          iconBadgeClass: 'enterprise-icon text-red',
          techBadge: 'BI & ANALYTICS',
          title: 'Multi-Branch BI & Analytics',
          desc: 'Consolidated dashboards across branches and cost centers with real-time P&L, inventory turns, and operational KPIs for group management.',
          tags: [
            'Branch Roll-Up',
            'Live P&L',
            'Custom KPIs',
          ],
        },
      ],
    },
    why: {
      badge: 'WHY BVM ERP',
      titleLines: [
        'Zero User Licensing.',
        '100% Custom Workflows.',
      ],
      description: 'Off-the-shelf ERPs like SAP and Oracle charge exorbitant monthly fees per user and force rigid workflows. BVM builds ERP systems you own, with unlimited seats and processes that match your real operations.',
      calloutValue: 'Unlimited User Seats Included',
      calloutLabel: 'No recurring per-user license fees',
      strips: [
        {
          icon: 'fa-solid fa-users',
          iconColor: 'text-cyan',
          heading: 'Zero Recurring User License Fees',
          tag: 'UNLIMITED SEATS',
          tagColor: 'text-cyan',
          sub: 'Grow your team without growing your software bill. Licensing is fixed at project cost — not tied to headcount.',
        },
        {
          icon: 'fa-solid fa-file-shield',
          iconColor: 'text-red',
          heading: 'UAE Wages Protection System (WPS)',
          tag: 'WPS COMPLIANT',
          tagColor: 'text-red',
          sub: 'Generate bank-ready .SIF payroll files compliant with MOHRE WPS requirements for UAE salary transfers.',
        },
        {
          icon: 'fa-solid fa-stamp',
          iconColor: 'text-cyan',
          heading: 'Federal Tax Authority E-Invoicing',
          tag: 'FTA CERTIFIED',
          tagColor: 'text-cyan',
          sub: 'Finance module applies 5% UAE VAT, handles zero-rated and exempt supplies, and prepares e-invoice data for FTA submission.',
        },
        {
          icon: 'fa-solid fa-plug',
          iconColor: 'text-red',
          heading: 'Legacy Database & API Integration',
          tag: 'API BRIDGE',
          tagColor: 'text-red',
          sub: 'Connect existing accounting, inventory, or industry systems through secure APIs and ETL pipelines without ripping and replacing.',
        },
      ],
    },
    techTitleLines: [
      'Technologies We Deploy',
      'for Custom ERP Systems',
    ],
    projects: {
      badge: 'FEATURED ERP CASE STUDIES',
      titleLines: [
        'ERP Platforms Built for',
        'Middle East Operations',
      ],
      projects: [
        {
          className: 'p-card-1',
          img: '/images/p2.png',
          alt: 'Apex Logistics Fleet ERP',
          tags: [
            'Custom ERP',
            'React / Node',
            'PostgreSQL',
            'WPS Payroll',
          ],
          title: 'Apex Logistics — Fleet & Procurement ERP',
          desc: 'Replaced fragmented legacy systems with a custom ERP managing 250+ vehicles, driver WPS payroll, vendor procurement contracts, and multi-branch VAT accounting across the UAE.',
          stats: [
            {
              type: 'counter',
              target: '40',
              suffix: '%',
              label: 'Procurement Speed Increase',
            },
            {
              type: 'counter',
              target: '20',
              suffix: '%',
              label: 'Operational Overhead Saved',
            },
          ],
        },
        {
          className: 'p-card-2',
          img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
          alt: 'PropTech Real Estate ERP',
          tags: [
            'Property ERP',
            'Ejari Sync',
            'Python / Django',
            'Azure UAE',
          ],
          title: 'PropTech Dubai — Lease & Escrow ERP',
          desc: 'Architected a real estate ERP automating Ejari lease registrations, landlord payout scheduling, tenant PDC cheque tracking, and RERA escrow compliance for 50+ residential towers.',
          stats: [
            {
              type: 'static',
              value: 'AED 2.5B+',
              label: 'Lease Value Managed',
            },
            {
              type: 'static',
              value: '100%',
              label: 'Ejari Automated Sync',
            },
          ],
        },
      ],
    },
    process: {
      badge: 'ERP IMPLEMENTATION',
      titleLines: [
        'Six stages. From process',
        'mapping to ERP rollout.',
      ],
      stages: [
        {
          name: 'Business Process Mapping',
          desc: 'On-site workshops in Dubai to audit existing chart of accounts, approval matrices, inventory flows, and UAE payroll rules.',
          num: '1',
          className: 'p-card-1',
        },
        {
          name: 'Database & Workflow Architecture',
          desc: 'Relational database schema modeling, role permission mapping, and FTA VAT e-invoicing pipeline specification.',
          num: '2',
          className: 'p-card-2',
        },
        {
          name: 'Agile Module Engineering',
          desc: '14-day sprint cycles. Deploys testable modules (Finance, Inventory, HRMS, BI) to your staging server every fortnight.',
          num: '3',
          className: 'p-card-3',
        },
        {
          name: 'Legacy Data Migration & QA',
          desc: 'Automated sanitization and migration of historical ledger entries, employee records, and inventory SKU data into the new ERP.',
          num: '4',
          className: 'p-card-4',
        },
        {
          name: 'On-Prem or UAE Cloud Rollout',
          desc: 'Production deployment on AWS me-central-1 or local enterprise servers with end-user staff training and role sign-offs.',
          num: '5',
          className: 'p-card-5',
        },
        {
          name: '24/7 SLA Support & Audit Backups',
          desc: 'Proactive database backup automation, 15-minute emergency incident SLAs, and continuous custom module additions.',
          num: '6',
          className: 'p-card-6',
        },
      ],
    },
    faq: {
      badge: 'ERP FAQs',
      items: [
        {
          q: 'Are there any recurring user license fees for custom ERPs built by BVM?',
          a: 'No. Unlike SAP or Oracle which charge expensive monthly fees per user, BVM builds custom ERP systems with zero user licensing costs. You get unlimited user seats and 100% full source code ownership.',
        },
        {
          q: 'Is the HRMS module compliant with UAE Labor Law and MOHRE Wages Protection System (WPS)?',
          a: 'Yes. Our custom HRMS core generates compliant UAE WPS .SIF payroll files, calculates End of Service Gratuity (EOSB) per UAE Labor Law formulas, and tracks employee visas, passports, and Emirates IDs.',
        },
        {
          q: 'Can we migrate historical accounting and inventory data from our old software?',
          a: 'Yes. Our data engineering team builds automated ETL data pipelines to sanitize and migrate historical general ledger transactions, customer lists, vendor contracts, and SKU inventory data into your new custom ERP cleanly.',
        },
        {
          q: 'How does the system comply with Federal Tax Authority (FTA) 5% VAT rules?',
          a: 'The finance module automatically applies 5% UAE VAT across taxable invoices, handles zero-rated and exempt categories, generates tax invoice PDFs, and exports FTA-compliant VAT 201 return audit files.',
        },
        {
          q: 'Can we add new custom ERP modules in the future as our business expands?',
          a: 'Absolutely. The system is architected as modular microservices, meaning you can easily add custom modules (such as Asset Management, CRM, or POS integrations) whenever your business needs evolve.',
        },
      ],
    },
  },
  'custom-software-development': {
    metaTitle: 'Custom Software Development UAE | BVM Tech Limited',
    metaDesc: 'Tailored web portals, microservices architectures, and automation platforms engineered for UAE enterprise operations with full IP ownership.',
    header: {
      category: 'SERVICES / CUSTOM SOFTWARE DEVELOPMENT',
      titleLine1: 'Bespoke Enterprise Software',
      titleLine2: 'Built for UAE Growth.',
      summary: 'Tailored web portals, microservices architectures, and automation platforms engineered for UAE enterprise operations — with full source code ownership and zero vendor lock-in.',
      trustTags: [
        {
          icon: 'fa-solid fa-code text-cyan',
          text: '100% IP Ownership',
        },
        {
          icon: 'fa-solid fa-lock text-red',
          text: 'UAE Data Residency',
        },
        {
          icon: 'fa-solid fa-handshake text-cyan',
          text: 'Fixed-Price Delivery',
        },
      ],
      floatingPills: [
        {
          position: 'pill-top',
          icon: 'fa-solid fa-code-branch text-cyan',
          text: 'Full Git Repository Transfer',
        },
        {
          position: 'pill-bottom-left',
          icon: 'fa-solid fa-cloud text-red',
          text: 'UAE Cloud Deployment',
        },
        {
          position: 'pill-bottom-right',
          icon: 'fa-solid fa-robot text-cyan',
          text: 'AI & Automation Ready',
        },
      ],
      showcaseImg: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
      showcaseAlt: 'Custom Enterprise Software Dashboard',
    },
    capabilities: {
      badge: 'CORE CAPABILITIES',
      titleLines: [
        'Custom Software Architecture',
        'Tailored for Enterprise Performance',
      ],
      cards: [
        {
          icon: 'fa-solid fa-globe',
          iconBadgeClass: 'flutter-icon text-cyan',
          techBadge: 'WEB PORTALS',
          title: 'Enterprise Web Portals',
          desc: 'Secure, role-based web portals for employees, partners, and customers — with SSO, audit logs, and workflows that match your internal processes.',
          tags: [
            'SSO / RBAC',
            'Audit Logs',
            'Custom Workflows',
          ],
        },
        {
          icon: 'fa-solid fa-network-wired',
          iconBadgeClass: 'ios-icon text-red',
          techBadge: 'MICROSERVICES',
          title: 'Microservices & API Engines',
          desc: 'Scalable microservices architectures and API gateways that connect legacy systems, third-party services, and new digital products securely.',
          tags: [
            'API Gateway',
            'Event-Driven',
            'Legacy Bridges',
          ],
        },
        {
          icon: 'fa-solid fa-robot',
          iconBadgeClass: 'android-icon text-cyan',
          techBadge: 'AI AUTOMATION',
          title: 'AI & Process Automation',
          desc: 'Intelligent document processing, workflow automation, and AI-assisted decision support layered on top of your operational data.',
          tags: [
            'Document AI',
            'Workflow Bots',
            'Decision Support',
          ],
        },
        {
          icon: 'fa-solid fa-recycle',
          iconBadgeClass: 'enterprise-icon text-red',
          techBadge: 'MODERNIZATION',
          title: 'Legacy System Refactoring',
          desc: 'Incrementally modernize aging monoliths into maintainable services without big-bang rewrites that put revenue systems at risk.',
          tags: [
            'Strangler Pattern',
            'Data Migration',
            'Zero Downtime',
          ],
        },
      ],
    },
    why: {
      badge: 'WHY BVM SOFTWARE',
      titleLines: [
        '100% IP Ownership.',
        'Zero Vendor Lock-In.',
      ],
      description: 'When off-the-shelf software forces your business to change how it operates, custom software is the only path. BVM delivers systems you fully own — source code, infrastructure, and intellectual property.',
      calloutValue: '100% Source Code Ownership',
      calloutLabel: 'Full IP and Git repository transfer on delivery',
      strips: [
        {
          icon: 'fa-solid fa-code-branch',
          iconColor: 'text-cyan',
          heading: 'Full IP & Git Repository Transfer',
          tag: '100% IP RIGHTS',
          tagColor: 'text-cyan',
          sub: 'On final acceptance you receive complete source code, documentation, and repository ownership. No hidden licenses or residual claims.',
        },
        {
          icon: 'fa-solid fa-file-invoice-dollar',
          iconColor: 'text-red',
          heading: 'Fixed-Price Agile Sprints',
          tag: 'ZERO HIDDEN FEES',
          tagColor: 'text-red',
          sub: 'Clear scope and fixed pricing per sprint. Scope changes are negotiated transparently before work starts — never billed as surprises.',
        },
        {
          icon: 'fa-solid fa-stamp',
          iconColor: 'text-cyan',
          heading: 'UAE VAT & FTA E-Invoicing Certified',
          tag: 'FTA COMPLIANT',
          tagColor: 'text-cyan',
          sub: 'Financial and invoicing modules built with UAE VAT rules and Federal Tax Authority e-invoicing requirements in mind.',
        },
        {
          icon: 'fa-solid fa-shield-halved',
          iconColor: 'text-red',
          heading: 'Bank-Grade AES-256 Security',
          tag: 'LOCAL UAE CLOUD',
          tagColor: 'text-red',
          sub: 'AES-256 encryption, secure key management, and deployment on UAE-region cloud infrastructure for data residency compliance.',
        },
      ],
    },
    techTitleLines: [
      'Technologies We Deploy',
      'for Custom Software Engineering',
    ],
    projects: {
      badge: 'FEATURED SOFTWARE PROJECTS',
      titleLines: [
        'Custom Software that',
        'Transformed Operations',
      ],
      projects: [
        {
          className: 'p-card-1',
          img: '/images/p3.png',
          alt: 'PaySafe Digital Wallet Core',
          tags: [
            'Vue.js',
            'Python / Django',
            'PostgreSQL',
            'Microservices',
          ],
          title: 'PaySafe — Digital Wallet Core Architecture',
          desc: 'Built a transaction-heavy financial platform supporting localized digital wallets, instant peer-to-peer transfers, automated micro-loans, and UAE Central Bank AML compliance.',
          stats: [
            {
              type: 'counter',
              target: '99.99',
              suffix: '%',
              label: 'Core System Uptime SLA',
            },
          ],
        },
        {
          className: 'p-card-2',
          img: '/images/p2.png',
          alt: 'Apex Fleet Management System',
          tags: [
            'React',
            'Laravel',
            'AWS',
            'GPS Telematics',
          ],
          title: 'Apex Logistics — Fleet Portal & Route AI',
          desc: 'Engineered a real-time vehicle tracking and route optimization software solution that integrated dynamic GPS algorithms to cut fuel consumption and optimize GCC delivery timelines.',
          stats: [
            {
              type: 'counter',
              target: '40',
              suffix: '%',
              label: 'Fleet Efficiency Increase',
            },
            {
              type: 'counter',
              target: '20',
              suffix: '%',
              label: 'Fuel Cost Reduction',
            },
          ],
        },
      ],
    },
    process: {
      badge: 'SOFTWARE LIFECYCLE',
      titleLines: [
        'Six stages. One straight',
        'line to production.',
      ],
      stages: [
        {
          name: 'Discovery & System Scope',
          desc: 'Deep-dive technical workshops in Dubai to map user flows, database schemas, third-party API dependencies, and security protocols.',
          num: '1',
          className: 'p-card-1',
        },
        {
          name: 'System Architecture & UI/UX',
          desc: 'Clickable Figma prototypes and microservices architectural diagrams validated against enterprise security and performance benchmarks.',
          num: '2',
          className: 'p-card-2',
        },
        {
          name: 'Agile Sprint Development',
          desc: 'Clean, modular coding in 14-day sprints. Deploys testable working builds to your private staging server every fortnight for review.',
          num: '3',
          className: 'p-card-3',
        },
        {
          name: 'Penetration Testing & QA',
          desc: 'Rigorous automated load testing, vulnerability scans, OWASP security profiling, and UAE VAT invoice compliance validation.',
          num: '4',
          className: 'p-card-4',
        },
        {
          name: 'UAE Cloud Deployment',
          desc: 'Seamless production deployment on local AWS me-central-1 or Azure UAE data centers using CI/CD pipelines and Docker containers.',
          num: '5',
          className: 'p-card-5',
        },
        {
          name: '24/7 Support & Feature Scaling',
          desc: 'Proactive telemetry monitoring, 15-minute critical response SLAs, security patching, and ongoing sprint feature additions.',
          num: '6',
          className: 'p-card-6',
        },
      ],
    },
    faq: {
      badge: 'SOFTWARE FAQs',
      items: [
        {
          q: 'Who owns the source code and IP upon project completion?',
          a: 'You retain 100% full intellectual property (IP) and full source code ownership upon final sprint sign-off. We transfer all Git repository access, API keys, database schemas, and cloud deployment scripts with zero vendor lock-in.',
        },
        {
          q: 'How do you handle software changes or scope updates mid-project?',
          a: 'We work in 2-week agile sprints. Prior to every sprint kickoff, we prioritize features together in a backlog meeting. If your requirements evolve, we adjust the sprint scope collaboratively before writing code, ensuring zero unexpected fees.',
        },
        {
          q: 'Can you integrate with our existing legacy systems, SAP, or Oracle ERPs?',
          a: 'Yes. We specialize in building custom API wrappers, microservices, and secure webhook middleware that link modern web platforms directly to legacy SAP, Oracle, SQL, or local UAE banking gateways without disrupting daily operations.',
        },
        {
          q: 'How do you ensure local UAE data residency and security compliance?',
          a: 'All databases and application services are deployed on local UAE cloud servers (AWS Middle East - me-central-1 or Azure UAE). We implement AES-256 encryption at rest and in transit, complying with UAE Central Bank, FTA, and DHA data privacy rules.',
        },
        {
          q: 'What post-launch support and maintenance SLAs do you provide?',
          a: 'We offer 24/7 technical maintenance plans supported directly by our Dubai office. Services include 15-minute emergency incident SLAs, proactive cloud monitoring, automated security patch updates, and ongoing agile feature scaling.',
        },
      ],
    },
  },
};
