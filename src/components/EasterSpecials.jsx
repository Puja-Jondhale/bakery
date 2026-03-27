import React from "react";
import "./EasterSpecials.css";

const products = [
  { id: 1, name: "Choco Egg", price: "₹125", img: "/egg-1.jpg" },
  { id: 2, name: "Egg Set", price: "₹225", img: "/egg-2.jpg" },
  { id: 3, name: "Cupcake", price: "₹175", img: "/cup-8.jpg" },
  { id: 4, name: "Cake", price: "₹550", img: "/egg-3.jpg" },
  { id: 5, name: "Buns", price: "₹200", img: "/pic-6.jpg" },
  { id: 6, name: "Mini Eggs", price: "₹300", img: "/c-2.png" },
  { id: 7, name: "Bunny", price: "₹180", img: "/cup-4.jpg" },
  { id: 8, name: "Cookies", price: "₹220", img: "/c-8.jpg" },
  { id: 9, name: "Hamper", price: "₹750", img: "/egg-5.jpg" },
];

function EasterSpecials() {
  return (
    <div className="container">

      <h2>Easter Specials</h2>
        <p className="cta-text">
          Treat yourself to your favourite Theobroma products or surprise your loved ones with an edible gift.
        </p>
      <div className="grid">
        {products.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.img} alt={item.name} />
            <h4>{item.name}</h4>
            <p>{item.price}</p>
            <button>ORDER ONLINE</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EasterSpecials;