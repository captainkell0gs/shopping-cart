import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/navbar.css";

function CartIcon() {
    return (
        <svg
        className="navbar__cart-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        >
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H7" />
        </svg>
    );
    }

    export default function Navbar() {
    const { cartItems } = useContext(CartContext);

    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <header className="navbar">
        <div className="navbar__inner">
            <NavLink to="/" className="navbar__logo">
            ShopEasy
            </NavLink>

            <nav className="navbar__links">
            <NavLink
                to="/"
                className={({ isActive }) =>
                isActive ? "navbar__link navbar__link--active" : "navbar__link"
                }
            >
                Home
            </NavLink>

            <NavLink
                to="/shop"
                className={({ isActive }) =>
                isActive ? "navbar__link navbar__link--active" : "navbar__link"
                }
            >
                Shop
            </NavLink>

            <NavLink
                to="/cart"
                className={({ isActive }) =>
                isActive
                    ? "navbar__link navbar__link--cart navbar__link--active"
                    : "navbar__link navbar__link--cart"
                }
                aria-label={`Cart with ${cartCount} item${cartCount !== 1 ? "s" : ""}`}
            >
                <span className="navbar__cart-icon-wrap">
                <CartIcon />
                <span className="navbar__cart-badge">{cartCount}</span>
                </span>
                <span>Cart</span>
            </NavLink>
            </nav>
        </div>
        </header>
    );
}
