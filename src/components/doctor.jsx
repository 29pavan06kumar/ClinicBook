
import clinic from "../config/clinic";


function Doctor() {
  return (
    <section className="doctor" id="doctor">
      <div className="doctor-image">
        <img
          src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900"
          alt={clinic.doctor.name}
        />
      </div>

      <div className="doctor-content">
        <span className="doctor-label">
          MEET YOUR SPECIALIST
        </span>

        <h2>
          Expertise with a
          <br />
          <span>personal touch.</span>
        </h2>

        <h3>{clinic.doctor.name}</h3>

        <p className="doctor-qualification">
          {clinic.doctor.qualification}
        </p>

        <p className="doctor-description">
          Dedicated to providing thoughtful,
          personalized skin and hair care through
          modern treatments and a patient-first approach.
        </p>

        <div className="doctor-experience">
          ✦ {clinic.doctor.experience}
        </div>

        <a href="#appointment" className="doctor-button">
          Book a Consultation ↗
        </a>
      </div>
    </section>
  );
}

export default Doctor;
