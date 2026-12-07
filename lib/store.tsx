"use client";

import React, { createContext, useContext, useState } from "react";

type AppContextType = {
  cart: any[];
  addToCart: (item: any) => void;
  removeFromCart: (id: string | number) => void;
  clearCart: () => void;
};

const AppContext = createContext<AppContextType>({
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (item: any) => {
    setCart((prev) => [...prev, item]);
  };

  const removeFromCart = (id: string | number) => {
    setCart((prev) => prev.filter((i) => i?.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
