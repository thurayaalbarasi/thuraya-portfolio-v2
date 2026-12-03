// Projects shown in the work section. One folder per category.
// `slug` becomes /work/<slug>. Folder colours come from the site palette.
// The folders are drawn with WebGL, which parses real colour values, so these stay hex.
// They are the only raw colours allowed outside global.css: keep them in step with the theme.

export const workCategories = [
  // biome-ignore lint/plugin: WebGL folder needs a real hex colour (primary red)
  { id: 'frontend', label: 'Frontend / Web', color: '#9b2c2c' },
  // biome-ignore lint/plugin: WebGL folder needs a real hex colour (dark red, forest-800)
  { id: 'desktop', label: 'Desktop App', color: '#7f1d1d' },
  // biome-ignore lint/plugin: WebGL folder needs a real hex colour (amber accent, plum-700)
  { id: 'marketing', label: 'Digital Marketing', color: '#b45309' }
];

// biome-ignore lint/plugin: WebGL folder needs a real hex colour (paper)
export const folderPaperColor = '#ffffff';

export const projects = [
  {
    slug: 'ecommerce-storefront',
    title: 'E-commerce Storefront',
    category: 'frontend',
    year: 2026,
    summary: 'A responsive online store with product filtering, a persistent cart and a fast checkout flow. Scores 95+ on Lighthouse.',
    tags: ['Next.js', 'React', 'Tailwind CSS']
  },
  {
    slug: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    category: 'frontend',
    year: 2025,
    summary: 'An admin dashboard with interactive charts, role-based views and components built from a Figma design system.',
    tags: ['React', 'JavaScript', 'REST API']
  },
  {
    slug: 'agency-landing-page',
    title: 'Agency Landing Page',
    category: 'frontend',
    year: 2025,
    summary: 'A conversion-focused marketing site with subtle animations, SEO metadata and a contact form wired to an API route.',
    tags: ['Next.js', 'Tailwind CSS', 'Node.js']
  },
  {
    slug: 'inventory-manager',
    title: 'Inventory Manager',
    category: 'desktop',
    year: 2024,
    summary: 'A Windows app that tracks stock, suppliers and sales, with printable reports and low-stock alerts.',
    tags: ['C#', '.NET', 'SQL']
  },
  {
    slug: 'clinic-booking-tool',
    title: 'Clinic Booking Tool',
    category: 'desktop',
    year: 2024,
    summary: 'A desktop scheduler for a local clinic that cut double-bookings and sped up front-desk check-ins.',
    tags: ['C#', 'WinForms', 'SQLite']
  },
  {
    slug: 'social-growth-campaign',
    title: 'Social Growth Campaign',
    category: 'marketing',
    year: 2025,
    summary: 'A three-month Instagram and Meta Ads campaign for a local brand: content calendar, ad creative and weekly reporting.',
    tags: ['Meta Ads', 'Content Strategy', 'Analytics'],
    result: '+180% engagement · 3× leads'
  }
];
