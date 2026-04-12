import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import Navbar from "../components/Navbar"
import { CartContext } from "../context/CartContext"

describe("Navbar", () => {
    test("shows cart item count from context", () => {
        const mockContextValue = {
            cartItems: [
                { id: 1, quantity: 2 },
                { id: 2, quantity: 3 }
            ],
        }

        render(
            <MemoryRouter>
                <CartContext.Provider value={mockContextValue}>
                    <Navbar />
                </CartContext.Provider>
            </MemoryRouter>
        );

        expect(screen.getByLabelText(/cart with 5 items/i)).toBeInTheDocument();
    })
})