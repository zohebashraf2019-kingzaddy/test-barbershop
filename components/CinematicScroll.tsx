"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/lib/site-config";

/**
 * Scroll-controlled cinematic walk-in.
 *
 * The commercial (240 frames @ 24fps) is pre-extracted into WebP frames and painted
 * onto a <canvas>. Scroll progress 0 → 1 maps to frame 0 → 239, so scrolling down
 * plays forward, scrolling up reverses, and stopping holds the frame. Direct <video>
 * seeking stutters on most browsers, so the canvas sequence is the primary renderer;
 * the compressed MP4 is only used (still scroll-scrubbed, never autoplayed) if the
 * frames can't load.
 */

const FRAME_COUNT = 240;
const framePath = (set: "desktop" | "mobile", i: number) => `/frames/${set}/f_${String(i + 1).padStart(3, "0")}.webp`;
const VIDEO_SRC = "/media/north-blade-walkin.mp4";
const POSTER = "/media/poster.jpg";

const SCENES = ["Welcome In", "Step Inside", "The Craft", "Leave Different"];

export default function CinematicScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<"frames" | "video">("frames");

  const [reduced, setReduced] = useState<boolean | null>(null);
  const [mode, setMode] = useState<"frames" | "video">("frames");
  const [scene, setScene] = useState(1);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduced !== false) return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current!;
    const canvas = canvasRef.current!;
    const ctx2d = canvas.getContext("2d", { alpha: false })!;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const set = isMobile ? "mobile" : "desktop";

    const images: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    const loaded = new Uint8Array(FRAME_COUNT);
    let current = 0;
    let progress = 0;
    let rafId = 0;
    let disposed = false;
    let lastScene = 1;

    /* ── drawing ─────────────────────────────────────────── */
    const nearestLoaded = (i: number) => {
      if (loaded[i]) return i;
      for (let d = 1; d < FRAME_COUNT; d++) {
        if (i - d >= 0 && loaded[i - d]) return i - d;
        if (i + d < FRAME_COUNT && loaded[i + d]) return i + d;
      }
      return -1;
    };

    // On narrow screens the crop follows the subject: centred on the doors, drifting right
    // toward the barber mid-shot, then back left onto the client's fade for the close-up.
    const focusX = () => {
      if (!isMobile) return 0.5;
      return progress < 0.5 ? 0.5 + 0.24 * progress : 0.62 - 0.44 * (progress - 0.5);
    };

    const draw = () => {
      rafId = 0;
      const idx = nearestLoaded(current);
      if (idx < 0) return;
      const img = images[idx]!;
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx2d.drawImage(img, (cw - dw) * focusX(), (ch - dh) * 0.5, dw, dh);
    };
    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(draw);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      schedule();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    /* ── progressive frame loading: coarse → fine ───────── */
    const order: number[] = [];
    const seen = new Set<number>();
    for (const step of [16, 8, 4, 2, 1]) {
      for (let i = 0; i < FRAME_COUNT; i += step) {
        if (!seen.has(i)) {
          seen.add(i);
          order.push(i);
        }
      }
    }
    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (disposed) return resolve();
          images[i] = img;
          loaded[i] = 1;
          if (Math.abs(i - current) <= 16) schedule();
          resolve();
        };
        img.onerror = () => resolve();
        img.src = framePath(set, i);
      });

    (async () => {
      await load(0);
      if (disposed) return;
      if (!loaded[0]) {
        modeRef.current = "video";
        setMode("video");
        return;
      }
      setReady(true);
      let p = 1;
      const worker = async () => {
        while (p < order.length && !disposed) await load(order[p++]);
      };
      await Promise.all(Array.from({ length: isMobile ? 4 : 6 }, worker));
    })();

    /* ── fallback video scrubbing (only if frames fail) ─── */
    let pendingTime: number | null = null;
    const seekVideo = (t: number) => {
      const v = videoRef.current;
      if (!v || !v.duration) return;
      const target = Math.min(v.duration - 0.05, t * v.duration);
      if (v.seeking) {
        pendingTime = target;
        return;
      }
      v.currentTime = target;
    };
    const onSeeked = () => {
      const v = videoRef.current;
      if (v && pendingTime !== null) {
        v.currentTime = pendingTime;
        pendingTime = null;
      }
    };
    videoRef.current?.addEventListener("seeked", onSeeked);

    /* ── scroll timeline ───────────────────────────────── */
    const gctx = gsap.context(() => {
      const playhead = { frame: 0 };
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65, // smoothing between scroll position and playhead
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        playhead,
        {
          frame: FRAME_COUNT - 1,
          duration: 1,
          onUpdate: () => {
            current = Math.round(playhead.frame);
            progress = playhead.frame / (FRAME_COUNT - 1);
            if (modeRef.current === "video") seekVideo(progress);
            else schedule();

            if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
            if (hintRef.current) hintRef.current.style.opacity = progress < 0.04 ? "1" : "0";
            const s = Math.min(4, Math.floor(progress * 4) + 1);
            if (s !== lastScene) {
              lastScene = s;
              setScene(s);
            }
          },
        },
        0
      );

      // ── text stages: each owns a quarter of the scroll ──
      const stages = gsap.utils.toArray<HTMLElement>("[data-stage]");
      stages.forEach((el, i) => {
        const parts = el.querySelectorAll<HTMLElement>(".reveal");
        const start = i * 0.25;
        const end = start + 0.25;
        if (i === 0) {
          gsap.set(parts, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
        } else {
          gsap.set(parts, { autoAlpha: 0, y: 56, filter: "blur(12px)" });
          tl.to(parts, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.07, stagger: 0.014, ease: "power3.out" }, start + 0.015);
        }
        if (i < stages.length - 1) {
          tl.to(parts, { autoAlpha: 0, y: -44, filter: "blur(10px)", duration: 0.05, stagger: 0.008, ease: "power2.in" }, end - 0.065);
        }
      });

      // ── legibility scrims follow the text position ──
      tl.fromTo("[data-scrim='center']", { opacity: 1 }, { opacity: 0, duration: 0.06 }, 0.19)
        .fromTo("[data-scrim='left']", { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.25)
        .to("[data-scrim='left']", { opacity: 0, duration: 0.06 }, 0.44)
        .fromTo("[data-scrim='right']", { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.5)
        .to("[data-scrim='right']", { opacity: 0, duration: 0.06 }, 0.69)
        .fromTo("[data-scrim='bottom']", { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.74);
    }, section);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      videoRef.current?.removeEventListener("seeked", onSeeked);
      gctx.revert();
    };
  }, [reduced]);

  /* ── reduced motion: a still, fully readable hero ─────────── */
  if (reduced) {
    return (
      <section id="experience" aria-label="Welcome to North & Blade" className="relative flex min-h-svh items-end overflow-hidden bg-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/gallery/interior-stations.webp" alt="Inside North & Blade Barber Club" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
        <div className="relative mx-auto w-full max-w-[1500px] px-6 pb-20 pt-40 md:px-10">
          <p className="eyebrow">
            <span className="h-px w-10 bg-brass" /> {BUSINESS.shortName} — Est. {BUSINESS.established}
          </p>
          <h1 className="mt-6 font-display text-[clamp(4rem,13vw,12rem)] uppercase leading-[0.85]">Welcome In.</h1>
          <p className="mt-6 max-w-md text-lg text-bone/80">More than a haircut. An experience.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#booking" className="btn-brass">
              Book your appointment <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#services" className="btn-ghost">
              Explore our services
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="experience" aria-label="Cinematic walk-in to North & Blade" className="relative h-[420vh] bg-ink md:h-[500vh]">
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* poster sits underneath until the first frame paints, and stays as the no-JS / failure fallback */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={POSTER} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />

        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${ready && mode === "frames" ? "opacity-100" : "opacity-0"}`}
          role="img"
          aria-label="A continuous shot walking through matte-black doors into a dark, amber-lit barbershop, ending on a close-up of a skin fade"
        />

        {mode === "video" && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={VIDEO_SRC}
            poster={POSTER}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            controls={false}
            tabIndex={-1}
            aria-hidden
          />
        )}

        {/* constant cinematic grade */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(8,8,8,0.65)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink to-transparent" />

        {/* scrims that follow the copy */}
        <div data-scrim="center" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,8,8,0.55),transparent_70%)]" />
        <div data-scrim="left" className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-ink/85 via-ink/35 to-transparent opacity-0 md:w-2/3" />
        <div data-scrim="right" className="pointer-events-none absolute inset-y-0 right-0 w-full bg-gradient-to-l from-ink/85 via-ink/35 to-transparent opacity-0 md:w-2/3" />
        <div data-scrim="bottom" className="pointer-events-none absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-t from-ink via-ink/70 to-transparent opacity-0" />

        {/* ── Stage 1 · centre ── */}
        <div data-stage="1" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="reveal flex items-center gap-4 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.32em] text-brass md:text-[11px] md:tracking-[0.5em]">
            <span className="hidden h-px w-8 bg-brass/70 sm:block" />
            North &amp; Blade — Est. {BUSINESS.established}
            <span className="hidden h-px w-8 bg-brass/70 sm:block" />
          </p>
          <h1 className="reveal mt-6 font-display text-[clamp(4.2rem,15vw,14rem)] uppercase leading-[0.82] tracking-tight">Welcome In.</h1>
          <p className="reveal mt-6 font-serif text-xl italic text-bone/85 md:text-2xl">More than a haircut. An experience.</p>
        </div>

        {/* ── Stage 2 · left ── */}
        <div data-stage="2" className="pointer-events-none absolute inset-0 flex items-end pb-36 md:items-center md:pb-0">
          <div className="mx-auto w-full max-w-[1500px] px-6 md:px-12">
            <div className="max-w-xl">
              <p className="reveal text-[11px] font-semibold uppercase tracking-[0.45em] text-brass">02 — The Club</p>
              <h2 className="reveal mt-5 font-display text-[clamp(3.6rem,10vw,9.5rem)] uppercase leading-[0.9]">Step Inside.</h2>
              <p className="reveal mt-6 max-w-sm text-base leading-relaxed text-bone/80 md:text-lg">A space built for those who appreciate the details.</p>
            </div>
          </div>
        </div>

        {/* ── Stage 3 · right ── */}
        <div data-stage="3" className="pointer-events-none absolute inset-0 flex items-end pb-36 md:pb-[14vh]">
          <div className="mx-auto flex w-full max-w-[1500px] justify-end px-6 md:px-12">
            <div className="max-w-xl text-right">
              <p className="reveal text-[11px] font-semibold uppercase tracking-[0.45em] text-brass">03 — The Chair</p>
              <h2 className="reveal mt-5 font-display text-[clamp(3.6rem,10vw,9.5rem)] uppercase leading-[0.9]">The Craft.</h2>
              <p className="reveal ml-auto mt-6 max-w-sm text-base leading-relaxed text-bone/80 md:text-lg">
                Precision in every detail. Confidence in every cut.
              </p>
            </div>
          </div>
        </div>

        {/* ── Stage 4 · lower third + CTAs ── */}
        <div data-stage="4" className="pointer-events-none absolute inset-0 flex items-end pb-28 md:pb-[13vh]">
          <div className="mx-auto w-full max-w-[1500px] px-6 md:px-12">
            <p className="reveal text-[11px] font-semibold uppercase tracking-[0.45em] text-brass">04 — Your Turn</p>
            <h2 className="reveal mt-5 font-display text-[clamp(3.8rem,11.5vw,11rem)] uppercase leading-[0.92] md:leading-[0.86]">Leave Different.</h2>
            <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <p className="reveal font-serif text-xl italic text-bone/85 md:text-2xl">Your next great haircut starts here.</p>
              <div className="reveal pointer-events-auto flex flex-col gap-3 sm:flex-row">
                <a href="#booking" className="btn-brass">
                  Book your appointment <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href="#services" className="btn-ghost">
                  Explore our services
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── scroll progress indicator ── */}
        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="mx-auto flex max-w-[1500px] items-center gap-5 px-6 pb-6 text-[10px] font-semibold uppercase tracking-[0.35em] text-bone/70 md:px-12 md:pb-8">
            <span aria-live="polite" className="shrink-0 tabular-nums">
              <span className="text-brass">{String(scene).padStart(2, "0")}</span>
              <span className="text-bone/40"> / 04</span>
              <span className="ml-3 hidden text-bone/60 sm:inline">{SCENES[scene - 1]}</span>
            </span>
            <span className="relative h-px flex-1 bg-bone/15">
              <span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-brass" />
            </span>
            <div ref={hintRef} className="flex shrink-0 items-center gap-3 transition-opacity duration-500">
              <span className="hidden sm:inline">Scroll to explore</span>
              <span className="relative block h-7 w-px overflow-hidden bg-bone/20">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-brass" />
              </span>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
