import React, { useState } from "react";
import "./Theobroma.css";

const Theobroma = () => {
  const [selectedTab, setSelectedTab] = useState("DELIVERY");
  const [location, setLocation] = useState("");

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`);
        },
        (error) => {
          alert("Unable to get your location.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  const handleEnterLocation = () => {
    const userLocation = prompt("Enter your delivery location:");
    if (userLocation) setLocation(userLocation);
  };

  return (
    <div className="theo-container">
      <div className="left-section">
        <img src="/shop.jpg" alt="shop" className="illustration" />
      </div>

      <div className="right-section">
        <div className="tab-container">
          <span
            className={selectedTab === "DELIVERY" ? "active-tab" : "inactive-tab"}
            onClick={() => setSelectedTab("DELIVERY")}
          >
            DELIVERY
          </span>
          <span
            className={selectedTab === "PICKUP" ? "active-tab" : "inactive-tab"}
            onClick={() => setSelectedTab("PICKUP")}
          >
            PICKUP
          </span>
        </div>

        <p className="title-text">Select an option to get started</p>

        <div className="button-group">
          <button className="primary-btn" onClick={handleCurrentLocation}>
            Use my current location
          </button>
          <span className="or-text">OR</span>
          <button className="secondary-btn" onClick={handleEnterLocation}>
            Enter the delivery location
          </button>
        </div>

        {location && (
          <p className="location-display">
            <strong>Selected Location:</strong> {location}
          </p>
        )}
      </div>
    </div>
  );
};

export default Theobroma;