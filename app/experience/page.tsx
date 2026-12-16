import type { Metadata } from "next";
import { PageShell } from "@/components/SiteChrome";
import { ChawanIcon, LeafIcon } from "@/components/icons/MatchaIcons";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `Experience · ${site.name}` };

export default function ExperiencePage() {
  return (
    <PageShell
      kicker="experience / time spent steeping"
      title="Experience"
      intro="[A line about where you've worked, studied or volunteered.]"
      icon={<ChawanIcon className="h-full w-full" />}
    >
      <ol className="relative ml-4 border-l-2 border-dashed border-matcha/50">
        {site.experience.map((job, i) => (
          <li key={i} className="relative mb-14 pl-10 last:mb-0">
            <LeafIcon className="absolute -left-[17px] top-1 h-8 w-8 rounded-full bg-mist p-1 text-moss" />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="font-display text-2xl font-semibold">
                {job.role} <span className="text-moss">· {job.org}</span>
              </h2>
              <p className="font-mono text-xs text-moss">
                {job.dates} · {job.location}
              </p>
            </div>
            <ul className="mt-4 flex max-w-2xl list-disc flex-col gap-2 pl-5 text-[15px] leading-relaxed text-ink-soft marker:text-matcha">
              {job.points.map((pt, j) => (
                <li key={j}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
