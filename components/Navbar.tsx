"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpen,
  ChevronDown,
  CircleHelp,
  GraduationCap,
  Menu,
  MessageCircle,
  Scale,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { announcement, navEntries, type NavIcon } from "@/data/navigation";
import Logo from "@/components/Logo";

const icons = {
  search: Search,
  book: BookOpen,
  scale: Scale,
  sparkles: Sparkles,
  help: CircleHelp,
  message: MessageCircle,
  activity: Activity,
  graduation: GraduationCap,
} satisfies Record<NavIcon, typeof Search>;

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Solid background after scrolling; close dropdowns on scroll
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (Math.abs(window.scrollY - lastY) > 40) {
        setOpenMenu(null);
        lastY = window.scrollY;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape or a click outside closes menus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenMenu(null);
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  const open = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 160);
  };

  // White text over the hero photo; dark text once the bar turns solid
  const solid = scrolled || openMenu !== null || mobileOpen;
  const linkTone = solid ? "text-ink/80 hover:text-navy" : "text-white/85 hover:text-white";
  const activeMenu = navEntries.find((e) => e.kind === "menu" && e.label === openMenu);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      {/* Announcement bar */}
      <div
        className={`overflow-hidden bg-navy-deep text-white transition-all duration-300 ${
          scrolled ? "max-h-0" : "max-h-10"
        }`}
      >
        <Link
          href={announcement.href}
          className="group mx-auto flex h-10 max-w-7xl items-center justify-center gap-2 px-4 text-[13px]"
        >
          <span className="rounded bg-brand px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
            {announcement.tag}
          </span>
          <span className="truncate text-white/80">{announcement.text}</span>
          <span className="hidden items-center gap-1 font-semibold text-brand-light sm:inline-flex">
            {announcement.cta}
            <ArrowRight size={13} className="transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>

      {/* Main bar */}
      <div
        className={`border-b transition-colors duration-300 ${
          solid ? "border-line bg-white" : "border-white/10 bg-transparent"
        }`}
        onMouseLeave={scheduleClose}
      >
        <nav aria-label="Main" className="mx-auto flex h-[68px] max-w-7xl items-center gap-8 px-4 md:px-8">
          <Logo tone={solid ? "dark" : "light"} />

          <ul className="hidden flex-1 items-center gap-1 lg:flex">
            {navEntries.map((entry) =>
              entry.kind === "link" ? (
                <li key={entry.label} onMouseEnter={() => setOpenMenu(null)}>
                  <Link href={entry.href} className={`px-3 py-2 text-[15px] font-medium transition ${linkTone}`}>
                    {entry.label}
                  </Link>
                </li>
              ) : (
                <li key={entry.label} onMouseEnter={() => open(entry.label)}>
                  <button
                    type="button"
                    aria-expanded={openMenu === entry.label}
                    onClick={() => setOpenMenu(openMenu === entry.label ? null : entry.label)}
                    className={`flex items-center gap-1 px-3 py-2 text-[15px] font-medium transition ${
                      openMenu === entry.label ? "text-brand" : linkTone
                    }`}
                  >
                    {entry.label}
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-200 ${openMenu === entry.label ? "rotate-180" : ""}`}
                    />
                  </button>
                </li>
              ),
            )}
          </ul>

          <div className="ml-auto hidden items-center gap-3 lg:flex">
            <Link href="/login" className={`px-2 text-[15px] font-semibold transition ${linkTone}`}>
              Log in
            </Link>
            <Link
              href="/signup"
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                solid ? "bg-navy text-white hover:bg-brand" : "bg-white text-navy hover:bg-blue-50"
              }`}
            >
              Start free trial
            </Link>
          </div>

          <button
            type="button"
            className={`ml-auto rounded-lg p-2 lg:hidden ${solid ? "text-navy hover:bg-slate-100" : "text-white hover:bg-white/10"}`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mega menu: full-width panel under the bar */}
        <div
          className={`absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-card-hover transition-all duration-300 lg:block ${
            activeMenu ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
          }`}
          onMouseEnter={() => closeTimer.current && clearTimeout(closeTimer.current)}
        >
          {activeMenu?.kind === "menu" && (
            <div className="mx-auto grid max-w-7xl grid-cols-[1fr_320px] gap-10 px-8 py-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">{activeMenu.label}</p>
                <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2">
                  {activeMenu.items.map((item) => {
                    const Icon = icons[item.icon];
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="group -mx-3 flex gap-4 rounded-xl p-3 transition hover:bg-canvas"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-navy transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                            <Icon size={18} strokeWidth={1.75} />
                          </span>
                          <span>
                            <span className="flex items-center gap-2 font-display font-semibold text-navy">
                              {item.label}
                              {item.badge && (
                                <span className="rounded bg-brand/10 px-1.5 text-[10px] font-bold uppercase text-brand">
                                  {item.badge}
                                </span>
                              )}
                            </span>
                            <span className="mt-0.5 block text-sm text-muted">{item.description}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
              {/* Featured promo */}
              <Link
                href="/ai-assistant"
                onClick={() => setOpenMenu(null)}
                className="group relative overflow-hidden rounded-2xl bg-navy p-6 text-white"
              >
                <Sparkles size={22} className="text-brand-light" />
                <p className="mt-6 font-display text-xl font-bold leading-snug">
                  Ask Steward AI. Get the paragraph, not just the case.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-light">
                  Try it free <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile panel */}
      <div
        className={`overflow-y-auto border-b border-line bg-white transition-all duration-300 lg:hidden ${
          mobileOpen ? "max-h-[85vh] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-5">
          {navEntries.map((entry) =>
            entry.kind === "link" ? (
              <Link
                key={entry.label}
                href={entry.href}
                onClick={() => setMobileOpen(false)}
                className="block border-b border-line py-3.5 font-display text-lg font-semibold text-navy"
              >
                {entry.label}
              </Link>
            ) : (
              <div key={entry.label} className="border-b border-line py-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">{entry.label}</p>
                {entry.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-base font-medium text-navy"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ),
          )}
          <div className="mt-4 flex gap-2">
            <Link href="/login" className="flex-1 rounded-lg border border-line py-2.5 text-center text-sm font-semibold text-navy">
              Log in
            </Link>
            <Link href="/signup" className="flex-1 rounded-lg bg-navy py-2.5 text-center text-sm font-semibold text-white">
              Start free trial
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
