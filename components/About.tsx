import Image from "next/image";
import { BUSINESS } from "@/lib/site-config";

const PILLARS = [
  { n: "01", title: "Precision", body: "Every cut starts with a consultation and ends with a detail check under the light. No rushing the blend." },
  { n: "02", title: "Atmosphere", body: "Concrete, leather and warm amber light. A room designed to slow the day down for an hour." },
  { n: "03", title: "Ritual", body: "Hot towels, straight razors and a proper finish. The old-school standard, kept on purpose." },
];

export default function About() {
  return (
    <section id="club" aria-labelledby="club-title" className="concrete relative scroll-mt-16 overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow">
              <span className="h-px w-10 bg-brass" /> The Club
            </p>
            <h2 id="club-title" className="section-title mt-8">
              Built for men who <span className="font-serif normal-case italic text-brass">notice</span> the details.
            </h2>
          </div>
          <div className="flex flex-col justify-end lg:col-span-5 lg:col-start-8" data-reveal style={{ ["--d" as string]: "120ms" }}>
            <p className="text-lg leading-relaxed text-bone/80 md:text-xl">
              {BUSINESS.shortName} is a members-minded barbershop without the membership. We keep the chair count low, the appointments
              unhurried and the standard high — so every visit feels less like an errand and more like an hour that belongs to you.
            </p>
            <p className="mt-6 leading-relaxed text-smoke">
              From the first consultation to the final mirror check, our barbers work with intention: clean lines, invisible blends and a
              finish that still looks right two weeks later.
            </p>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-10 md:mt-28 lg:grid-cols-12">
          <figure className="relative aspect-[16/10] overflow-hidden lg:col-span-7" data-reveal>
            <Image
              src="/images/gallery/interior-stations.webp"
              alt="The North & Blade floor: leather chairs, industrial mirrors and warm amber light"
              fill
              sizes="(min-width:1024px) 58vw, 100vw"
              className="object-cover transition-transform duration-[1.6s] ease-out hover:scale-[1.04]"
            />
            <figcaption className="absolute bottom-0 left-0 bg-ink/80 px-4 py-2 text-[10px] uppercase tracking-[0.35em] text-bone/70">
              The Floor — Est. {BUSINESS.established}
            </figcaption>
          </figure>

          <ol className="flex flex-col justify-center lg:col-span-4 lg:col-start-9">
            {PILLARS.map((p, i) => (
              <li key={p.n} className="group border-t border-bone/10 py-8 last:border-b" data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
                <div className="flex items-baseline gap-6">
                  <span className="text-[11px] tracking-[0.3em] text-brass">{p.n}</span>
                  <div>
                    <h3 className="font-display text-3xl uppercase tracking-wide text-bone transition-colors group-hover:text-brass">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-smoke">{p.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
