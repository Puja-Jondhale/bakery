import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      
      {/* TOP SECTION */}
      <div className="footer-top">

        {/* Brand */}
        <div className="footer-col">
          <h2 className="logo">theobroma</h2>
          <p>
            Bringing you freshly baked happiness with premium cakes,
            pastries, and desserts made with love.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <span>About Us</span>
          <span>Products</span>
          <span>Speciality Cakes</span>
          <span>Contact</span>
        </div>

        {/* Policies */}
        <div className="footer-col">
          <h3>Policies</h3>
          <span>Privacy Policy</span>
          <span>Terms & Conditions</span>
          <span>Delivery Policy</span>
          <span>Disclaimer</span>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h3>Contact</h3>
          <p>📞 +91 8830580747</p>
          <p>📍 Mumbai, India</p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        © 2026 Theobroma Clone. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;