import { useState } from "react";
import { useCart } from "../context/CartContext";
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const scrollToCollection = () => {
    document.getElementById("our-products")?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo">KHR</div>

      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`nav-right ${menuOpen ? "open" : ""}`}>
        <ul className="nav-links">
          <li>
            <a href="#our-products" onClick={scrollToCollection}>
              Collection
            </a>
          </li>

          <li>
            <a href="/about">About</a>
          </li>

          <li>
            <a href="/search">Search</a>
          </li>
        </ul>

        <div className="nav-bag">
          <a href="/login" className="login">
            Login
          </a>

          <span className="bag-wrapper">
            <a href="/cart">👜</a>
            <span className="cart-badge">{cartCount}</span>
          </span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
