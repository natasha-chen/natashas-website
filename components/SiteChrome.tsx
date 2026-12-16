import Link from "next/link";
import PageLinks from "@/components/PageLinks";
import { site } from "@/lib/site";

export function SiteNav({ solid = false }: { solid?: boolean }) {
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between px-[clamp(20px,5vw,64px)] ${
        solid ? "bg-mist/85 backdrop-blur" : ""
      }`}
    >
      <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-ink no-underline">
        <span className="inline-block h-3.5 w-3.5 rounded-full bg-matcha" aria-hidden="true" />
        {site.name.toLowerCase()}
      </Link>
      <nav aria-label="Main" className="flex gap-4 font-mono text-[13px] sm:gap-7 sm:text-sm">
        <Link href="/projects" className="text-moss no-underline hover:text-ink">projects</Link>
        <Link href="/experience" className="text-moss no-underline hover:text-ink">experience</Link>
        <Link href="/contact" className="text-moss no-underline hover:text-ink">contact</Link>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-mist">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pt-20 pb-10 md:px-16">
        <p className="font-mono text-sm text-matcha-light">one more sip?</p>
        <PageLinks />
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-white/15 pt-5 font-mono text-xs text-[#A9B597]">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>whisked with Next.js · GSAP · Lenis · deployed on Vercel</span>
        </div>
      </div>
    </footer>
  );
}

/** Wrapper for the inner pages: nav, a matcha icon header, content, footer. */
export function PageShell({
  kicker,
  title,
  intro,
  icon,
  children,
}: {
  kicker: string;
  title: string;
  intro?: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteNav solid />
      <main className="mx-auto max-w-6xl px-6 pt-32 pb-28 md:px-16">
        <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-sm text-moss">{kicker}</p>
            <h1 className="mt-3 font-display text-[clamp(44px,7vw,96px)] font-bold leading-[0.95] tracking-[-0.03em]">{title}</h1>
            {intro && <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
          </div>
          <div className="h-24 w-24 shrink-0 text-ink sm:h-32 sm:w-32">{icon}</div>
        </div>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
