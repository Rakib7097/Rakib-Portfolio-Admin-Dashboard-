# MadeByRakib — Portfolio + Admin Dashboard

Complete website for **https://madebyrakib.vercel.app/** with a built-in
**Admin Dashboard at `/admin`**, following the supplied Donezo reference
design (soft grey canvas, white rounded panels, deep-green accents, pill
analytics, progress arc, dark time-tracker card).

The public portfolio design, content and animations are unchanged. The
dashboard manages the real website content.

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Admin UI | Tailwind CSS (utilities only — portfolio CSS untouched) |
| Backend API | Node.js + Express, Vercel Serverless Functions (`api/index.js`) |
| Database | MongoDB Atlas (Mongoose) |
| Image upload | Cloudinary (signed server-side upload) |
| Auth | JWT + bcrypt-hashed admin password |
| Hosting | Vercel (`vercel.json` included) — deploy into the existing madebyrakib project to keep the domain |

## What the Admin Dashboard manages

- **Dashboard** — Total / Published Projects, Gallery Designs, New
  Inquiries, Content Analytics, Latest Inquiries, Published %, Time Tracker
- **Projects** — add/edit/delete, cover image, showcase gallery designs
  (Cloudinary upload), category, description, sample tag, publish/draft
- **Services** — folder-card title, description, 3 preview designs
- **Testimonials** — quote, name, role, sample flag (samples stay labelled)
- **Packages** — name, price label (default "Get a Quote"), features,
  most-popular / dark card
- **Carousel** — the 3D design carousel images
- **Inquiries** — enquiries saved from the website contact form
  (WhatsApp flow unchanged), status new / read / replied
- **Profile & Settings** — name, role, WhatsApp, availability, hero stats
  (2+ / 300+ / 20+), social links, backend connection status
- **Help** — setup guide inside the dashboard

Published changes appear on the public website within about a minute
(API cache), no redeploy needed. If the API/database is unavailable, the
website automatically falls back to its bundled content — it can never go
blank because of the backend.

**Demo Mode:** before the backend is connected, `/admin` opens with your
website's current content and edits save in that browser only, clearly
labelled. Nothing is presented as live.

## Deploy (keep your domain)

1. Put this code into the **existing Vercel project** behind
   madebyrakib.vercel.app (push to its GitHub repo, or import into that
   project) so the domain stays the same.
2. **MongoDB Atlas:** create a free cluster → database user → Network
   Access `0.0.0.0/0` → copy the connection string into `MONGODB_URI`.
3. **Cloudinary:** copy Cloud Name / API Key / API Secret into
   `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
4. **Admin login:**
   ```bash
   npm run hash-password -- "your-strong-password"
   ```
   Set `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` (the output) and a long random
   `JWT_SECRET` (32+ characters).
5. Add every variable from `.env.example` in Vercel →
   **Settings → Environment Variables**, then redeploy.
6. **Seed your current content into MongoDB** (once, locally):
   ```bash
   cp .env.example .env   # fill in MONGODB_URI
   npm install
   npm run seed
   ```
   This loads your 6 projects (+ galleries), 5 services, 6 sample
   testimonials, 3 packages, 9 carousel designs and site settings —
   exactly what the website shows today. Safe to re-run (upserts).
7. Open **madebyrakib.vercel.app/admin**, log in — DEMO MODE banner gone,
   edits are live.

## Run locally

```bash
npm install
npm run dev:full   # Vite :5173 (website + /admin) + Express API :5000
```

## API routes

```
GET    /api/health
POST   /api/auth/login                 { email, password } -> { token }
GET    /api/public/content             published content for the website
POST   /api/public/inquiries           contact-form enquiry -> inbox
GET    /api/admin/stats                (auth)
GET|POST|PATCH|DELETE /api/admin/projects | services | testimonials |
                      packages | carousel | inquiries   (auth)
GET|PUT /api/admin/settings            (auth)
POST   /api/upload/image               (auth) multipart "image" -> Cloudinary
```

## Project structure

```
src/App.jsx + src/components/   public portfolio (design unchanged)
src/context/ContentContext.jsx  API content with bundled fallback
src/admin/AdminApp.jsx          Donezo-style Admin Dashboard (/admin)
src/data/                       bundled content (fallback + seed source)
api/index.js                    Vercel Serverless entry
server/                         Express app, MongoDB models, Cloudinary, JWT auth
scripts/seed.js                 load current website content into MongoDB
scripts/hash-password.js        generate ADMIN_PASSWORD_HASH
```

Never commit real secrets — `.env` is git-ignored; use Vercel env vars.
