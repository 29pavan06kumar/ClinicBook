
import { useState } from "react";
import clinic from "../config/clinic";
import { sendWhatsAppBooking } from "../utils/whatsapp";

function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendWhatsAppBooking(formData);
  }

  return (
    <section className="appointment" id="appointment">
      <div className="appointment-content">
        <span className="appointment-label">
          YOUR JOURNEY STARTS HERE
        </span>

        <h2>
          Let's take care
          <br />
          <span>of you.</span>
        </h2>

        <p>
          Schedule your consultation with our specialist.
          Fill in your details and continue through WhatsApp.
        </p>

        <div className="appointment-contact">
          <strong>Have questions?</strong>
          <span>{clinic.contact.phone}</span>
        </div>
      </div>

      <form className="appointment-form" onSubmit={handleSubmit}>
        <h3>Book an Appointment</h3>

        <label>Your Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={handleChange}
          pattern="[0-9]{10}"
          title="Enter a 10-digit phone number"
          required
        />

        <label>Select Treatment</label>
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          required
        >
          <option value="">Choose a treatment</option>

          {clinic.services.map((service) => (
            <option key={service.id} value={service.name}>
              {service.name}
            </option>
          ))}
        </select>

        <label>Preferred Date</label>
        <input
          type="date"
          name="date"
          min={new Date().toISOString().split("T")[0]}
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Preferred Time</label>
        <select
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        >
          <option value="">Choose a time</option>
          <option value="10:00 AM">10:00 AM</option>
          <option value="11:00 AM">11:00 AM</option>
          <option value="12:00 PM">12:00 PM</option>
          <option value="02:00 PM">02:00 PM</option>
          <option value="03:00 PM">03:00 PM</option>
          <option value="04:00 PM">04:00 PM</option>
          <option value="05:00 PM">05:00 PM</option>
          <option value="06:00 PM">06:00 PM</option>
        </select>

        <button type="submit">
          Continue with WhatsApp ↗
        </button>

        <small>
          Your appointment request will be sent to the clinic
          through WhatsApp. The clinic will confirm availability.
        </small>
      </form>
    </section>
  );
}

export default Appointment;
