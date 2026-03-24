import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>Delicious cakes for every occasion!</h1>
        <p>
          Welcome to Cake Delight, where every slice tells a story of love
          and sweetness! We specialize in crafting cakes that make your
          celebrations extra special.
        </p>
        <button className="order-btn">Order Now</button>
      </div>

      <div className="hero-right">
        {/* Use image from public folder */}
        <img src="/photo-1.jpg" alt="cake" />
      </div>
    </section>
  );
}

export default Hero;