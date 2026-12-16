
import clinic from "../config/clinic";

function Services() {
  return (
    <section className="services" id="services">
      <div className="services-heading">
        <span>WHAT WE OFFER</span>
        <h2>Care that brings out your natural glow.</h2>
        <p>
          Thoughtfully designed treatments to help you
          look and feel your best.
        </p>
      </div>

      <div className="services-grid">
        {clinic.services.map((service) => (
          <div className="service-card" key={service.id}>
            <span className="service-number">
              0{service.id}
            </span>

            <h3>{service.name}</h3>

            <p>{service.description}</p>

            <a href="#appointment">
              Book a consultation ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
