import React from "react";
import "./Menu.css";

function Menu() {
  const images = [
    "/cake-1.jpg",
    "/cake-2.jpg",
    "/img-1.jpg",
    "/cake-4.jpg",
    "/cake-5.jpg",
    "/cake-6.jpg",
    "/cake-7.jpg",
    "/cake-8.jpg",
  ];

  return (
    <section className="menu-section">
      <h2 className="menu-title">OUR EXCLUSIVE CAKES</h2>
      <div className="underline"></div>

      <div className="slider">
        <div className="slide-track">
          {/* ORIGINAL */}
          {images.map((img, i) => (
            <img key={i} src={img} alt="cake" />
          ))}

          {/* DUPLICATE */}
          {images.map((img, i) => (
            <img key={"dup1-" + i} src={img} alt="cake" />
          ))}

          {/* EXTRA DUPLICATE for ultra-smoothness */}
          {images.map((img, i) => (
            <img key={"dup2-" + i} src={img} alt="cake" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;