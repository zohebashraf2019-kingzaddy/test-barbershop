import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS, directionsUrl, fullAddress, mapEmbedUrl } from "@/lib/site-config";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "./Icons";

export default function Contact() {
  const { social } = BUSINESS;
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-16 bg-coal py-28 md:py-40">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-16 px-6 md:px-12 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <p className="eyebrow">
            <span className="h-px w-10 bg-brass" /> Visit
          </p>
          <h2 id="contact-title" className="section-title mt-8">
            Find <span className="font-serif normal-case italic text-brass">the doors.</span>
          </h2>

          <address className="mt-12 space-y-5 not-italic">
            <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 text-bone/85 hover:text-brass">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brass" />
              <span className="text-lg leading-snug">{fullAddress()}</span>
            </a>
            {BUSINESS.phone && (
              <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-4 text-bone/85 hover:text-brass">
                <Phone className="h-5 w-5 text-brass" /> <span className="text-lg">{BUSINESS.phone}</span>
              </a>
            )}
            {BUSINESS.email && (
              <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-4 text-bone/85 hover:text-brass">
                <Mail className="h-5 w-5 text-brass" /> <span className="text-lg">{BUSINESS.email}</span>
              </a>
            )}
          </address>

          <h3 className="mt-14 text-[11px] uppercase tracking-[0.35em] text-brass">Hours</h3>
          <dl className="mt-5">
            {BUSINESS.hours.map((h) => (
              <div key={h.day} className="flex justify-between border-b border-bone/10 py-3 text-sm">
                <dt className="text-bone/70">{h.day}</dt>
                <dd className={h.open ? "tabular-nums text-bone" : "text-smoke"}>{h.open ? `${h.open} – ${h.close}` : "Closed"}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Get directions <ArrowUpRight className="h-4 w-4" />
            </a>
            {social.instagram && (
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="border border-bone/20 p-4 text-bone/70 hover:border-brass hover:text-brass">
                <InstagramIcon className="h-4 w-4" />
              </a>
            )}
            {social.tiktok && (
              <a href={social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="border border-bone/20 p-4 text-bone/70 hover:border-brass hover:text-brass">
                <TikTokIcon className="h-4 w-4" />
              </a>
            )}
            {social.facebook && (
              <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="border border-bone/20 p-4 text-bone/70 hover:border-brass hover:text-brass">
                <FacebookIcon className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <div className="relative min-h-[420px] overflow-hidden border border-bone/10 lg:col-span-6 lg:col-start-7" data-reveal style={{ ["--d" as string]: "150ms" }}>
          <iframe
            src={mapEmbedUrl()}
            title={`Map to ${BUSINESS.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full [filter:grayscale(1)_invert(0.92)_contrast(0.9)_sepia(0.15)]"
          />
        </div>
      </div>
    </section>
  );
}
