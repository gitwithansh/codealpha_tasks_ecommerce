import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cart')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(product, qty = 1) {
    setCart(prev => {
      const found = prev.find(p => p.product === product._id);
      if (found) return prev.map(p => p.product === product._id ? { ...p, qty: p.qty + qty } : p);
      return [...prev, { product: product._id, name: product.name, price: product.price, image: product.image, qty }];
    });
  }

  function removeFromCart(productId) {
    setCart(prev => prev.filter(p => p.product !== productId));
  }

  function updateQty(productId, qty) {
    setCart(prev => prev.map(p => p.product === productId ? { ...p, qty } : p));
  }

  function clearCart() {
    setCart([]);
  }

  const value = { cart, addToCart, removeFromCart, updateQty, clearCart };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
