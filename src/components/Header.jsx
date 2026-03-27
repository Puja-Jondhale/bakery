import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <img src="/cake.jpg" alt="Cake Logo" />
        <h2>theobroma</h2>
      </div>

      {/* Hamburger */}
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={toggleMenu}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Nav */}
      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={toggleMenu}>Home</Link>
        <Link to="/about" onClick={toggleMenu}>About</Link>
        <Link to="/menu" onClick={toggleMenu}>Products</Link>
        <Link to="/theme" onClick={toggleMenu}>Cakes</Link>
        <Link to="/contact" onClick={toggleMenu}>Contact</Link>
      </nav>

      {/* Right desktop section */}
      <div className="right">
        <span className="phone">+91 8830580747</span>
        <button className="buy-btn">ORDER ONLINE</button>
      </div>
    </header>
  );
}

export default Header;