"use client";
import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { Product } from "./site";

export interface CartItem { slug: string; name: string; price: number; img: string; size: string; qty: number; customName?: string; customNumber?: string; }
export interface Order { ref: string; items: CartItem[]; subtotal: number; delivery: number; total: number; customer: { name: string; phone: string; address: string; area: string; note?: string }; placedAt: string; }
interface Store {
  cart: CartItem[]; wishlist: string[]; drawer: boolean; setDrawer: (b: boolean) => void;
  add: (p: Product, size: string, qty?: number, customName?: string, customNumber?: string) => void;
  remove: (i: number) => void; setQty: (i: number, q: number) => void; clear: () => void;
  toggleWish: (slug: string) => void; count: number; subtotal: number;
}
const Ctx = createContext<Store>(null as unknown as Store);
export const useStore = () => useContext(Ctx);
const load = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [drawer, setDrawer] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setCart(load("rt-cart", [])); setWishlist(load("rt-wish", [])); setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem("rt-cart", JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem("rt-wish", JSON.stringify(wishlist)); }, [wishlist, ready]);

  const add: Store["add"] = (p, size, qty = 1, customName, customNumber) => {
    setCart(prev => {
      const i = prev.findIndex(x => x.slug === p.slug && x.size === size && (x.customName || "") === (customName || "") && (x.customNumber || "") === (customNumber || ""));
      if (i >= 0) { const c = [...prev]; c[i] = { ...c[i], qty: c[i].qty + qty }; return c; }
      return [...prev, { slug: p.slug, name: p.name, price: p.price, img: p.img, size, qty, customName, customNumber }];
    });
    setDrawer(true);
  };
  const value = useMemo<Store>(() => ({
    cart, wishlist, drawer, setDrawer, add,
    remove: i => setCart(c => c.filter((_, x) => x !== i)),
    setQty: (i, q) => setCart(c => c.map((x, xi) => xi === i ? { ...x, qty: Math.max(1, q) } : x)),
    clear: () => setCart([]),
    toggleWish: slug => setWishlist(w => w.includes(slug) ? w.filter(s => s !== slug) : [...w, slug]),
    count: cart.reduce((a, x) => a + x.qty, 0),
    subtotal: cart.reduce((a, x) => a + x.price * x.qty, 0),
  }), [cart, wishlist, drawer]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function saveOrder(o: Order) {
  const all = load<Order[]>("rt-orders", []); all.push(o);
  localStorage.setItem("rt-orders", JSON.stringify(all));
  localStorage.setItem("rt-last-order", JSON.stringify(o));
}
export function nextRef() {
  const all = load<Order[]>("rt-orders", []);
  return "RT-2026-" + String(all.length + 1).padStart(4, "0");
}
export const getOrders = () => load<Order[]>("rt-orders", []);
export const getLastOrder = () => load<Order | null>("rt-last-order", null);
