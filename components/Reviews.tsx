import { ArrowUpRight, Star } from "lucide-react";
import { GOOGLE } from "@/lib/site-config";
import { GoogleIcon } from "./Icons";

/**
 * Real Google reviews only. Add them to GOOGLE.reviews in lib/site-config.ts
 * (or feed them from the Places API) — nothing is shown that isn't real.
 */
export default function Reviews() {
  const has = GOOGLE.reviews.length > 0;
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="concrete relative scroll-mt-16 py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="h-px w-10 bg-brass" /> Client Word
            </p>
            <h2 id="reviews-title" className="section-title mt-8">
              Said <span className="font-serif normal-case italic text-brass">in the chair.</span>
            </h2>
          </div>
          {GOOGLE.rating !== null && GOOGLE.reviewCount !== null && (
            <div className="flex items-center gap-4">
              <GoogleIcon className="h-7 w-7" />
              <div>
                <p className="font-display text-4xl text-bone">{GOOGLE.rating.toFixed(1)}</p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-smoke">{GOOGLE.reviewCount} Google reviews</p>
              </div>
            </div>
          )}
        </div>

        {has ? (
          <ul className="mt-16 grid grid-cols-1 gap-px bg-bone/10 md:mt-24 md:grid-cols-3">
            {GOOGLE.reviews.slice(0, 6).map((r, i) => (
              <li key={i} className="flex flex-col bg-ink p-8 md:p-10" data-reveal style={{ ["--d" as string]: `${(i % 3) * 120}ms` }}>
                <div className="flex gap-1 text-brass" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-6 flex-1 font-serif text-xl italic leading-relaxed text-bone/90">&ldquo;{r.text}&rdquo;</blockquote>
                <p className="mt-8 text-[11px] uppercase tracking-[0.3em] text-smoke">
                  {r.author} · <span className="text-bone/40">{r.date}</span>
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-16 grid grid-cols-1 items-center gap-10 border-y border-bone/10 py-14 md:mt-24 md:grid-cols-[auto_1fr_auto] md:gap-16" data-reveal>
            <span aria-hidden className="font-serif text-[9rem] leading-[0.6] text-brass/40">&ldquo;</span>
            <div>
              <p className="font-serif text-2xl italic leading-snug text-bone/90 md:text-3xl">Real reviews, straight from Google.</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-smoke">
                This space shows verified Google reviews once the club&apos;s Business Profile is connected. We never write or edit reviews ourselves.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {GOOGLE.reviewUrl ? (
                <a href={GOOGLE.reviewUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <GoogleIcon className="h-4 w-4" /> Leave a review
                </a>
              ) : (
                <span className="inline-flex items-center gap-3 border border-dashed border-bone/20 px-6 py-4 text-[10px] uppercase tracking-[0.3em] text-bone/45">
                  <GoogleIcon className="h-4 w-4" /> Google profile — connect in config
                </span>
              )}
              {GOOGLE.profileUrl && (
                <a href={GOOGLE.profileUrl} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-2 self-start text-[11px] uppercase tracking-[0.3em] text-brass">
                  Read on Google <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
