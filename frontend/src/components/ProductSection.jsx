import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import API from "../services/api";

function ProductSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      for (let attempt = 0; attempt < 12; attempt++) {
        try {
          const response = await API.get("/api/products");

          if (cancelled) return;

          setProducts(response.data.products || []);
          setError(false);
          setLoading(false);
          return;
        } catch {
          if (cancelled) return;

          if (attempt < 11) {
            await new Promise((resolve) => setTimeout(resolve, 5000));
          }
        }
      }

      if (!cancelled) {
        setError(true);
        setLoading(false);
      }
    };

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="products" id="our-products">
      <div className="our-products">
        <p className="section-label">Curated for you</p>
        Our Products
      </div>

      {loading && (
        <p className="loading-message">
          Preparing your shopping experience. Please wait...
        </p>
      )}

      {error && (
        <p className="error-message">
          Our collection is temporarily unavailable. Please try again shortly.
        </p>
      )}

      {!loading && !error && products.length === 0 && (
        <p>No products available currently.</p>
      )}

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;
