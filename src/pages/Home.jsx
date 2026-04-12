import { Link } from "react-router-dom";
import "../styles/home.css";

export default function Home() {
    return (
        <main className="home">
        <section className="home-hero">
            <div className="home-hero__content">
            <h1 className="home-hero__title">
                Everything you need
                <br />
                in one store.
            </h1>

            <p className="home-hero__text">
                From electronics to home goods and everyday essentials.
            </p>

            <div className="home-hero__actions">
                <Link to="/shop" className="home-hero__btn home-hero__btn--primary">
                Shop Now
                </Link>
            </div>
            </div>

            <div className="home-hero__visual">
            <div className="home-hero__visual-card home-hero__visual-card--large">
                <span>Featured</span>
            </div>

            <div className="home-hero__visual-card home-hero__visual-card--small top">
                <span>Latest</span>
            </div>

            <div className="home-hero__visual-card home-hero__visual-card--small bottom">
                <span>Selected</span>
            </div>
            </div>
        </section>
        </main>
    );
}
