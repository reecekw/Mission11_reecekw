import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

// Define what a "Cart Item" looks like
export interface CartItem {
  bookId: number;
  title: string;
  price: number;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (book: any) => void;
  removeFromCart: (bookId: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Add a book or update quantity if it's already there 
  const addToCart = (book: any) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.bookId === book.bookId);
      if (existingItem) {
        return prevCart.map((item) =>
          item.bookId === book.bookId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { bookId: book.bookId, title: book.title, price: book.price, quantity: 1 }];
    });
  };

  const removeFromCart = (bookId: number) => {
    setCart((prev) => prev.filter((item) => item.bookId !== bookId));
  };

  const clearCart = () => setCart([]);

  // Calculate Subtotals and Totals 
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};