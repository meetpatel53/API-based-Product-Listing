import React from "react";

function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>

      <p className="price">
        ₹{Math.round(product.price * 85)}
      </p>

      <button>View Product</button>
    </div>
  );
}

export default ProductCard;