"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, BriefcaseBusiness, CalendarCheck, House, Layers, Route, UserRound } from "lucide-react";
import { SIDES, type Side } from "@/lib/sides";
import s from "./site.module.css";

const ICONS = { home: House, services: Layers, about: UserRound, insights: BookOpen, work: BriefcaseBusiness, process: Route };

/** Floating glass tab bar for phones (HiScale pattern), with the side's main action as the last, highlighted tab. */
export default function TabBar({ side }: { side: Side }) {
  const path = usePathname() ?? "/";
  const cfg = SIDES[side];
  return (
    <nav className={`${s.tabbar} ${s.glass}`} aria-label="Sections">
      {cfg.tabs.map(({ label, href, icon }) => {
        const Icon = ICONS[icon];
        const current = href === cfg.home ? path === cfg.home : !href.includes("#") && (path === href || path.startsWith(href + "/"));
        return (
          <Link key={href} href={href} aria-current={current ? "page" : undefined}>
            <Icon size={21} strokeWidth={current ? 2.4 : 2} aria-hidden="true" />
            {label}
          </Link>
        );
      })}
      <Link href={cfg.book.href} data-book="">
        <CalendarCheck size={21} strokeWidth={2.2} aria-hidden="true" />
        {side === "digital" ? "Start" : "Book"}
      </Link>
    </nav>
  );
}
