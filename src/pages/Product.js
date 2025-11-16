// src/pages/Product.js
import React, { useEffect, useState } from "react";
import "./Product.css";

function Product() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]); // 🛒 lưu giỏ hàng tạm thời

  useEffect(() => {
    //  Lấy danh sách sản phẩm
    fetch(process.env.PUBLIC_URL + "/assets/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Lỗi đọc JSON:", err));

    
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  //  Thêm sản phẩm vào giỏ hàng và lưu vào LocalStorage
  const addToCart = (product) => {
   
       
    const existingItem = cart.find((item) => item.id === product.id);

    let newCart;
    if (existingItem) {
     
      newCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 } //  TĂNG SỐ LƯỢNG
          : item
      );
    } else {
      
      newCart = [...cart, { ...product, quantity: 1 }];
    }
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart)); 
    alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
  };

  
  const buyNow = (product) => {
    alert(`Bạn đã mua "${product.name}" với giá ${product.price.toLocaleString()}₫`);
  };

  return (
    <div className="container product-page">
      <h2>Sản phẩm nổi bật</h2>

      {/* Danh sách sản phẩm */}
      <div className="product-list">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={process.env.PUBLIC_URL + "/assets" + p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p className="price">{p.price.toLocaleString()}₫</p>
            <p className="desc">{p.description}</p>

            <div className="product-buttons">
              <button className="add-btn" onClick={() => addToCart(p)}>🛒 Add to Cart</button>
              <button className="buy-btn" onClick={() => buyNow(p)}>🔥 Buy Now</button>
            </div>
          </div>
        ))}
      </div>

      {/* Giỏ hàng tạm thời hiển thị bên dưới */}
      {cart.length > 0 && (
        <div className="cart-section">
          <h3>🧾 Giỏ hàng của bạn ({cart.length})</h3>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                 {item.name} - {item.price.toLocaleString()}₫  (x{item.quantity})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Product;
