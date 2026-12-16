
import clinic from "../config/clinic";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-heading">
        <span>VISIT OUR CLINIC</span>
        <h2>We're here for you.</h2>
      </div>

      <div className="contact-grid">
        <div>
          <span>OUR LOCATION</span>
          <h3>{clinic.contact.address}</h3>
        </div>

        <div>
          <span>CALL US</span>
          <h3>{clinic.contact.phone}</h3>
        </div>

        <div>
          <span>OPENING HOURS</span>
          <h3>{clinic.timings.weekdays}</h3>
          <p>Sunday: {clinic.timings.sunday}</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
