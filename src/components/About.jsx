import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-container">
      {/* Left Image */}
      <div className="about-image animate-left">
        <img src="/pic-4.jpg" alt="cake" />
      </div>

      {/* Right Content */}
      <div className="about-content animate-right">
        <h2>ABOUT US</h2>
        <div className="underline"></div>

        <p className="delay-1">
          At Cake Delight, we believe that every celebration deserves a touch
          of sweetness. Established with a passion for baking and a love for
          creating unforgettable moments, our shop has been crafting delicious
          cakes that bring joy to every occasion.
        </p>

        <p className="delay-2">
          From classic flavors to custom designs, we combine premium ingredients,
          artistry, and a dash of love to make cakes that not only taste amazing
          but look stunning too.
        </p>

        <p className="delay-3">
          Whether it’s a birthday, wedding, or any special event, we’re here to
          make your celebrations truly delightful. At Cake Delight, your
          happiness is our recipe for success!
        </p>
      </div>
    </section>
  );
}

export default About;