import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import { connectDB, dbStatus } from './config/db.js';
import { cloudinaryConfigured, uploadImage } from './config/cloudinary.js';
import {
  Project, Service, Testimonial, Package, CarouselSlide, Inquiry, Settings,
} from './models/index.js';
import { requireAuth } from './middleware/auth.js';

const app = express();
app.disable('x-powered-by');

const allowedOrigins = (process.env.CORS_ORIGIN || '').split(',').map((s) => s.trim()).filter(Boolean);
app.use(cors({
  origin(origin, callback) {
    if (!origin || !allowedOrigins.length || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Origin not allowed by CORS'));
  },
}));
app.use(express.json({ limit: '2mb' }));

const ok = (res, data, status = 200) => res.status(status).json({ success: true, data });
const fail = (res, status, message) => res.status(status).json({ success: false, message });
const wrap = (fn) => (req, res) => fn(req, res).catch((error) => {
  console.error(error);
  const status = error.code === 11000 ? 409 : error.name === 'ValidationError' ? 400 : 500;
  return fail(res, status, error.code === 11000 ? 'A record with that slug already exists.' : error.message || 'Server error');
});

// Connect lazily so /health and login still answer before MongoDB is set up.
app.use('/api', async (req, res, next) => {
  if (['/health', '/auth/login', '/auth/me', '/upload/image'].includes(req.path)) return next();
  if (!process.env.MONGODB_URI) return fail(res, 503, 'MongoDB is not configured. Set MONGODB_URI.');
  try { await connectDB(); return next(); }
  catch { return fail(res, 503, 'Could not connect to MongoDB Atlas. Check MONGODB_URI and Network Access.'); }
});

app.get('/api/health', async (req, res) => {
  if (process.env.MONGODB_URI) await connectDB().catch(() => null);
  return res.json({
    success: true,
    service: 'madebyrakib-admin-api',
    database: dbStatus(),
    cloudinary: cloudinaryConfigured ? 'configured' : 'not-configured',
    auth: process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD_HASH && process.env.JWT_SECRET
      ? 'configured' : 'not-configured',
  });
});

app.post('/api/auth/login', wrap(async (req, res) => {
  const { ADMIN_EMAIL, ADMIN_PASSWORD_HASH, JWT_SECRET } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD_HASH || !JWT_SECRET) {
    return fail(res, 503, 'Admin login is not configured yet. Set ADMIN_EMAIL, ADMIN_PASSWORD_HASH and JWT_SECRET, then redeploy.');
  }
  const { email = '', password = '' } = req.body || {};
  const emailOk = String(email).trim().toLowerCase() === ADMIN_EMAIL.trim().toLowerCase();
  const passwordOk = await bcrypt.compare(String(password), ADMIN_PASSWORD_HASH);
  if (!emailOk || !passwordOk) return fail(res, 401, 'Invalid email or password.');
  const token = jwt.sign({ email: ADMIN_EMAIL, role: 'admin' }, JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
  return ok(res, { token, admin: { email: ADMIN_EMAIL } });
}));

app.get('/api/auth/me', requireAuth, (req, res) => ok(res, { email: req.admin.email, role: req.admin.role }));

// ---------- Public content (portfolio website reads this) ----------
app.get('/api/public/content', wrap(async (req, res) => {
  const published = { published: true };
  const byOrder = { sortOrder: 1, createdAt: 1 };
  const [projects, services, testimonials, packages, carousel, settings] = await Promise.all([
    Project.find(published).sort(byOrder).lean(),
    Service.find(published).sort(byOrder).lean(),
    Testimonial.find(published).sort(byOrder).lean(),
    Package.find(published).sort(byOrder).lean(),
    CarouselSlide.find(published).sort(byOrder).lean(),
    Settings.findOne({ key: 'site' }).lean(),
  ]);
  res.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  return ok(res, { projects, services, testimonials, packages, carousel, settings });
}));

// Contact modal saves an enquiry here (also opens WhatsApp as before).
app.post('/api/public/inquiries', wrap(async (req, res) => {
  const { name = '', packageType = '', message = '', website = '' } = req.body || {};
  if (website) return ok(res, { received: true }, 201); // honeypot
  if (!String(name).trim()) return fail(res, 400, 'Name is required.');
  const inquiry = await Inquiry.create({
    name: String(name).slice(0, 140),
    packageType: String(packageType).slice(0, 160),
    message: String(message).slice(0, 4000),
  });
  return ok(res, { received: true, id: inquiry._id }, 201);
}));

// ---------- Admin ----------
app.get('/api/admin/stats', requireAuth, wrap(async (req, res) => {
  const [projects, publishedProjects, services, testimonials, packages, carousel, inquiries, newInquiries, galleryAgg] =
    await Promise.all([
      Project.countDocuments(),
      Project.countDocuments({ published: true }),
      Service.countDocuments(),
      Testimonial.countDocuments(),
      Package.countDocuments(),
      CarouselSlide.countDocuments(),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'new' }),
      Project.aggregate([{ $project: { n: { $size: { $ifNull: ['$gallery', []] } } } }, { $group: { _id: null, total: { $sum: '$n' } } }]),
    ]);
  return ok(res, {
    projects, publishedProjects, services, testimonials, packages, carousel,
    inquiries, newInquiries, galleryImages: galleryAgg[0]?.total || 0,
  });
}));

function crudRoutes(path, Model, fields) {
  const pick = (body = {}) => Object.fromEntries(
    fields.filter((f) => body[f] !== undefined).map((f) => [f, body[f]])
  );
  app.get(path, requireAuth, wrap(async (req, res) =>
    ok(res, await Model.find().sort({ sortOrder: 1, createdAt: -1 }).lean())));
  app.post(path, requireAuth, wrap(async (req, res) =>
    ok(res, await Model.create(pick(req.body)), 201)));
  app.patch(`${path}/:id`, requireAuth, wrap(async (req, res) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true });
    return doc ? ok(res, doc) : fail(res, 404, 'Record not found.');
  }));
  app.delete(`${path}/:id`, requireAuth, wrap(async (req, res) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    return doc ? ok(res, { deleted: true }) : fail(res, 404, 'Record not found.');
  }));
}

crudRoutes('/api/admin/projects', Project, ['slug', 'title', 'category', 'description', 'year', 'coverImage', 'scene', 'gallery', 'sample', 'published', 'sortOrder']);
crudRoutes('/api/admin/services', Service, ['title', 'description', 'sheets', 'published', 'sortOrder']);
crudRoutes('/api/admin/testimonials', Testimonial, ['quote', 'name', 'role', 'sample', 'published', 'sortOrder']);
crudRoutes('/api/admin/packages', Package, ['name', 'description', 'priceLabel', 'features', 'popular', 'dark', 'published', 'sortOrder']);
crudRoutes('/api/admin/carousel', CarouselSlide, ['title', 'src', 'alt', 'published', 'sortOrder']);
crudRoutes('/api/admin/inquiries', Inquiry, ['name', 'packageType', 'message', 'status', 'source']);

app.get('/api/admin/settings', requireAuth, wrap(async (req, res) => {
  const settings = await Settings.findOneAndUpdate(
    { key: 'site' }, { $setOnInsert: { key: 'site' } }, { new: true, upsert: true }
  ).lean();
  return ok(res, settings);
}));

app.put('/api/admin/settings', requireAuth, wrap(async (req, res) => {
  const fields = ['name', 'role', 'whatsapp', 'availability', 'stats', 'socials'];
  const update = Object.fromEntries(fields.filter((f) => req.body?.[f] !== undefined).map((f) => [f, req.body[f]]));
  const settings = await Settings.findOneAndUpdate(
    { key: 'site' }, update, { new: true, upsert: true, runValidators: true }
  ).lean();
  return ok(res, settings);
}));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter(req, file, callback) {
    const isImage = file.mimetype.startsWith('image/');
    callback(isImage ? null : new Error('Only image files are allowed.'), isImage);
  },
});

app.post('/api/upload/image', requireAuth, upload.single('image'), wrap(async (req, res) => {
  if (!cloudinaryConfigured) return fail(res, 503, 'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.');
  if (!req.file) return fail(res, 400, 'Attach an image as form field "image".');
  const result = await uploadImage(req.file.buffer);
  return ok(res, { url: result.secure_url, publicId: result.public_id, width: result.width, height: result.height }, 201);
}));

app.use('/api', (req, res) => fail(res, 404, 'API route not found.'));

// eslint-disable-next-line no-unused-vars
app.use((error, req, res, next) => fail(res, 400, error.message || 'Bad request'));

export default app;
