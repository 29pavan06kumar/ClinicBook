
import clinic from "../config/clinic";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-label">
          ✦ YOUR SKIN, OUR EXPERTISE
        </span>

        <h1>
          Feel confident
          <br />
          in your <span>own skin.</span>
        </h1>

        <p className="hero-description">
          {clinic.description}
        </p>

        <div className="hero-actions">
          <a href="#appointment" className="hero-primary">
            Book an Appointment ↗
          </a>

          <a href="#services" className="hero-secondary">
            Explore Treatments
          </a>
        </div>

        <div className="hero-trust">
          <div>
            <strong>{clinic.doctor.experience}</strong>
            <span>Expert Care</span>
          </div>

          <div>
            <strong>{clinic.doctor.qualification}</strong>
            <span>Qualified Specialist</span>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900"
          alt="Doctor at a dermatology clinic"
        />

        <div className="hero-image-card">
          <span>✦</span>
          <div>
            <strong>Personalized Care</strong>
            <p>Because every skin is unique.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
