import React from "react";
import "./ThemeCake.css";

const cakes = [
  { id: 1, img: "/cake-8.jpg", title: "Strawberry Cake" },
  { id: 2, img: "/img-5.jpg", title: "Vanilla Cake" },
  { id: 3, img: "/img-3.jpg", title: "Chocolate Cake" },
  { id: 4, img: "/pic-1.jpg", title: "Drip Cake" },
  { id: 5, img: "/cake-1.jpg", title: "Designer Cake" },
  { id: 6, img: "/img-2.jpg", title: "Brownie Cake" },

  // 👉 Added 3 more to make 3x3 grid
  { id: 7, img: "/cake-2.jpg", title: "Fruit Cake" },
  { id: 8, img: "/cake-3.jpg", title: "Birthday Cake" },
  { id: 9, img: "/cake-4.jpg", title: "Special Cake" },
];

const ThemeCake = () => {
  return (
    <div className="theme-container">
      <h2 className="heading">Our Cakes</h2>

      <div className="cake-grid">
        {cakes.map((cake) => (
          <div className="cake-card" key={cake.id}>
            <img src={cake.img} alt={cake.title} />
            <h4>{cake.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThemeCake;