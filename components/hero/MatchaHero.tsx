"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MatchaScene from "./MatchaScene";
import ImageSequenceScene from "./ImageSequenceScene";
import { computeScene, type Stage } from "./sceneMath";
import PageLinks from "@/components/PageLinks";
import { site } from "@/lib/site";

/**
 * "code"   → the SVG scene drawn in MatchaScene.tsx (default)
 * "frames" → your own Blender / hand-drawn frames in /public/frames (see ImageSequenceScene.tsx)
 */
const SCENE_MODE: "code" | "frames" = "code";

/** The scene finishes at 90% of the pinned scroll; the rest is a short hold on the final frame. */
const SCENE_END = 0.9;

const STAGES: Stage[] = ["whisk", "foam", "pour", "about"];

export default function MatchaHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => setProgress(self.progress),
    });
    return () => st.kill();
  }, []);

  const p = Math.min(1, progress / SCENE_END);
  const s = useMemo(() => computeScene(p, compact), [p, compact]);
  const linksActive = s.linksIn > 0.5;

  return (
    <section ref={sectionRef} id="top" className="relative h-[560vh]" aria-label="Intro">
      <div className="sticky top-0 h-svh overflow-hidden bg-mist">
        {SCENE_MODE === "code" ? <MatchaScene s={s} crop={compact} /> : <ImageSequenceScene progress={p} />}

        {/* 01: hello */}
        <div
          className="absolute left-6 right-6 top-[14%] md:left-[6%] md:right-auto md:top-[18%] md:max-w-[min(440px,34%)]"
          style={{ opacity: s.heroOpacity, translate: `0 ${s.heroShift}px` }}
        >
          <p className="font-mono text-sm text-moss">{site.hero.kicker}</p>
          <h1 className="mt-3 mb-4 font-display text-[clamp(44px,6vw,92px)] font-bold leading-[0.95] tracking-[-0.03em]">
            {site.hero.heading}
          </h1>
          <p className="max-w-[360px] text-lg leading-relaxed text-ink-soft">{site.hero.subheading}</p>
        </div>

        {/* blurb on the microfoam */}
        <div className="absolute bottom-[8%] left-1/2 w-[min(360px,84%)] -translate-x-1/2 md:bottom-auto md:top-1/2 md:-translate-y-1/2">
          <div
            className="rounded-2xl bg-mist/90 p-4 text-center md:bg-transparent md:p-0"
            style={{ opacity: s.blurbOpacity, translate: `0 ${s.blurbShift}px` }}
            aria-hidden={s.blurbOpacity < 0.1}
          >
            <p className="font-mono text-[13px] tracking-wide text-[#3E5517]">microfoam reached</p>
            <p className="mt-2.5 font-display text-2xl font-semibold leading-snug text-[#22300F]">{site.blurb}</p>
          </div>
        </div>

        {/* 02: about + links to the other pages */}
        <div className="absolute bottom-[5%] left-6 right-6 md:bottom-auto md:left-[52%] md:right-auto md:top-1/2 md:w-[min(540px,40%)] md:-translate-y-1/2">
        <div
          className="rounded-2xl bg-mist/90 p-4 backdrop-blur-sm md:bg-transparent md:p-0 md:backdrop-blur-none"
          style={{ opacity: s.aside, translate: `${(1 - s.aside) * 40}px 0`, pointerEvents: linksActive ? "auto" : "none" }}
          aria-hidden={s.aside < 0.1}
        >
          <p className="font-mono text-sm text-moss">{site.about.kicker}</p>
          <h2 className="mt-3 mb-4 font-display text-[clamp(28px,4vw,56px)] font-semibold leading-[1.02] tracking-[-0.02em]">
            {site.about.heading}
          </h2>
          <p className="mb-5 hidden text-[17px] leading-relaxed text-ink-soft sm:block">{site.about.body}</p>
          <div className="mb-6 hidden flex-wrap gap-2 font-mono text-[13px] sm:flex">
            {site.about.skills.map((k, i) => (
              <span key={i} className="rounded-full bg-[#D6E2B4] px-3 py-1.5">
                {k}
              </span>
            ))}
          </div>
          <div style={{ opacity: s.linksIn, translate: `0 ${(1 - s.linksIn) * 16}px` }}>
            <PageLinks tabbable={linksActive} />
          </div>
        </div>
        </div>

        {/* stage rail */}
        <div className="absolute right-[clamp(16px,3vw,40px)] top-1/2 hidden -translate-y-1/2 items-stretch gap-3.5 md:flex" aria-hidden="true">
          <div className="flex flex-col justify-between gap-5 text-right font-mono text-xs">
            {STAGES.map((st) => (
              <span key={st} className={st === s.stage ? "text-ink" : "text-[#6E7A60]"}>
                {st}
              </span>
            ))}
          </div>
          <div className="relative w-[3px] rounded bg-[#C9D3B2]">
            <div className="absolute left-0 top-0 w-[3px] rounded bg-moss" style={{ height: `${p * 100}%` }} />
          </div>
        </div>

        <p
          className="absolute bottom-7 left-1/2 -translate-x-1/2 font-mono text-[13px] text-moss"
          style={{ opacity: s.hintOpacity }}
          aria-hidden="true"
        >
          scroll ↓
        </p>
      </div>
    </section>
  );
}
