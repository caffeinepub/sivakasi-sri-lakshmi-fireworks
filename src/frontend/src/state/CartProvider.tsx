import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  CartState,
  CartItem,
  initialCartState,
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart,
  calculateTotal,
  applyCouponToCart,
  removeCouponFromCart,
  clearCartItems,
} from './cart';

interface CartContextType {
  items: CartItem[];
  coupon: string | null;
  addItem: (item: CartItem) => void;
  updateQuantity: (id: number, quantity: number) => void;
  removeItem: (id: number) => void;
  getTotal: () => number;
  applyCoupon: (coupon: string) => void;
  removeCoupon: () => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'srilakshmi-cart';

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CartState>(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? JSON.parse(stored) : initialCartState;
    } catch {
      return initialCartState;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save cart to localStorage:', error);
    }
  }, [state]);

  const addItem = (item: CartItem) => {
    setState((prev) => addItemToCart(prev, item));
  };

  const updateQuantity = (id: number, quantity: number) => {
    setState((prev) => updateItemQuantity(prev, id, quantity));
  };

  const removeItem = (id: number) => {
    setState((prev) => removeItemFromCart(prev, id));
  };

  const getTotal = () => {
    return calculateTotal(state.items);
  };

  const applyCoupon = (coupon: string) => {
    setState((prev) => applyCouponToCart(prev, coupon));
  };

  const removeCoupon = () => {
    setState((prev) => removeCouponFromCart(prev));
  };

  const clearCart = () => {
    setState((prev) => clearCartItems(prev));
  };

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        coupon: state.coupon,
        addItem,
        updateQuantity,
        removeItem,
        getTotal,
        applyCoupon,
        removeCoupon,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
