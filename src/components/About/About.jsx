import { useBooking } from '../../context/BookingContext';

// About Me bento — markup identical to the original site.
export default function About() {
  const { openBooking } = useBooking();
  return (
    <>
{/* About Me */}
  <section className="section wrap" id="about">
    <div className="section-head rv"><span className="label">About Me</span><h2>Design with purpose, <span className="script-accent">made with passion</span></h2></div>
    <div className="about-copy rv"><p>I'm Md. Rakib, a Graphic Designer who turns ideas into visuals people remember. My work centres on brand identity, logo design, social media and print — combining strong typography, balanced colour and clean layout so every design is not just beautiful, but clear and effective for the business behind it.</p></div>
    <div className="bento">
      <div className="bento-orange rv">
        <img src="assets/md-rakib-photo.webp" alt="Portrait of Md. Rakib, Graphic Designer, in a maroon blazer and black turtleneck against a lime-green gradient background" />
        <div className="shade"></div>
        <div className="content">
          <h3>Md. Rakib</h3>
          <p className="role">Graphic Design &amp;<br/>Brand Identity</p>
          <span className="expert-badge">◆ GRAPHIC DESIGNER</span>
          <button className="btn btn-light btn-sm" data-book onClick={() => openBooking()}>Contact Me <span className="arr">→</span></button>
        </div>
      </div>
      <article className="card steps-card rv">
        <h3>3 steps for<br/>your success</h3>
        <ul>
          <li><span className="tick">✓</span>Discover &amp; Brief</li>
          <li><span className="tick">✓</span>Design &amp; Refine</li>
          <li><span className="tick">✓</span>Deliver &amp; Support</li>
        </ul>
      </article>
      <article className="card stat-card rv">
        <span className="brand-mark">R</span>
        <div className="stat-num">✦</div>
        <h4>Brand, Social &amp; Print Design</h4>
        <div className="stat-list">
          <span><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>Delivered On Time</span>
          <span><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>Print-Ready, High-Quality Files</span>
          <span><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinejoin="round"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8L12 3z"/></svg>Client Satisfaction</span>
        </div>
      </article>
    </div>
    <div className="bento-2">
      <article className="card support-card rv">
        <div className="kb" aria-hidden="true"><i>Q</i><i>W</i><i>E</i><i>R</i><i>T</i><i>Y</i><i>A</i><i>S</i><i>D</i><i>F</i><i>G</i><i className="hot">✉ Support</i><i>Z</i><i>X</i><i>C</i><i>V</i><i>B</i></div>
        <h3>Fast, Friendly<br/>Communication</h3>
        <p>Clear updates at every stage — and a reply within 24 hours.</p>
      </article>
      <article className="happy-card rv">
        <div className="pct">★★★★★</div>
        <p>Focused on Happy Clients</p>
        <div className="stars white">★★★★★</div>
      </article>
      <article className="publish-card rv">
        <div className="publish-ui" aria-hidden="true"><span className="publish-btn">Deliver</span><span className="publish-chip">✓ Print-ready files</span><span className="publish-chip">✦ Source files included</span></div>
        <h3>Designs that help brands get noticed</h3>
        <p>From first concept to final files — a clear process that delivers consistent, on-brand visuals for print and digital.</p>
      </article>
    </div>
  </section>
    </>
  );
}
