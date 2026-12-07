"use client";

import React, { createContext, useContext, useState } from "react";

type Lang = "ar" | "en" | "fr";

type AppContextType = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  cart: any[];
  addToCart: (item: any) => void;
  removeFromCart: (id: string | number) => void;
  clearCart: () => void;
  t: (key: string) => string;
};

const translations: Record<Lang, Record<string, string>> = {
  ar: {
    store: "ورقي",
    cart: "السلة",
    addToCart: "أضف إلى السلة",
    clearCart: "إفراغ السلة",
  },
  en: {
    store: "Wara9i",
    cart: "Cart",
    addToCart: "Add to cart",
    clearCart: "Clear cart",
  },
  fr: {
    store: "Wara9i",
    cart: "Panier",
    addToCart: "Ajouter au panier",
    clearCart: "Vider le panier",
  },
};

const AppContext = createContext<AppContextType>({
  lang: "ar",
  setLang: () => {},
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
  t: (key: string) => key,
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("ar");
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

  const t = (key: string) => {
    return translations[lang]?.[key] ?? key;
  };

  return (
    <AppContext.Provider
      value={{ lang, setLang, cart, addToCart, removeFromCart, clearCart, t }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
