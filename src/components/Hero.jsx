import React from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

function Hero() {
  const navigate = useNavigate(); // hook to navigate programmatically

  const handleOrderNow = () => {
    navigate("/easter-specials"); // go to Easter Specials page
  };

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
        <button
          className="order-btn animate-up delay-2"
          onClick={handleOrderNow} // navigate on click
        >
          Order Now
        </button>
      </div>
    </section>
  );
}

export default Hero;