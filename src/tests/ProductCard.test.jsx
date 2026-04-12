import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

describe("ProductCard", () => {
    test("calls addToCart with selected quantity", async () => {
        const user = userEvent.setup();
        const addToCart = vi.fn();

        const product = {
            id: 1,
            title: "Test Product",
            price: 25,
            thumbnail: "test-image.jpg",
        };

        render(
            <CartContext.Provider value={{ addToCart }}>
                <ProductCard product={product} />
            </CartContext.Provider>
        );

        const input = screen.getByRole("spinbutton");
        await user.clear(input);
        await user.type(input, "3");

        await user.click(screen.getByRole("button", { name: /add to cart/i }));

        expect(addToCart).toHaveBeenCalledWith(product, 3);
    });
});