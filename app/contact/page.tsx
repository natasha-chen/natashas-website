import type { Metadata } from "next";
import { PageShell } from "@/components/SiteChrome";
import { GlassIcon } from "@/components/icons/MatchaIcons";
import CopyEmail from "@/components/CopyEmail";
import WatercolorPaper from "@/components/WatercolorPaper";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `Contact · ${site.name}` };

export default function ContactPage() {
  const { blurb, email, links } = site.contact;
  return (
    <PageShell kicker="contact / grab a matcha with me" title="Say hi" intro={blurb} icon={<GlassIcon className="h-full w-full" />}>
      <div className="grid grid-cols-1 items-start gap-14 md:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-sm text-moss">email</p>
            <a href={`mailto:${email}`} className="break-all font-display text-[clamp(26px,4vw,44px)] font-semibold text-ink underline decoration-matcha decoration-4 underline-offset-8">
              {email}
            </a>
            <CopyEmail email={email} />
          </div>
          <div className="flex flex-col gap-3">
            <p className="font-mono text-sm text-moss">elsewhere</p>
            <ul className="flex flex-wrap gap-3">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="inline-block rounded-full px-5 py-3 font-mono text-sm text-ink ring-1 ring-ink/20 hover:bg-paper">
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <WatercolorPaper alt="" tilt={2} aspect="4 / 5" placeholderLabel="a little painting here" className="mx-auto w-full max-w-sm" />
      </div>
    </PageShell>
  );
}
