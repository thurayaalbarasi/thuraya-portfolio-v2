// Skills shown on the About page, grouped by area.
// `abbr` is the short monogram shown in the tile.

export const skillGroups = [
  {
    title: "Frontend",
    description: "The core of my freelance work",
    skills: [
      { name: "HTML", abbr: "<>", note: "Semantic, accessible markup" },
      { name: "CSS", abbr: "{}", note: "Layouts, Flexbox, Grid, animation" },
      { name: "Tailwind CSS", abbr: "Tw", note: "Utility-first design systems" },
      { name: "JavaScript", abbr: "JS", note: "Modern ES2020+, DOM, async" },
      { name: "React", abbr: "Re", note: "Hooks, state, component patterns" },
      { name: "Next.js", abbr: "N", note: "App Router, SSR/SSG, SEO" },
      { name: "Astro", abbr: "As", note: "Fast, content-focused static sites" },
    ],
  },
  {
    title: "Backend & Desktop",
    description: "Supporting the full product",
    skills: [
      { name: "Node.js", abbr: "No", note: "APIs, tooling, server logic" },
      { name: "C#", abbr: "C#", note: ".NET desktop applications" },
    ],
  },
];

// PLACEHOLDER: tools you also use
export const tools = ["Git & GitHub", "Figma", "VS Code", "REST APIs", "Vercel", "SEO", "Meta Ads", "Google Analytics"];

// A small, playful "fuelled by" list on the About page
export const fuelledBy = ["Arabic coffee", "Clean code", "Good typography", "Late-night playlists", "Sea views in Benghazi"];
