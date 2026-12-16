/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Fetch_Discounted, Fetch_Popular } from "../redux/action/productAction";
import ProductCard from "./ProductCard";

const CollectionPage = ({ type }) => {
  const dispatch = useDispatch();
  const { popular, popularloading, discounted, discloading } = useSelector(
    (state) => state.Product,
  );
  const isPopular = type === "popular";
  const products = isPopular ? popular : discounted;
  const loading = isPopular ? popularloading : discloading;

  useEffect(() => {
    dispatch(isPopular ? Fetch_Popular() : Fetch_Discounted());
  }, [dispatch, isPopular]);

  return (
    <main className="storefront store-list-page">
      <div className="store-page-intro store-container">
        <p className="store-eyebrow">
          {isPopular ? "THE CROWD FAVORITES" : "GREAT TECH, BETTER PRICES"}
        </p>
        <h1>{isPopular ? "Popular picks." : "Current offers."}</h1>
        <p>
          {isPopular
            ? "See what everyone is loving right now."
            : "Discover more of what you love for less."}
        </p>
      </div>
      <section className="store-container store-collection">
        <div className="store-results-toolbar">
          <span>
            {loading
              ? "Loading products..."
              : `${products?.length || 0} products`}
          </span>
          <Link to="/shop">
            Browse all <ArrowRight size={16} />
          </Link>
        </div>
        {loading ? (
          <div className="store-product-grid">
            {Array.from({ length: 4 }).map((_, index) => (
              <div className="store-card-skeleton" key={index} />
            ))}
          </div>
        ) : products?.length ? (
          <div className="store-product-grid">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                badge={isPopular ? "POPULAR" : undefined}
              />
            ))}
          </div>
        ) : (
          <div className="store-empty">
            <h2>More products are on the way.</h2>
            <Link to="/shop" className="store-text-link">
              Browse all products <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
};

export default CollectionPage;
