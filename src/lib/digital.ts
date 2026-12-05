/**
 * Azuma Digital Solutions: the second side of the site (/digital), reached from the chooser at the root URL.
 * The finance side never links here. Services, outcomes, features, steps and FAQs are taken word for word
 * from the HiScale Digital site (webdevusman4/Scale-Digital-Labs, src/data/services.tsx and src/lib/process.ts).
 *
 * PLACEHOLDER (owner's request, 2026-11-28): the figures in the PROOF lists and some client cards are dummy
 * details for review. Before launch, replace them with confirmed numbers and only name clients who have
 * agreed to be shown. Every placeholder line is marked DUMMY.
 */

export const DIGITAL_HOME = "/digital";
export const DIGITAL_CONTACT = "/digital/contact";

export const DIGITAL_NAV = [
  { label: "Services", href: "/digital#services" },
  { label: "Work", href: "/digital#work" },
  { label: "Process", href: "/digital#process" },
  { label: "Contact", href: DIGITAL_CONTACT },
] as const;

export type DigitalIcon = "saas" | "web" | "store" | "social" | "ads" | "linkedin";

export type DigitalService = {
  id: string;
  n: string;
  group: "Build & Power" | "Market & Grow";
  name: string;
  short: string;
  icon: DigitalIcon;
  /** One-line promise. */
  tagline: string;
  /** What the service covers. */
  body: string;
  keywords: string[];
  /** Hero photo for the service page (Unsplash; credits in public/photos/CREDITS.md). */
  image: string;
  imageAlt: string;
  /** Search and social description, under ~155 characters. */
  metaDescription: string;
  features: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  fit: string[];
  faq: { q: string; a: string }[];
};

export const DIGITAL_SERVICES: DigitalService[] = [
  {
    id: "saas-development",
    metaDescription: "Custom SaaS products built to scale, from MVP to multi-tenant platform: architecture, front and back end, logins, billing and cloud hosting.",
    n: "01",
    group: "Build & Power",
    name: "SaaS Development",
    short: "SaaS",
    icon: "saas",
    tagline: "Custom software built to scale with your business.",
    body: "From MVP to multi-tenant platform: product architecture, front-end and back-end engineering, authentication, billing, and cloud infrastructure designed for low operating cost.",
    keywords: ["Next.js", "TypeScript", "Supabase", "Cloud"],
    image: "/concepts/concept-dashboard.jpg",
    imageAlt: "Concept design: a SaaS analytics dashboard in the Azuma Digital gold theme",
    features: [
      { title: "Product architecture", text: "Data model, tenancy, and roadmap planned before the first commit." },
      { title: "Full-stack engineering", text: "Front end, back end, and APIs built by one senior team." },
      { title: "Auth and billing", text: "Sign-in, roles, subscriptions, and invoicing wired in properly." },
      { title: "Lean cloud setup", text: "Infrastructure sized for low operating cost and ready to scale up." },
    ],
    steps: [
      { title: "Scope the MVP", text: "Agree on the smallest product that proves the idea." },
      { title: "Design the system", text: "Architecture, data, and user flows signed off." },
      { title: "Build in sprints", text: "Working releases with regular check-ins." },
      { title: "Launch and iterate", text: "Monitor usage and ship improvements." },
    ],
    fit: ["You're turning an idea into a product", "Your MVP needs to scale", "You want senior engineers, not a handoff chain"],
    faq: [
      { q: "Can you take over an existing codebase?", a: "Yes. We start with a review and agree on what to keep, fix, or rebuild." },
      { q: "Do you build the MVP first?", a: "Yes. We scope the smallest version that proves the idea, then build on it." },
    ],
  },
  {
    id: "web-development-maintenance",
    metaDescription: "Fast, secure websites and ongoing care: design and build, updates, security patches, monitoring, speed audits and steady improvements.",
    n: "02",
    group: "Build & Power",
    name: "Web Development & Maintenance",
    short: "Web",
    icon: "web",
    tagline: "High-performance web architecture optimized for speed and security.",
    body: "Performance-first websites and ongoing care: updates, security patches, monitoring, speed audits, and iterative improvements.",
    keywords: ["Performance", "Security", "Technical SEO", "Support"],
    image: "/concepts/concept-property.jpg",
    imageAlt: "Concept design: a property listings website with search and a map",
    features: [
      { title: "Performance-first builds", text: "Fast pages by default, measured against Core Web Vitals." },
      { title: "Security and updates", text: "Regular patches and dependency updates so nothing goes stale." },
      { title: "Monitoring", text: "Uptime and error tracking so problems are caught early." },
      { title: "SEO foundations", text: "Clean structure, metadata, and speed that search engines reward." },
    ],
    steps: [
      { title: "Audit", text: "Review what exists: speed, security, content, and structure." },
      { title: "Plan", text: "Prioritize fixes and new pages by impact." },
      { title: "Build", text: "Develop and test on a staging site first." },
      { title: "Maintain", text: "Ongoing updates, monitoring, and improvements." },
    ],
    fit: ["Your site is slow or outdated", "You need a new site that converts", "Nobody is looking after updates and security"],
    faq: [
      { q: "Do you maintain sites you didn't build?", a: "Yes, after a short audit of the current setup." },
      { q: "What does maintenance include?", a: "Updates, security patches, monitoring, and small improvements. We agree the exact scope up front." },
    ],
  },
  {
    id: "shopify-ecommerce",
    metaDescription: "Shopify stores built to sell: store builds, theme and app customization, checkout optimization and integrations, designed around conversion.",
    n: "03",
    group: "Build & Power",
    name: "Shopify & E-commerce Stores",
    short: "Shopify",
    icon: "store",
    tagline: "High-converting online stores built to sell.",
    body: "Store builds, theme and app customization, checkout optimization, and integrations, built around conversion from the first wireframe.",
    keywords: ["Shopify", "Custom themes", "Checkout", "Integrations"],
    image: "/concepts/concept-store.jpg",
    imageAlt: "Concept design: an online store product page",
    features: [
      { title: "Store build", text: "Structure, collections, and product pages designed to sell." },
      { title: "Theme and app customization", text: "Custom sections and apps where the defaults fall short." },
      { title: "Checkout optimization", text: "Fewer steps, clearer trust signals, less drop-off." },
      { title: "Integrations", text: "Payments, shipping, email, and analytics connected cleanly." },
    ],
    steps: [
      { title: "Plan the catalog", text: "Products, collections, and the customer journey mapped." },
      { title: "Design the store", text: "Wireframes and a theme built around conversion." },
      { title: "Build and connect", text: "Theme, apps, payments, and tracking set up." },
      { title: "Launch and improve", text: "Test, measure, and optimize after go-live." },
    ],
    fit: ["You're launching a new store", "Your store gets traffic but few orders", "You're moving to Shopify"],
    faq: [
      { q: "Can you improve an existing Shopify store?", a: "Yes. We audit the store first, then fix what holds back conversion." },
      { q: "Do you also run the ads?", a: "Yes. See Meta and Google Ads. The store and campaigns share one roadmap." },
    ],
  },
  {
    id: "social-media-marketing",
    metaDescription: "Social media content and campaigns that build real audiences: strategy, publishing and community work tied to measurable goals.",
    n: "04",
    group: "Market & Grow",
    name: "Social Media & Digital Marketing",
    short: "Social",
    icon: "social",
    tagline: "Content and campaigns that build real audiences.",
    body: "Content strategy, publishing, and community-focused campaigns tied to measurable goals instead of vanity metrics.",
    keywords: ["Strategy", "Content", "Analytics"],
    image: "/concepts/concept-social.jpg",
    imageAlt: "Concept design: a social media content calendar with a post preview",
    features: [
      { title: "Content strategy", text: "Themes and formats matched to your audience and goals." },
      { title: "Publishing", text: "Consistent, on-brand posting across your channels." },
      { title: "Campaigns", text: "Focused pushes for launches, offers, and events." },
      { title: "Reporting", text: "Plain-language reports on what is working." },
    ],
    steps: [
      { title: "Listen", text: "Understand your audience, channels, and competitors." },
      { title: "Plan", text: "Agree the content calendar and campaign goals." },
      { title: "Publish", text: "Create and schedule on-brand content." },
      { title: "Review", text: "Read the data and adjust each cycle." },
    ],
    fit: ["Your channels are quiet or inconsistent", "You want growth you can measure", "You need content and campaigns from one team"],
    faq: [
      { q: "Which platforms do you cover?", a: "We agree the channels that matter for your audience during planning." },
      { q: "Do you create the content?", a: "Yes, with your input and approval." },
    ],
  },
  {
    id: "meta-google-ads",
    metaDescription: "Meta and Google ads built for return, not just reach: account structure, creative testing, tracking setup and ongoing optimization.",
    n: "05",
    group: "Market & Grow",
    name: "Meta & Google Ads",
    short: "Ads",
    icon: "ads",
    tagline: "Paid campaigns engineered for ROI, not just reach.",
    body: "Account structure, creative testing, tracking setup, and continuous optimization against revenue-driven metrics.",
    keywords: ["Meta Ads", "Google Ads", "Tracking", "Conversion"],
    image: "/concepts/concept-ads.jpg",
    imageAlt: "Concept design: an ads campaign manager showing spend and return on ad spend",
    features: [
      { title: "Account structure", text: "Campaigns organized so budget goes where it performs." },
      { title: "Creative testing", text: "Structured tests of angles, copy, and visuals." },
      { title: "Tracking setup", text: "Conversions measured properly before spend scales." },
      { title: "Ongoing optimization", text: "Regular adjustments against revenue-driven metrics." },
    ],
    steps: [
      { title: "Audit and goals", text: "Review tracking, accounts, and targets." },
      { title: "Set up", text: "Structure, audiences, and conversion tracking." },
      { title: "Launch and test", text: "Run creative and audience tests." },
      { title: "Optimize", text: "Shift budget to what drives revenue." },
    ],
    fit: ["You're spending without clear returns", "You're launching paid for the first time", "Your tracking can't be trusted"],
    faq: [
      { q: "What budget do I need?", a: "It depends on your goals and market. We recommend a starting budget after the audit." },
      { q: "Do you guarantee results?", a: "No one honestly can. We commit to transparent reporting and ROI-focused decisions." },
    ],
  },
  {
    id: "linkedin-branding",
    metaDescription: "LinkedIn branding for founders and companies: profile positioning, thought-leadership content and targeted outreach for B2B visibility.",
    n: "06",
    group: "Market & Grow",
    name: "LinkedIn Branding",
    short: "LinkedIn",
    icon: "linkedin",
    tagline: "Positioning your business as an authority in your industry.",
    body: "Company and founder profile positioning, thought-leadership content, and targeted outreach for B2B visibility.",
    keywords: ["Positioning", "Content", "B2B", "Lead Gen"],
    image: "/concepts/concept-brand.jpg",
    imageAlt: "Concept design: a personal brand dashboard with follower growth and top posts",
    features: [
      { title: "Profile positioning", text: "Company and founder profiles that say clearly what you do." },
      { title: "Thought-leadership content", text: "Posts that show expertise, not just announcements." },
      { title: "Targeted outreach", text: "Reach the right decision-makers with relevant messages." },
      { title: "Content rhythm", text: "A sustainable cadence you can keep up." },
    ],
    steps: [
      { title: "Position", text: "Define who you serve and why you are credible." },
      { title: "Rebuild", text: "Refresh profiles and set content pillars." },
      { title: "Publish", text: "Regular posts and engagement." },
      { title: "Reach out", text: "Targeted outreach tied to your sales goals." },
    ],
    fit: ["You sell B2B", "Your founder is your best salesperson", "Your profile doesn't match your expertise"],
    faq: [
      { q: "Do you write posts in my voice?", a: "Yes. We capture your voice and you approve before anything goes out." },
      { q: "Is this only for founders?", a: "No. It covers company pages and founder profiles." },
    ],
  },
];

export const DIGITAL_GROUPS = [
  { name: "Build & Power", title: "Products, sites and stores.", anchor: "build" },
  { name: "Market & Grow", title: "Audiences, campaigns and authority.", anchor: "grow" },
] as const;

export const digitalServiceHref = (id: string) => `/digital/services/${id}`;

/** HiScale's five-step process. "You get" is HiScale's `gets` line. */
export const DIGITAL_PROCESS = [
  {
    title: "Discover",
    text: "We learn how your business makes money, who buys from you, and what your site, store and ads already do.",
    get: "A written audit with the problems we found and what to fix first.",
  },
  {
    title: "Plan",
    text: "We agree on the scope, the tech stack and the numbers we will track, in writing, before work starts.",
    get: "A fixed scope, the stack we will use, and the numbers we will judge success by.",
  },
  {
    title: "Build",
    text: "We build in short sprints. You review each one on a live staging link and tell us what to change.",
    get: "A live staging link you can check at any time.",
  },
  {
    title: "Launch",
    text: "We test on real phones and browsers, set up analytics, go live, and hand over every login and file.",
    get: "A live site or store with tracking in place, plus every login and file.",
  },
  {
    title: "Scale",
    text: "We run the ads and content, test what converts, and send a monthly report on what each change earned.",
    get: "A monthly report that ties our work to your leads and sales.",
  },
] as const;

export type Proof = { value: string; label: string };

/**
 * Concept designs: sample screens the team designed in the digital gold theme, with made-up brands. They are shown
 * as concepts, never as client work. Screenshots live in public/concepts (1600×1000).
 */
export type Concept = { brand: string; title: string; kind: string; image: string };

export const DIGITAL_CONCEPTS: Concept[] = [
  { brand: "Pulseboard", title: "SaaS analytics dashboard", kind: "SaaS", image: "/concepts/concept-dashboard.jpg" },
  { brand: "Routewise", title: "Delivery tracking landing page", kind: "Website", image: "/concepts/concept-landing.jpg" },
  { brand: "Kora Living", title: "Online store product page", kind: "Shopify store", image: "/concepts/concept-store.jpg" },
  { brand: "Haven Estates", title: "Property listings with map search", kind: "Website", image: "/concepts/concept-property.jpg" },
  { brand: "Liftboard Ads", title: "Ads campaign manager", kind: "Meta & Google ads", image: "/concepts/concept-ads.jpg" },
  { brand: "Bean Street Café", title: "Social media content calendar", kind: "Social media", image: "/concepts/concept-social.jpg" },
  { brand: "Ayesha Zafar", title: "Personal brand analytics", kind: "LinkedIn branding", image: "/concepts/concept-brand.jpg" },
  { brand: "Kitaab Learn", title: "Online learning portal", kind: "SaaS", image: "/concepts/concept-learn.jpg" },
  { brand: "Sona Pay", title: "Mobile wallet app", kind: "App", image: "/concepts/concept-wallet.jpg" },
  { brand: "Saffron Kitchen", title: "Restaurant ordering site", kind: "Website", image: "/concepts/concept-food.jpg" },
];

/** Headline figures for the digital "Clients & work" section. */
export const DIGITAL_PROOF: Proof[] = [
  { value: "10+", label: "websites launched" }, // DUMMY: owner's estimate, confirm the exact count
  { value: "2", label: "brands' social media run each month" }, // DUMMY: confirm
  { value: "Upwork", label: "projects delivered for overseas clients" }, // DUMMY: confirm
  { value: "U.S. & PK", label: "clients in the U.S. and Pakistan" }, // DUMMY: confirm
];

/** Headline figures for the finance "Clients" section. */
export const FINANCE_PROOF: Proof[] = [
  { value: "8+ years", label: "in corporate finance" },
  { value: "Federal + state", label: "returns prepared and filed" },
  { value: "7 regions", label: "where our clients are" },
  { value: "Upwork", label: "engagements for overseas owners" }, // DUMMY: confirm
];

export type WorkKind = "Website" | "Website & chatbot" | "Social media" | "Bookkeeping" | "Tax" | "Fractional CFO" | "Entity setup";

export type WorkItem = {
  client: string;
  industry: string;
  kind: WorkKind;
  what: string;
  tags: string[];
  /** Screenshot in /public/work. Website cards without one show the client name in the frame instead. */
  image?: string;
  /** Background tone for website cards without a screenshot. */
  tone?: "ink" | "teal" | "amber";
  /** Finance clients and some social clients stay anonymous. */
  confidential?: boolean;
};

/** Digital work: websites first (shown as browser frames), then social media (shown as notes). */
export const DIGITAL_WORK: WorkItem[] = [
  {
    client: "Ali's Twin Tower",
    industry: "Luxury apartments, Karachi",
    kind: "Website",
    what: "Sales site for a luxury apartment tower: apartments, payment plans and visit booking.",
    tags: ["Real estate", "Payment plans", "Lead capture"],
    image: "/work/alis-twin-tower.jpg",
  },
  {
    client: "All Saints' Institute of Nursing",
    industry: "Healthcare education, Karachi",
    kind: "Website",
    what: "Admissions-led site for a nursing institute: programmes, faculty and applications.",
    tags: ["Admissions", "Programmes", "Gallery"],
    image: "/work/asinas.jpg",
  },
  {
    client: "Eager Consulting & Training",
    industry: "Corporate training, Karachi",
    kind: "Website",
    what: "Brand site with live event countdowns, programme pages and seat booking.",
    tags: ["Events", "Booking", "WhatsApp"],
    image: "/work/eager-consulting.jpg",
  },
  {
    client: "Ali Zeeshan Enterprises",
    industry: "Builders & real estate developers, Karachi",
    kind: "Website",
    what: "Developer site with projects, payment plans, a buying guide and site-visit booking.",
    tags: ["Projects", "Buying guide", "Site visits"],
    image: "/work/ali-zeeshan.jpg",
  },
  {
    client: "MG Design Decor",
    industry: "Interior design",
    kind: "Website",
    what: "Portfolio site that shows the studio's projects and takes enquiries.", // DUMMY: confirm scope
    tags: ["Portfolio", "Enquiries"],
    tone: "amber",
  },
  {
    client: "Retail brand, Pakistan", // DUMMY
    industry: "Fashion retail",
    kind: "Social media",
    what: "Monthly content calendar, post design and community replies on Instagram and Facebook.",
    tags: ["Instagram", "Facebook"],
    confidential: true,
  },
  {
    client: "Professional services firm", // DUMMY
    industry: "B2B services",
    kind: "Social media",
    what: "LinkedIn company page and founder posts, planned and published every week.",
    tags: ["LinkedIn", "Founder content"],
    confidential: true,
  },
];

/** Finance work. Every finance client stays anonymous. All entries are DUMMY until confirmed. */
export const FINANCE_WORK: WorkItem[] = [
  {
    client: "U.S. e-commerce LLC", // DUMMY
    industry: "Online retail",
    kind: "Bookkeeping",
    what: "Monthly books in QuickBooks Online, reconciled and closed every month.",
    tags: ["QuickBooks Online", "Month-end close"],
    confidential: true,
  },
  {
    client: "U.S. startup via Upwork", // DUMMY
    industry: "Software",
    kind: "Tax",
    what: "S corporation return (Form 1120-S) and state filing, with next year's estimates.",
    tags: ["Form 1120-S", "State filing"],
    confidential: true,
  },
  {
    client: "Foreign-owned U.S. LLC", // DUMMY
    industry: "Consulting",
    kind: "Tax",
    what: "Form 5472 and pro forma 1120 for a single-member LLC owned from abroad.",
    tags: ["Form 5472", "Pro forma 1120"],
    confidential: true,
  },
  {
    client: "Manufacturing group, Pakistan", // DUMMY
    industry: "Manufacturing",
    kind: "Fractional CFO",
    what: "Monthly management reporting, cash flow forecasts and board packs.",
    tags: ["Board reporting", "Cash flow"],
    confidential: true,
  },
  {
    client: "Freelance developer", // DUMMY
    industry: "Self-employed",
    kind: "Tax",
    what: "Form 1040 with Schedule C, quarterly estimated taxes and a deduction review.",
    tags: ["Form 1040", "Schedule C"],
    confidential: true,
  },
  {
    client: "New U.S. startup", // DUMMY
    industry: "Services",
    kind: "Entity setup",
    what: "LLC formation, EIN and S corporation election, with books set up from day one.",
    tags: ["LLC", "S corp election"],
    confidential: true,
  },
];
