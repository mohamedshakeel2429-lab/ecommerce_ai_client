import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { cartApi, productApi } from "../api";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  // Fetch cart from API
  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart([]);
      setCartCount(0);
      return;
    }
    
    try {
      setLoading(true);
      const response = await cartApi.getCart();
      const cartData = response.data.data.cart;
      setCart(cartData?.items || []);
      setCartCount(cartData?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0);
    } catch (error) {
      console.error("Failed to fetch cart:", error);
      setCart([]);
      setCartCount(0);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Fetch products from API
  const fetchProducts = useCallback(async (params = {}) => {
    try {
      setProductsLoading(true);
      const response = await productApi.getAll(params);
      setProducts(response.data.data.products || []);
    } catch (error) {
      console.error("Failed to fetch products:", error);
      setProducts([]);
    } finally {
      setProductsLoading(false);
    }
  }, []);

  // Add item to cart
  const addToCart = async (productId, quantity = 1) => {
    if (!isAuthenticated) {
      return { success: false, error: "Please login to add items to cart" };
    }
    
    try {
      setLoading(true);
      const response = await cartApi.addToCart(productId, quantity);
      const cartData = response.data.data.cart;
      setCart(cartData?.items || []);
      setCartCount(cartData?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0);
      return { success: true };
    } catch (error) {
      console.error("Failed to add to cart:", error);
      return { 
        success: false, 
        error: error.response?.data?.message || "Failed to add item to cart" 
      };
    } finally {
      setLoading(false);
    }
  };

  // Remove item from cart
  const removeFromCart = async (productId) => {
    try {
      setLoading(true);
      const response = await cartApi.removeFromCart(productId);
      const cartData = response.data.data.cart;
      setCart(cartData?.items || []);
      setCartCount(cartData?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0);
      return { success: true };
    } catch (error) {
      console.error("Failed to remove from cart:", error);
      return { 
        success: false, 
        error: error.response?.data?.message || "Failed to remove item" 
      };
    } finally {
      setLoading(false);
    }
  };

  // Update item quantity
  const updateQuantity = async (productId, quantity) => {
    try {
      setLoading(true);
      const response = await cartApi.updateQuantity(productId, quantity);
      const cartData = response.data.data.cart;
      setCart(cartData?.items || []);
      setCartCount(cartData?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0);
      return { success: true };
    } catch (error) {
      console.error("Failed to update quantity:", error);
      return { 
        success: false, 
        error: error.response?.data?.message || "Failed to update quantity" 
      };
    } finally {
      setLoading(false);
    }
  };

  // Clear cart
  const clearCart = async () => {
    try {
      setLoading(true);
      await cartApi.clearCart();
      setCart([]);
      setCartCount(0);
      return { success: true };
    } catch (error) {
      console.error("Failed to clear cart:", error);
      return { 
        success: false, 
        error: error.response?.data?.message || "Failed to clear cart" 
      };
    } finally {
      setLoading(false);
    }
  };

  // Calculate totals
  const subtotal = cart.reduce((acc, item) => {
    const price = item.product?.price || 0;
    return acc + (price * item.quantity);
  }, 0);
  
  const shipping = subtotal > 500 ? 0 : 25;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  return (
    <CartContext.Provider value={{
      cart,
      cartCount,
      products,
      productsLoading,
      loading,
      subtotal,
      shipping,
      tax,
      total,
      fetchCart,
      fetchProducts,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
};
