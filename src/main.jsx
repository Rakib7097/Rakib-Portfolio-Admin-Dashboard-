import React from 'react';
import { createRoot } from 'react-dom/client';

// Stylesheets are imported here, in this one place, in the EXACT cascade
// order of the original static site's <link> tags — CSS order matters.
// Each file still lives with its own section/component (see README).
import './styles/base.css';
import './components/Header/header.css';
import './components/Hero/hero.css';
import './components/LogoMarquee/logo-marquee.css';
import './components/Carousel/carousel.css';
import './components/Projects/projects.css';
import './components/Projects/showcase.css';
import './components/About/about.css';
import './components/Services/services.css';
import './components/About/awards.css';
import './components/Process/process.css';
import './components/Pricing/pricing.css';
import './components/Testimonials/testimonials.css';
import './components/Contact/contact.css';
import './components/Footer/footer.css';
import './components/Contact/modal.css';
import './styles/animations.css';
import './styles/responsive.css';
import './components/Skills/skills.css';
import './components/Experience/experience.css';
import './styles/finishing.css';

import App from './App.jsx';

// Admin Dashboard lives at /admin (also #/admin). Lazy-loaded so the
// public portfolio bundle stays light.
const AdminApp = React.lazy(() => import('./admin/AdminApp.jsx'));
const isAdmin = window.location.pathname === '/admin' || window.location.hash.startsWith('#/admin');
if (isAdmin) document.title = 'Admin Dashboard — MadeByRakib';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isAdmin ? (
      <React.Suspense fallback={null}><AdminApp /></React.Suspense>
    ) : (
      <App />
    )}
  </React.StrictMode>
);
