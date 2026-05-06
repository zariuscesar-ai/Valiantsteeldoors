import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { formatCurrency } from '@/api/EcommerceApi';

const CartContext = createContext();

const CART_STORAGE_KEY = 'e-commerce-cart';

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = useCallback((product, variant, quantity, availableQuantity, addOns = {}) => {
    return new Promise((resolve, reject) => {
      if (variant.manage_inventory) {
        // Find if this exact variant with these exact add-ons is already in cart
        const existingItem = cartItems.find(item => 
          item.variant.id === variant.id && 
          JSON.stringify(item.addOns || {}) === JSON.stringify(addOns)
        );
        const currentCartQuantity = existingItem ? existingItem.quantity : 0;
        
        if ((currentCartQuantity + quantity) > availableQuantity) {
          const error = new Error(`Not enough stock for ${product.title} (${variant.title}). Only ${availableQuantity} left.`);
          reject(error);
          return;
        }
      }

      setCartItems(prevItems => {
        const existingItemIndex = prevItems.findIndex(item => 
          item.variant.id === variant.id && 
          JSON.stringify(item.addOns || {}) === JSON.stringify(addOns)
        );

        if (existingItemIndex >= 0) {
          const newItems = [...prevItems];
          newItems[existingItemIndex] = {
            ...newItems[existingItemIndex],
            quantity: newItems[existingItemIndex].quantity + quantity
          };
          return newItems;
        }
        
        return [...prevItems, { product, variant, quantity, addOns }];
      });
      resolve();
    });
  }, [cartItems]);

  const removeFromCart = useCallback((variantId, addOns = {}) => {
    setCartItems(prevItems => prevItems.filter(item => 
      !(item.variant.id === variantId && JSON.stringify(item.addOns || {}) === JSON.stringify(addOns))
    ));
  }, []);

  const updateQuantity = useCallback((variantId, quantity, addOns = {}) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        (item.variant.id === variantId && JSON.stringify(item.addOns || {}) === JSON.stringify(addOns))
          ? { ...item, quantity } 
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const getCartTotal = useCallback(() => {
    if (!cartItems.length) return '$0.00';
    
    const totalCents = cartItems.reduce((total, item) => {
      const basePrice = item.variant.sale_price_in_cents ?? item.variant.price_in_cents ?? 0;
      
      // Calculate add-on prices if any
      let addOnPrice = 0;
      if (item.addOns && item.product.choices) {
        Object.entries(item.addOns).forEach(([choiceId, optionId]) => {
          const choice = item.product.choices.find(c => c.id === choiceId);
          if (choice) {
            const option = choice.options?.find(o => o.id === optionId);
            if (option && option.price_in_cents) {
              addOnPrice += option.price_in_cents;
            }
          }
        });
      }
      
      return total + ((basePrice + addOnPrice) * item.quantity);
    }, 0);

    return formatCurrency(totalCents, cartItems[0].variant.currency_info);
  }, [cartItems]);

  const value = useMemo(() => ({
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
  }), [cartItems, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
};