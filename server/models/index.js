import mongoose from 'mongoose';

const { Schema } = mongoose;
const model = (name, schema) => mongoose.models[name] || mongoose.model(name, schema);
const image = new Schema({ src: String, alt: { type: String, default: '' } }, { _id: false });

export const Project = model('Project', new Schema({
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
  title: { type: String, required: true, trim: true, maxlength: 180 },
  category: { type: String, trim: true, default: '' },
  description: { type: String, trim: true, maxlength: 3000, default: '' },
  year: { type: String, default: '/2026' },
  coverImage: { type: String, default: '' },
  scene: { type: String, default: '' },
  gallery: { type: [image], default: [] },
  sample: { type: Boolean, default: false },
  published: { type: Boolean, default: true, index: true },
  sortOrder: { type: Number, default: 0 },
}, { timestamps: true }));

export const Service = model('Service', new Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, trim: true, maxlength: 2000, default: '' },
  sheets: { type: [String], default: [] },
  published: { type: Boolean, default: true, index: true },
  sortOrder: { type: Number, default: 0 },
}, { timestamps: true }));

export const Testimonial = model('Testimonial', new Schema({
  quote: { type: String, required: true, trim: true, maxlength: 1200 },
  name: { type: String, required: true, trim: true, maxlength: 140 },
  role: { type: String, trim: true, default: '' },
  sample: { type: Boolean, default: true },
  published: { type: Boolean, default: true, index: true },
  sortOrder: { type: Number, default: 0 },
}, { timestamps: true }));

export const Package = model('Package', new Schema({
  name: { type: String, required: true, trim: true, maxlength: 140 },
  description: { type: String, trim: true, maxlength: 1500, default: '' },
  priceLabel: { type: String, trim: true, default: 'Get a Quote' },
  features: { type: [String], default: [] },
  popular: { type: Boolean, default: false },
  dark: { type: Boolean, default: false },
  published: { type: Boolean, default: true, index: true },
  sortOrder: { type: Number, default: 0 },
}, { timestamps: true }));

export const CarouselSlide = model('CarouselSlide', new Schema({
  title: { type: String, required: true, trim: true, maxlength: 180 },
  src: { type: String, required: true },
  alt: { type: String, trim: true, default: '' },
  published: { type: Boolean, default: true, index: true },
  sortOrder: { type: Number, default: 0 },
}, { timestamps: true }));

export const Inquiry = model('Inquiry', new Schema({
  name: { type: String, required: true, trim: true, maxlength: 140 },
  packageType: { type: String, trim: true, maxlength: 160, default: '' },
  message: { type: String, trim: true, maxlength: 4000, default: '' },
  status: { type: String, enum: ['new', 'read', 'replied'], default: 'new', index: true },
  source: { type: String, default: 'website' },
}, { timestamps: true }));

export const Settings = model('Settings', new Schema({
  key: { type: String, unique: true, default: 'site' },
  name: { type: String, default: 'Md. Rakib' },
  role: { type: String, default: 'Graphic Designer & AI Creative Specialist' },
  whatsapp: { type: String, default: '8801615741720' },
  availability: { type: String, default: 'Available for new design projects' },
  stats: {
    yearsExperience: { type: Number, default: 2 },
    projectsCompleted: { type: Number, default: 300 },
    happyClients: { type: Number, default: 20 },
  },
  socials: {
    facebook: { type: String, default: 'https://www.facebook.com/rakib7097/' },
    instagram: { type: String, default: 'https://www.instagram.com/designby_rakib/' },
    linkedin: { type: String, default: 'https://www.linkedin.com/in/md-rakib-howlader/' },
    behance: { type: String, default: 'https://www.behance.net/rakib7097' },
  },
}, { timestamps: true }));
