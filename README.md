# matcha site

Natasha's personal site. A scroll-driven matcha intro (whisk → microfoam → pour → glass),
a watercolour sketchbook section, and Projects / Experience / Contact pages.

Built with **Next.js (App Router) · TypeScript · Tailwind CSS v4 · GSAP ScrollTrigger · Lenis**.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (what Vercel runs)
```

## Make it yours

Almost everything you'll edit is in **`lib/site.ts`**: your name, hero text, the blurb on the foam,
the about text, gallery images, projects, experience and contact links. Anything in `[brackets]` is a placeholder.

| What | Where |
| --- | --- |
| Words, links, project and job lists | `lib/site.ts` |
| Watercolour images | put files in `public/gallery/`, set `src` in `site.gallery.items` |
| Project screenshots | put files in `public/gallery/`, set `image` on each project |
| Colours and fonts | `app/globals.css` (`@theme`) and `app/layout.tsx` |
| Matcha icons | `components/icons/MatchaIcons.tsx` |

## How the intro works

```
components/hero/
  MatchaHero.tsx          pinned section (560vh tall, sticky viewport); ScrollTrigger → progress 0..1; text overlays
  sceneMath.ts            computeScene(progress): the whole timeline as pure maths
  MatchaScene.tsx         the code-drawn SVG (bowl, chasen, foam, stream, glass)
  ImageSequenceScene.tsx  canvas player for real frames (Blender / hand-drawn)
```

Timeline (`sceneMath.ts`): 0–42% whisk, 26–42% microfoam, 42–56% blurb, 56–88% the stream pours
down the page and the camera follows it into the glass, 89–100% glass slides left and the
about text + page links appear. Change the numbers there to retime it, or change the
section height (`h-[560vh]`) in `MatchaHero.tsx` to make the whole thing longer or shorter.

### Swapping in Blender or hand-drawn art

1. Render or scan the animation as frames: `public/frames/matcha_000.webp` … `matcha_179.webp`
   (1920×1200, WebP ~80 quality keeps them small).
2. In `MatchaHero.tsx` set `const SCENE_MODE = "frames"`.
3. Match your frames to the same timeline so the text overlays still line up (or adjust the overlay timings in `sceneMath.ts`).

### Watercolour paper

`components/WatercolorPaper.tsx` draws a deckle-edged sheet with paper grain using SVG filters,
and multiplies the image onto it so it reads as painted. To use a real scanned paper texture
instead, add `public/paper.jpg` and pass `texture="/paper.jpg"`.

## Deploy (GitHub → Vercel)

1. Push this folder to a GitHub repo.
2. Go to <https://vercel.com/new>, import the repo, and accept the defaults (Vercel detects Next.js).
3. Every push to `main` redeploys; every branch gets a preview URL. Add a custom domain under Project → Settings → Domains.
