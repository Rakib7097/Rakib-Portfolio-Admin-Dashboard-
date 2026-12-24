import { SKILL_LOGOS } from './skillLogos';

// Skills & Expertise. The "Design Software I Work With" chips are rendered
// from the list below (logos in skillLogos.jsx, keyed by tool name); the
// rest of the section is the original markup unchanged.
const SKILL_TOOLS = [
  { name: 'Photoshop', label: 'Adobe Photoshop', cls: 'brand-ic' },
  { name: 'Illustrator', label: 'Adobe Illustrator', cls: 'brand-ic' },
  { name: 'Figma', label: 'Figma', cls: 'brand-ic figma' },
  { name: 'Canva', label: 'Canva', cls: 'brand-ic' },
  { name: 'ChatGPT', label: 'ChatGPT', cls: 'brand-ic' },
  { name: 'Gemini', label: 'Gemini', cls: 'brand-ic' },
  { name: 'Claude', label: 'Claude', cls: 'brand-ic' },
  { name: 'Muse AI', label: 'Muse AI', cls: 'brand-ic' },
];

export default function Skills() {
  return (
    <>
{/* Skills */}
  <section className="section wrap" id="skills">
    <div className="section-head rv"><span className="label">My Skills</span><h2><span className="script-accent">Tools &amp; expertise</span> I design with</h2><p>Strong craft in the industry-standard tools, paired with the design fundamentals that make visuals work.</p></div>
    <div className="skills-grid">
      <article className="card skill-card rv">
        <div className="skill-card-head">
          <span className="skill-ic lime" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg></span>
          <h3>Design Software I Work With</h3>
          <span className="skill-count">8 tools</span>
        </div>
        <div className="expertise">
          {SKILL_TOOLS.map((t) => (
            <span key={t.name}><span className={t.cls} aria-hidden="true">{SKILL_LOGOS[t.name]}</span>{t.label}</span>
          ))}</div>
        <p className="skill-desc">Vector work in Illustrator, image work in Photoshop, and quick collaborative design in Figma and Canva — plus AI tools like ChatGPT, Gemini, Claude and Muse AI to spark ideas and explore fresh concepts — the right tool for each project.</p>
      </article>
      <article className="card skill-card rv">
        <div className="skill-card-head">
          <span className="skill-ic dark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/></svg></span>
          <h3>Design Expertise</h3>
          <span className="skill-count">15 skills</span>
        </div>
        <div className="expertise">
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 7-7 11L5 10l7-7z"/><path d="M5 10h14"/></svg></span>Logo Design</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M5.8 16.6c.7-1.6 1.8-2.4 3.2-2.4s2.5.8 3.2 2.4M14.5 9.5H17M14.5 13H17"/></svg></span>Brand Identity</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 5.5v-2h15v2M12 3.5v17M8.5 20.5h7"/></svg></span>Typography</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="8.5"/><circle cx="8.8" cy="10" r="1.15" fill="currentColor" stroke="none"/><circle cx="12.2" cy="7.8" r="1.15" fill="currentColor" stroke="none"/><circle cx="15.4" cy="10.4" r="1.15" fill="currentColor" stroke="none"/><path d="M9.5 16.8c.8.5 1.6.7 2.5.7"/></svg></span>Colour Theory</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M3.5 9.5h17M9.5 9.5v11"/></svg></span>Layout &amp; Composition</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5.5" r="2.8"/><circle cx="6" cy="12" r="2.8"/><circle cx="18" cy="18.5" r="2.8"/><path d="M8.5 10.8l7-4M8.5 13.2l7 4"/></svg></span>Social Media Graphics</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 9V3.5h11V9"/><rect x="3.5" y="9" width="17" height="7.5" rx="2"/><path d="M6.5 13.5h11v7h-11z"/></svg></span>Print Design</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8.5 4.5v9L12 21l-8.5-4.5v-9L12 3z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/></svg></span>Packaging</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 19L15.5 8.5"/><path d="M16.5 3.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8L14 6l1.8-.7.7-1.8z"/><path d="M19.5 11.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5.5-1.3z"/></svg></span>Photo Retouching</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 16.5l5.5-5.5 3.5 3.5 7.5-7.5"/><path d="M14.5 7H20v5.5"/></svg></span>Marketing Design</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5.5h14M8 12h8M10.5 18.5h3"/></svg></span>Visual Hierarchy</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3.5h13.5v17H6.5A1.5 1.5 0 0 1 5 19V3.5z"/><path d="M5 19a1.5 1.5 0 0 1 1.5-1.5h12"/><path d="M9 8h5.5"/></svg></span>Brand Guidelines</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/></svg></span>AI Creative Production</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l4.5 9L12 21l-4.5-9L12 3z"/><circle cx="12" cy="11" r="1.6"/></svg></span>AI-Powered Design</span>
          <span><span className="skill-ic-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/></svg></span>AI Creative Solutions</span>
        </div>
        <p className="skill-desc">Every project starts with the idea and audience first — then colour, type and layout are chosen to support it, so the final design is both beautiful and purposeful.</p>
      </article>
    </div>
  </section>
    </>
  );
}
