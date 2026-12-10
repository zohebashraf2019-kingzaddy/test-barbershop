"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY } from "@/lib/site-config";

/** Editorial grid with a keyboard-accessible lightbox. */
export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? null : (i + d + GALLERY.length) % GALLERY.length)), []);

  useEffect(() => {
    if (open === null) return;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  // 12-col editorial rhythm: wide / narrow alternating
  const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4", "md:col-span-12"];
  const aspects = ["aspect-[16/10]", "aspect-[16/10] md:aspect-auto md:h-full", "aspect-[4/5]", "aspect-[4/5]", "aspect-[4/5]", "aspect-[21/9]"];

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative scroll-mt-16 bg-coal py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="h-px w-10 bg-brass" /> Gallery
            </p>
            <h2 id="gallery-title" className="section-title mt-8">
              Inside <span className="font-serif normal-case italic text-brass">the club.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-smoke">The room, the tools and the work. Swap in your own cuts and transformations from the shop&apos;s camera roll.</p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-3 md:mt-24 md:grid-cols-12 md:gap-4">
          {GALLERY.map((g, i) => (
            <button
              key={g.src}
              type="button"
              onClick={() => setOpen(i)}
              className={`group relative overflow-hidden bg-ink text-left ${spans[i] ?? "md:col-span-4"} ${aspects[i] ?? "aspect-[4/5]"}`}
              aria-label={`View larger: ${g.alt}`}
              data-reveal
              style={{ ["--d" as string]: `${(i % 3) * 100}ms` }}
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(min-width:768px) 50vw, 100vw"
                className="object-cover opacity-85 transition-all duration-[1.4s] ease-out group-hover:scale-[1.05] group-hover:opacity-100"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-80" />
              <span className="absolute bottom-5 left-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-bone">
                <span className="text-brass">{String(i + 1).padStart(2, "0")}</span> {g.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 backdrop-blur" role="dialog" aria-modal="true" aria-label={GALLERY[open].label} onClick={() => setOpen(null)}>
          <Image
            src={GALLERY[open].src}
            alt={GALLERY[open].alt}
            width={GALLERY[open].w}
            height={GALLERY[open].h}
            className="max-h-[84svh] w-auto object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-6 left-1/2 w-[90%] -translate-x-1/2 text-center text-sm text-bone/70">{GALLERY[open].alt}</p>
          <button ref={closeRef} type="button" className="absolute right-5 top-5 p-2 text-bone hover:text-brass" onClick={() => setOpen(null)} aria-label="Close">
            <X className="h-7 w-7" />
          </button>
          <button type="button" className="absolute left-3 top-1/2 -translate-y-1/2 p-3 text-bone hover:text-brass" onClick={(e) => (e.stopPropagation(), go(-1))} aria-label="Previous image">
            <ChevronLeft className="h-8 w-8" />
          </button>
          <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 p-3 text-bone hover:text-brass" onClick={(e) => (e.stopPropagation(), go(1))} aria-label="Next image">
            <ChevronRight className="h-8 w-8" />
          </button>
        </div>
      )}
    </section>
  );
}
