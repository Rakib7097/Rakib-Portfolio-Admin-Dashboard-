import { useEffect } from 'react';
import { useBooking } from '../../context/BookingContext';
import { TOOLS } from '../../data/services';
import { useContent } from '../../context/ContentContext';
import { TOOL_LOGOS } from './toolLogos';

// Services — folder cards + tools marquee. The marquee track renders the
// tool list twice (the original services.js duplicated the track's
// innerHTML for a seamless loop; the rendered result is the same), and
// folder cards toggle their preview fan on tap/click, as before.
export default function Services() {
  const { openBooking } = useBooking();
  const { services } = useContent();

  useEffect(() => {
    // Services folder cards: tap/click toggles the preview fan (hover covers fine pointers)
    const cards = document.querySelectorAll('.fcard');
    const onClick = (e) => { e.currentTarget.classList.toggle('fan'); };
    cards.forEach((card) => card.addEventListener('click', onClick));
    return () => cards.forEach((card) => card.removeEventListener('click', onClick));
  }, [services]);

  return (
    <section className="section wrap" id="services">
      <div className="section-head rv">
        <span className="label label-dark">My Services</span>
        <h2>Design services that <span className="script-accent">help your brand</span> stand out.</h2>
        <p>From a first logo to a complete visual identity and everyday social content — thoughtful graphic design that looks professional everywhere your brand appears.</p>
      </div>
      <div className="svc-actions rv">
        <button className="btn btn-dark btn-start" data-book onClick={() => openBooking()}>Start a Project <span className="arr">→</span></button>
        <div className="tools" aria-label="Tools I work with">
          <div className="tools-track" id="toolsTrack">
            {[...TOOLS, ...TOOLS].map((name, i) => (
              <span className="tool" key={name + '-' + i}><span className="t-logo" aria-hidden="true">{TOOL_LOGOS[name]}</span>{name}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="svc-fgrid">
        {services.map((svc) => (
          <article className="fcard rv" key={svc.title}>
            <div className="folder" aria-hidden="true">
              <div className="fback"></div>
              {svc.sheets.map((sh) => (
                <div className={'fsheet ' + sh.cls} key={sh.cls}>
                  <img src={sh.src} alt="" loading="lazy" {...(sh.filter ? { style: { filter: sh.filter } } : {})} />
                </div>
              ))}
              <div className="ffront"></div>
            </div>
            <h3>{svc.title}</h3>
            <p>{svc.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
