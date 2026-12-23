import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const oldPrice =
    product.discount > 0
      ? (product.price / (1 - product.discount / 100)).toFixed(2)
      : null;

  return (
    <div className="card">
      {product.discount > 0 && <span className="badge sale">Sale</span>}

      <button className="wishlist">♡</button>

      <img src={product.images?.[0]} alt={product.name} />

      <div className="info">
        <h3>{product.name}</h3>

        <p className="price">
          ₹{product.price.toFixed(2)}
          {oldPrice && <span>₹{oldPrice}</span>}
        </p>

        <button
          className="card-btn"
          disabled={product.stock === 0}
          onClick={() => addToCart(product)}
        >
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
