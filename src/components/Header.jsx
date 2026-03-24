import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <img src="/cake.jpg" alt="Cake Logo" className="logo-img" />
      </div>

      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/Menu">Menu</Link>
        <Link to="/ThemeCake">Theme Cake</Link>
        <Link to="/ContactUs">Contact Us</Link>
      </nav>

      <div className="right">
        <span className="phone">+91 8830580747</span>
        <button className="buy-btn">Buy Now</button>
      </div>
    </header>
  );
}

export default Header;