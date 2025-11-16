import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="page home">
      {/* Banner */}
      <section className="hero">
        <img src="./assets/h4.jpg" alt="hero" className="hero-img" />
      </section>

      {/* Bộ sưu tập Black & Black */}
      <section className="collection container">
        <h2>BLACK & BLACK COLLECTION</h2>
        <p className="collection-desc">
          Sự kết hợp hoàn hảo giữa phong cách tối giản và cá tính. Mỗi sản phẩm
          đều được thiết kế tinh tế, mang đậm chất riêng của HungShop.
        </p>

        <div className="collection-list">
          <div className="collection-item">
            <img src="./assets/black1.jpg" alt="Black 1" />
            <h3>Basas BnB Edition</h3>
            <p>1.290.000₫</p>
          </div>

          <div className="collection-item">
            <img src="./assets/h33.webp" alt="Black 2" />
            <h3>Vintas All Black</h3>
            <p>1.150.000₫</p>
          </div>

          <div className="collection-item">
            <img src="./assets/h12.jpg" alt="Black 3" />
            <h3>Urbas Shadow</h3>
            <p>1.090.000₫</p>
          </div>
        </div>
      </section>

      {/* OUTLET SALE */}
      <section className="outlet container">
        <h1>OUTLET SALE</h1>
        <p>
          Danh mục những sản phẩm bán tại "giá tốt hơn" chỉ được bán kênh online
          - Online Only, chúng đã từng làm mưa làm gió một thời gian và hiện
          đang cập nhật thêm các mặt hàng , size đồ.
        </p>
      </section>

      {/* Danh mục mua hàng */}
      <section className="category container">
        <h2>DANH MỤC MUA HÀNG</h2>
        <div className="category-list">
          <div className="category-item">
            <img src="./assets/giaynam.jpg" alt="Giày Nam" />
            <h3>GIÀY NAM</h3>
            <ul>
              <li>New Arrivals</li>
              <li>Best Seller</li>
              <li>Sale-off</li>
            </ul>
          </div>

          <div className="category-item">
            <img src="./assets/giaynu.jpg" alt="Giày Nữ" />
            <h3>GIÀY NỮ</h3>
            <ul>
              <li>New Arrivals</li>
              <li>Best Seller</li>
              <li>Sale-off</li>
            </ul>
          </div>

          <div className="category-item">
            <img src="./assets/sanpham.jpg" alt="Dòng sản phẩm" />
            <h3>DÒNG SẢN PHẨM</h3>
            <ul>
              <li>Basas</li>
              <li>Vintas</li>
              <li>Urbas</li>
              <li>Pattas</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
