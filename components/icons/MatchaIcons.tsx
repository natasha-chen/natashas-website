/**
 * Little hand-drawn-ish matcha icons. 64×64, stroke uses currentColor.
 */
type IconProps = { className?: string; title?: string };

function Svg({ className, title, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {children}
    </svg>
  );
}

/** Chasen (bamboo whisk), side view. Used for Projects: things I've whisked up. */
export function ChasenIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="27" y="4" width="10" height="22" rx="4" fill="#D8BF8C" />
      <path d="M27 24c-9 4-13 13-12 22 1 7 7 13 17 13s16-6 17-13c1-9-3-18-12-22" fill="#F1E6C8" />
      <path d="M32 26v32M26 27c-4 8-5 20-2 30M38 27c4 8 5 20 2 30M21 33c-2 8-1 16 3 22M43 33c2 8 1 16-3 22" />
      <path d="M27 26h10" stroke="#7A5E32" strokeWidth={3} />
    </Svg>
  );
}

/** Chawan (tea bowl) with a foam dome. Used for Experience: time steeped in things. */
export function ChawanIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M10 30h44c0 13-9 22-22 22S10 43 10 30Z" fill="#2F2D2A" stroke="#1F2A1A" />
      <ellipse cx="32" cy="30" rx="22" ry="5" fill="#CFE08F" />
      <path d="M24 52h16l-2 5H26Z" fill="#2F2D2A" stroke="#1F2A1A" />
      <circle cx="26" cy="29.5" r="1.3" fill="#F2F7DC" stroke="none" />
      <circle cx="35" cy="31" r="1" fill="#F2F7DC" stroke="none" />
      <circle cx="40" cy="29" r="1.4" fill="#F2F7DC" stroke="none" />
      <path d="M24 20c-2-3 2-5 0-8M32 18c-2-3 2-5 0-8M40 20c-2-3 2-5 0-8" stroke="#7C9A34" />
    </Svg>
  );
}

/** Iced matcha latte with a straw. Used for Contact: let's grab a drink. */
export function GlassIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M40 4 34 22" stroke="#4C6420" strokeWidth={4} />
      <path d="M17 18h30l-3 40H20Z" fill="#FFFFFF" fillOpacity={0.6} />
      <path d="M18.6 32h26.8l-1.2 16H19.8Z" fill="#8DAA45" stroke="none" />
      <path d="M19.8 48h24.4l-.8 10H20.6Z" fill="#F7F5EC" stroke="none" />
      <rect x="22" y="34" width="9" height="9" rx="2" transform="rotate(-12 26 38)" fill="#FFFFFF" fillOpacity={0.6} />
      <rect x="32" y="40" width="9" height="9" rx="2" transform="rotate(15 36 44)" fill="#FFFFFF" fillOpacity={0.6} />
      <path d="M17 18h30l-3 40H20Z" />
    </Svg>
  );
}

/** Tea leaf, for small accents. */
export function LeafIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 52C10 28 28 10 54 10c0 26-18 44-42 42Z" fill="#B5CC6E" />
      <path d="M12 52 40 24" />
    </Svg>
  );
}

/** Chashaku (bamboo scoop) with a little mound of powder. */
export function ChashakuIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 44 46 22" stroke="#D8BF8C" strokeWidth={6} />
      <path d="M44 18c6-3 12 0 13 4s-3 7-9 6" fill="#D8BF8C" />
      <path d="M38 50c2-6 8-9 14-6 3 2 4 5 2 7H38Z" fill="#7C9A34" />
    </Svg>
  );
}
