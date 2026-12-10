import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BARBERS, BOOKING } from "@/lib/site-config";
import { InstagramIcon } from "./Icons";

export default function Barbers() {
  return (
    <section id="barbers" aria-labelledby="barbers-title" className="concrete relative scroll-mt-16 py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div data-reveal>
          <p className="eyebrow">
            <span className="h-px w-10 bg-brass" /> Meet the Barbers
          </p>
          <h2 id="barbers-title" className="section-title mt-8">
            The hands <span className="font-serif normal-case italic text-brass">behind the chair.</span>
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px bg-bone/10 md:mt-24 md:grid-cols-3">
          {BARBERS.map((b, i) => {
            const link = b.bookingUrl ?? BOOKING.url;
            const first = b.name.split(" ")[0];
            return (
              <article key={b.id} className="group flex flex-col bg-ink" data-reveal style={{ ["--d" as string]: `${i * 140}ms` }}>
                <div className="relative aspect-[4/5] overflow-hidden bg-coal">
                  {b.portrait ? (
                    <Image
                      src={b.portrait}
                      alt={`${b.name}, ${b.role} at North & Blade`}
                      fill
                      sizes="(min-width:768px) 33vw, 100vw"
                      className="object-cover object-top grayscale-[35%] transition-all duration-[1.2s] ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#1f1a12,#0b0b0b_70%)]">
                      <span className="font-display text-[9rem] leading-none text-brass/25">
                        {b.name
                          .split(" ")
                          .map((p) => p[0])
                          .join("")}
                      </span>
                      <span className="mt-4 text-[10px] uppercase tracking-[0.35em] text-bone/35">Portrait coming soon</span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 to-transparent" />
                  <p className="absolute bottom-5 left-6 text-[10px] uppercase tracking-[0.35em] text-brass">{b.role}</p>
                </div>

                <div className="flex flex-1 flex-col p-7 md:p-9">
                  <h3 className="font-display text-4xl uppercase leading-none tracking-wide text-bone">{b.name}</h3>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Specialties">
                    {b.specialties.map((s) => (
                      <li key={s} className="border border-bone/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-bone/70">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 flex-1 text-sm leading-relaxed text-smoke">{b.bio}</p>
                  <div className="mt-8 flex items-center justify-between gap-4">
                    {link ? (
                      <a href={link} target="_blank" rel="noopener noreferrer" className="btn-brass !px-5 !py-3.5">
                        Book with {first} <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <a href="#booking" data-barber={b.id} className="btn-brass !px-5 !py-3.5">
                        Book with {first} <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    {b.instagram && (
                      <a href={b.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${b.name} on Instagram`} className="p-2 text-bone/60 hover:text-brass">
                        <InstagramIcon className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
