// ============================================================
// ✏️  EDIT ME — your personal details live here.
// Anything still marked PLACEHOLDER needs your real information.
// ============================================================

export const site = {
  name: "Thuraya", // PLACEHOLDER: add your full name if you like
  role: "Frontend Developer",
  location: "Benghazi, Libya",
  availability: "Available for freelance projects",
  // Shown wherever the site says how you work with clients
  workMode: "Freelance only · Remote, worldwide",

  // Your live domain, without a trailing slash. Also set `site` in astro.config.mjs.
  url: "https://example.com", // PLACEHOLDER

  // Home page hero: two sides of what you do (split-identity hero)
  hero: {
    left: {
      title: "<developer>",
      text: "Frontend developer who builds fast, accessible websites with React, Next.js and Astro.",
    },
    right: {
      title: "marketer",
      text: "Digital marketer who helps businesses reach the right people and grow online.",
    },
    // PLACEHOLDER: optional photo in /public, e.g. "/portrait.jpg". While empty,
    // the hero shows the illustrated "T" instead.
    portrait: "",
    portraitAlt: "", // e.g. "Thuraya smiling at her desk"
  },

  intro:
    "I'm a freelance frontend developer from Benghazi, Libya. I turn ideas and designs into clean, responsive websites, build desktop apps in C#, and help businesses grow with digital marketing.",

  email: "thurayaalbarasi@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/your-username", icon: "github" }, // PLACEHOLDER
    { label: "LinkedIn", href: "https://linkedin.com/in/your-username", icon: "linkedin" }, // PLACEHOLDER
  ],
  resumeUrl: "#", // PLACEHOLDER: e.g. "/resume.pdf" in /public. Hidden while "#"

  metaDescription:
    "Thuraya is a freelance frontend developer from Benghazi, Libya, building fast, accessible websites with React, Next.js and Astro, plus C# desktop apps and digital marketing.",

  copyrightYear: 2026,
};

// Main navigation, in order. No numbers, lowercase labels (style choice).
export const navLinks = [
  { href: "/about", label: "about" },
  { href: "/work", label: "work" },
  { href: "/blog", label: "blog" },
  { href: "/contact", label: "contact" },
];

// Project categories (each work entry's `category` must be one of these ids)
export const workCategories = [
  { id: "frontend", label: "Frontend / Web" },
  { id: "desktop", label: "Desktop App" },
  { id: "marketing", label: "Digital Marketing" },
];
