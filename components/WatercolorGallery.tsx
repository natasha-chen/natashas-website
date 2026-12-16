"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WatercolorPaper from "@/components/WatercolorPaper";
import { LeafIcon } from "@/components/icons/MatchaIcons";
import { site } from "@/lib/site";

/** End of the first scroll: watercolour pieces on paper sheets, laid out like a sketchbook spread. */
export default function WatercolorGallery() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-sheet]", {
        y: 60,
        opacity: 0,
        rotate: (i) => (i % 2 ? 4 : -4),
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const { kicker, heading, items } = site.gallery;

  return (
    <section ref={ref} id="sketchbook" className="relative bg-mist-deep px-6 py-28 md:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-sm text-moss">{kicker}</p>
            <h2 className="mt-3 font-display text-[clamp(32px,4.5vw,56px)] font-semibold leading-[1.05] tracking-[-0.02em]">
              {heading}
            </h2>
          </div>
          <LeafIcon className="hidden h-14 w-14 text-moss md:block" />
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {items.map((it, i) => (
            <div key={i} data-sheet className={i % 2 ? "lg:mt-16" : ""}>
              <WatercolorPaper src={it.src || undefined} alt={it.alt} caption={it.caption} tilt={it.tilt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
