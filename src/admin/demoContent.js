import { PROJECTS, PROJECT_CARDS } from '../data/projects';
import { SERVICES } from '../data/services';
import { PACKAGES, WHATSAPP_NUMBER } from '../data/packages';
import { TESTIMONIAL_ROWS } from '../data/testimonials';
import { CAROUSEL_SLIDES } from '../data/carousel';

// Demo-mode content = the portfolio's current bundled content, so the
// dashboard opens showing exactly what madebyrakib.vercel.app shows today.
// Edits stay in this browser until MongoDB Atlas is connected + seeded.
export const demoData = {
  projects: PROJECT_CARDS.map((card, i) => ({
    id: `demo-project-${card.slug}`,
    slug: card.slug,
    title: card.title,
    category: PROJECTS[card.slug]?.cat || '',
    description: PROJECTS[card.slug]?.desc || '',
    year: card.year,
    scene: card.scene,
    coverImage: '',
    gallery: PROJECTS[card.slug]?.images || [],
    sample: Boolean(card.sample),
    published: true,
    sortOrder: i,
  })),
  services: SERVICES.map((svc, i) => ({
    id: `demo-service-${i}`,
    title: svc.title,
    description: svc.desc,
    sheets: svc.sheets.map((s) => s.src),
    published: true,
    sortOrder: i,
  })),
  testimonials: TESTIMONIAL_ROWS.flatMap((row) => row.cards).map((t, i) => ({
    id: `demo-testimonial-${i}`,
    quote: t.quote, name: t.name, role: t.role,
    sample: true, published: true, sortOrder: i,
  })),
  packages: PACKAGES.map((p, i) => ({
    id: `demo-package-${i}`,
    name: p.name, description: p.desc, priceLabel: 'Get a Quote',
    features: p.features, popular: Boolean(p.popular), dark: Boolean(p.dark),
    published: true, sortOrder: i,
  })),
  carousel: CAROUSEL_SLIDES.map((s, i) => ({
    id: `demo-carousel-${i}`,
    title: s.title, src: s.src, alt: s.alt, published: true, sortOrder: i,
  })),
  inquiries: [
    {
      id: 'demo-inquiry-1', name: 'Sample enquiry', packageType: 'Brand Identity',
      message: 'Demo inbox item — real website enquiries will appear here once MongoDB is connected.',
      status: 'new', createdAt: new Date().toISOString(),
    },
  ],
};


export const demoSettings = {
  name: 'Md. Rakib',
  role: 'Graphic Designer & AI Creative Specialist',
  whatsapp: WHATSAPP_NUMBER,
  availability: 'Available for new design projects',
  stats: { yearsExperience: 2, projectsCompleted: 300, happyClients: 20 },
  socials: {
    facebook: 'https://www.facebook.com/rakib7097/',
    instagram: 'https://www.instagram.com/designby_rakib/',
    linkedin: 'https://www.linkedin.com/in/md-rakib-howlader/',
    behance: 'https://www.behance.net/rakib7097',
  },
};
export const demoAbout = {
  headline: demoSettings.role || 'Graphic Designer & AI Creative Specialist',
  bio: 'I design bold brand identities, logos, social media visuals, and print designs.',
  photo: '',
  stats: demoSettings.stats || {
    yearsExperience: 2,
    projectsCompleted: 300,
    happyClients: 20,
  },
};

export const demoSkills = [
  { id: 'demo-skill-1', name: 'Brand Identity', category: 'Design', level: 95, published: true },
  { id: 'demo-skill-2', name: 'AI Creative Workflows', category: 'AI', level: 90, published: true },
];

export const demoExperience = [
  {
    id: 'demo-exp-1',
    role: 'Graphic Designer & AI Creative Specialist',
    company: 'MadeByRakib',
    period: '2024 - Present',
    description: 'Brand systems, ad creatives, and campaign assets.',
    published: true,
  },
];