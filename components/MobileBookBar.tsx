"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/lib/site-config";

/** Thumb-reach booking bar on phones, shown once the cinematic walk-in is finished. */
export default function MobileBookBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("experience");
    const booking = document.getElementById("booking");
    const onScroll = () => {
      const pastHero = hero ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.5 : window.scrollY > 400;
      const b = booking?.getBoundingClientRect();
      const atBooking = b ? b.top < window.innerHeight && b.bottom > 0 : false;
      setShow(pastHero && !atBooking);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-bone/10 bg-ink/95 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-3 backdrop-blur transition-transform duration-500 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="flex gap-2">
        <a href="#booking" tabIndex={show ? 0 : -1} className="btn-brass flex-1 !py-3.5">
          Book Now <ArrowUpRight className="h-4 w-4" />
        </a>
        {BUSINESS.phone && (
          <a href={`tel:${BUSINESS.phone}`} tabIndex={show ? 0 : -1} className="btn-ghost !px-5 !py-3.5">
            Call
          </a>
        )}
      </div>
    </div>
  );
}
