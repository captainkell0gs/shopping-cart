import { useEffect, useState } from "react";
import { getProducts } from "../services/product";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import ProductCard from "../components/ProductCard";
import "../styles/shop.css";

export default function Shop() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadProducts() {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);

    return (
        <main className="shop">
            <div className="shop__header">
                <div>
                    <h1 className="shop__title">Shop</h1>
                    <p className="shop__text">Browse and add products to your cart.</p>
                </div>
            </div>

            {loading && (
                <div className="shop__status">
                    <Loading />
                </div>
            )}

            {error && (
                <div className="shop__status">
                    <ErrorMessage message={error} />
                </div>
            )}

            {!loading && !error && (
                <div className="products-grid">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </main>
    );
}
