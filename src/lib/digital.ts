/**
 * The digital side of Azuma: websites, SEO, social media, ads and video, offered alongside the finance work
 * as a one-stop package. Shown on the home page ("One partner for the whole business", "Clients & work")
 * and on /digital.
 *
 * PLACEHOLDER (owner's request, 2026-11-28): the figures in PROOF and the client cards in WORK are dummy
 * details so the layout can be reviewed. Before launch, replace them with confirmed numbers and only name
 * clients who have agreed to be shown. Every placeholder line is marked DUMMY.
 */

export type DigitalIcon = "web" | "store" | "app" | "seo" | "social" | "ads" | "video";

export type DigitalService = {
  id: string;
  group: "Build" | "Grow";
  name: string;
  line: string;
  tags: string[];
  icon: DigitalIcon;
};

/** Same split as the HiScale site: things we build, then things that grow them. */
export const DIGITAL_SERVICES: DigitalService[] = [
  {
    id: "websites",
    group: "Build",
    name: "Website design & development",
    line: "A fast, mobile-first site that ranks on Google and turns visitors into enquiries.",
    tags: ["Next.js", "WordPress", "Care & updates"],
    icon: "web",
  },
  {
    id: "ecommerce",
    group: "Build",
    name: "E-commerce stores",
    line: "A Shopify or WooCommerce store built to sell, with payments and shipping set up.",
    tags: ["Shopify", "WooCommerce", "Migrations"],
    icon: "store",
  },
  {
    id: "apps",
    group: "Build",
    name: "Web apps & client portals",
    line: "Portals, booking systems and dashboards built around how your business works.",
    tags: ["Portals", "Dashboards", "Chatbots"],
    icon: "app",
  },
  {
    id: "seo",
    group: "Grow",
    name: "SEO",
    line: "Technical fixes, content and local SEO, so the right customers find you first.",
    tags: ["Technical SEO", "Local SEO", "Content"],
    icon: "seo",
  },
  {
    id: "social",
    group: "Grow",
    name: "Social media management",
    line: "Planned posts, on-brand design and replies to your audience, every month.",
    tags: ["Instagram", "Facebook", "LinkedIn"],
    icon: "social",
  },
  {
    id: "ads",
    group: "Grow",
    name: "Meta & Google ads",
    line: "Campaigns measured in leads and sales, with tracking set up from day one.",
    tags: ["Meta Ads", "Google Ads", "Tracking"],
    icon: "ads",
  },
  {
    id: "video",
    group: "Grow",
    name: "Video editing & clipping",
    line: "Long videos cut into short, captioned clips for Reels, Shorts and TikTok.",
    tags: ["Reels", "Shorts", "Captions"],
    icon: "video",
  },
];

export const DIGITAL_GROUPS = [
  { name: "Build", line: "Sites, stores and apps." },
  { name: "Grow", line: "Search, social, ads and video." },
] as const;

/** Headline figures for "Clients & work". */
export const PROOF = [
  { value: "10+", label: "websites launched" }, // DUMMY: owner's estimate, confirm the exact count
  { value: "2", label: "brands' social media run each month" }, // DUMMY: confirm
  { value: "2 markets", label: "finance and digital clients in the U.S. and Pakistan" }, // DUMMY: confirm
  { value: "Upwork", label: "projects delivered for overseas clients" }, // DUMMY: confirm
] as const;

export type WorkKind = "Website" | "Website & chatbot" | "Social media" | "Bookkeeping" | "Tax";

export type WorkItem = {
  client: string;
  industry: string;
  kind: WorkKind;
  what: string;
  tags: string[];
  /** Screenshot in /public/work. Cards without one show the client name in the frame instead. */
  image?: string;
  /** Background tone for cards without a screenshot. */
  tone?: "ink" | "teal" | "amber";
  /** Finance clients stay anonymous. */
  confidential?: boolean;
};

/** Websites first (shown as browser frames), then social and finance work (shown as notes). */
export const WORK: WorkItem[] = [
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
    client: "Fecto Cement",
    industry: "Manufacturing",
    kind: "Website & chatbot",
    what: "Corporate site with an AI assistant that answers customer questions.", // DUMMY: confirm scope
    tags: ["Corporate", "AI chatbot"],
    tone: "ink",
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
];

export const DIGITAL_PROCESS = [
  {
    title: "Free discovery call",
    text: "We look at your business, your current site and channels, and what you want them to do.",
    get: "A clear list of what to build or fix first.",
  },
  {
    title: "Plan and quote",
    text: "Pages, features, content and timeline in writing, with one fixed price before work starts.",
    get: "A written scope and a fixed quote.",
  },
  {
    title: "Design and build",
    text: "You see designs early, then a working preview, and we change it until it's right.",
    get: "A live preview link at every stage.",
  },
  {
    title: "Launch and grow",
    text: "We launch, set up tracking, and keep improving with SEO, social and ads if you want us to.",
    get: "A live site and a monthly report.",
  },
] as const;
