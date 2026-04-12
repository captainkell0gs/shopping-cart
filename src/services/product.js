import shuffleArray from "../utils/shuffle";

export async function getProducts(limit = 16) {
    const response = await fetch("https://dummyjson.com/products?limit=100");

    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }

    const data = await response.json();
    return shuffleArray(data.products).slice(0, limit);
}