import { useBooking } from '../../context/BookingContext';

// Final CTA / contact banner — the last section inside <main>. The booking
// modal it opens is ContactModal.jsx in this folder.
export default function Contact() {
  const { openBooking } = useBooking();
  return (
    <>
{/* CTA */}
  <section className="section wrap" id="contact" style={{paddingBottom: '10px'}}>
    <div className="cta rv">
      <span className="slots"><span className="dot"></span>Available for new design projects</span>
      <h2>Have a project in mind? Let's design <span className="script-accent">something memorable</span>.</h2>
      <p>Tell me about your brand or project — I'll reply within 24 hours with next steps and an honest timeline.</p>
      <div className="row">
        <button className="btn btn-white btn-start" data-book onClick={() => openBooking()}>Start a Project <span className="arr">→</span></button>
        <a className="btn" href="#pricing" style={{background: '#1C1C1C', color: '#fff', borderColor: '#2E2E2C', paddingRight: '20px'}}>View packages</a>
      </div>
    </div>
  </section>
    </>
  );
}
