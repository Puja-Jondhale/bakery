import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <img src="/cake.jpg" alt="Cake Logo" className="logo-img" />
      </div>

      {/* Hamburger for mobile */}
      <div className="hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Navigation */}
      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={toggleMenu}>Home</Link>
        <Link to="/about" onClick={toggleMenu}>About</Link>
        <Link to="/Menu" onClick={toggleMenu}>Menu</Link>
        <Link to="/ThemeCake" onClick={toggleMenu}>Theme Cake</Link>
        <Link to="/ContactUs" onClick={toggleMenu}>Contact Us</Link>
      </nav>

      {/* Right section for desktop */}
      <div className="right">
        <span className="phone">+91 8830580747</span>
        <button className="buy-btn">Buy Now</button>
      </div>
    </header>
  );
}

export default Header;