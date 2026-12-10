/**
 * ────────────────────────────────────────────────────────────────
 *  NORTH & BLADE BARBER CLUB — SITE CONFIG
 *  Every business detail on the site comes from this file.
 *  Values marked DEMO are placeholders for the test build —
 *  replace them with the client's real details before launch.
 *  `null` hides the related UI instead of inventing information.
 * ────────────────────────────────────────────────────────────────
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://test-barbershop.vercel.app";

export const BUSINESS = {
  name: "North & Blade Barber Club",
  shortName: "North & Blade",
  established: "2026",
  tagline: "More than a haircut. An experience.",
  description:
    "North & Blade Barber Club is a luxury barbershop for precision fades, signature cuts, beard work and hot towel shaves — an elevated grooming experience built on craft.",
  address: {
    street: "100 N Virginia St", // DEMO
    city: "Reno",
    region: "NV",
    postalCode: "89501", // DEMO
    country: "US",
  },
  /** e.g. "+17755550123" — null hides click-to-call */
  phone: null as string | null,
  email: "hello@northandblade.com" as string | null, // DEMO
  social: {
    instagram: "https://www.instagram.com/" as string | null, // DEMO — set the shop's profile
    tiktok: null as string | null,
    facebook: null as string | null,
  },
  /** DEMO hours — `null` for a closed day */
  hours: [
    { day: "Monday", open: null, close: null },
    { day: "Tuesday", open: "10:00 AM", close: "7:00 PM" },
    { day: "Wednesday", open: "10:00 AM", close: "7:00 PM" },
    { day: "Thursday", open: "10:00 AM", close: "8:00 PM" },
    { day: "Friday", open: "9:00 AM", close: "8:00 PM" },
    { day: "Saturday", open: "9:00 AM", close: "6:00 PM" },
    { day: "Sunday", open: "11:00 AM", close: "4:00 PM" },
  ] as { day: string; open: string | null; close: string | null }[],
};

/**
 * Booking — paste the shop's external booking link (Square, Booksy, Fresha, Vagaro…).
 * When `url` is null the Booking section shows a request form that opens the
 * visitor's email app instead. Set `embed: true` to show the platform inline (iframe).
 */
export const BOOKING = {
  url: null as string | null,
  embed: false,
  platformName: "our booking platform",
};

/**
 * Google reviews — never invent reviews or ratings.
 * Paste real reviews here (or wire up the Places API) and they render automatically.
 */
export type Review = { author: string; rating: 1 | 2 | 3 | 4 | 5; text: string; date: string };
export const GOOGLE = {
  profileUrl: null as string | null, // https://maps.app.goo.gl/...
  reviewUrl: null as string | null, // https://g.page/r/XXXX/review
  rating: null as number | null, // real average from the Google profile
  reviewCount: null as number | null,
  reviews: [] as Review[],
};

export const fullAddress = () => {
  const a = BUSINESS.address;
  return `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`;
};
const mapsQuery = () => encodeURIComponent(fullAddress());
export const directionsUrl = () => `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery()}`;
export const mapEmbedUrl = () => `https://www.google.com/maps?q=${mapsQuery()}&output=embed`;

/* ───────────────────────── SERVICES ─────────────────────────
 * price: number → "$45" · null → "Ask in shop"   (DEMO prices)
 */
export type Service = {
  id: string;
  name: string;
  description: string;
  duration: number;
  price: number | null;
  note?: string;
};

export const SERVICES: Service[] = [
  {
    id: "signature-haircut",
    name: "Signature Haircut",
    description: "Consultation, precision cut, hot towel finish and a styled send-off. The house standard.",
    duration: 50,
    price: 55,
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    description: "A seamless blend down to the skin, sharp line-up and detailed razor finish.",
    duration: 45,
    price: 50,
  },
  {
    id: "beard-trim",
    name: "Beard Trim",
    description: "Shape, line and condition. Clean cheek and neck lines with a straight razor.",
    duration: 30,
    price: 30,
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave",
    description: "Hot towels, warm lather, a straight-razor shave and a cold-towel close.",
    duration: 40,
    price: 45,
  },
  {
    id: "cut-and-beard",
    name: "Haircut & Beard Package",
    description: "The full reset — signature cut and beard sculpt, finished as one look.",
    duration: 75,
    price: 80,
    note: "Most booked",
  },
  {
    id: "kids-haircut",
    name: "Kids Haircut",
    description: "Patient, precise cuts for the next generation. Ages 12 and under.",
    duration: 30,
    price: 35,
  },
];

export const formatPrice = (p: number | null) => (p === null ? "Ask in shop" : `$${p}`);

/* ───────────────────────── BARBERS ─────────────────────────  (DEMO profiles) */
export type Barber = {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  bio: string;
  portrait: string | null;
  instagram: string | null;
  /** individual booking link — falls back to BOOKING.url, then the #booking section */
  bookingUrl: string | null;
};

export const BARBERS: Barber[] = [
  {
    id: "marcus",
    name: "Marcus Vale",
    role: "Founder · Master Barber",
    specialties: ["Skin fades", "Scissor work", "Beard sculpting"],
    bio: "Built North & Blade around one idea: every client leaves sharper than they arrived. Known for patient consultations and invisible blends.",
    portrait: "/images/barbers/lead-barber.webp",
    instagram: null,
    bookingUrl: null,
  },
  {
    id: "dante",
    name: "Dante Ruiz",
    role: "Senior Barber",
    specialties: ["Tapers", "Textured crops", "Line-ups"],
    bio: "Detail-obsessed and quick with the trimmer. Dante's line-ups are the reason regulars book two weeks out.",
    portrait: null,
    instagram: null,
    bookingUrl: null,
  },
  {
    id: "eli",
    name: "Eli Brooks",
    role: "Barber · Shave Specialist",
    specialties: ["Hot towel shaves", "Classic cuts", "Kids cuts"],
    bio: "Old-school straight-razor craft with a calm chair-side manner. The one to see for the full hot-towel ritual.",
    portrait: null,
    instagram: null,
    bookingUrl: null,
  },
];

/* ───────────────────────── GALLERY ───────────────────────── */
export type GalleryItem = { src: string; alt: string; label: string; w: number; h: number; span?: "wide" | "tall" };

export const GALLERY: GalleryItem[] = [
  { src: "/images/gallery/entrance-doors.webp", alt: "Matte-black entrance doors framed by concrete walls and warm sconces", label: "The Entrance", w: 1280, h: 720, span: "wide" },
  { src: "/images/gallery/skin-fade-finish.webp", alt: "Close-up of a clean skin fade being finished with clippers", label: "Skin Fade", w: 720, h: 720 },
  { src: "/images/gallery/interior-stations.webp", alt: "Barbershop interior with leather chairs, industrial mirrors and amber lighting", label: "The Floor", w: 1280, h: 720 },
  { src: "/images/gallery/barber-at-work.webp", alt: "Barber in black working on a client's cut", label: "In the Chair", w: 900, h: 720 },
  { src: "/images/gallery/precision-detail.webp", alt: "Barber blending the side of a client's fade with metal clippers", label: "The Blend", w: 720, h: 720 },
  { src: "/images/gallery/clipper-close.webp", alt: "Profile view of a client mid-fade with a sculpted beard", label: "Transformation", w: 960, h: 720, span: "wide" },
];

export const NAV_LINKS = [
  { label: "The Club", href: "#club" },
  { label: "Services", href: "#services" },
  { label: "Barbers", href: "#barbers" },
  { label: "Gallery", href: "#gallery" },
];
