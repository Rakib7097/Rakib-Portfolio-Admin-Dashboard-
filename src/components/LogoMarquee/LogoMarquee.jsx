// Client logo marquee — rendered inside the hero section's .worked block
// (see Hero.jsx), exactly as in the original markup.
export default function LogoMarquee() {
  return (
    <>
<p>Designing for brands, businesses &amp; creators:</p>
      <div className="logo-row" aria-label="Brands Md. Rakib has designed for">
        <div className="logo-track">
        <span className="logo-item"><img src="assets/logo-cloud-residence.png" alt="Cloud Residence" /></span>
        <span className="logo-item"><img src="assets/logo-fexa-agents.png" alt="Fexa Agents" /></span>
        <span className="logo-item"><img src="assets/logo-uxcraft-studio.png" alt="UXCRAFT Studio" /></span>
        <span className="logo-item"><img src="assets/logo-cloud-it-digital.png" alt="Cloud IT Digital" /></span>
        <span className="logo-item"><img src="assets/logo-web-solutions.png" alt="Web Solutions" /></span>
        <span className="logo-item" aria-hidden="true"><img src="assets/logo-cloud-residence.png" alt="" /></span>
        <span className="logo-item" aria-hidden="true"><img src="assets/logo-fexa-agents.png" alt="" /></span>
        <span className="logo-item" aria-hidden="true"><img src="assets/logo-uxcraft-studio.png" alt="" /></span>
        <span className="logo-item" aria-hidden="true"><img src="assets/logo-cloud-it-digital.png" alt="" /></span>
        <span className="logo-item" aria-hidden="true"><img src="assets/logo-web-solutions.png" alt="" /></span>
        </div>
      </div>
    </>
  );
}
