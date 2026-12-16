/**
 * Pure maths for the code-drawn matcha scene.
 * `computeScene(p)` turns scroll progress (0 → 1) into SVG attributes.
 *
 * Timeline (p):
 *   0.00–0.42  whisk: bowl glides to centre, chasen whisks, bubbles build
 *   0.26–0.42  microfoam smooths the surface
 *   0.42–0.56  chasen lifts away, blurb sits on the foam
 *   0.56–0.88  matcha spills over the rim and streams down; the camera follows it into the glass
 *   0.89–1.00  glass slides left, about text + page links come in
 *
 * World units: the SVG viewBox is 1280×800; the world is taller (glass sits at y≈1950–2350)
 * and a camera translate pans down it.
 */

export const VIEW_W = 1280;
export const VIEW_H = 800;

const cl = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const f1 = (n: number) => Math.round(n * 10) / 10;
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const A = hex(a);
  const B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(",")})`;
};

// ---------- static geometry, computed once ----------
let seed = 7;
const rnd = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const BUBBLE_SEEDS = Array.from({ length: 110 }, () => {
  const rr = 232 * Math.sqrt(rnd());
  const a = rnd() * Math.PI * 2;
  return { x: f1(Math.cos(a) * rr), y: f1(Math.sin(a) * rr), size: 2 + rnd() * 6, threshold: 0.06 + rnd() * 0.3 };
});

export const SPECKLES = Array.from({ length: 16 }, () => {
  const a = rnd() * Math.PI * 2;
  const rr = 270 + rnd() * 24;
  return { x: f1(Math.cos(a) * rr), y: f1(Math.sin(a) * rr), r: f1(1.5 + rnd() * 2) };
});

const ring = (n: number, r1: number, r2: number, offset = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + offset;
    const c = Math.cos(a);
    const s = Math.sin(a);
    return { x1: f1(c * r1), y1: f1(s * r1), x2: f1(c * r2), y2: f1(s * r2) };
  });

export const TINES = ring(44, 26, 84);
export const INNER_TINES = ring(18, 14, 48, 0.1);
export const SWIRL_RADII = [90, 150, 205];

export const GLASS = { top: 1950, bottom: 2350, halfTop: 118, halfBottom: 94, milkTop: 2210 };
const CAMERA_TRAVEL = 1620; // brings the glass top to y=330 on screen

export type Stage = "whisk" | "foam" | "pour" | "about";

/** `compact` = phone layout: narrower view, bowl a little lower, glass stays centred and higher. */
export function computeScene(progress: number, compact = false) {
  const p = cl(progress);

  const whisk = (0.35 + 0.65 * cl(p / 0.1)) * (1 - cl((p - 0.38) / 0.05));
  const foam = cl((p - 0.06) / 0.3);
  const micro = ease(cl((p - 0.26) / 0.15));
  const lift = ease(cl((p - 0.42) / 0.09));
  const head = cl((p - 0.56) / 0.2);
  const cam = ease(cl((p - 0.565) / 0.2));
  const fill = ease(cl((p - 0.75) / 0.1));
  const tail = ease(cl((p - 0.84) / 0.05));
  const aside = ease(cl((p - 0.89) / 0.09));
  const center = ease(cl((p - 0.07) / 0.2));

  // bowl
  const bx = compact ? 640 : lerp(820, 640, center);
  const by = compact ? 470 : 400;

  // chasen (top-down), whisking in a W / zigzag
  const tt = p * 95;
  const amp = 120 * whisk;
  const cx = amp * Math.sin(tt);
  const cy = amp * 0.35 * Math.sin(2 * tt);
  const rot = 20 * Math.sin(tt * 0.7) + p * 240;

  const bubbles = BUBBLE_SEEDS.map((b) => ({
    x: b.x,
    y: b.y,
    r: f1(b.size * (1 - 0.5 * micro)),
    o: Math.round(cl((p - b.threshold) / 0.05) * (1 - 0.7 * micro) * 90) / 100,
  }));

  // glass (side view)
  const gx = compact ? 640 : lerp(640, 330, aside);
  const { top: gTop, bottom: gBot, halfTop: hwT, halfBottom: hwB, milkTop } = GLASS;
  const hw = (y: number) => lerp(hwT, hwB, (y - gTop) / (gBot - gTop));
  const poly = (y1: number, y2: number) =>
    [
      [gx - hw(y2), y2],
      [gx + hw(y2), y2],
      [gx + hw(y1), y1],
      [gx - hw(y1), y1],
    ]
      .map((q) => `${f1(q[0])},${f1(q[1])}`)
      .join(" ");
  const matchaTop = milkTop - 175 * fill;

  // stream: drawn with a normalised dash so it grows from the rim and later retracts
  const streamPath = `M 640 ${by + 240} C 700 800 560 960 640 1110 S 720 1420 640 1560 S 590 1810 640 ${f1(Math.max(1960, matchaTop))}`;
  const streamDash = `0 ${tail.toFixed(4)} ${Math.max(0, head - tail).toFixed(4)} 3`;

  const ice = [
    [-46, 2075, 14],
    [26, 2040, -18],
    [58, 2112, 28],
  ].map(([dx, y, r]) => `translate(${f1(gx + dx)} ${f1(Math.max(y, matchaTop + 30))}) rotate(${r})`);

  const stage: Stage = p < 0.42 ? "whisk" : p < 0.56 ? "foam" : p < 0.88 ? "pour" : "about";

  return {
    stage,
    camera: `translate(0 ${f1(-(CAMERA_TRAVEL + (compact ? 330 * aside : 0)) * cam)})`,
    bowl: `translate(${f1(bx)} ${by})`,
    liquidColor: mix("#41591A", "#93AE4A", foam),
    swirls: SWIRL_RADII.map((r, i) => ({
      d: `M ${-r} 0 A ${r} ${r} 0 0 1 0 ${-r}`,
      t: `rotate(${f1(p * 1100 + i * 120)})`,
    })),
    swirlOpacity: Math.round(whisk * (1 - micro) * 45) / 100,
    bubbles,
    microOpacity: Math.round(micro * 92) / 100,
    microSheen: Math.round(micro * 40) / 100,
    chasen: `translate(${f1(cx)} ${f1(cy - 280 * lift)}) scale(${(1 + 0.5 * lift).toFixed(3)}) rotate(${f1(rot)})`,
    chasenOpacity: Math.round((1 - lift) * 100) / 100,
    streamPath,
    streamDash,
    streamVisible: head > 0 && tail < 1,
    gx: f1(gx),
    glassBody: poly(gTop, gBot - 2),
    milkPoly: poly(milkTop, gBot - 4),
    matchaPoly: poly(matchaTop, milkTop),
    blendPoly: poly(milkTop - 10 * fill, milkTop + 12 * fill),
    ice,
    highlight: { x1: f1(gx - hwT + 20), y1: gTop + 34, x2: f1(gx - hwB + 18), y2: gBot - 34 },
    glassOutline: `M ${f1(gx - hwT)} ${gTop} L ${f1(gx - hwB)} ${gBot} Q ${f1(gx)} ${gBot + 10} ${f1(gx + hwB)} ${gBot} L ${f1(gx + hwT)} ${gTop}`,

    // overlay text timings
    heroOpacity: 1 - cl((p - 0.05) / 0.08),
    heroShift: -cl((p - 0.05) / 0.08) * 30,
    blurbOpacity: cl((p - 0.42) / 0.05) * (1 - cl((p - 0.54) / 0.04)),
    blurbShift: (1 - cl((p - 0.42) / 0.05)) * 20 - cl((p - 0.54) / 0.04) * 60,
    aside,
    linksIn: ease(cl((p - 0.93) / 0.06)),
    hintOpacity: 1 - cl(p / 0.04),
  };
}

export type SceneState = ReturnType<typeof computeScene>;
