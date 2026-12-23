import { createContext, useContext, useEffect, useState } from "react";

import API from "../services/api";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check authentication and load cart
  useEffect(() => {
    const initializeCart = async () => {
      try {
        await API.get("/api/auth/me");

        setIsAuthenticated(true);

        const response = await API.get("/api/cart");

        setCart(response.data.cart || []);
      } catch (error) {
        setIsAuthenticated(false);
        setCart([]);
      } finally {
        setLoading(false);
      }
    };

    initializeCart();
  }, []);

  // Save cart to backend
  const saveCart = async (updatedCart) => {
    if (!isAuthenticated) return;

    try {
      await API.put("/api/cart", {
        cart: updatedCart,
      });
    } catch (error) {
      console.error("Cart synchronization failed:", error);
    }
  };

  // Add product
  const addToCart = async (product) => {
    if (!isAuthenticated) {
      alert("Please login to add products to your cart.");
      return;
    }

    const existing = cart.find((item) => item.id === product._id);

    let updatedCart;

    if (existing) {
      if (existing.quantity >= product.stock) {
        alert("Maximum available stock reached.");
        return;
      }

      updatedCart = cart.map((item) =>
        item.id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    } else {
      if (product.stock < 1) {
        alert("Product is out of stock.");
        return;
      }

      updatedCart = [
        ...cart,
        {
          id: product._id,
          name: product.name,
          price: String(product.price),
          image: product.images?.[0] || "",
          quantity: 1,
        },
      ];
    }

    setCart(updatedCart);
    await saveCart(updatedCart);
  };

  // Change quantity
  const changeQuantity = async (id, delta) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + delta,
            }
          : item,
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
    await saveCart(updatedCart);
  };

  // Remove product
  const removeFromCart = async (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);

    setCart(updatedCart);
    await saveCart(updatedCart);
  };

  // Total quantity
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Subtotal
  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        subtotal,
        loading,
        isAuthenticated,
        addToCart,
        changeQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
