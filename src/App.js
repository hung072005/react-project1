import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Product from "./pages/Product";
import AboutMe from "./pages/AboutMe";
import "./App.css"; 
import Footer from "./components/Footer"; 
import Cart from "./pages/Cart";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Từ khóa tìm kiếm:", searchTerm);
  };

  return (
     <>
      {/* 🔹 Thanh top đen ở trên cùng */}
      <div className="topbar">
        <div className="topbar-right">
           <a href="/cart" className="cart-link">🛒 Giỏ hàng của tôi</a>
          <span>|</span>
          <a href="#">Đăng nhập</a>
          <span>|</span>
          <a href="#">Đăng ký</a>
        </div>
      </div>
      <nav className="navbar">
        {/* Menu */}
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/product">Product</Link>
          <Link to="/about">About Me</Link>
        </div>

        {/* Ô tìm kiếm */}
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Tìm sản phẩm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Tìm</button>
        </form>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
