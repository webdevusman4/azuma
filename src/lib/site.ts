/**
 * Single source of truth for contact details, navigation and core content (Project Bible: "Tech stack" rule).
 * Change a phone number here once and it updates everywhere.
 *
 * Items marked CONFIRM are still open questions in the Project Bible and need the client's sign-off.
 */

export const SITE = {
  name: "Azuma Solutions",
  legalName: "Azuma Tax and Financial Solutions LLC",
  url: "https://azumasolution.com",
  // "Certified" was dropped: to U.S. readers it signals a CPA (Certified Public Accountant).
  tagline: "Accurate. Compliant. Affordable.",
  description:
    "U.S. tax preparation, bookkeeping and financial planning for small businesses, startups, individuals and international owners.",
  phone: "(920) 473-1934",
  tel: "tel:+19204731934",
  // CONFIRM: the current site lists both +1 (920) 473-1934 and +92 320 8308266 as WhatsApp. The live hero button uses this one.
  whatsapp: "https://wa.me/19204731934",
  email: "info@azumasolution.com",
  // CONFIRM: Chicago partner office (name/address to show) and the U.S. state the LLC is registered in.
  offices: "United States · Chicago partner office · Pakistan",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/azuma-solution" },
    { label: "Facebook", href: "https://www.facebook.com/azumasolutionllc" },
    { label: "Instagram", href: "https://www.instagram.com/azumasolution" },
  ],
} as const;

export const BOOK_HREF = "/contact#book";

/** Home of the finance site. The root URL is the chooser between the finance and digital sides. */
export const FINANCE_HOME = "/finance";

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export type ServiceIcon = "tax" | "books" | "forecast" | "structure" | "audit" | "advisory";

export type ServiceCategory = {
  id: string;
  name: string;
  short: string;
  line: string;
  icon: ServiceIcon;
  image: string;
  imageAlt: string;
  /** Services in this category. Finance is broad, so this is a living list, not a fixed menu. */
  services: string[];
};

/**
 * What Azuma does, grouped into six categories so the breadth shows without six thin pages.
 * Items marked "confirm" are common finance services that aren't in the current site's copy: keep, edit or remove.
 */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "tax",
    name: "Tax Preparation & Planning",
    short: "Tax",
    line: "Federal and state returns, year-round planning and help with IRS notices, for businesses and individuals.",
    icon: "tax",
    image: "/photos/service-tax.jpg",
    imageAlt: "Two professionals reviewing tax forms at a table",
    services: [
      "Business returns (1120, 1120-S, 1065)",
      "Individual returns (Form 1040)",
      "Federal & state filings",
      "Tax planning & projections",
      "Quarterly estimated taxes",
      "Nonresident returns (1040-NR)", // confirm
      "FBAR & FATCA reporting", // confirm
      "Sales & use tax", // confirm
      "IRS & state notice support", // confirm
    ],
  },
  {
    id: "accounting",
    name: "Bookkeeping & Accounting",
    short: "Bookkeeping",
    line: "Clean, reconciled books and financial statements, on a cash or accrual basis.",
    icon: "books",
    image: "/photos/service-books.jpg",
    imageAlt: "An accountant working through figures with a calculator and notebook",
    services: [
      "Monthly bookkeeping",
      "QuickBooks Online & Xero",
      "Bank & credit card reconciliations",
      "Financial statements (P&L, balance sheet)",
      "U.S. GAAP & IFRS reporting",
      "Month-end & year-end close",
      "Accounts payable & receivable", // confirm
      "Payroll & 1099 support", // confirm
      "Catch-up & cleanup bookkeeping", // confirm
    ],
  },
  {
    id: "cfo",
    name: "Fractional CFO & Planning",
    short: "CFO Services",
    line: "Budgets, forecasts and models that turn your numbers into decisions.",
    icon: "forecast",
    image: "/photos/service-forecast.jpg",
    imageAlt: "A business owner reviewing financial charts on a tablet",
    services: [
      "Fractional CFO",
      "Budgeting & forecasting",
      "Monthly management reporting",
      "Board & investor reporting",
      "Treasury & cash management",
      "FP&A & feasibility analysis",
      "Group consolidation",
      "Financial modeling",
      "13-week cash flow forecasts", // confirm
      "KPI dashboards", // confirm
    ],
  },
  {
    id: "corporate",
    name: "Entity Structuring & Compliance",
    short: "Entity",
    line: "The right entity, a clean setup and state filings kept current as you grow.",
    icon: "structure",
    image: "/photos/service-structure.jpg",
    imageAlt: "A team meeting around a boardroom table",
    services: [
      "LLC, S corp & C corp selection",
      "S corporation elections", // confirm
      "Business formation & EIN setup", // confirm
      "State annual reports & registrations", // confirm
      "Mergers & acquisitions support",
      "Financial due diligence", // confirm
      "Regulatory compliance",
      "Financial risk management",
    ],
  },
  {
    // Not "Audit & Assurance": in the U.S., audits and assurance (attest) reports are issued only by licensed CPA firms.
    id: "audit",
    name: "Audit Readiness & Support",
    short: "Audit Support",
    line: "Organized records and schedules before an audit, and steady support through IRS, state or CPA-firm audits.",
    icon: "audit",
    image: "/photos/service-audit.jpg",
    imageAlt: "A professional reading through documents",
    services: [
      "Audit preparation",
      "IRS & state audit support",
      "Audit schedules & PBC lists",
      "Working with your external auditor",
      "Compliance reviews",
      "Internal controls review",
    ],
  },
  {
    id: "advisory",
    name: "Business Advisory & Systems",
    short: "Advisory",
    line: "Practical advice and better systems that lift performance and protect profitability.",
    icon: "advisory",
    image: "/photos/service-advisory.jpg",
    imageAlt: "Advisors in discussion with a client in a modern office",
    services: [
      "Business advisory",
      "ERP implementation & rescue",
      "Accounting system setup",
      "Risk & governance frameworks",
      "Finance team restructuring",
      "Strategic planning & roadmaps",
      "Cross-border finance operations",
      "Trade finance & letters of credit",
      "Cost reduction",
      "Profitability analysis",
      "Startup advisory", // confirm
    ],
  },
];

export const categoryHref = (id: string) => `/services#${id}`;

/** Keyword chips under the hero headline. */
export const HERO_KEYWORDS = ["Tax Preparation", "Bookkeeping", "Tax Planning", "Fractional CFO", "Audit Support"] as const;

/** Scrolling keyword marquee, drawn from SERVICE_CATEGORIES. */
export const MARQUEE_ROWS = [
  ["Business Tax Returns", "Form 1040", "S Corp Returns", "Tax Planning", "Quarterly Estimates", "Sales & Use Tax", "Bookkeeping", "QuickBooks Online", "Reconciliations", "Month-End Close", "Payroll & 1099s"],
  ["Financial Statements", "U.S. GAAP Reporting", "Fractional CFO", "Board Reporting", "Treasury & Cash Flow", "Budgeting & Forecasting", "Group Consolidation", "Entity Selection", "Audit Readiness", "ERP Implementation", "Risk & Governance"],
] as const;


/** Audience switcher (Project Bible: Audiences). Services are referenced by slug. */
export const AUDIENCES = [
  {
    id: "small-business",
    imagePos: "38% 50%",
    title: "Small Businesses",
    keywords: ["Tax filing", "Clean books", "Year-round planning"],
    image: "/photos/audience-small-business.jpg",
    imageAlt: "An advisor and a business owner reviewing and signing paperwork at a desk",
    label: "Small businesses",
    need: "Tax filing, clean books and year-round planning, without hiring a full-time finance team.",
    help: "We keep your books accurate, file federal and state returns on time and plan ahead, so tax season holds no surprises.",
  },
  {
    id: "founders",
    imagePos: "50% 50%",
    title: "Startups",
    keywords: ["Forecasts", "Financial models", "Entity choice"],
    image: "/photos/audience-founders.jpg",
    imageAlt: "A startup team planning at a whiteboard in an open office",
    label: "Startup founders",
    need: "Financial models, forecasts and an entity structure that investors and lenders understand.",
    help: "We build your budget and forecast, help you choose the right entity and keep you compliant as you raise and grow.",
  },
  {
    id: "international",
    imagePos: "78% 50%",
    title: "International Owners",
    keywords: ["U.S. filings", "Form 5472", "Across time zones"],
    image: "/photos/audience-international.jpg",
    imageAlt: "A business owner on a video call with his advisors",
    label: "International owners",
    need: "U.S. tax and reporting obligations handled correctly, including Form 5472 for foreign-owned LLCs.",
    help: "A U.S.-registered firm with a team across time zones, so your U.S. filings are done right and on time.",
  },
  {
    id: "freelancers",
    imagePos: "74% 50%",
    title: "Freelancers & Expats",
    keywords: ["Form 1040", "1099 income", "Expat returns"],
    image: "/photos/audience-freelancers.jpg",
    imageAlt: "A freelancer working on a laptop by a bright window at home",
    label: "Freelancers & expats",
    need: "Personal U.S. returns at a fair price, including 1099 income, self-employment tax and returns for Americans abroad.",
    help: "Share your documents securely, we prepare and file, and you get clear answers from an experienced tax professional.",
  },
] as const;

/** The four-step process from the current Services page, tightened. */
export const PROCESS = [
  {
    title: "Free consultation",
    text: "A no-obligation call to understand your tax, accounting and business needs, and what you want to achieve.",
    get: "A clear view of what needs doing.",
  },
  {
    title: "Review and analysis",
    text: "We review your prior returns, books and forecasts to find savings, risks and compliance gaps.",
    get: "A short list of savings, risks and gaps.",
  },
  {
    title: "Engagement and plan",
    text: "We confirm scope and fees in a written engagement letter, then set the plan and the filing deadlines.",
    get: "A signed engagement letter and a deadline calendar.",
  },
  {
    title: "Work and year-round support",
    text: "We do the work, file on time and stay available all year, not just during tax season.",
    get: "Filed returns, clean books and a team on call.",
  },
] as const;

export const FOUNDERS = [
  {
    name: "Umair Mughal",
    credentials: "NED University",
    role: "Co-Founder & Director",
    photo: "/people/umair-mughal.jpg",
    bio: "Business management, operations and strategic planning experience, leading projects for multinational firms and digital-literacy initiatives. He builds the teams and operations behind Azuma's client work.",
    linkedin: null,
  },
  {
    name: "Arsalan Zahid",
    // CONFIRM: add any U.S. credentials held by the team (CPA, Enrolled Agent, PTIN). Don't claim ones they don't hold.
    credentials: "ACA, FCCA & LLB",
    role: "Co-Founder & Managing Partner",
    photo: "/people/arsalan-zahid.jpg",
    linkedin: null,
    bio: "Finance and tax professional with 8+ years at multinational and domestic companies: corporate finance, financial reporting, taxation, budgeting and forecasting. He has led ERP implementations and managed audits from the company side.",
  },
  {
    name: "Shahzeb Khan",
    credentials: "ACA, FCCA & LLB", // Confirmed by the team on 2026-12-05.
    role: "Co-Founder & Managing Partner",
    photo: "/people/shahzeb-khan.jpg",
    bio: "Chartered accountant focused on growth and client experience. He works with the partners on Azuma's strategy, systems and client relationships, helping the firm serve more businesses and individuals across the U.S. and beyond.",
    linkedin: "https://www.linkedin.com/in/iamshahzebkhan",
  },
] as const;

/** Latest article (the only one published on the current site). */
export const LATEST_INSIGHT = {
  title: "Top 5 tax planning strategies for small businesses in 2025",
  href: "/insights/tax-planning-strategies-small-businesses-2025",
  author: "Arsalan Zahid",
  date: "April 8, 2025",
  isoDate: "2025-04-08",
  excerpt:
    "Five practical ways small businesses can lower their tax bill and stay compliant, from the Managing Partner of Azuma Solutions.",
  category: "Tax planning",
};

/** CONFIRM: answers are drawn from the current site's copy; pricing and consultation wording need client sign-off. */
export const FAQ = [
  {
    q: "Do you prepare state returns as well as federal?",
    a: "Yes. We prepare federal returns and the state returns that go with them, for individuals and businesses, and we track estimated payments and filing deadlines through the year.",
  },
  {
    q: "Who will actually handle my work?",
    a: "A dedicated delivery team led by the founders, with backgrounds in corporate finance, financial control and statutory audit. Every return and set of financial statements is reviewed before it goes out.",
  },
  {
    q: "What happens in the free consultation?",
    a: "We talk through your tax, accounting and business needs and your goals. You leave with a clear view of what needs doing and how we would approach it, with no obligation to go further.",
  },
  {
    q: "How much do your services cost?",
    a: "It depends on the scope: a single Form 1040 is very different from monthly bookkeeping and forecasting. We confirm the fee in a written engagement letter before any work starts.",
  },
  {
    q: "Do you work with clients outside the United States?",
    a: "Yes. Along with U.S. businesses and individuals, we help foreign-owned U.S. companies and Americans living abroad meet their U.S. filing obligations.",
  },
] as const;

/* ------------------------------------------------------------------------------------------------
 * Inner pages. All copy is drawn from the current azumasolution.com pages, tightened to keywords.
 * ---------------------------------------------------------------------------------------------- */

export const ABOUT = {
  story: [
    "Azuma Tax and Financial Solutions LLC is a U.S.-registered tax and accounting firm, with a partner office in Chicago and a regional office in Pakistan.",
    "We provide fractional CFO, outsourced accounting and tax services to businesses and individuals across the United States, and to clients in Canada, Africa and the Middle East.",
    "Our experienced professionals focus on accuracy, on-time filing and compliance with federal and state requirements.",
  ],
  vision:
    "To set new standards of excellence in tax and financial services through precision, innovation and client-focused solutions.",
  mission:
    "To empower businesses and individuals with accurate, efficient and affordable financial strategies that ensure compliance, growth and long-term success.",
};

/**
 * Firm-level track record and expertise, drawn from the leadership team's CVs.
 * Deliberately anonymous: no names, employers or personal details.
 */
export const TRACK_RECORD = {
  intro:
    "Before Azuma, our team ran finance inside listed and private manufacturing groups and trained in statutory audit. That's the experience behind every engagement.",
  items: [
    { icon: "report", title: "Monthly board reporting", text: "Moved a publicly listed manufacturing group from quarterly to monthly financial reporting to its board." },
    { icon: "erp", title: "ERP rollouts, rescued", text: "Turned around a stalled group ERP implementation and led SAP-based rollouts across procurement, production and finance." },
    { icon: "cash", title: "Cash under control", text: "Built cash management systems, letter of credit registers and daily and monthly funds planning." },
    { icon: "consolidate", title: "Group consolidation", text: "Monthly consolidated financial statements, including reporting set up for newly formed subsidiaries." },
    { icon: "risk", title: "Risk & governance", text: "Led a first enterprise risk assessment and set up a board-level risk management framework and governance policies." },
    { icon: "audit", title: "Audit-trained", text: "Statutory audits and financial statement reviews across multiple industries, so records are prepared the way auditors expect." },
  ],
  expertise: [
    "Fractional CFO",
    "Board & investor reporting",
    "Treasury & cash flow",
    "FP&A & feasibility analysis",
    "Budgeting & forecasting",
    "U.S. GAAP & IFRS reporting",
    "Group consolidation",
    "ERP implementation",
    "Risk & governance",
    "Cross-border finance operations",
    "Trade finance & letters of credit",
    "Strategic planning & roadmaps",
  ],
} as const;

export const CAREERS = {
  intro: "We're always looking for great talent to join our growing team.",
  reasons: [
    { title: "Growing team", line: "A tax and finance firm serving clients in the U.S. and worldwide." },
    { title: "Make an impact", line: "Real client work for professionals eager to make a difference." },
    { title: "Dynamic workplace", line: "An innovative team passionate about financial services." },
  ],
  apply: "Send your resume to info@azumasolution.com. We'll reach out when a relevant role opens.",
};

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "tip"; text: string }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  author: string;
  date: string;
  isoDate: string;
  category: string;
  image: string;
  body: ArticleBlock[];
};

/**
 * Articles. Text is Arsalan Zahid's post from the current site (April 8, 2025), lightly edited for U.S. usage.
 * The Solo 401(k) figure was corrected to the 2025 limit ($70,000; the post said $69,000, the 2024 limit).
 */
export const ARTICLES: Article[] = [
  {
    slug: "tax-planning-strategies-small-businesses-2025",
    title: "Top 5 tax planning strategies for small businesses in 2025",
    description:
      "Five practical ways small businesses can lower their tax bill and stay compliant, from the Managing Partner of Azuma Solutions.",
    author: "Arsalan Zahid",
    date: "April 8, 2025",
    isoDate: "2025-04-08",
    category: "Tax planning",
    image: "/photos/insight-tax-forms.jpg",
    body: [
      { type: "p", text: "As we step into 2025, small businesses are navigating a rapidly evolving tax environment. With shifting regulations, emerging technologies and increased scrutiny by tax authorities, proactive tax planning has never been more critical. At Azuma, we believe smart tax strategies can make the difference between surviving and thriving." },
      { type: "p", text: "Here are the top five tax planning strategies every small business should consider in 2025." },
      { type: "h2", text: "1. Optimize your entity structure for tax efficiency" },
      { type: "p", text: "Is your current business structure (sole proprietorship, partnership, LLC, S corporation) still the best fit for your growth and tax objectives? Each structure has its own implications for how income is taxed. With recent legislative changes, it may be time to reassess and possibly restructure to reduce liability and maximize deductions." },
      { type: "tip", text: "An S corporation election may significantly reduce self-employment taxes for certain small businesses." },
      { type: "h2", text: "2. Maximize deductions through strategic expense planning" },
      { type: "p", text: "Take full advantage of allowable business expenses by reviewing every category, from home office deductions to technology upgrades and professional fees. Implement a monthly review system to track and categorize all expenses properly." },
      { type: "tip", text: "New in 2025: the IRS has updated thresholds for Section 179 deductions, making capital investment even more beneficial." },
      { type: "h2", text: "3. Leverage retirement plans for owner and employee benefits" },
      { type: "p", text: "Contributions to retirement plans like SEP-IRAs, SIMPLE IRAs and Solo 401(k)s not only secure your financial future but also reduce taxable income. For growing businesses, offering employee retirement benefits is also a great retention tool." },
      { type: "tip", text: "A Solo 401(k) allows total contributions of up to $70,000 for 2025, depending on income, plus catch-up contributions if you're 50 or older." },
      { type: "h2", text: "4. Use tax credits: don't leave money on the table" },
      { type: "p", text: "Tax credits are often overlooked. Depending on your industry, location or workforce, you may qualify for credits like:" },
      { type: "ul", items: ["Work Opportunity Tax Credit (WOTC)", "R&D Tax Credit (even for software or system improvements)", "Energy-efficient building or vehicle credits"] },
      { type: "tip", text: "Credits reduce your tax liability directly, dollar for dollar." },
      { type: "h2", text: "5. Adopt cloud accounting and bookkeeping tools" },
      { type: "p", text: "Inaccurate or delayed books lead to missed opportunities and increased risk. Cloud-based accounting tools like QuickBooks Online, Xero or FreshBooks can help you stay organized, monitor KPIs and prepare for tax season in real time." },
      { type: "tip", text: "Digital record-keeping not only improves compliance but can also reduce audit risk." },
      { type: "h2", text: "Final thoughts" },
      { type: "p", text: "Tax planning is not a once-a-year activity. It's a continuous process. Whether you're just starting out or scaling rapidly, these strategies can help you keep more of what you earn while staying compliant." },
      { type: "p", text: "Need help putting these strategies into action? Book a consultation and we'll guide you every step of the way." },
    ],
  },
];

export const articleHref = (slug: string) => `/insights/${slug}`;

/* ------------------------------------------------------------------------------------------------
 * Worldwide globe (home page). CONFIRM with the client: regions and cities shown as places Azuma serves.
 * ---------------------------------------------------------------------------------------------- */
export type City = { name: string; lat: number; lng: number };
/** `labels`: cities named on the globe itself (well-separated ones; close neighbors would overlap). */
export type Region = { id: string; name: string; focus: [number, number]; labels: string[]; cities: City[] };

export const REGIONS: Region[] = [
  {
    id: "usa",
    name: "United States",
    focus: [38, -96],
    labels: ["Chicago", "New York", "Los Angeles"],
    cities: [
      { name: "Chicago", lat: 41.88, lng: -87.63 },
      { name: "New York", lat: 40.71, lng: -74.01 },
      { name: "Houston", lat: 29.76, lng: -95.37 },
      { name: "Los Angeles", lat: 34.05, lng: -118.24 },
      { name: "Miami", lat: 25.76, lng: -80.19 },
    ],
  },
  {
    id: "canada",
    name: "Canada",
    focus: [50, -95],
    labels: ["Toronto", "Vancouver"],
    cities: [
      { name: "Toronto", lat: 43.65, lng: -79.38 },
      { name: "Vancouver", lat: 49.28, lng: -123.12 },
      { name: "Montreal", lat: 45.5, lng: -73.57 },
    ],
  },
  {
    id: "europe",
    name: "Europe",
    focus: [50, 8],
    labels: ["London", "Frankfurt"],
    cities: [
      { name: "London", lat: 51.51, lng: -0.13 },
      { name: "Paris", lat: 48.86, lng: 2.35 },
      { name: "Frankfurt", lat: 50.11, lng: 8.68 },
      { name: "Amsterdam", lat: 52.37, lng: 4.9 },
    ],
  },
  {
    id: "africa",
    name: "Africa",
    focus: [4, 20],
    labels: ["Lagos", "Nairobi", "Johannesburg"],
    cities: [
      { name: "Lagos", lat: 6.52, lng: 3.38 },
      { name: "Nairobi", lat: -1.29, lng: 36.82 },
      { name: "Johannesburg", lat: -26.2, lng: 28.05 },
      { name: "Cairo", lat: 30.04, lng: 31.24 },
      { name: "Casablanca", lat: 33.57, lng: -7.59 },
    ],
  },
  {
    id: "middle-east",
    name: "Middle East",
    focus: [25, 50],
    labels: ["Dubai", "Riyadh"],
    cities: [
      { name: "Dubai", lat: 25.2, lng: 55.27 },
      { name: "Abu Dhabi", lat: 24.45, lng: 54.38 },
      { name: "Riyadh", lat: 24.71, lng: 46.68 },
      { name: "Doha", lat: 25.29, lng: 51.53 },
    ],
  },
  {
    id: "pakistan",
    name: "Pakistan",
    focus: [29, 70],
    labels: ["Karachi", "Islamabad"],
    cities: [
      { name: "Karachi", lat: 24.86, lng: 67.0 },
      { name: "Lahore", lat: 31.55, lng: 74.34 },
      { name: "Islamabad", lat: 33.68, lng: 73.05 },
    ],
  },
  {
    id: "southeast-asia",
    name: "Southeast Asia",
    focus: [6, 104],
    labels: ["Singapore", "Bangkok"],
    cities: [
      { name: "Singapore", lat: 1.35, lng: 103.82 },
      { name: "Kuala Lumpur", lat: 3.14, lng: 101.69 },
      { name: "Bangkok", lat: 13.76, lng: 100.5 },
      { name: "Jakarta", lat: -6.2, lng: 106.85 },
    ],
  },
];
