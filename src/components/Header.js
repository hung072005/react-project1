import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import ThemeToggle from "./ThemeToggle";
import"./Header.css";
function Header() {
  const { theme } = useContext(ThemeContext);

  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <img src="/assets/logo.png" alt="HungShop" className="logo" />
          <h1>HungShop</h1>
        </div>
        <div className="header-right">
          <ThemeToggle />
        </div>
        <div className="nav-search">
        <input type="text" placeholder="Tìm kiếm sản phẩm..." />
        <button>🔍</button>
      </div>
      </div>
    </header>
  );
}

export default Header;
