import React, { useState } from "react";
import "./OnlineOrdering.css";
export default function OnlineOrdering() {
  const [option, setOption] = useState("delivery");

  return (
    <div style={styles.page}>
      {/* Left side - Theobroma storefront illustration */}
      <div style={styles.left}>
        <img
          src="/shop.jpg"
          alt="Theobroma Storefront"
          style={styles.image}
        />
      </div>

      {/* Right side - Delivery/Pickup tabs and buttons */}
      <div style={styles.right}>
        <div style={styles.tabContainer}>
          <div
            onClick={() => setOption("delivery")}
            style={{
              ...styles.tab,
              borderBottom: option === "delivery" ? "3px solid #b2d8cd" : "3px solid #ddd",
              fontWeight: option === "delivery" ? "600" : "400",
              color: option === "delivery" ? "#000" : "#555",
            }}
          >
            DELIVERY
          </div>
          <div
            onClick={() => setOption("pickup")}
            style={{
              ...styles.tab,
              borderBottom: option === "pickup" ? "3px solid #b2d8cd" : "3px solid #ddd",
              fontWeight: option === "pickup" ? "600" : "400",
              color: option === "pickup" ? "#000" : "#555",
            }}
          >
            PICKUP
          </div>
        </div>

        <p style={styles.subtitle}>
          <span role="img" aria-label="location">
            📍
          </span>{" "}
          Select an option to get started
        </p>

        <div style={styles.buttonsContainer}>
          <button style={styles.primaryBtn}>Use my current location</button>
          <span style={styles.orText}>OR</span>
          <button style={styles.secondaryBtn}>Enter the delivery location</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    height: "100vh",
    fontFamily: "'Arial', sans-serif",
    backgroundColor: "#e8f1ef",
  },
  left: {
    flex: 1,
    backgroundColor: "#e8f1ef",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    maxWidth: "100%",
    maxHeight: "120%",
    objectFit: "contain",
  },
  right: {
    flex: 1,
    backgroundColor: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
  },
  tabContainer: {
    display: "flex",
    width: "100%",
    maxWidth: "400px",
    borderBottom: "1px solid #ddd",
    marginBottom: "30px",
  },
  tab: {
    flex: 1,
    textAlign: "center",
    padding: "10px 0",
    cursor: "pointer",
    fontSize: "16px",
    letterSpacing: "0.05em",
    userSelect: "none",
  },
  subtitle: {
    fontSize: "18px",
    fontWeight: "500",
    marginBottom: "40px",
    color: "#222",
  },
  buttonsContainer: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    maxWidth: "400px",
  },
  primaryBtn: {
    backgroundColor: "#b2d8cd",
    border: "none",
    borderRadius: "8px",
    padding: "12px 24px",
    fontSize: "14px",
    cursor: "pointer",
    color: "#000",
    flexGrow: 1,
    minWidth: "180px",
    transition: "background-color 0.3s",
  },
  secondaryBtn: {
    backgroundColor: "#d3d3d3",
    border: "none",
    borderRadius: "8px",
    padding: "12px 24px",
    fontSize: "14px",
    cursor: "pointer",
    color: "#000",
    flexGrow: 1,
    minWidth: "150px",
    transition: "background-color 0.3s",
  },
  orText: {
    fontWeight: "600",
    color: "#555",
    fontSize: "14px",
    userSelect: "none",
  },
};