import { BOOK_HREF, FINANCE_HOME, NAV_LINKS, SERVICE_CATEGORIES, categoryHref } from "./site";
import { DIGITAL_CONTACT, DIGITAL_HOME, DIGITAL_NAV, DIGITAL_SERVICES, digitalServiceHref } from "./digital";

/**
 * The two sides of the site share one design system and one set of components. Each side has its own
 * chrome (nav, footer, phone tab bar) and never links to the other; the chooser at "/" is the only page
 * that shows both.
 */
export type Side = "finance" | "digital";

type Link = { label: string; href: string };

export type SideConfig = {
  home: string;
  homeLabel: string;
  logo: { src: string; width: number; height: number; alt: string };
  nav: readonly Link[];
  book: { href: string; long: string; short: string };
  blurb: string;
  footerServices: Link[];
  footerCompany: readonly Link[];
  tabs: readonly (Link & { icon: "home" | "services" | "about" | "insights" | "work" | "process" })[];
};

export const SIDES: Record<Side, SideConfig> = {
  finance: {
    home: FINANCE_HOME,
    homeLabel: "Azuma Financial & Tax Solutions home",
    logo: { src: "/brand/azuma-logo-color.png", width: 248, height: 155, alt: "Azuma Tax and Financial Solutions" },
    nav: NAV_LINKS,
    book: { href: BOOK_HREF, long: "Book a consultation", short: "Book a call" },
    blurb: "U.S. tax preparation, bookkeeping and financial planning for businesses and individuals.",
    footerServices: SERVICE_CATEGORIES.map((c) => ({ label: c.name, href: categoryHref(c.id) })),
    footerCompany: NAV_LINKS.filter((l) => l.href !== "/services"),
    tabs: [
      { label: "Home", href: FINANCE_HOME, icon: "home" },
      { label: "Services", href: "/services", icon: "services" },
      { label: "About", href: "/about", icon: "about" },
      { label: "Insights", href: "/insights", icon: "insights" },
    ],
  },
  digital: {
    home: DIGITAL_HOME,
    homeLabel: "Azuma Digital Solutions home",
    logo: { src: "/brand/azuma-mark-ink.png", width: 420, height: 228, alt: "Azuma Digital Solutions" },
    nav: DIGITAL_NAV,
    book: { href: DIGITAL_CONTACT, long: "Start a project", short: "Start" },
    blurb: "SaaS products, websites, Shopify stores and the marketing that grows them.",
    footerServices: DIGITAL_SERVICES.map((d) => ({ label: d.name, href: digitalServiceHref(d.id) })),
    footerCompany: DIGITAL_NAV.filter((l) => !l.href.endsWith("#services")),
    tabs: [
      { label: "Home", href: DIGITAL_HOME, icon: "home" },
      { label: "Services", href: "/digital#services", icon: "services" },
      { label: "Work", href: "/digital#work", icon: "work" },
      { label: "Process", href: "/digital#process", icon: "process" },
    ],
  },
};
