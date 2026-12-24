import { useBooking } from '../../context/BookingContext';
import { useContent } from '../../context/ContentContext';

// Pricing packages — rendered from src/data/packages.js. Clicking a plan's
// "Start a Project" opens the contact modal with that package pre-selected.
export default function Pricing() {
  const { openBooking } = useBooking();
  const { packages } = useContent();
  return (
    <section className="section wrap" id="pricing">
      <div className="section-head rv"><span className="label">Packages</span><h2>Design <span className="script-accent">Packages</span></h2></div>
      <div className="price-grid">
        {packages.map((p) => (
          <article className={'plan rv' + (p.dark ? ' dark' : '')} key={p.name}>
            <span className="p-name">{p.name}{p.popular ? <span className="pop">MOST POPULAR</span> : null}</span>
            <div className="p-price" style={{ fontSize: '32px' }}>{p.priceLabel || 'Get a Quote'}</div>
            <p className="p-desc">{p.desc}</p>
            <button className={'btn btn-sm btn-start ' + (p.dark ? 'btn-white' : 'btn-dark')} data-book data-plan={p.name} onClick={() => openBooking(p.name)}>Start a Project <span className="arr">→</span></button>
            <div className="feat"><p>Features included:</p><ul>
              {p.features.map((f) => (
                <li key={f}><span className="ck">✓</span>{f}</li>
              ))}
            </ul></div>
          </article>
        ))}
      </div>
    </section>
  );
}
