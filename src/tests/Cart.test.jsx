import { render, screen } from "@testing-library/react"
import Cart from "../pages/Cart"
import { CartContext } from "../context/CartContext"

describe("Cart", () => {
    test("shows empty cart message when no items", () => {
        const mockContextValue = {
            cartItems: [],
            increaseQuantity: vi.fn(),
            decreaseQuantity: vi.fn(),
            removeFromCart: vi.fn(),
        };

        render(
            <CartContext.Provider value={mockContextValue}>
                <Cart />
            </CartContext.Provider>
        );

        expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
    });

    test("renders cart items and subtotal", () => {
        const mockContextValue = {
            cartItems: [
                { id: 1, title: "Product One", price: 10, quantity: 2 },
                { id: 2, title: "Product Two", price: 20, quantity: 1 },
            ],
            increaseQuantity: vi.fn(),
            decreaseQuantity: vi.fn(),
            removeFromCart: vi.fn(),
        };

        render(
            <CartContext.Provider value={mockContextValue}>
                <Cart />
            </CartContext.Provider>
        );

        expect(screen.getByText(/product one/i)).toBeInTheDocument();
        expect(screen.getAllByText(/\$40\.00/i)[0]).toBeInTheDocument();
    });
})