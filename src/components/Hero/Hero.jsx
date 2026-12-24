import { useEffect } from 'react';
import { useBooking } from '../../context/BookingContext';
import LogoMarquee from '../LogoMarquee/LogoMarquee';
import { useContent } from '../../context/ContentContext';
import Carousel from '../Carousel/Carousel';

// Hero — profile card + headline card. As in the original markup, this
// <section> also contains the client logo marquee and the 3D carousel
// (inside .worked), so LogoMarquee and Carousel render here as children.
// The effect is a direct port of the original hero-stats.js count-up.
export default function Hero() {
  const { openBooking } = useBooking();
  const { settings } = useContent();
  const stats = settings.stats;

  useEffect(() => {
    /* Profile card statistics — count-up on first view. The final values
       (2+, 300+, 20+) are already in the markup, so they read correctly
       with no JavaScript, with reduced motion, or if the observer never
       fires; the animation only replays them from zero once the profile
       card scrolls into view. */
    const row = document.getElementById('profileStats');
    if (!row) return undefined;
    let started = false;
    let fallbackTimer = null;
    let po = null;
    function countUp(el, target, delay) {
      setTimeout(() => {
        const dur = 1300;
        let t0 = null;
        function frame(ts) {
          if (!t0) t0 = ts;
          const t = Math.min((ts - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = String(Math.round(target * eased));
          if (t < 1) requestAnimationFrame(frame);
          else el.textContent = String(target);
        }
        requestAnimationFrame(frame);
      }, delay);
    }
    function activate() {
      if (started) return;
      started = true;
      if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null; }
      if (po) po.disconnect();
      row.classList.add('pstats-in');
      const nums = row.querySelectorAll('.profile-stat-count');
      for (let i = 0; i < nums.length; i++) {
        countUp(nums[i], parseInt(nums[i].getAttribute('data-count'), 10) || 0, i * 120);
      }
    }
    let reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* ignore */ }
    if (reduced || !('IntersectionObserver' in window)) { row.classList.add('pstats-in'); return undefined; }
    if (row.getBoundingClientRect().bottom < 0) { activate(); return undefined; }
    po = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) activate(); });
    }, { threshold: 0.35 });
    po.observe(row);
    /* Safety net: if the row is already on screen but the observer was
       missed, reveal and count anyway; if it is still below the fold,
       leave it to the observer. */
    fallbackTimer = setTimeout(() => {
      const r = row.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) activate();
    }, 1600);
    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (po) po.disconnect();
    };
  }, []);

  return (
    <>
{/* Hero */}
  <section className="hero wrap">
    <div className="hero-grid">
      <article className="card profile-card rv">
        <div className="profile-photo"><img src="assets/md-rakib-photo.webp" alt="Portrait of Md. Rakib, Graphic Designer, wearing glasses and a maroon blazer against a lime-green gradient background" /></div>
        <div className="profile-meta">
          <div><h3>Md. Rakib</h3><p>Graphic Designer</p></div>
          <button className="send-btn" data-book aria-label="Contact Md. Rakib" onClick={() => openBooking()}><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg></button>
        </div>
        <div className="profile-stats" id="profileStats" aria-label="Md. Rakib's experience in numbers">
          <div className="profile-stat">
            <p className="profile-stat-value"><span className="profile-stat-count" data-count={stats.yearsExperience}>{stats.yearsExperience}</span>+</p>
            <p className="profile-stat-label">Years Experience</p>
          </div>
          <div className="profile-stat">
            <p className="profile-stat-value"><span className="profile-stat-count" data-count={stats.projectsCompleted}>{stats.projectsCompleted}</span>+</p>
            <p className="profile-stat-label">Projects Completed</p>
          </div>
          <div className="profile-stat">
            <p className="profile-stat-value"><span className="profile-stat-count" data-count={stats.happyClients}>{stats.happyClients}</span>+</p>
            <p className="profile-stat-label">Happy Clients</p>
          </div>
        </div>
      </article>
      <article className="card hero-main rv">
        <span className="slots"><span className="dot"></span>{settings.availability}<span className="go">→</span></span>
        <h1>Hi, I'm <img className="inline-avatar" src="assets/md-rakib-photo.webp" alt="" /> Md. Rakib<br/><span className="hl">Graphic Designer</span> &amp; AI Creative Specialist</h1>
        <p className="lede">Welcome to my creative world. I design bold brand identities, memorable logos, scroll-stopping social media visuals and polished print designs — blending colour, typography and strategy to help brands stand out and connect with people.</p>
        <div className="hero-actions">
          <button className="btn btn-dark btn-start" data-book onClick={() => openBooking()}>Start a Project <span className="arr">→</span></button>
          <a className="btn btn-light" href="#projects" style={{paddingRight: '20px'}}>See my work</a>
        </div>
        <p className="hero-note">★ Brand Identity · Logo · Social Media · Print &nbsp;·&nbsp; Replies within 24 hours</p>
      </article>
    </div>
      <div className="worked rv">
        <LogoMarquee />
        <Carousel />
      </div>
  </section>
    </>
  );
}
