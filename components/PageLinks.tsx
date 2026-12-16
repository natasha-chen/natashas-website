import Link from "next/link";
import { ChasenIcon, ChawanIcon, GlassIcon } from "@/components/icons/MatchaIcons";

export const PAGES = [
  { href: "/projects", label: "projects", note: "things I've whisked up", Icon: ChasenIcon },
  { href: "/experience", label: "experience", note: "time spent steeping", Icon: ChawanIcon },
  { href: "/contact", label: "contact", note: "grab a matcha with me", Icon: GlassIcon },
] as const;

/** The three matcha-icon links to the other pages. */
export default function PageLinks({
  size = "lg",
  className = "",
  tabbable = true,
}: {
  size?: "lg" | "sm";
  className?: string;
  tabbable?: boolean;
}) {
  const big = size === "lg";
  return (
    <nav aria-label="Pages" className={`flex flex-wrap gap-3 ${className}`}>
      {PAGES.map(({ href, label, note, Icon }) => (
        <Link
          key={href}
          href={href}
          tabIndex={tabbable ? undefined : -1}
          className={`group flex items-center gap-3 rounded-2xl bg-paper/80 text-ink no-underline ring-1 ring-ink/10 transition hover:-translate-y-0.5 hover:bg-paper hover:ring-moss/40 ${
            big ? "px-4 py-3" : "px-3 py-2"
          }`}
        >
          <Icon className={`${big ? "h-11 w-11" : "h-8 w-8"} shrink-0 transition-transform duration-300 group-hover:-rotate-6`} />
          <span className="flex flex-col leading-tight">
            <span className={`font-display font-semibold ${big ? "text-lg" : "text-base"}`}>{label}</span>
            {big && <span className="hidden font-mono text-[11px] text-moss sm:block">{note}</span>}
          </span>
        </Link>
      ))}
    </nav>
  );
}
