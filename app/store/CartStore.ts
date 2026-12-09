import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string | null;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  /*
  updateQuantity: (productId: string, quantity: number) => void;
  
  getTotalItems: () => number;
  */
}
//set the cart and persist it in local storage using zustand
export const useCartStore = create<CartStore>()(persist((set) => ({ 
  items: [],
  addItem: (item: CartItem) => set((state) => {
    //check if the item is already in the cart
    const existingItem = state.items.find((_item) => _item.productId === item.productId);
    if(existingItem) {
        return {
            items: state.items.map((_item) => _item.productId === item.productId ? { ..._item, quantity: _item.quantity + item.quantity } : _item)
        }
    }
    //if not, add the item to the cart
    return {
        items: [...state.items, item]
    }

  }),
  removeItem: (productId: string) => set((state) => ({
    items: state.items.map((item) => item.productId === productId ? { ...item, quantity: item.quantity - 1 } : item).filter((item) => item.quantity > 0)
  })),
  clearCart: () => set({ items: [] }),
 
}), {name: 'cart-storage'}));