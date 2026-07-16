require('dotenv').config();

const { connectDB } = require('./config/db');
const Product = require('./models/Product');
const mongoose = require('mongoose');

const products = [
  {
    name: 'Nimbus',
    slug: 'nimbus',
    tagline: 'A modern SaaS marketing template built for fast-moving product teams',
    description:
      'Nimbus ships every section a SaaS launch needs — hero, feature grid, pricing, and testimonials — fully responsive and ready to customize.',
    priceCents: 7900,
    category: 'SaaS Marketing',
    techStack: ['Next.js', 'Tailwind CSS', 'Figma'],
    features: ['12 responsive sections', 'Figma source included', 'Dark mode ready', 'Lifetime updates'],
    featured: true,
  },
  {
    name: 'Orbit Admin',
    slug: 'orbit-admin',
    tagline: 'An 80+ page admin dashboard with 3 bundled apps',
    description:
      'Orbit Admin gives you a production-ready dashboard shell — CRM, project tracker, and analytics apps included — built with accessible components.',
    priceCents: 12900,
    category: 'Admin Dashboard',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    features: ['80+ pages', '3 bundled apps', 'Chart library included', 'Auth & settings flows'],
    featured: true,
  },
  {
    name: 'Beacon',
    slug: 'beacon',
    tagline: 'A developer-focused product template for technical audiences',
    description:
      'Beacon speaks the language of engineers — code snippets, terminal UI accents, and a docs-adjacent layout built to convert developer traffic.',
    priceCents: 7900,
    category: 'SaaS Marketing',
    techStack: ['Next.js', 'Tailwind CSS'],
    features: ['Syntax-highlighted code blocks', 'API status widgets', 'Dark-first design', 'MDX-ready blog'],
    featured: true,
  },
  {
    name: 'Fathom',
    slug: 'fathom',
    tagline: 'An analytics and e-commerce dashboard with rich data visualization',
    description:
      'Fathom is built for teams that live in their metrics — revenue charts, cohort tables, and transaction views out of the box.',
    priceCents: 6900,
    category: 'Admin Dashboard',
    techStack: ['React', 'Vue', 'Tailwind CSS'],
    features: ['15+ chart components', 'React & Vue versions', 'CSV export patterns', 'Responsive tables'],
  },
  {
    name: 'Ridge',
    slug: 'ridge',
    tagline: 'A dark, high-contrast landing page for bold product launches',
    description:
      'Ridge leans into gradient glow and motion to make your product announcement impossible to scroll past.',
    priceCents: 4900,
    category: 'Landing Page',
    techStack: ['Next.js', 'Vue', 'Figma'],
    features: ['Animated hero', 'Scroll-triggered reveals', 'Figma source included', 'One-page layout'],
  },
  {
    name: 'Anchor',
    slug: 'anchor',
    tagline: 'A clean, multipurpose website template for any business',
    description:
      'Anchor is the template you reach for when the brief is simply "make it look great" — flexible sections for services, teams, and case studies.',
    priceCents: 4900,
    category: 'Website',
    techStack: ['HTML', 'Next.js', 'Vue'],
    features: ['20+ page sections', 'Blog & case-study layouts', 'Accessible markup', 'Lifetime updates'],
  },
  {
    name: 'Halo',
    slug: 'halo',
    tagline: 'A one-page portfolio template for developers and designers',
    description:
      'Halo puts your work front and center with a striking hero, project grid, and writing section — everything a personal brand needs.',
    priceCents: 4900,
    category: 'Portfolio',
    techStack: ['Next.js', 'Tailwind CSS'],
    features: ['Project case-study layout', 'Built-in blog', 'Resume/CV section', 'SEO-friendly markup'],
  },
  {
    name: 'Lumen',
    slug: 'lumen',
    tagline: 'A handy documentation template for product and API docs',
    description:
      'Lumen gives your docs a searchable sidebar, versioned navigation, and code-friendly typography your users will actually enjoy reading.',
    priceCents: 4900,
    category: 'Documentation',
    techStack: ['Next.js', 'Tailwind CSS'],
    features: ['Full-text search UI', 'Versioned nav', 'Code block theming', 'API reference layout'],
  },
];

async function seed() {
  await connectDB();
  for (const data of products) {
    await Product.updateOne({ slug: data.slug }, { $set: data }, { upsert: true });
    console.log(`[seed] upserted ${data.slug}`);
  }
  await mongoose.disconnect();
  console.log('[seed] done');
}

seed().catch((err) => {
  console.error('[seed] failed:', err.message);
  process.exit(1);
});
