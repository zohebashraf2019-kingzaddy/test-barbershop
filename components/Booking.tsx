"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { BARBERS, BOOKING, BUSINESS, SERVICES } from "@/lib/site-config";

/**
 * Connects to the shop's external booking platform (BOOKING.url).
 * Until one is set, it collects a request and opens the visitor's email app — no backend needed.
 */
export default function Booking() {
  const [service, setService] = useState(SERVICES[0].id);
  const [barber, setBarber] = useState("any");

  // "Book this" links on services/barbers preselect the form
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-service], a[data-barber]");
      if (!a) return;
      if (a.dataset.service) setService(a.dataset.service);
      if (a.dataset.barber) setBarber(a.dataset.barber);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const svc = SERVICES.find((s) => s.id === f.get("service"))?.name ?? "";
    const brb = BARBERS.find((b) => b.id === f.get("barber"))?.name ?? "No preference";
    const body = [
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Service: ${svc}`,
      `Barber: ${brb}`,
      `Preferred date/time: ${f.get("when") || "Flexible"}`,
      `Notes: ${f.get("notes") || "—"}`,
    ].join("\n");
    window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(`Appointment request — ${svc}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="booking" aria-labelledby="booking-title" className="relative scroll-mt-16 overflow-hidden bg-ink py-28 md:py-40">
      {/* faint still of the chair behind the booking block */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[url('/images/gallery/clipper-close.webp')] bg-cover bg-[position:70%_center] opacity-[0.16] grayscale"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />

      <div className="relative mx-auto grid max-w-[1500px] grid-cols-1 gap-16 px-6 md:px-12 lg:grid-cols-12">
        <div className="lg:col-span-6" data-reveal>
          <p className="eyebrow">
            <span className="h-px w-10 bg-brass" /> Booking
          </p>
          <h2 id="booking-title" className="mt-8 font-display text-[clamp(3.4rem,9vw,8.5rem)] uppercase leading-[0.86] text-bone">
            Your chair
            <br />
            <span className="font-serif normal-case italic text-brass">is waiting.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-bone/75">
            Pick your service and your barber. Walk-ins are welcome when a chair is open, but appointments always come first.
          </p>
          {BOOKING.url && (
            <a href={BOOKING.url} target="_blank" rel="noopener noreferrer" className="btn-brass mt-10">
              <CalendarDays className="h-4 w-4" /> Book your appointment <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="lg:col-span-5 lg:col-start-8" data-reveal style={{ ["--d" as string]: "150ms" }}>
          {BOOKING.url && BOOKING.embed ? (
            <iframe src={BOOKING.url} title={`Book online with ${BUSINESS.name}`} loading="lazy" className="h-[720px] w-full border border-bone/10 bg-coal" />
          ) : BOOKING.url ? (
            <div className="border border-bone/10 bg-coal/80 p-8 md:p-10">
              <p className="text-[11px] uppercase tracking-[0.3em] text-brass">Online booking</p>
              <p className="mt-4 leading-relaxed text-bone/80">
                Appointments are handled through {BOOKING.platformName}. You&apos;ll see live availability for every barber.
              </p>
              <a href={BOOKING.url} target="_blank" rel="noopener noreferrer" className="btn-brass mt-8 w-full">
                Open booking <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="border border-bone/10 bg-coal/80 p-8 backdrop-blur md:p-10" aria-describedby="booking-note">
              <p className="text-[11px] uppercase tracking-[0.3em] text-brass">Request an appointment</p>
              <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2">
                <label className="block sm:col-span-1">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-smoke">Name</span>
                  <input name="name" required autoComplete="name" className="field" placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-smoke">Phone</span>
                  <input name="phone" type="tel" required autoComplete="tel" className="field" placeholder="(775) 000-0000" />
                </label>
                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-smoke">Service</span>
                  <select name="service" value={service} onChange={(e) => setService(e.target.value)} className="field [&>option]:bg-coal">
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-smoke">Barber</span>
                  <select name="barber" value={barber} onChange={(e) => setBarber(e.target.value)} className="field [&>option]:bg-coal">
                    <option value="any">No preference</option>
                    {BARBERS.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-smoke">Preferred day &amp; time</span>
                  <input name="when" className="field" placeholder="e.g. Friday after 4pm" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-smoke">Notes</span>
                  <textarea name="notes" rows={2} className="field resize-none" placeholder="Anything we should know?" />
                </label>
              </div>
              <button type="submit" className="btn-brass mt-10 w-full">
                Send request <ArrowUpRight className="h-4 w-4" />
              </button>
              <p id="booking-note" className="mt-4 text-xs leading-relaxed text-bone/40">
                Opens your email app with the details filled in. We confirm every request personally.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
