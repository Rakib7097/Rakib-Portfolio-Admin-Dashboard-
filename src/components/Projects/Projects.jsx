import { useEffect, useState } from 'react';
import { useContent } from '../../context/ContentContext';

// Card preview scenes, one per project (markup identical to the original
// site). The card order/titles/years come from src/data/projects.js.
const SCENES = {
  edtech: (
    <div className="scene s-edtech">
            <img src="assets/edtech-agency-ads.webp" alt="EdTech and agency ads design collage — six social media ad designs for Cloud IT Digital, LifeSkills IT, UY Lab and Web Solutions" />
          <span className="open-chip" aria-hidden="true">View Showcase ↗</span></div>
  ),
  organic: (
    <div className="scene s-organic">
            <img src="assets/organic-products-ads.webp" alt="Purely Natural organic products ads design collage — six product ads for walnut, moringa, ghee, shahi masala, almond and mustard oil" />
          <span className="open-chip" aria-hidden="true">View Showcase ↗</span></div>
  ),
  travel: (
    <div className="scene s-travel">
            <img src="assets/travel-agency-ads.webp" alt="Travel agency ads design collage — six social media ad designs for Thailand E-Visa, Root Overseas air tickets and EduSkill study abroad" />
          <span className="open-chip" aria-hidden="true">View Showcase ↗</span></div>
  ),
  realestate: (
    <div className="scene s-realestate">
            <img src="assets/real-estate-ads.webp" alt="Real estate ads design collage — six social media ad designs for ASAP Property Management and Nestvista Realty, promoting flats, plots and property services" />
          <span className="open-chip" aria-hidden="true">View Showcase ↗</span></div>
  ),
  brand: (
    <div className="scene s-brand">
            <div className="laptop"><div className="browser"><div className="bar"><b></b><b></b><b></b><em>BRAND — IDENTITY</em></div><div className="page"><div className="k">LOGO · COLOUR · TYPE</div><div className="big">BREW <span className="off">YOUR</span><br/>BRAND</div><div className="sm">A warm, complete identity — logo, palette and packaging for a neighbourhood coffee brand.</div></div></div><div className="laptop-base"></div></div>
            <div className="pedestal ped-corrugated"></div>
          <span className="open-chip" aria-hidden="true">View Showcase ↗</span></div>
  ),
  digital: (
    <div className="scene s-digital">
            <img src="assets/digital-product-ads.webp" alt="Digital product ads design collage — six social media ad designs for CapCut Pro, Netflix, LinkedIn Premium, ChatGPT Plus and other digital subscriptions" />
          <span className="open-chip" aria-hidden="true">View Showcase ↗</span></div>
  )
};

// Projects grid + "View All Projects" toggle. The entrance-motion effect
// is a direct port of the original projects-motion.js; the toggle mirrors
// projects.js (expanding also adds .in to the hidden cards).
export default function Projects() {
  const { projectCards } = useContent();
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    /* Projects premium motion — whileInView equivalent: adds .pm-in to
       #projects once when it scrolls into view (threshold .1, viewport
       trimmed 10% at the bottom, once only). */
    const sec = document.getElementById('projects');
    if (!sec) return undefined;
    let done = false;
    let fallbackTimer = null;
    let po = null;
    function activate() {
      if (done) return;
      done = true;
      sec.classList.add('pm-in');
      if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null; }
      if (po) po.disconnect();
      window.removeEventListener('scroll', onScroll);
    }
    function onScroll() {
      const b = sec.getBoundingClientRect();
      if (b.top < window.innerHeight * 0.92 && b.bottom > 0) activate();
    }
    let reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* ignore */ }
    if (reduced || !('IntersectionObserver' in window)) { activate(); return undefined; }
    if (sec.getBoundingClientRect().bottom < 0) { activate(); return undefined; }
    po = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) activate(); });
    }, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });
    window.addEventListener('scroll', onScroll, { passive: true });
    po.observe(sec);
    /* Safety net: the section can never stay hidden — if the observer has
       not fired shortly after load, reveal anyway. */
    fallbackTimer = setTimeout(activate, 1000);
    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (po) po.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const onToggle = () => {
    const exp = !expanded;
    setExpanded(exp);
    if (exp) {
      document.querySelectorAll('#projGrid .hidden-proj').forEach((card) => card.classList.add('in'));
    }
  };

  return (
    <section className="section wrap" id="projects">
      <div className="projects-panel">
        <p className="proj-eyebrow rv">My Projects</p>
        <h2 className="proj-title rv">My <span className="script-accent">Latest Projects</span></h2>
        <p className="proj-sub rv">Selected work — real client designs alongside concept projects that show my style and process.</p>
        <div className={'proj-grid' + (expanded ? ' expanded' : '')} id="projGrid">
          {projectCards.map((c) => (
            <a
              key={c.slug}
              className={'proj-card rv' + (c.hidden ? ' hidden-proj' : '')}
              href={'#/project/' + c.slug}
              aria-label={c.ariaLabel}
            >
              <div className="proj-head"><div className="ph-left"><h3>{c.title}</h3>{c.sample ? <i className="sample-mini">Sample</i> : null}</div><span className="year">{c.year}</span></div>
              {c.coverImage ? (
                <div className="scene"><img src={c.coverImage} alt={c.title} /><span className="open-chip" aria-hidden="true">View Showcase ↗</span></div>
              ) : SCENES[c.scene]}
            </a>
          ))}
        </div>
        <div className="center-row rv"><button className="view-all-btn" id="viewAllBtn" aria-expanded={expanded ? 'true' : 'false'} aria-controls="projGrid" onClick={onToggle}>{expanded ? 'Show Fewer Projects ' : 'View All Projects '}<span className="va-arr" aria-hidden="true">↗</span></button></div>
      </div>
    </section>
  );
}
