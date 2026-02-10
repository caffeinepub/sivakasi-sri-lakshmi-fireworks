export interface CartItem {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  coupon: string | null;
}

export const initialCartState: CartState = {
  items: [],
  coupon: null,
};

export function addItemToCart(state: CartState, item: CartItem): CartState {
  const existingItemIndex = state.items.findIndex((i) => i.id === item.id);

  if (existingItemIndex >= 0) {
    const newItems = [...state.items];
    newItems[existingItemIndex] = {
      ...newItems[existingItemIndex],
      quantity: newItems[existingItemIndex].quantity + item.quantity,
    };
    return { ...state, items: newItems };
  }

  return { ...state, items: [...state.items, item] };
}

export function updateItemQuantity(state: CartState, id: number, quantity: number): CartState {
  const newItems = state.items.map((item) =>
    item.id === id ? { ...item, quantity } : item
  );
  return { ...state, items: newItems };
}

export function removeItemFromCart(state: CartState, id: number): CartState {
  return { ...state, items: state.items.filter((item) => item.id !== id) };
}

export function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function applyCouponToCart(state: CartState, coupon: string): CartState {
  // Simple coupon logic: DIWALI10 gives 10% off
  if (coupon.toUpperCase() === 'DIWALI10') {
    return { ...state, coupon: 'DIWALI10' };
  }
  return state;
}

export function removeCouponFromCart(state: CartState): CartState {
  return { ...state, coupon: null };
}

export function clearCartItems(state: CartState): CartState {
  return { ...state, items: [], coupon: null };
}
