import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";
import "../styles/cart.css";

export default function Cart() {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart } =
    useContext(CartContext);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <main className="cart">
      <div className="cart__layout">
        <section className="cart__main">
          <div className="cart__panel">
            <div className="cart__panel-header">
              <h1 className="cart__title">Cart ({totalItems})</h1>
            </div>

            {cartItems.length === 0 ? (
              <div className="cart__empty-state">
                  <p className="cart__empty">Your cart is empty.</p>
                  <Link to="/shop" className="cart__empty-link">
                    Go to shop &rarr;
                  </Link>
              </div>
            ) : (
              <div className="cart__items">
                {cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onIncrease={increaseQuantity}
                    onDecrease={decreaseQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <aside className="cart__sidebar">
          <div className="cart__summary-card">
            <p className="cart__summary-label">Cart Summary</p>

            <div className="cart__summary-row">
              <span>Subtotal</span>
              <strong>${cartTotal.toFixed(2)}</strong>
            </div>

            <button type="button" className="cart__checkout-btn">
              Checkout (${cartTotal.toFixed(2)})
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
