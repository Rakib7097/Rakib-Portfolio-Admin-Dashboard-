import { useEffect, useRef } from 'react';
import { TESTIMONIAL_REPEATS } from '../../data/testimonials';
import { useContent } from '../../context/ContentContext';

// Sample Testimonials marquee — two rows gliding in opposite directions.
// Cards are rendered from src/data/testimonials.js; each row repeats its
// set four times for a seamless loop, with repeats aria-hidden, exactly
// as in the original markup. The effect ports the original
// testimonials.js touch pause/resume.
function AvatarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="8" r="3.6" /><path d="M5.2 19.4c.9-3.2 3.7-5 6.8-5s5.9 1.8 6.8 5" /></svg>
  );
}

function TestimonialCard({ card, hidden }) {
  if (card.variant === 'photo') {
    return (
      <article className={'t-card t-photo ' + card.grad} {...(hidden ? { 'aria-hidden': 'true' } : {})}>
        <div className="stars white">★★★★★</div>
        <q>{card.quote}</q>
        <div className="who"><span className={'avatar ' + card.avatar}><AvatarIcon /></span><div><b>{card.name}</b><span>{card.role}</span></div></div>
      </article>
    );
  }
  return (
    <article className="t-card t-text" {...(hidden ? { 'aria-hidden': 'true' } : {})}>
      <q>{card.quote}</q>
      <div className="stars">★★★★★</div>
      <div className="t-who"><span className={'avatar ' + card.avatar}><AvatarIcon /></span><div><b>{card.name}</b><span>{card.role}</span></div></div>
    </article>
  );
}

export default function Testimonials() {
  const { testimonialRows } = useContent();
  const mqRef = useRef(null);

  useEffect(() => {
    /* Testimonials marquee — pause the glide while the visitor touches or
       presses the rows (hover and keyboard focus pause via CSS), resuming
       shortly after release so the loop stays smooth and premium. */
    const mq = mqRef.current;
    if (!mq) return undefined;
    let t;
    function pause() { mq.classList.add('is-paused'); clearTimeout(t); }
    function resume() { clearTimeout(t); t = setTimeout(() => { mq.classList.remove('is-paused'); }, 700); }
    mq.addEventListener('pointerdown', pause);
    mq.addEventListener('pointerup', resume);
    mq.addEventListener('pointercancel', resume);
    mq.addEventListener('touchstart', pause, { passive: true });
    mq.addEventListener('touchend', resume, { passive: true });
    mq.addEventListener('touchcancel', resume, { passive: true });
    return () => {
      clearTimeout(t);
      mq.removeEventListener('pointerdown', pause);
      mq.removeEventListener('pointerup', resume);
      mq.removeEventListener('pointercancel', resume);
      mq.removeEventListener('touchstart', pause);
      mq.removeEventListener('touchend', resume);
      mq.removeEventListener('touchcancel', resume);
    };
  }, []);

  return (
    <section className="section" id="testimonials">
      <div className="wrap"><div className="section-head rv"><span className="label">Sample Testimonials</span><h2>What <span className="script-accent">Clients Value</span> in My Work</h2><p>These are sample testimonials — example wording showing the kind of feedback this work aims for. They are not quotes from real clients; real client names and feedback will be added here as projects are completed.</p><span className="sample-note">◆ Sample examples — not real client feedback</span></div></div>
      <div className="testi-marquee" id="testiMarquee" ref={mqRef}>
        {testimonialRows.map((row) => (
          <div className="testi-row" key={row.direction}>
            <div className={'testi-track testi-track--' + row.direction}>
              {Array.from({ length: TESTIMONIAL_REPEATS }).flatMap((_, setIdx) =>
                row.cards.map((card, i) => (
                  <TestimonialCard key={setIdx + '-' + i} card={card} hidden={setIdx > 0} />
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
