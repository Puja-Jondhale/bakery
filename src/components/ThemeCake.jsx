import React from "react";
import "./ThemeCake.css";

const cakes = [
  { id: 1, img: "/photo-1.jpg", title: "Strawberry Cake" },
  { id: 2, img: "/photo-2.jpg", title: "Vanilla Cake" },
  { id: 3, img: "/photo-3.jpg", title: "Chocolate Cake" },
  { id: 4, img: "/photo-4.jpg", title: "Drip Cake" },
  { id: 5, img: "/photo-5.jpg", title: "Designer Cake" },
  { id: 6, img: "/photo-6.jpg", title: "Brownie Cake" },
  { id: 7, img: "/photo-7.jpg", title: "Fruit Cake" },
  { id: 8, img: "/photo-8.jpg", title: "Birthday Cake" },
  { id: 9, img: "/photo-9.jpg", title: "Special Cake" },
];

const ThemeCake = () => {
  return (
    <section className="theme-container">
      <h2 className="heading">Our Cakes</h2>
      <div className="cake-grid">
        {cakes.map((cake) => (
          <div className="cake-card" key={cake.id}>
            <img src={cake.img} alt={cake.title} />
            <h4>{cake.title}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ThemeCake;