import React from "react";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-img">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="price">{product.price.toLocaleString("vi-VN")} VNĐ</p>
        <p className="desc">{product.description}</p>
      </div>
    </div>
  );
}

export default ProductCard;
