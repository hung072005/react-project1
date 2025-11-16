import React, { useEffect, useState } from "react";

function Cart() {
  const [cart, setCart] = useState([]);

  // Lấy dữ liệu giỏ hàng từ LocalStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // Tính tổng tiền
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Xóa sản phẩm
  const removeFromCart = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <div className="container">
      <h2>🛒 Giỏ hàng của tôi</h2>
      {cart.length === 0 ? (
        <p>Giỏ hàng của bạn đang trống.</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Tổng</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.price.toLocaleString()}đ</td>
                  <td>{item.quantity}</td>
                  <td>{(item.price * item.quantity).toLocaleString()}đ</td>
                  <td>
                    <button onClick={() => removeFromCart(item.id)}>❌ Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3>Tổng cộng: {total.toLocaleString()}đ</h3>
        </>
      )}
    </div>
  );
}

export default Cart;
