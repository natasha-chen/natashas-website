/**
 * All of the site's words, links and images live here.
 * Edit this file to make the site yours; no component changes needed.
 * Anything in [square brackets] is a placeholder.
 */

export const site = {
  name: "Natasha",
  title: "Natasha · projects & things I make",
  description: "Personal site: software projects, experience and a little matcha.",

  hero: {
    kicker: "01 / hello",
    heading: "Hi, I'm Natasha.",
    subheading: "I build software with a little ceremony. Scroll to whisk.",
  },

  /** Shown on top of the microfoam. Keep it to about two sentences. */
  blurb:
    "[Your blurb: two sentences on who you are, what you study or do, and what you love building.]",

  about: {
    kicker: "02 / about",
    heading: "Steeped in code, whisked with design.",
    body: "[A short paragraph: what you're working on now, what you're curious about, and what kind of roles or collaborations you're looking for.]",
    skills: ["[skill]", "[skill]", "[skill]", "[skill]"],
  },

  /**
   * Watercolour gallery at the end of the first scroll.
   * Drop images in /public/gallery and set `src` (e.g. "/gallery/kyoto.jpg").
   * Leave `src` empty to show a painted placeholder.
   */
  gallery: {
    kicker: "03 / sketchbook",
    heading: "A few pages from the sketchbook",
    items: [
      { src: "", alt: "[Image description]", caption: "[caption]", tilt: -2.5 },
      { src: "", alt: "[Image description]", caption: "[caption]", tilt: 1.5 },
      { src: "", alt: "[Image description]", caption: "[caption]", tilt: -1 },
      { src: "", alt: "[Image description]", caption: "[caption]", tilt: 2.5 },
    ],
  },

  projects: [
    {
      name: "[Project name]",
      year: "[2026]",
      summary: "[One or two lines on what it does, the problem it solves, and your part in it.]",
      stack: ["[stack]", "[stack]", "[stack]"],
      image: "", // e.g. "/gallery/project-1.png"
      links: { code: "#", live: "#" },
    },
    {
      name: "[Project name]",
      year: "[2025]",
      summary: "[One or two lines on what it does, the problem it solves, and your part in it.]",
      stack: ["[stack]", "[stack]"],
      image: "",
      links: { code: "#", live: "#" },
    },
    {
      name: "[Project name]",
      year: "[2025]",
      summary: "[One or two lines on what it does, the problem it solves, and your part in it.]",
      stack: ["[stack]", "[stack]"],
      image: "",
      links: { code: "#" },
    },
  ],

  experience: [
    {
      role: "[Role]",
      org: "[Company or lab]",
      dates: "[May 2026 – Aug 2026]",
      location: "[City]",
      points: ["[What you built or changed, with a number if you have one.]", "[Another highlight.]"],
    },
    {
      role: "[Role]",
      org: "[Company, club or team]",
      dates: "[Sep 2025 – Apr 2026]",
      location: "[City]",
      points: ["[What you built or changed.]", "[Another highlight.]"],
    },
    {
      role: "[Degree / program]",
      org: "[School]",
      dates: "[2023 – 2027]",
      location: "[City]",
      points: ["[Relevant courses, awards or clubs.]"],
    },
  ],

  contact: {
    blurb: "[One line inviting people to reach out: what you're open to right now.]",
    email: "[you@example.com]",
    links: [
      { label: "GitHub", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "Résumé (PDF)", href: "#" },
    ],
  },
} as const;

export type Site = typeof site;
