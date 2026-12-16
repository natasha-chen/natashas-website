import type { Metadata } from "next";
import { PageShell } from "@/components/SiteChrome";
import { ChasenIcon } from "@/components/icons/MatchaIcons";
import WatercolorPaper from "@/components/WatercolorPaper";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `Projects · ${site.name}` };

export default function ProjectsPage() {
  return (
    <PageShell
      kicker="projects / things I've whisked up"
      title="Projects"
      intro="[A line about the kind of things you like to build.]"
      icon={<ChasenIcon className="h-full w-full" />}
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {site.projects.map((proj, i) => (
          <article key={i} className="flex flex-col gap-5 rounded-3xl bg-paper/70 p-5 ring-1 ring-ink/10">
            <WatercolorPaper
              src={proj.image || undefined}
              alt={`${proj.name} screenshot`}
              aspect="16 / 11"
              tilt={i % 2 ? 1 : -1}
              placeholderLabel="screenshot goes here"
            />
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold">{proj.name}</h2>
              <span className="font-mono text-xs text-moss">{proj.year}</span>
            </div>
            <p className="text-[15px] leading-relaxed text-ink-soft">{proj.summary}</p>
            <ul className="flex flex-wrap gap-2 font-mono text-xs" aria-label="Tech stack">
              {proj.stack.map((t, j) => (
                <li key={j} className="rounded-full bg-[#E1E8CC] px-2.5 py-1">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex gap-5 font-mono text-sm">
              {Object.entries(proj.links).map(([label, href]) => (
                <a key={label} href={href} className="text-moss underline-offset-4 hover:text-ink hover:underline">
                  {label} ↗
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
