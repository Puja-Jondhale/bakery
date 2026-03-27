import "./Menu.css";

export default function Menu() {
  const images = [
    "/cake-1.jpg","/cake-2.jpg","/img-1.jpg","/cake-4.jpg",
    "/cake-5.jpg","/cake-6.jpg","/cake-7.jpg","/cake-8.jpg"
  ];

  return (
    <section className="menu-section">
      <h2>OUR EXCLUSIVE CAKES</h2>

      <div className="slider">
        <div className="slide-track">
          {[...images, ...images].map((img, i) => (
            <img key={i} src={img} alt="" />
          ))}
        </div>
      </div>
    </section>
  );
}