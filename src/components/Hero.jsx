import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url('/cake-7.jpg')` }}
    >
      <div className="hero-content">
        <h1 className="animate-up">Delicious cakes for every occasion!</h1>
        <p className="animate-up delay-1">
          Welcome to Cake Delight, where every slice tells a story of love
          and sweetness! We specialize in crafting cakes that make your
          celebrations extra special.
        </p>
        <button className="order-btn animate-up delay-2">Order Now</button>
      </div>
    </section>
  );
}

export default Hero;