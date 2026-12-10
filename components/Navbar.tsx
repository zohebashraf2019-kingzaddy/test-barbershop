"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/site-config";
import { InstagramIcon } from "./Icons";

/** Fixed nav — transparent over the cinematic walk-in, solid once the regular site begins. */
export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("experience");
    const onScroll = () => {
      if (!hero) return setSolid(window.scrollY > 40);
      setSolid(hero.getBoundingClientRect().bottom <= 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const bg = open ? "bg-ink" : solid ? "bg-ink/90 backdrop-blur-md border-b border-bone/10" : "bg-transparent border-b border-transparent";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${bg}`}>
      <nav className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-6 md:px-12" aria-label="Main">
        <a href="#top" className="group leading-none" aria-label={`${BUSINESS.name} — back to top`}>
          <span className="block font-display text-[19px] uppercase tracking-[0.06em] text-bone">North &amp; Blade</span>
          <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.55em] text-brass">Barber Club</span>
        </a>

        <div className="flex items-center gap-8">
          <ul className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-line text-[11px] font-medium uppercase tracking-[0.28em] text-bone/75 transition-colors hover:text-bone">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#booking" className="hidden items-center gap-2 border border-brass/70 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-brass transition-colors hover:bg-brass hover:text-ink sm:inline-flex">
            Book Now <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            className="-mr-2 p-2 text-bone lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="flex h-[calc(100svh-72px)] flex-col overflow-y-auto bg-ink px-6 pb-10 pt-4 lg:hidden">
          <ul>
            {NAV_LINKS.map((l, i) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex items-baseline gap-5 border-b border-bone/10 py-5 font-display text-5xl uppercase text-bone">
                  <span className="font-sans text-[11px] tracking-[0.3em] text-brass">{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-3 pt-10">
            <a href="#booking" onClick={() => setOpen(false)} className="btn-brass">
              Book Now <ArrowUpRight className="h-4 w-4" />
            </a>
            {BUSINESS.social.instagram && (
              <a href={BUSINESS.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <InstagramIcon className="h-4 w-4" /> Instagram
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
