import ScrollCarExperience from './components/ScrollCarExperience';

const services = [
  { no: '01', title: 'Dedicated employee transport', copy: 'Vehicles assigned to agreed corporate routes, shifts and service windows.' },
  { no: '02', title: 'Professional driver operations', copy: 'Verified driver documentation, clear conduct expectations and coordinated dispatch.' },
  { no: '03', title: 'Fleet care & continuity', copy: 'Preventive maintenance planning and an arranged third-party backup option.' },
  { no: '04', title: 'Transparent monthly billing', copy: 'Defined kilometre limits, overtime terms and a straightforward monthly invoice.' },
];

export default function Home() {
  return <main>
    <header className="site-nav">
      <a className="brand" href="#top" aria-label="Aerolane home"><span className="brand-mark">A</span><span>AEROLANE<small>CORPORATE MOBILITY</small></span></a>
      <nav><a href="#services">Services</a><a href="#approach">Our approach</a><a href="#fleet">Fleet</a><a className="nav-cta" href="#contact">Partner with us <span>↗</span></a></nav>
    </header>
    <div id="top"><ScrollCarExperience /></div>

    <section className="intro section-pad" id="approach">
      <div className="section-label"><span>01</span> / THE WAY WE MOVE</div>
      <div className="intro-grid"><h2>Not just a ride.<br /><em>A workday that flows.</em></h2><div><p className="large-copy">Your employees deserve a commute that feels organised, comfortable and dependable. We work with businesses to create dedicated transport plans around real shift schedules and real operating needs.</p><a className="text-link" href="#contact">Plan your employee commute <span>↗</span></a></div></div>
    </section>

    <section className="services section-pad" id="services">
      <div className="section-label"><span>02</span> / WHAT WE HANDLE</div>
      <div className="services-heading"><h2>Corporate travel,<br /><em>without the loose ends.</em></h2><p>One accountable transport partner, with the details agreed upfront.</p></div>
      <div className="service-list">{services.map((service) => <article className="service-row" key={service.no}><span className="service-no">{service.no}</span><h3>{service.title}</h3><p>{service.copy}</p><span className="service-arrow">↗</span></article>)}</div>
    </section>

    <section className="fleet section-pad" id="fleet">
      <div className="section-label"><span>03</span> / OUR FLEET APPROACH</div>
      <div className="fleet-panel"><div><p className="eyebrow">A considered starting fleet</p><h2>Compact footprint.<br /><em>Corporate focus.</em></h2><p className="fleet-copy">We are building around efficient CNG sedans for dedicated day-shift employee movement in Pune. Vehicle allocation, route distance, shift timing and service levels are finalised with each client before operations begin.</p><a href="#contact" className="hero-cta">Explore a fleet arrangement <span>↗</span></a></div><div className="fleet-specs"><div><strong>01—03</strong><span>Initial fleet plan</span></div><div><strong>CNG</strong><span>Fuel-efficient operations</span></div><div><strong>PUNE</strong><span>Local corporate focus</span></div></div></div>
    </section>

    <section className="process section-pad">
      <div className="section-label"><span>04</span> / HOW WE START</div>
      <h2>A clear route<br /><em>from brief to booking.</em></h2>
      <div className="process-grid"><div><span>01</span><h3>Understand the requirement</h3><p>Share your employee count, pickup zones, shift timings and expected monthly distance.</p></div><div><span>02</span><h3>Shape the service plan</h3><p>We align vehicle allocation, route scope, kilometre limits, overtime and backup arrangements.</p></div><div><span>03</span><h3>Agree and activate</h3><p>Once the scope and commercial terms are signed, we coordinate onboarding and operations.</p></div></div>
    </section>

    <section className="contact section-pad" id="contact">
      <div className="section-label"><span>05</span> / LET’S TALK BUSINESS</div>
      <div className="contact-grid"><div><p className="eyebrow">For admin, facilities & procurement teams</p><h2>Let’s make<br /><em>the commute work.</em></h2><p className="contact-copy">Tell us what your team needs. We’ll use the details to prepare a practical transport discussion, not a one-size-fits-all pitch.</p></div><form className="enquiry-form" action="mailto:YOUR_BUSINESS_EMAIL@example.com" method="post" encType="text/plain"><label>Company name<input name="Company" placeholder="Your organisation" required /></label><label>Your name<input name="Name" placeholder="Full name" required /></label><label>Work email<input name="Email" type="email" placeholder="name@company.com" required /></label><label>Transport requirement<textarea name="Requirement" placeholder="Shift timings, pickup areas, approximate vehicles required…" rows={4} /></label><button type="submit">Prepare enquiry <span>↗</span></button><small>Before launch, replace the placeholder email in this form with your official business inbox.</small></form></div>
    </section>

    <footer className="footer"><a className="brand" href="#top"><span className="brand-mark">A</span><span>AEROLANE<small>CORPORATE MOBILITY</small></span></a><p>Moving teams. Supporting workdays.</p><span>© {new Date().getFullYear()} AEROLANE. PUNE, INDIA.</span></footer>
  </main>;
}
