// Load the portfolio's current bundled content into MongoDB Atlas so the
// Admin Dashboard starts with exactly what madebyrakib.vercel.app shows today.
// Usage: set MONGODB_URI in .env, then `npm run seed`
// Safe to re-run: records are upserted by slug/title/name, inquiries untouched.
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../server/config/db.js';
import {
  Project, Service, Testimonial, Package, CarouselSlide, Settings,
} from '../server/models/index.js';
import { PROJECTS, PROJECT_CARDS } from '../src/data/projects.js';
import { SERVICES } from '../src/data/services.js';
import { PACKAGES, WHATSAPP_NUMBER } from '../src/data/packages.js';
import { TESTIMONIAL_ROWS } from '../src/data/testimonials.js';
import { CAROUSEL_SLIDES } from '../src/data/carousel.js';

if (!process.env.MONGODB_URI) {
  console.error('Set MONGODB_URI in .env first.');
  process.exit(1);
}

await connectDB();

for (const [i, card] of PROJECT_CARDS.entries()) {
  const detail = PROJECTS[card.slug] || {};
  await Project.findOneAndUpdate({ slug: card.slug }, {
    slug: card.slug,
    title: card.title,
    category: detail.cat || '',
    description: detail.desc || '',
    year: card.year,
    scene: card.scene,
    coverImage: '',
    gallery: detail.images || [],
    sample: Boolean(card.sample),
    published: true,
    sortOrder: i,
  }, { upsert: true, new: true });
}

for (const [i, svc] of SERVICES.entries()) {
  await Service.findOneAndUpdate({ title: svc.title }, {
    title: svc.title, description: svc.desc,
    sheets: svc.sheets.map((s) => s.src), published: true, sortOrder: i,
  }, { upsert: true, new: true });
}

const testimonials = TESTIMONIAL_ROWS.flatMap((row) => row.cards);
for (const [i, t] of testimonials.entries()) {
  await Testimonial.findOneAndUpdate({ name: t.name, quote: t.quote }, {
    quote: t.quote, name: t.name, role: t.role,
    sample: true, published: true, sortOrder: i,
  }, { upsert: true, new: true });
}

for (const [i, p] of PACKAGES.entries()) {
  await Package.findOneAndUpdate({ name: p.name }, {
    name: p.name, description: p.desc, priceLabel: 'Get a Quote',
    features: p.features, popular: Boolean(p.popular), dark: Boolean(p.dark),
    published: true, sortOrder: i,
  }, { upsert: true, new: true });
}

for (const [i, slide] of CAROUSEL_SLIDES.entries()) {
  await CarouselSlide.findOneAndUpdate({ title: slide.title }, {
    title: slide.title, src: slide.src, alt: slide.alt, published: true, sortOrder: i,
  }, { upsert: true, new: true });
}

await Settings.findOneAndUpdate({ key: 'site' }, {
  $setOnInsert: {
    key: 'site',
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
}, { upsert: true, new: true });

console.log(
  `Seeded ${PROJECT_CARDS.length} projects, ${SERVICES.length} services, ` +
  `${testimonials.length} sample testimonials, ${PACKAGES.length} packages, ` +
  `${CAROUSEL_SLIDES.length} carousel slides and site settings.`
);
await mongoose.disconnect();
