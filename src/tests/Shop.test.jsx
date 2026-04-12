import { render, screen } from "@testing-library/react";
import Shop from "../pages/Shop";
import { getProducts } from "../services/product";
import { CartProvider } from "../context/CartContext";

vi.mock("../services/product", () => ({
    getProducts: vi.fn(),
}));

const renderWithCart = (ui) => {
    return render(
        <CartProvider>
            {ui}
        </CartProvider>
    );
}

describe("Shop", () => {
    test("shows loading state before products load", () => {
        getProducts.mockReturnValue(new Promise(() => {}));

        render(<Shop />);

        expect(screen.getByText(/loading products/i)).toBeInTheDocument();
    })

    test("renders products after successful fetch", async () => {
        getProducts.mockResolvedValue([ 
            {
                id: 1,
                title: "Product One",
                price: 20,
                thumbnail: "image-1.jpg",
            },
            {
                id: 2,
                title: "Product Two",
                price: 30,
                thumbnail: "image-2.jpg",
            }
        ])
        
        renderWithCart(<Shop />);

        expect(await screen.findByText(/product one/i)).toBeInTheDocument();
        expect(screen.getByText(/product two/i)).toBeInTheDocument();
    });

        test("shows error message on fetch failure", async () => {
        getProducts.mockRejectedValue(new Error("Failed to fetch products"));

        renderWithCart(<Shop />);

        expect(await screen.findByText(/failed to fetch products/i)).toBeInTheDocument();
        });
})