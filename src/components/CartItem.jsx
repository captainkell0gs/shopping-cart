import PropTypes from "prop-types";

export default function CartItem({
    item,
    onIncrease,
    onDecrease,
    onRemove,
}) {
    return (
        <article className="cart-item">
            <div className="cart-item__image-wrapper">
                <img
                    className="cart-item__image"
                    src={item.thumbnail}
                    alt={item.title}
                />
            </div>

            <div className="cart-item__body">
                <div className="cart-item__details">
                    <h2 className="cart-item__title">{item.title}</h2>
                    <p className="cart-item__stock">In stock</p>
                </div>

                <div className="cart-item__price-block">
                    <p className="cart-item__price">${item.price}</p>
                    <p className="cart-item__total">
                        ${(item.price * item.quantity).toFixed(2)}
                    </p>
                </div>

                <div className="cart-item__footer">
                    <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => onRemove(item.id)}
                    >
                        Remove
                    </button>

                    <div className="cart-item__controls">
                        <button
                            type="button"
                            className="cart-btn cart-btn--muted"
                            onClick={() => onDecrease(item.id)}
                        >
                            −
                        </button>

                        <span className="cart-item__quantity">{item.quantity}</span>

                        <button
                            type="button"
                            className="cart-btn cart-btn--accent"
                            onClick={() => onIncrease(item.id)}
                        >
                            +
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}

CartItem.propTypes = {
    item: PropTypes.shape({
        id: PropTypes.number.isRequired,
        title: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
        image: PropTypes.string.isRequired,
        quantity: PropTypes.number.isRequired,
    }).isRequired,
    onIncrease: PropTypes.func.isRequired,
    onDecrease: PropTypes.func.isRequired,
    onRemove: PropTypes.func.isRequired,
};