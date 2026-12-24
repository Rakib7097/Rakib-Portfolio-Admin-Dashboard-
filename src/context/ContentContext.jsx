import { createContext, useContext, useEffect, useState } from 'react';
import { PROJECTS, PROJECT_CARDS } from '../data/projects';
import { SERVICES } from '../data/services';
import { PACKAGES, WHATSAPP_NUMBER } from '../data/packages';
import { TESTIMONIAL_ROWS } from '../data/testimonials';
import { CAROUSEL_SLIDES } from '../data/carousel';

// Public content: bundled data renders instantly (site unchanged), then
// published MongoDB content from the Admin Dashboard replaces each section
// when the API answers. Empty/unavailable API = bundled fallback, so the
// portfolio can never go blank because of the backend.
const fallback = {
  projectCards: PROJECT_CARDS,
  projects: PROJECTS,
  services: SERVICES,
  packages: PACKAGES,
  testimonialRows: TESTIMONIAL_ROWS,
  carousel: CAROUSEL_SLIDES,
  settings: {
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
  },
  live: false,
};

const ContentContext = createContext(fallback);
export const useContent = () => useContext(ContentContext);

function mapContent(data) {
  const next = { ...fallback, live: true };
  if (data.projects?.length) {
    next.projectCards = data.projects.map((p, i) => ({
      slug: p.slug, title: p.title, year: p.year || '', sample: Boolean(p.sample),
      hidden: i >= 4, scene: p.scene || '', coverImage: p.coverImage || '',
      ariaLabel: `View the ${p.title} project showcase`,
    }));
    next.projects = Object.fromEntries(data.projects.map((p) => [p.slug, {
      title: p.title, cat: p.category || '', desc: p.description || '',
      images: (p.gallery || []).map((g) => ({ src: g.src, alt: g.alt || p.title })),
    }]));
  }
  if (data.services?.length) {
    next.services = data.services.map((s) => ({
      title: s.title, desc: s.description,
      sheets: (s.sheets || []).slice(0, 3).map((src, i) => ({ cls: `s${i + 1} sq`, src })),
    }));
  }
  if (data.packages?.length) {
    next.packages = data.packages.map((p) => ({
      name: p.name, desc: p.description, features: p.features || [],
      popular: Boolean(p.popular), dark: Boolean(p.dark), priceLabel: p.priceLabel || 'Get a Quote',
    }));
  }
  if (data.testimonials?.length) {
    const cards = data.testimonials.map((t, i) => ({
      variant: i % 2 === 0 ? 'photo' : 'text',
      grad: `g${(i % 3) + 1}`,
      avatar: i % 2 === 0 ? 'a-dark' : `a${(i % 3) + 1}`,
      quote: t.quote, name: t.name, role: t.role,
    }));
    const half = Math.ceil(cards.length / 2);
    next.testimonialRows = [
      { direction: 'left', cards: cards.slice(0, half) },
      { direction: 'right', cards: cards.slice(half).length ? cards.slice(half) : cards.slice(0, half) },
    ];
  }
  if (data.carousel?.length) {
    next.carousel = data.carousel.map((s) => ({ title: s.title, src: s.src, alt: s.alt || s.title }));
  }
  if (data.settings) {
    next.settings = {
      ...fallback.settings, ...data.settings,
      stats: { ...fallback.settings.stats, ...(data.settings.stats || {}) },
      socials: { ...fallback.settings.socials, ...(data.settings.socials || {}) },
    };
  }
  return next;
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(fallback);
  useEffect(() => {
    let cancelled = false;
    fetch('/api/public/content')
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!cancelled && json?.success && json.data) setContent(mapContent(json.data));
      })
      .catch(() => { /* bundled fallback stays */ });
    return () => { cancelled = true; };
  }, []);
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}
