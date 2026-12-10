import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${BUSINESS.name} handles information shared through this website.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="main" className="concrete min-h-svh px-6 py-24 md:px-12">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-[11px] uppercase tracking-[0.35em] text-brass hover:text-bone">
          ← {BUSINESS.shortName}
        </Link>
        <h1 className="mt-10 font-display text-6xl uppercase leading-none text-bone md:text-7xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-smoke">Last updated {new Date().getFullYear()}. Template — have the business review before launch.</p>

        <div className="mt-12 space-y-8 leading-relaxed text-bone/80">
          <section>
            <h2 className="font-display text-2xl uppercase tracking-wide text-bone">What we collect</h2>
            <p className="mt-3">
              When you request an appointment we receive the details you choose to send — such as your name, phone number, preferred service,
              barber and time. This site does not use advertising trackers.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl uppercase tracking-wide text-bone">How we use it</h2>
            <p className="mt-3">Only to schedule and confirm your appointment and to answer your questions. We never sell your information.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl uppercase tracking-wide text-bone">Third-party services</h2>
            <p className="mt-3">
              Online booking, maps and social links are provided by third parties (for example, our booking platform and Google Maps), which
              have their own privacy policies.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl uppercase tracking-wide text-bone">Contact</h2>
            <p className="mt-3">
              Questions about your information? Email{" "}
              {BUSINESS.email ? (
                <a href={`mailto:${BUSINESS.email}`} className="text-brass underline-offset-4 hover:underline">
                  {BUSINESS.email}
                </a>
              ) : (
                "the shop"
              )}
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
