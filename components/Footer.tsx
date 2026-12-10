import Link from "next/link";
import { BUSINESS, fullAddress, NAV_LINKS } from "@/lib/site-config";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "./Icons";

export default function Footer() {
  const { social } = BUSINESS;
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink pb-28 pt-24 md:pb-10">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <p aria-hidden className="select-none font-display text-[clamp(4rem,17vw,17rem)] uppercase leading-[0.8] text-bone/[0.06]">
          North &amp; Blade
        </p>

        <div className="mt-14 grid grid-cols-1 gap-12 border-t border-bone/10 pt-14 md:grid-cols-4">
          <div>
            <p className="font-display text-2xl uppercase tracking-wide text-bone">North &amp; Blade</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.5em] text-brass">Barber Club</p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-smoke">{BUSINESS.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <p className="text-[10px] uppercase tracking-[0.35em] text-brass">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              {[...NAV_LINKS, { label: "Reviews", href: "#reviews" }, { label: "Book Now", href: "#booking" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-line text-bone/75 hover:text-bone">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-brass">Visit</p>
            <p className="mt-5 text-sm leading-relaxed text-bone/75">{fullAddress()}</p>
            {BUSINESS.phone && (
              <a href={`tel:${BUSINESS.phone}`} className="mt-2 block text-sm text-bone/75 hover:text-brass">
                {BUSINESS.phone}
              </a>
            )}
            {BUSINESS.email && (
              <a href={`mailto:${BUSINESS.email}`} className="mt-2 block text-sm text-bone/75 hover:text-brass">
                {BUSINESS.email}
              </a>
            )}
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-brass">Follow</p>
            <div className="mt-5 flex gap-3">
              {social.instagram && (
                <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="border border-bone/15 p-3 text-bone/70 hover:border-brass hover:text-brass">
                  <InstagramIcon className="h-4 w-4" />
                </a>
              )}
              {social.tiktok && (
                <a href={social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="border border-bone/15 p-3 text-bone/70 hover:border-brass hover:text-brass">
                  <TikTokIcon className="h-4 w-4" />
                </a>
              )}
              {social.facebook && (
                <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="border border-bone/15 p-3 text-bone/70 hover:border-brass hover:text-brass">
                  <FacebookIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-bone/10 pt-8 text-[11px] uppercase tracking-[0.25em] text-bone/40 md:flex-row">
          <p>
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-brass">
              Privacy Policy
            </Link>
            <a href="#top" className="hover:text-brass">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
