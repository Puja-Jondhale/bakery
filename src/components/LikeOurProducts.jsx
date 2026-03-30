import React from "react";
import { useNavigate } from "react-router-dom";
import "./LikeOurProducts.css";

export default function LikeOurProducts() {
  const navigate = useNavigate();

  return (
    <section className="cta-section">
      <div className="cta-container">
        <h2 className="cta-title">Like Our Products?</h2>
        <p className="cta-text">
          Treat yourself to your favourite Theobroma products or surprise your loved ones with an edible gift.
        </p>
        <button
          className="cta-btn"
          onClick={() => navigate("/theobroma")} // ✅ Correct route
        >
          ORDER ONLINE
        </button>
      </div>
    </section>
  );
}