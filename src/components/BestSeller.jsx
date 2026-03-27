import React from "react";
import "./BestSeller.css";

const products = [
  { id: 1, name: "Fresh Cream Pineapple Cake", img: "/pi-1.jpg" },
  { id: 2, name: "Overload Brownie", img: "/pi-2.jpg" },
  { id: 3, name: "Dense Loaf", img: "/cup-4.jpg" },
  { id: 4, name: "Baked Wada Pao (1 Pc)", img: "/tea-5.jpg" },
  { id: 5, name: "Blueberry Dessert", img: "/tea-2.jpg" },
  { id: 6, name: "Chocolate Pastry", img: "/p-3.jpg" },
  { id: 7, name: "Red Velvet Cake", img: "/red.jpg" },
  { id: 8, name: "Choco Chip Muffin", img: "/cup-7.jpg" },
  { id: 9, name: "Strawberry Jar Cake", img: "/stroberry.jpg" },
  { id: 10, name: "Classic Cheesecake", img: "/p-4.jpg" },
  { id: 11, name: "Cupcake Delight", img: "/cup-5.jpg" },
  { id: 12, name: "Chocolate Truffle Cake", img: "/photo-6.jpg" },
];

function BestSellers() {
  return (
    <div className="best-container">
      <h2 className="title">Our Best Sellers</h2>

      <div className="grid">
        {products.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.img} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BestSellers;