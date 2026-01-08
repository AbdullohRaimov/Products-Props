import React from "react";
import "./Card.css";

function Card({ bgColor, btnColor }) {
  return (
    <div className="card" style={{ backgroundColor: bgColor }}>
      <i className="fa-regular fa-heart card-heart"></i>
      
      <div className="card-image-wrapper">
        <img className="card-image" src="/nike.png" alt="Nike Shoe" />
      </div>
      
      <div className="card-content">
        <h2 className="card-title">NIKE AIR FORCE 1 ‘07 (white/black)</h2>
        <p className="card-price">$89.99</p>
        <p className="card-description">
          I lost left shoe, don’t need this one anymore. Please buy it.
        </p>
        
        <button className="card-button" style={{ backgroundColor: btnColor }}>
          <i className="fa-solid fa-cart-shopping"></i>
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default Card;