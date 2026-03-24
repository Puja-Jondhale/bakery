import React from "react";
import "./Footer.css"; // ✅ Make sure Footer.css exists in the same folder

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">©2025. All Rights Reserved</div>
      <div className="footer-right">
        <span>Privacy Policy</span>
        <span>•</span>
        <span>Terms &</span>
        <span>•</span>
        <span>Delivery Policy</span>
        <span>•</span>
        <span>Disclaimer</span>
      </div>
    </footer>
  );
}

export default Footer;