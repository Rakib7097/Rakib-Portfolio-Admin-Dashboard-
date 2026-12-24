import { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../../data/projects';
import { useContent } from '../../context/ContentContext';

// Project showcase page + gallery lightbox — a port of the original
// showcase.js: hash routing (#/project/<slug>), gallery rendering from
// src/data/projects.js, scroll-position restore when going back, and the
// full-screen lightbox with prev/next + keyboard navigation.

function slugFromHash() {
  const m = /^#\/project\/([\w-]+)/.exec(window.location.hash || '');
  return m ? m[1] : null;
}

// Tracks the current showcase route. Returns the open project's slug, or
// null when the main page is showing.
export function useProjectRoute() {
  const [slug, setSlug] = useState(slugFromHash);
  const lastMainY = useRef(0);
  const origTitle = useRef(document.title);

  // Remember the main page's scroll position while the showcase is closed.
  useEffect(() => {
    const onScroll = () => {
      if (!slugFromHash()) lastMainY.current = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onHash = () => setSlug(slugFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // On route change: update the title, and either jump to the top of the
  // showcase or restore the main page's scroll position (the original
  // showMain logic).
  useEffect(() => {
    if (slug) {
      document.title = (PROJECTS[slug]?.title || 'Project') + ' — Showcase | Md. Rakib';
      window.scrollTo(0, 0);
      return;
    }
    document.title = origTitle.current;
    const h = window.location.hash || '';
    const y = lastMainY.current;
    const raf = requestAnimationFrame(() => {
      if (h === '#home' || h === '') { window.scrollTo(0, 0); return; }
      if (h === '#projects') {
        if (y > 40) { window.scrollTo(0, y); }
        else { const ps = document.getElementById('projects'); if (ps) ps.scrollIntoView(); }
        return;
      }
      if (h.length > 1 && h.charAt(1) !== '/') {
        const t = document.getElementById(h.slice(1));
        if (t) { t.scrollIntoView(); return; }
      }
      window.scrollTo(0, y);
    });
    return () => cancelAnimationFrame(raf);
  }, [slug]);

  return slug;
}

export default function Showcase({ slug }) {
  const { projects } = useContent();
  const pvRef = useRef(null);
  const closeRef = useRef(null);
  const [lbIndex, setLbIndex] = useState(null);
  const lastFocus = useRef(null);
  const project = slug ? (projects[slug] || PROJECTS[slug] || null) : null;
  const items = project ? project.images : [];
  const lbOpen = lbIndex !== null && items.length > 0;

  // Re-run the showcase entrance animation whenever a project opens.
  useEffect(() => {
    if (!slug || !pvRef.current) return;
    const pv = pvRef.current;
    pv.classList.remove('enter');
    void pv.offsetWidth;
    pv.classList.add('enter');
    setLbIndex(null);
  }, [slug]);

  const openLB = useCallback((i) => {
    lastFocus.current = document.activeElement;
    setLbIndex(i);
  }, []);

  const closeLB = useCallback(() => {
    setLbIndex(null);
  }, []);

  const stepLB = useCallback((d) => {
    setLbIndex((cur) => (cur === null || !items.length ? cur : (cur + d + items.length) % items.length));
  }, [items.length]);

  // Lightbox open/close side effects: lock body scroll, focus the close
  // button on open, restore focus on close.
  useEffect(() => {
    if (!lbOpen) return undefined;
    document.body.style.overflow = 'hidden';
    if (closeRef.current) closeRef.current.focus();
    return () => {
      document.body.style.overflow = '';
      if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus();
    };
  }, [lbOpen]);

  // Lightbox keyboard navigation.
  useEffect(() => {
    if (!lbOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLB();
      else if (e.key === 'ArrowLeft') stepLB(-1);
      else if (e.key === 'ArrowRight') stepLB(1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lbOpen, closeLB, stepLB]);

  const onGridKey = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const media = e.target.closest ? e.target.closest('[data-open]') : null;
    if (media) { e.preventDefault(); openLB(parseInt(media.getAttribute('data-open'), 10) || 0); }
  };

  const multi = items.length > 1;
  const lbItem = lbOpen ? items[lbIndex] : null;

  return (
    <>
      {/* Project showcase page — premium visitor gallery (embedded designs only, no upload UI) */}
      <div className="pview" id="projectView" ref={pvRef} hidden={!project}>
        <section className="wrap pview-inner">
          <div className="pv-top">
            <a className="back-link" href="#projects" id="pvBack"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5" /><path d="M11 6l-6 6 6 6" /></svg>Back to Projects</a>
          </div>
          <header className="pv-head">
            <p className="pv-cat" id="pvCat">{project ? project.cat : ''}</p>
            <h2 className="pv-title" id="pvTitle">{project ? project.title : ''}</h2>
            <p className="pv-desc" id="pvDesc">{project ? project.desc : ''}</p>
          </header>
          <div className="gal-empty" id="galEmpty" hidden={items.length !== 0}>
            <div className="ge-ic" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="9" cy="9" r="2" /><path d="M21 15l-5-5L5 21" /></svg></div>
            <h3>Designs coming soon</h3>
            <p>New work for this project is being prepared and will appear here soon.</p>
          </div>
          <div
            className={'gal-grid' + (slug === 'ecommerce-product' ? ' is-organic' : '')}
            id="galGrid"
            style={items.length === 0 ? { display: 'none' } : undefined}
            onClick={(e) => {
              const media = e.target.closest ? e.target.closest('[data-open]') : null;
              if (media) openLB(parseInt(media.getAttribute('data-open'), 10) || 0);
            }}
            onKeyDown={onGridKey}
          >
            {items.map((it, i) => (
              <div className="g-item" key={it.src}>
                <div className="g-media" tabIndex={0} role="button" aria-label={'View design ' + (i + 1) + ' full screen'} data-open={i}>
                  <img src={it.src} alt={it.alt} loading="lazy" />
                  <span className="g-view" aria-hidden="true">View ↗</span>
                </div>
              </div>
            ))}
          </div>
          <div className="pv-behance" id="pvBehance" hidden={!project}>
            <a className="btn btn-start" href="https://www.behance.net/rakib7097" target="_blank" rel="noopener noreferrer">View Full Project on Behance <span className="arr" aria-hidden="true">→</span></a>
          </div>
        </section>
      </div>

      {/* Gallery lightbox — full-screen preview */}
      <div
        className={'lb-back' + (lbOpen ? ' open' : '')}
        id="lbBack"
        role="dialog"
        aria-modal="true"
        aria-label="Design preview, enlarged"
        onClick={(e) => { if (e.target === e.currentTarget) closeLB(); }}
      >
        <button className="lb-close" id="lbClose" ref={closeRef} aria-label="Close preview" onClick={closeLB}>✕</button>
        <button className="lb-nav lb-prev" id="lbPrev" aria-label="Previous design" style={{ display: multi ? 'grid' : 'none' }} onClick={() => stepLB(-1)}>‹</button>
        <figure className="lb-fig">
          <div className="lb-wrap" id="lbWrap" key={lbOpen ? lbIndex : 'closed'}>
            {lbItem ? (
              <>
                <img src={lbItem.src} alt={lbItem.alt} />
                <span className="lb-count">{lbIndex + 1} / {items.length}</span>
              </>
            ) : null}
          </div>
        </figure>
        <button className="lb-nav lb-next" id="lbNext" aria-label="Next design" style={{ display: multi ? 'grid' : 'none' }} onClick={() => stepLB(1)}>›</button>
      </div>
    </>
  );
}
