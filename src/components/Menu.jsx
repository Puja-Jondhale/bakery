import React from "react";
import "./Menu.css";

function Menu() {
  return (
    <div className="menu-section">
      <h2 className="menu-title">OUR EXCLUSIVE CAKE</h2>
      <div className="underline"></div>

      <div className="menu-container">
        <div className="menu-card">
          <img src="/pic-9.jpg" alt="Cakes" />
          <p>Cakes</p>
        </div>

        <div className="menu-card">
          <img src="/cake-9.jpg" alt="Pastry" />
          <p>Pastry</p>
        </div>

        <div className="menu-card">
          <img src="/photo-9.jpg" alt="Chocolates" />
          <p>Chocolates</p>
        </div>
      </div>
    </div>
  );
}

export default Menu;