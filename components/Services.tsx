import { ArrowUpRight } from "lucide-react";
import { formatPrice, SERVICES } from "@/lib/site-config";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative scroll-mt-16 bg-coal py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="h-px w-10 bg-brass" /> Services
            </p>
            <h2 id="services-title" className="section-title mt-8">
              The <span className="font-serif normal-case italic text-brass">menu.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-smoke">
            Every service includes a consultation and a hot towel finish. Times are estimates and can vary by hair type and style.
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-x-16 md:mt-24 lg:grid-cols-2">
          {SERVICES.map((s, i) => (
            <li key={s.id} data-reveal style={{ ["--d" as string]: `${(i % 2) * 120}ms` }}>
              <a
                href="#booking"
                data-service={s.id}
                className="group block border-t border-bone/10 py-9 transition-colors hover:border-brass/60"
                aria-label={`${s.name}, ${formatPrice(s.price)}, about ${s.duration} minutes — book this service`}
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-[11px] tracking-[0.3em] text-brass/80">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] uppercase leading-none tracking-wide text-bone transition-colors group-hover:text-brass">
                    {s.name}
                  </h3>
                  <span aria-hidden className="mb-2 hidden flex-1 border-b border-dotted border-bone/20 sm:block" />
                  <span className="ml-auto font-display text-3xl text-bone sm:ml-0">{formatPrice(s.price)}</span>
                </div>
                <div className="mt-4 flex items-start justify-between gap-8 pl-[calc(11px+2.2rem)] sm:pl-10">
                  <p className="max-w-md text-sm leading-relaxed text-smoke">{s.description}</p>
                  <span className="shrink-0 text-[10px] uppercase tracking-[0.3em] text-bone/65">~{s.duration} min</span>
                </div>
                <div className="mt-5 flex items-center gap-4 pl-10">
                  {s.note && <span className="border border-brass/50 px-2.5 py-1 text-[9px] uppercase tracking-[0.3em] text-brass">{s.note}</span>}
                  <span className="inline-flex translate-x-[-6px] items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-brass opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                    Book this <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
