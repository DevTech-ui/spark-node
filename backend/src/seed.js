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
    imageUrl: '/images/products/Nimbus.png',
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
    imageUrl: '/images/products/OrbitAdmin.png',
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
    imageUrl: '/images/products/Beacon.png',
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
    imageUrl: '/images/products/Fathom.png',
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
    imageUrl: '/images/products/Ridge.png',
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
    imageUrl: '/images/products/Anchor.png',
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
    imageUrl: '/images/products/Halo.png',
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
    imageUrl: '/images/products/Lumen.png',
  },
  {
    name: 'Vertex Angular',
    slug: 'vertex-angular',
    tagline: 'An enterprise Angular admin dashboard with modular feature shells',
    description:
      'Vertex Angular is a modular, standalone-component dashboard built for large Angular teams — role-based routing, NgRx state, and reusable widget shells included.',
    priceCents: 11900,
    category: 'Angular App',
    techStack: ['Angular', 'TypeScript', 'NgRx', 'Tailwind CSS'],
    features: ['Standalone components', 'Role-based routing guards', 'NgRx store included', 'Reusable widget library'],
    imageUrl: '/images/products/VertexAngular.png',
  },
  {
    name: 'Compass Angular',
    slug: 'compass-angular',
    tagline: 'A fast Angular marketing site starter with SSR baked in',
    description:
      'Compass Angular pairs Angular Universal server-side rendering with a conversion-focused marketing layout — hero, pricing, and testimonial sections ready to edit.',
    priceCents: 7400,
    category: 'Angular App',
    techStack: ['Angular', 'Angular Universal', 'Tailwind CSS'],
    features: ['Server-side rendering', 'SEO meta service included', 'Responsive marketing sections', 'Lighthouse-optimized'],
    imageUrl: '/images/products/CompassAngular.png',
  },
  {
    name: 'Helix Angular',
    slug: 'helix-angular',
    tagline: 'A signals-based Angular admin panel for internal tools',
    description:
      'Helix Angular is built entirely on Angular signals — no NgRx required — giving internal tool teams a lightweight, reactive admin shell with tables, forms, and charts.',
    priceCents: 9900,
    category: 'Angular App',
    techStack: ['Angular', 'Signals', 'Tailwind CSS'],
    features: ['Signals-first state', 'Data table with sorting/filtering', 'Form builder components', 'Dark mode toggle'],
    imageUrl: '/images/products/HelixAngular.png',
  },
  {
    name: 'Nodeforge API',
    slug: 'nodeforge-api',
    tagline: 'A production-ready REST API boilerplate for Node.js and Express',
    description:
      'Nodeforge API gives backend teams a secure starting point — JWT auth, request validation, rate limiting, and a layered controller/service structure out of the box.',
    priceCents: 5900,
    category: 'Node.js API',
    techStack: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    features: ['JWT auth flow', 'Request validation middleware', 'Rate limiting', 'Layered architecture'],
    imageUrl: '/images/products/NodeforgeAPI.png',
  },
  {
    name: 'Pulse GraphQL',
    slug: 'pulse-graphql',
    tagline: 'A GraphQL API starter for Node.js with Postgres and Prisma',
    description:
      'Pulse GraphQL wires up Apollo Server, Prisma, and PostgreSQL with schema-first types, resolvers, and auth directives so your team can focus on business logic.',
    priceCents: 6900,
    category: 'Node.js API',
    techStack: ['Node.js', 'GraphQL', 'Prisma', 'PostgreSQL'],
    features: ['Apollo Server setup', 'Prisma schema & migrations', 'Auth directives', 'Dataloader batching'],
    imageUrl: '/images/products/PulseGraphQL.png',
  },
  {
    name: 'Relay Node',
    slug: 'relay-node',
    tagline: 'A real-time WebSocket API service built on Node.js and Socket.IO',
    description:
      'Relay Node handles the hard parts of real-time apps — authenticated socket rooms, presence tracking, and horizontal scaling with Redis adapters.',
    priceCents: 6400,
    category: 'Node.js API',
    techStack: ['Node.js', 'Socket.IO', 'Redis'],
    features: ['Authenticated socket rooms', 'Presence tracking', 'Redis adapter for scaling', 'Reconnection handling'],
    imageUrl: '/images/products/RelayNode.png',
  },
  {
    name: 'Willow WP',
    slug: 'willow-wp',
    tagline: 'A multipurpose WordPress theme for small business websites',
    description:
      'Willow WP ships with the Gutenberg block patterns small businesses need most — services, team, testimonials, and contact — no page builder plugin required.',
    priceCents: 3900,
    category: 'WordPress Theme',
    techStack: ['WordPress', 'Gutenberg', 'PHP'],
    features: ['Custom Gutenberg blocks', 'No page builder required', 'WooCommerce compatible', 'Translation ready'],
    imageUrl: '/images/products/WillowWP.png',
  },
  {
    name: 'Bloom WP',
    slug: 'bloom-wp',
    tagline: 'A WooCommerce WordPress theme for online stores',
    description:
      'Bloom WP is tuned for WooCommerce out of the box — quick-view product cards, an Ajax cart drawer, and a checkout flow optimized for conversions.',
    priceCents: 4900,
    category: 'WordPress Theme',
    techStack: ['WordPress', 'WooCommerce', 'PHP'],
    features: ['WooCommerce quick-view', 'Ajax cart drawer', 'Optimized checkout flow', 'Product filter widgets'],
    imageUrl: '/images/products/BloomWP.png',
  },
  {
    name: 'Atlas WP',
    slug: 'atlas-wp',
    tagline: 'A documentation and knowledge-base WordPress theme',
    description:
      'Atlas WP turns WordPress into a searchable knowledge base — categorized articles, a sidebar table of contents, and instant search included.',
    priceCents: 3400,
    category: 'WordPress Theme',
    techStack: ['WordPress', 'PHP'],
    features: ['Instant search', 'Categorized article layout', 'Sidebar table of contents', 'Feedback widget on articles'],
    imageUrl: '/images/products/AtlasWP.png',
  },
  {
    name: 'Tailkit',
    slug: 'tailkit',
    tagline: 'A 100+ component Tailwind CSS UI kit for rapid prototyping',
    description:
      'Tailkit gives design and dev teams a shared component library — buttons, forms, modals, and full page templates — all built in plain Tailwind CSS with no framework lock-in.',
    priceCents: 5900,
    category: 'Tailwind UI Kit',
    techStack: ['Tailwind CSS', 'HTML', 'Alpine.js'],
    features: ['100+ components', 'Figma source included', 'Framework-agnostic HTML', 'Dark mode variants'],
    imageUrl: '/images/products/Tailkit.png',
  },
  {
    name: 'Breeze Tailwind',
    slug: 'breeze-tailwind',
    tagline: 'A Tailwind CSS marketing site kit with 10 page templates',
    description:
      'Breeze Tailwind bundles ten ready-to-edit marketing page templates — home, pricing, about, blog, and more — built with clean, semantic Tailwind markup.',
    priceCents: 4400,
    category: 'Tailwind UI Kit',
    techStack: ['Tailwind CSS', 'HTML'],
    features: ['10 page templates', 'Semantic markup', 'Responsive by default', 'No build step required'],
    imageUrl: '/images/products/BreezeTailwind.png',
  },
  {
    name: 'Prism Tailwind',
    slug: 'prism-tailwind',
    tagline: 'A Tailwind CSS component library with React and Vue bindings',
    description:
      'Prism Tailwind ships the same design system as both React and Vue components, so teams standardizing on Tailwind can share one visual language across stacks.',
    priceCents: 7900,
    category: 'Tailwind UI Kit',
    techStack: ['Tailwind CSS', 'React', 'Vue'],
    features: ['React component set', 'Vue component set', 'Shared design tokens', 'Storybook docs included'],
    imageUrl: '/images/products/PrismTailwind.png',
  },
  {
    name: 'Cartly',
    slug: 'cartly',
    tagline: 'A full-featured e-commerce storefront template',
    description:
      "Cartly covers the full shopping journey — product listing, filters, cart, and a multi-step checkout — wired to a mock product API you can swap for your own.",
    priceCents: 9400,
    category: 'E-commerce',
    techStack: ['Next.js', 'Tailwind CSS', 'Stripe'],
    features: ['Product filtering & search', 'Multi-step checkout', 'Stripe payment integration', 'Order confirmation emails'],
    imageUrl: '/images/products/Cartly.png',
  },
  {
    name: 'Shopfront',
    slug: 'shopfront',
    tagline: 'A minimalist e-commerce template for boutique brands',
    description:
      "Shopfront strips e-commerce back to the essentials — a striking product gallery, a distraction-free cart, and a checkout that gets out of the customer's way.",
    priceCents: 6900,
    category: 'E-commerce',
    techStack: ['React', 'Tailwind CSS'],
    features: ['Gallery-style product pages', 'Distraction-free checkout', 'Wishlist support', 'Mobile-first layout'],
    imageUrl: '/images/products/Shopfront.png',
  },
  {
    name: 'Basket',
    slug: 'basket',
    tagline: 'A subscription and recurring-billing e-commerce template',
    description:
      'Basket is built for subscription businesses — plan comparison tables, recurring billing states, and an account portal for managing subscriptions.',
    priceCents: 8400,
    category: 'E-commerce',
    techStack: ['Next.js', 'Tailwind CSS', 'Stripe'],
    features: ['Plan comparison tables', 'Recurring billing states', 'Customer account portal', 'Invoice history view'],
    imageUrl: '/images/products/Basket.png',
  },
  {
    name: 'Drift Mobile',
    slug: 'drift-mobile',
    tagline: 'A React Native app starter with auth and navigation wired up',
    description:
      'Drift Mobile gives mobile teams a head start — tab and stack navigation, auth screens, and a themeable design system ready for iOS and Android.',
    priceCents: 8900,
    category: 'Mobile App',
    techStack: ['React Native', 'TypeScript', 'Expo'],
    features: ['Auth screens included', 'Tab & stack navigation', 'Themeable design system', 'Push notification setup'],
    imageUrl: '/images/products/DriftMobile.png',
  },
  {
    name: 'Pocket App',
    slug: 'pocket-app',
    tagline: 'A Flutter starter kit for cross-platform mobile apps',
    description:
      'Pocket App gives Flutter teams a clean architecture starting point — state management, routing, and a component library shared across iOS and Android.',
    priceCents: 8400,
    category: 'Mobile App',
    techStack: ['Flutter', 'Dart'],
    features: ['Clean architecture folders', 'Riverpod state management', 'Shared component library', 'Light & dark themes'],
    imageUrl: '/images/products/PocketApp.png',
  },
  {
    name: 'Nova Mobile',
    slug: 'nova-mobile',
    tagline: 'A social feed mobile app template built with React Native',
    description:
      'Nova Mobile ships the screens every social app needs — feed, profile, messaging, and notifications — with smooth gesture-driven navigation.',
    priceCents: 9400,
    category: 'Mobile App',
    techStack: ['React Native', 'TypeScript'],
    features: ['Infinite scroll feed', 'Direct messaging UI', 'Push notification screens', 'Gesture-driven navigation'],
    imageUrl: '/images/products/NovaMobile.png',
  },
  {
    name: 'Echo',
    slug: 'echo-portfolio',
    tagline: 'A minimal portfolio template for photographers and visual artists',
    description:
      'Echo puts imagery first — a full-bleed gallery grid, lightbox viewer, and a lightweight about/contact page for visual creatives.',
    priceCents: 3900,
    category: 'Portfolio',
    techStack: ['Next.js', 'Tailwind CSS'],
    features: ['Full-bleed gallery grid', 'Lightbox image viewer', 'Client proofing page', 'Fast image optimization'],
    imageUrl: '/images/products/Echo.png',
  },
  {
    name: 'Crest',
    slug: 'crest-landing',
    tagline: 'A high-converting landing page template for app launches',
    description:
      'Crest is a single-page template built to convert app-store traffic — App Store/Play Store badges, feature highlights, and a waitlist form built in.',
    priceCents: 3900,
    category: 'Landing Page',
    techStack: ['Next.js', 'Tailwind CSS'],
    features: ['App store badges', 'Waitlist form included', 'Feature highlight sections', 'One-page layout'],
    imageUrl: '/images/products/Crest.png',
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
