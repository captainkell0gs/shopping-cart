import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import PropTypes from "prop-types";
import "../styles/product-card.css";

export default function ProductCard({ product }) {
    const { addToCart } = useContext(CartContext);
    const [quantity, setQuantity] = useState(1);

    function handleDecrease() {
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
    }

    function handleIncrease() {
        setQuantity((prev) => prev + 1);
    }

    function handleChange(e) {
        const value = e.target.value;

        if (value === "") {
        setQuantity("");
        return;
        }

        const parsedValue = Number(value);

        if (Number.isNaN(parsedValue)) {
        return;
        }

        if (parsedValue < 1) {
        setQuantity(1);
        return;
        }

        setQuantity(Math.floor(parsedValue));
    }

    function handleBlur() {
        if (quantity === "" || quantity < 1) {
        setQuantity(1);
        }
    }

    function handleAddToCart() {
        const finalQuantity = quantity === "" ? 1 : quantity;
        addToCart(product, finalQuantity);
        setQuantity(1);
    }

    return (
        <article className="product-card">
        <div className="product-card__image-wrapper">
            <img
            className="product-card__image"
            src={product.thumbnail}
            alt={product.title}
            />
        </div>

        <div className="product-card__content">
            <h2 className="product-card__title">{product.title}</h2>
            <p className="product-card__price">${product.price}</p>

            <div className="product-card__controls">
            <button
                type="button"
                className="quantity-btn"
                onClick={handleDecrease}
            >
                -
            </button>

            <input
                className="quantity-input"
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={handleChange}
                onBlur={handleBlur}
            />

            <button
                type="button"
                className="quantity-btn"
                onClick={handleIncrease}
            >
                +
            </button>
            </div>

            <button
            type="button"
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            >
            Add to Cart
            </button>
        </div>
        </article>
    );
    }

    ProductCard.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.number.isRequired,
        title: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
        thumbnail: PropTypes.string.isRequired,
    }).isRequired,
};