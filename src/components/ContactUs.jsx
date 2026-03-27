import "./ContactUs.css";

const ContactUs = () => {
  return (
    <section className="contact-section">

      <h2 className="contact-title">Contact Us</h2>
      <p className="contact-subtitle">
        We'd love to hear from you. Reach out for orders, queries or feedback.
      </p>

      <div className="contact-card">

        {/* LEFT */}
        <div className="contact-info">
          <h3>Get in Touch</h3>

          <p>📍 Thane, Maharashtra, India</p>
          <p>📞 +91 8830580747</p>
          <p>✉️ email@gmail.com</p>
          <p>⏰ Mon - Sat: 10 AM – 10 PM</p>
          <p>🌐 www.cakeshop.com</p>
        </div>

        {/* RIGHT */}
        <form className="contact-form">
          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />
          <textarea placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>
        </form>

      </div>
    </section>
  );
};

export default ContactUs;