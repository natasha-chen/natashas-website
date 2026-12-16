"use client";

import { useId } from "react";

/**
 * A sheet of watercolour paper used as an image "container".
 * - Deckled, slightly rough edges (SVG turbulence + displacement)
 * - Cold-press grain over the whole sheet
 * - The image sits on the paper with a soft, bleeding edge and is
 *   multiplied in, so it reads as painted onto the paper.
 * With no `src`, a painted matcha wash stands in as a placeholder.
 *
 * Note: to use a real scanned paper texture instead, put it at
 * /public/paper.jpg and set `texture="/paper.jpg"`.
 */
export default function WatercolorPaper({
  src,
  alt,
  caption,
  tilt = 0,
  aspect = "4 / 5",
  texture,
  className = "",
  placeholderLabel = "watercolour goes here",
}: {
  src?: string;
  alt: string;
  caption?: string;
  tilt?: number;
  aspect?: string;
  texture?: string;
  className?: string;
  placeholderLabel?: string;
}) {
  const id = useId().replace(/:/g, "");
  const edge = `edge-${id}`;
  const grain = `grain-${id}`;
  const bleed = `bleed-${id}`;
  const wash = `wash-${id}`;

  return (
    <figure className={`group relative m-0 ${className}`} style={{ rotate: `${tilt}deg` }}>
      <div
        className="relative w-full transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[0.5deg]"
        style={{ aspectRatio: aspect, filter: "drop-shadow(0 10px 18px rgba(31,42,26,0.14))" }}
      >
        <svg className="absolute inset-0 h-full w-full" aria-hidden={src ? undefined : true} role={src ? "img" : undefined} aria-label={src ? alt : undefined}>
          <defs>
            <filter id={edge} x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="4" seed="3" />
              <feDisplacementMap in="SourceGraphic" scale="9" />
            </filter>
            <filter id={grain}>
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="8" result="n" />
              <feDiffuseLighting in="n" lightingColor="#fffdf6" surfaceScale="1.6" result="lit">
                <feDistantLight azimuth="45" elevation="58" />
              </feDiffuseLighting>
              <feComposite in="lit" in2="SourceGraphic" operator="in" />
            </filter>
            <filter id={bleed} x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="11" />
              <feDisplacementMap in="SourceGraphic" scale="22" />
              <feGaussianBlur stdDeviation="0.6" />
            </filter>
            <filter id={wash} x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="4" seed="5" />
              <feDisplacementMap in="SourceGraphic" scale="40" />
              <feGaussianBlur stdDeviation="2" />
            </filter>
          </defs>

          {/* paper */}
          <g filter={`url(#${edge})`}>
            <rect x="2%" y="2%" width="96%" height="96%" fill="#F7F3E8" />
            {texture ? (
              <image href={texture} x="2%" y="2%" width="96%" height="96%" preserveAspectRatio="xMidYMid slice" style={{ mixBlendMode: "multiply" }} />
            ) : (
              <rect x="2%" y="2%" width="96%" height="96%" fill="#F7F3E8" filter={`url(#${grain})`} opacity="0.9" />
            )}
          </g>

          {/* painting */}
          {src ? (
            <g filter={`url(#${bleed})`} style={{ mixBlendMode: "multiply" }}>
              <image href={src} x="9%" y="8%" width="82%" height={caption ? "74%" : "84%"} preserveAspectRatio="xMidYMid slice" />
            </g>
          ) : (
            <g filter={`url(#${wash})`} style={{ mixBlendMode: "multiply" }}>
              <ellipse cx="48%" cy="40%" rx="30%" ry="22%" fill="#B5CC6E" opacity="0.55" />
              <ellipse cx="58%" cy="50%" rx="22%" ry="18%" fill="#7C9A34" opacity="0.35" />
              <ellipse cx="38%" cy="56%" rx="18%" ry="12%" fill="#D8BF8C" opacity="0.4" />
            </g>
          )}
        </svg>

        {!src && (
          <span className="absolute inset-x-0 top-[44%] text-center font-mono text-xs text-moss">{placeholderLabel}</span>
        )}
        {caption && (
          <figcaption className="absolute inset-x-[10%] bottom-[7%] text-center font-display text-lg text-ink-soft" style={{ fontStyle: "italic" }}>
            {caption}
          </figcaption>
        )}
      </div>
    </figure>
  );
}
