# North & Blade Barber Club — scroll-cinematic demo

Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · GSAP ScrollTrigger · Lenis

The homepage opens with a scroll-controlled walk-in: the 10-second commercial is scrubbed by scroll
position (forward on scroll down, reverse on scroll up, paused when you stop), with four text stages,
a scene counter and a progress line synced to it. The regular site follows: The Club, Services,
Barbers, Gallery, Reviews, Booking, Visit and Footer.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (what Vercel runs)
```

Deploy: import the repo in Vercel — no settings or env vars required. Optionally set
`NEXT_PUBLIC_SITE_URL` to the final domain (used for canonical URLs, Open Graph and structured data).

## Editing business details

Everything lives in **`lib/site-config.ts`**: name, address, phone, email, socials, hours, services
and prices, barbers, gallery, booking link and Google reviews. Values marked `DEMO` are placeholders.

- **Booking** — set `BOOKING.url` to the shop's Square / Booksy / Fresha / Vagaro link. Until then the
  booking section shows a request form that opens the visitor's email app. `BOOKING.embed: true`
  shows the platform inline. Each barber can also have their own `bookingUrl`.
- **Reviews** — only real Google reviews. Paste them into `GOOGLE.reviews` (plus `rating`,
  `reviewCount`, `profileUrl`, `reviewUrl`); the section stays in an honest "connect Google" state until then.
- **Phone** — `null` hides click-to-call everywhere.

## How the cinematic section works

`components/CinematicScroll.tsx`

- The video was pre-extracted into WebP frames: `public/frames/desktop` (240 × 1280×720, ~7 MB) and
  `public/frames/mobile` (240 × 854×480, ~4 MB). Painting frames on a `<canvas>` is far smoother
  than seeking a `<video>`, which stutters on most browsers.
- Frames load coarse-to-fine (every 16th, 8th, 4th, 2nd, then all) so scrubbing works within a second
  and sharpens as the rest arrives; the nearest loaded frame is always drawn.
- A 420vh (mobile) / 500vh (desktop) section holds a sticky full-screen stage. One GSAP timeline with
  `scrub: 0.65` drives the playhead, the four text stages (opacity, rise, blur) and the legibility scrims,
  so everything reverses naturally.
- On phones the crop follows the subject (doors → barber → fade) and native touch scrolling is kept.
- Fallbacks: the poster image sits under the canvas; if frames fail to load, the compressed MP4
  (`public/media/north-blade-walkin.mp4`) is scrubbed instead — it never autoplays.
- `prefers-reduced-motion`: a still, fully readable hero replaces the sequence, Lenis and grain
  animation are off.

### Swapping in a new video

```bash
V=your-video.mp4
rm public/frames/desktop/* public/frames/mobile/*
ffmpeg -i $V -vf "scale=1280:720:flags=lanczos" -c:v libwebp -quality 72 public/frames/desktop/f_%03d.webp
ffmpeg -i $V -vf "scale=854:480:flags=lanczos"  -c:v libwebp -quality 66 public/frames/mobile/f_%03d.webp
ffmpeg -ss 0 -i $V -frames:v 1 -q:v 3 public/media/poster.jpg
ffmpeg -i $V -an -vf scale=1280:720 -c:v libx264 -crf 26 -g 6 -movflags +faststart -pix_fmt yuv420p public/media/north-blade-walkin.mp4
```

Then set `FRAME_COUNT` in `CinematicScroll.tsx` to the number of frames produced.

## Images

Gallery stills, the lead barber portrait and the Open Graph image are frames from the commercial.
Replace them with the shop's real photos in `public/images/` and update `GALLERY` / `BARBERS`.
