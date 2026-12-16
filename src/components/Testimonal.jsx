
const testimonials = [
  {
    name: "Priya R.",
    treatment: "Skin Treatment",
    review:
      "The entire experience was wonderful. The doctor explained everything clearly and made me feel comfortable.",
  },
  {
    name: "Rahul M.",
    treatment: "Hair Consultation",
    review:
      "Very professional service and a welcoming environment. Booking my appointment was also very easy.",
  },
  {
    name: "Sneha K.",
    treatment: "Skin Rejuvenation",
    review:
      "I appreciated the personalized attention and the clear explanation of my treatment options.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonials-heading">
        <span>CLIENT EXPERIENCES</span>
        <h2>Kind words, lasting confidence.</h2>
        <p>Experiences from people who visited our clinic.</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <article className="testimonial-card" key={index}>
            <div className="testimonial-stars">★★★★★</div>

            <p>"{item.review}"</p>

            <div className="testimonial-author">
              <strong>{item.name}</strong>
              <span>{item.treatment}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
