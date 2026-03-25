import React from "react";
import "./ContactUs.css";

const ContactUs = () => {
  return (
    <div className="contact-container">
      {/* HEADLINE */}
      <h2 className="contact-headline">CONTACT US</h2>

      {/* MAIN BOX */}
      <div className="contact-box">
        {/* LEFT SIDE */}
        <div className="contact-left">
          <p>📍 Thane, Maharashtra, 543222</p>
          <p>✉️ email@gmail.com</p>
          <p>⏰ Monday - Saturday: 10:00 AM - 10:00 PM</p>
          <p>⏰ Sunday Closed</p>
          <p>🌐 www.cakeshop.com</p>
        </div>

        {/* RIGHT SIDE */}
        <div className="contact-right">
          <input type="text" placeholder="Your Full Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Submit</button>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;