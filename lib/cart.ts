"use client";

import { useSyncExternalStore } from "react";
// Lines carry a snapshot of what the shopper saw (name, price, image, stock) so the
// cart works without re-reading the catalog.
export type CartItem = {
  id: string;
  name: string;
  image: string;
  price: number;
  stock?: number;
  quantity: number;
  size?: string;
  color?: string;
};

const KEY = "markomed-cart-v2";
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();
let cache: { raw: string | null; items: CartItem[] } = { raw: null, items: EMPTY };

export const lineKey = (item: CartItem) => [item.id, item.size, item.color].join("|");

function read(): CartItem[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return cache.items;
  }
  if (raw !== cache.raw) {
    let items = EMPTY;
    try {
      const parsed = JSON.parse(raw ?? "[]");
      // Drop anything that no longer matches a purchasable product.
      if (Array.isArray(parsed)) {
        items = parsed.filter(
          (i) => typeof i?.id === "string" && i.quantity > 0 && typeof i.price === "number",
        );
      }
    } catch {}
    cache = { raw, items };
  }
  return cache.items;
}

function write(items: CartItem[]) {
  const raw = JSON.stringify(items);
  cache = { raw, items };
  try {
    localStorage.setItem(KEY, raw);
  } catch {}
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

const cap = (quantity: number, stock?: number) => (stock === undefined ? quantity : Math.min(quantity, stock));

export function addToCart(item: CartItem) {
  const items = read();
  const key = lineKey(item);
  write(
    items.some((i) => lineKey(i) === key)
      ? items.map((i) => (lineKey(i) === key ? { ...i, quantity: cap(i.quantity + item.quantity, item.stock) } : i))
      : [...items, { ...item, quantity: cap(item.quantity, item.stock) }],
  );
}

export function setQuantity(key: string, quantity: number) {
  write(
    quantity > 0
      ? read().map((i) => (lineKey(i) === key ? { ...i, quantity: cap(quantity, i.stock) } : i))
      : read().filter((i) => lineKey(i) !== key),
  );
}

export const clearCart = () => write([]);

export function useCart() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return { items, count, total };
}
