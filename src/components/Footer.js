import React from "react";
import "./Footer.css"; 

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Cột 1 */}
        <div className="footer-column">
          <h4>SẢN PHẨM</h4>
          <ul>
            <li>Giày Nam</li>
            <li>Giày Nữ</li>
            <li>Phụ kiện</li>
            <li>Sale-off</li>
          </ul>
        </div>

        {/* Cột 2 */}
        <div className="footer-column">
          <h4>VỀ CÔNG TY</h4>
          <ul>
            <li>Tuyển dụng</li>
            <li>Liên hệ hợp tác</li>
            <li>Về HungShop</li>
          </ul>
        </div>

        {/* Cột 3 */}
        <div className="footer-column">
          <h4>HỖ TRỢ</h4>
          <ul>
            <li>FAQs</li>
            <li>Chính sách bảo mật</li>
            <li>Chính sách đổi trả</li>
            <li>Tra cứu đơn hàng</li>
          </ul>
        </div>

        {/* Cột 4 */}
        <div className="footer-column">
          <h4>LIÊN HỆ</h4>
          <ul>
            <li>Email góp ý</li>
            <li>Hotline: 1900 6868</li>
          </ul>
        </div>
      </div>

      {/* Mạng xã hội */}
      <div className="footer-social">
        <h4>HUNGSHOP SOCIAL</h4>
        <div className="icons">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-youtube"></i></a>
        </div>
      </div>

      {/* Bản quyền */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} HungShop. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
