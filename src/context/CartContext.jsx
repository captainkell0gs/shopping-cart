import { createContext, useEffect, useReducer } from 'react';
import PropTypes from 'prop-types';
import { cartReducer, initialCartState, init } from './cartReducer';

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();
export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, initialCartState, init);

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(state.items));
    }, [state.items]);

    const addToCart = (product) => {
        dispatch({ type: 'ADD_ITEM', payload: product });
    };

    const removeFromCart = (id) => {
        dispatch({ type: 'REMOVE_ITEM', payload: { id } });
    };

    const increaseQuantity = (id) => {
        dispatch({ type: 'INCREASE_QTY', payload: { id } });
    };

    const decreaseQuantity = (id) => {
        dispatch({ type: 'DECREASE_QTY', payload: { id } });
    };

    const totalItems = state.items.reduce((total, item) => total + item.quantity, 0);
    const totalPrice = state.items.reduce((total, item) => total + item.price * item.quantity, 0);

    const value = {
        cartItems: state.items,
        totalItems,
        totalPrice,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
    }

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )
}

CartProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

