import { GLASS, INNER_TINES, SPECKLES, TINES, VIEW_H, VIEW_W, type SceneState } from "./sceneMath";

/**
 * The code-drawn version of the hero: a bird's-eye bowl, a chasen,
 * microfoam, then a stream that pours down into an iced glass.
 *
 * To swap in Blender renders or hand-drawn frames later, use
 * <ImageSequenceScene /> instead (see MatchaHero.tsx and README).
 */
export default function MatchaScene({ s, crop = false }: { s: SceneState; crop?: boolean }) {
  return (
    <svg
      viewBox={crop ? `320 0 640 ${VIEW_H}` : `0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMid meet"
      overflow="visible"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    >
      <g transform={s.camera}>
        {/* bowl */}
        <g transform={s.bowl}>
          <circle cx={14} cy={20} r={306} fill="#1F2A1A" opacity={0.12} />
          <circle r={300} fill="#2F2D2A" />
          <circle r={296} fill="none" stroke="#4A4640" strokeWidth={6} />
          {SPECKLES.map((sp, i) => (
            <circle key={i} cx={sp.x} cy={sp.y} r={sp.r} fill="#6B655C" />
          ))}
          <circle r={262} fill="#1E1D1B" />
          <circle r={250} fill={s.liquidColor} />

          {s.swirls.map((w, i) => (
            <path
              key={i}
              d={w.d}
              transform={w.t}
              fill="none"
              stroke="#7E9E3C"
              strokeWidth={5}
              strokeLinecap="round"
              opacity={s.swirlOpacity}
            />
          ))}
          {s.bubbles.map((b, i) => (
            <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="#E4EDC2" opacity={b.o} />
          ))}
          <circle r={250} fill="#CFE08F" opacity={s.microOpacity} />
          <circle cx={-60} cy={-70} r={120} fill="#E2EDB4" opacity={s.microSheen} />

          {/* chasen, seen from above */}
          <g transform={s.chasen} opacity={s.chasenOpacity}>
            <circle cx={10} cy={16} r={86} fill="#1F2A1A" opacity={0.18} />
            {TINES.map((t, i) => (
              <line key={i} {...t} stroke="#E6D6AE" strokeWidth={3.2} strokeLinecap="round" />
            ))}
            {INNER_TINES.map((t, i) => (
              <line key={i} {...t} stroke="#C9B585" strokeWidth={2.6} strokeLinecap="round" />
            ))}
            <circle r={30} fill="none" stroke="#7A5E32" strokeWidth={4} />
            <circle r={22} fill="#D8BF8C" />
            <circle cx={-5} cy={-6} r={9} fill="#E9D7AE" />
          </g>
        </g>

        {/* the pour */}
        {s.streamVisible && (
          <>
            <path
              d={s.streamPath}
              pathLength={1}
              strokeDasharray={s.streamDash}
              fill="none"
              stroke="#7F9F3A"
              strokeWidth={18}
              strokeLinecap="round"
            />
            <path
              d={s.streamPath}
              pathLength={1}
              strokeDasharray={s.streamDash}
              fill="none"
              stroke="#B5CC6E"
              strokeWidth={5}
              strokeLinecap="round"
              transform="translate(-4 0)"
            />
          </>
        )}

        {/* iced glass, side view */}
        <g>
          <ellipse cx={s.gx} cy={GLASS.bottom + 14} rx={118} ry={13} fill="#1F2A1A" opacity={0.13} />
          <polygon points={s.glassBody} fill="#FFFFFF" opacity={0.4} />
          <polygon points={s.milkPoly} fill="#F7F5EC" />
          <polygon points={s.matchaPoly} fill="#8DAA45" />
          <polygon points={s.blendPoly} fill="#BFD08A" opacity={0.8} />
          {s.ice.map((t, i) => (
            <rect
              key={i}
              x={-29}
              y={-29}
              width={58}
              height={58}
              rx={10}
              transform={t}
              fill="#FFFFFF"
              fillOpacity={0.45}
              stroke="#FFFFFF"
              strokeWidth={2}
            />
          ))}
          <line {...s.highlight} stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
          <path d={s.glassOutline} fill="none" stroke="#7F917A" strokeWidth={4} strokeLinejoin="round" />
          <ellipse cx={s.gx} cy={GLASS.top} rx={118} ry={11} fill="none" stroke="#7F917A" strokeWidth={4} />
        </g>
      </g>
    </svg>
  );
}
