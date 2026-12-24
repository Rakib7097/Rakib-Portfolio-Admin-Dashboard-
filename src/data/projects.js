// Project data — the showcase galleries (src/components/Projects/Showcase.jsx)
// and the project cards on the home page (src/components/Projects/Projects.jsx).
//
// PROJECTS is the embedded gallery data: designs baked into the site for every
// visitor. Image paths are the same relative "assets/..." paths the original
// static site used; the files live in public/assets/.
// Note: route slugs keep their original names (creative-studio = EdTech &
// Agency Ads Design, personal-portfolio = Travel Agency Ads Design,
// event-management = Real Estate Ads Design, editorial-layout = Digital
// Product Ads Design), exactly as on the live site.

export const PROJECTS = {
  'creative-studio': {
    title: 'EdTech & Agency Ads Design',
    cat: 'Social Media Post Design',
    desc: 'Nine social media post designs for Web Solutions — bold black, orange and gold graphics promoting modern websites, SEO, digital marketing and website redesign.',
    images: [],
  },
  'ecommerce-product': {
    title: 'Organic Products Ads Design',
    cat: 'Product Ads Design',
    desc: 'Organic product ad designs for Purely Natural — a six-panel collage plus eight individual product ads for ghee, walnut, shahi masala, mustard oil, almond, honey and moringa.',
    images: [
      { src: 'assets/organic-design-01.webp', alt: 'Purely Natural ghee ad design — a jar of ghee beside a spoon pouring melted ghee over a steaming bowl of rice' },
      { src: 'assets/organic-design-02.webp', alt: 'Purely Natural walnut ad design — walnuts and green leaves with a wrecking ball smashing against a bone' },
      { src: 'assets/organic-design-03.webp', alt: 'Purely Natural shahi masala ad design — a bowl of meat curry beside a jar of shahi masala' },
      { src: 'assets/organic-design-04.webp', alt: 'Purely Natural mustard oil ad design — a large bottle of mustard oil beside a clay pot of steaming biryani' },
      { src: 'assets/organic-design-05.webp', alt: 'Purely Natural almond ad design — a jar of almonds beside a circle split between almonds and a human brain' },
      { src: 'assets/organic-design-06.webp', alt: 'Purely Natural cold-pressed mustard oil ad design — a bottle of mustard oil with mustard flowers, seeds and oil cake' },
      { src: 'assets/organic-design-07.webp', alt: 'Purely Natural Sundarban honey ad design — a cartoon bee with a honey dipper over a bowl of honey, with a jar of honey' },
      { src: 'assets/organic-design-08.webp', alt: 'Purely Natural moringa powder ad design — a jar of moringa powder beside a bowl of green moringa powder ringed by red beans and moringa leaves' },
    ],
  },
  'personal-portfolio': { title: 'Travel Agency Ads Design', cat: 'Social Media Ads Design', desc: 'Travel agency ad designs — social media ads for Thailand e-visa, air tickets and study abroad offers.', images: [] },
  'event-management': { title: 'Real Estate Ads Design', cat: 'Social Media Ads Design', desc: 'Real estate ad designs — social media ads for ASAP Property Management and Nestvista Realty, promoting flats, plots and property services.', images: [] },
  'brand-identity': { title: 'Brand Identity', cat: 'Logo & Identity', desc: 'A warm, complete identity — logo, colour palette and packaging for a neighbourhood coffee brand.', images: [] },
  'editorial-layout': { title: 'Digital Product Ads Design', cat: 'Social Media Ads Design', desc: 'Digital product ad designs — social media ads for CapCut Pro, Netflix, LinkedIn Premium, ChatGPT Plus and other software subscriptions.', images: [] },
};

// The six cards in the home-page projects grid, in display order.
// `scene` selects the card's preview artwork in Projects.jsx; `hidden` cards
// appear only after "View All Projects" is clicked.
export const PROJECT_CARDS = [
  { slug: 'creative-studio', title: 'EdTech & Agency Ads Design', year: '/2026', sample: false, hidden: false, scene: 'edtech', ariaLabel: 'View the EdTech & Agency Ads Design project showcase' },
  { slug: 'ecommerce-product', title: 'Organic Products Ads Design', year: '/2026', sample: false, hidden: false, scene: 'organic', ariaLabel: 'View the Organic Products Ads Design project showcase' },
  { slug: 'personal-portfolio', title: 'Travel Agency Ads Design', year: '/2026', sample: false, hidden: false, scene: 'travel', ariaLabel: 'View the Travel Agency Ads Design project showcase' },
  { slug: 'event-management', title: 'Real Estate Ads Design', year: '/2025', sample: false, hidden: false, scene: 'realestate', ariaLabel: 'View the Real Estate Ads Design project showcase' },
  { slug: 'brand-identity', title: 'Brand Identity', year: '/2025', sample: true, hidden: true, scene: 'brand', ariaLabel: 'View the Brand Identity project showcase — sample project' },
  { slug: 'editorial-layout', title: 'Digital Product Ads Design', year: '/2025', sample: false, hidden: true, scene: 'digital', ariaLabel: 'View the Digital Product Ads Design project showcase' },
];
