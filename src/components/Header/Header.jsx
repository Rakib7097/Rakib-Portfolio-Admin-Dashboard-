import { useEffect } from 'react';
import { useBooking } from '../../context/BookingContext';

// Site header: floating-pill nav + mobile menu. The two effects are direct
// ports of the original header.js (mobile menu toggle) and header-nav.js
// (active nav link highlighting on scroll).
export default function Header() {
  const { openBooking } = useBooking();

  // Mobile menu toggle
  useEffect(() => {
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (!menuBtn || !mobileMenu) return undefined;
    const onBtn = () => {
      const open = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
    };
    const onLink = () => {
      mobileMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };
    const links = mobileMenu.querySelectorAll('a');
    menuBtn.addEventListener('click', onBtn);
    links.forEach((a) => a.addEventListener('click', onLink));
    return () => {
      menuBtn.removeEventListener('click', onBtn);
      links.forEach((a) => a.removeEventListener('click', onLink));
    };
  }, []);

  // Active nav link highlighting on scroll
  useEffect(() => {
    const links = document.querySelectorAll('.nav-links a');
    const secs = ['home', 'about', 'projects', 'services', 'skills', 'experience'].map((id) => document.getElementById(id));
    const onScroll = () => {
      const y = window.scrollY + 160;
      let cur = 'home';
      secs.forEach((s) => { if (s && s.offsetTop <= y) cur = s.id; });
      links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
{/* Nav */}
<div className="nav-shell">
  <header className="nav">
    <a className="brand" href="#home" aria-label="Md. Rakib home"><span className="brand-mark">R</span>Md. Rakib</a>
    <nav className="nav-links" aria-label="Primary">
      <a href="#home" className="active">Home</a>
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#services">Services</a>
      <a href="#skills">Skills</a>
      <a href="#experience">Experience</a>
    </nav>
    <div className="nav-actions">
      <button className="btn btn-outline btn-sm nav-contact" data-book onClick={() => openBooking()}>Contact Me</button>
      <button className="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div>
  </header>
  <nav className="mobile-menu" id="mobileMenu" aria-label="Mobile">
    <a href="#home">Home</a><a href="#about">About Me</a><a href="#projects">Portfolio</a><a href="#services">Services</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#testimonials">Testimonials</a>
  </nav>
</div>
    </>
  );
}
