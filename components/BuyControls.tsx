"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ShoppingCart } from "lucide-react";
import QuoteForm from "@/components/QuoteForm";
import { addToCart } from "@/lib/cart";
import { formatPrice, type Product, type Variant } from "@/lib/products";

const uniq = <T,>(list: (T | undefined)[]) => [...new Set(list.filter((x): x is T => x !== undefined))];

// The variant for a chosen size/color (either axis may not exist for this product).
const find = (variants: Variant[], size?: string, color?: string) =>
  variants.find((v) => v.size === size && v.colorName === color);

export default function BuyControls({ product, showQuoteForm = true }: { product: Product; showQuoteForm?: boolean }) {
  const { variants } = product;
  const sizes = uniq(variants.map((v) => v.size));
  const colors = uniq(variants.map((v) => v.colorName)).map((name) => ({
    name,
    hex: variants.find((v) => v.colorName === name)?.colorHex,
  }));

  // Start on the first variant that is in stock.
  const first = variants.find((v) => v.stock > 0) ?? variants[0];
  const [size, setSize] = useState(first?.size);
  const [color, setColor] = useState(first?.colorName);
  const [added, setAdded] = useState(false);

  if (product.type === "quote" || !product.price) {
    // Catalog cards link to the product page; the form itself lives only there.
    if (!showQuoteForm) {
      return (
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">Preț la cerere</span>
          <Link
            href={`/product/${product.slug}`}
            className="rounded-md border border-primary px-4 py-2.5 text-sm font-semibold text-accent hover:bg-primary hover:text-white transition-colors"
          >
            Cere Ofertă
          </Link>
        </div>
      );
    }
    return (
      <div className="space-y-3">
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">Preț la cerere — trimite-ne datele tale și revenim cu o ofertă.</p>
        <QuoteForm productName={product.name} productId={product.id} />
      </div>
    );
  }

  const hasVariants = variants.length > 0;
  const variant = hasVariants ? find(variants, size, color) : undefined;
  const stock = hasVariants ? (variant?.stock ?? 0) : (product.stock ?? 0);
  const price = variant?.price ?? product.price;
  const outOfStock = stock <= 0;

  // An option is selectable when some variant with it is in stock (given the other axis).
  const sizeAvailable = (s: string) => variants.some((v) => v.size === s && v.colorName === color && v.stock > 0);
  const colorAvailable = (c: string) => variants.some((v) => v.colorName === c && v.size === size && v.stock > 0);

  const pill = (active: boolean, available: boolean) =>
    `h-9 min-w-9 px-2 rounded-md border text-sm font-semibold ${
      active
        ? "border-primary bg-primary text-white"
        : available
          ? "border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200"
          : "border-slate-200 dark:border-slate-700 text-slate-400 line-through"
    }`;

  return (
    <div className="space-y-3">
      {sizes.length > 0 && (
        <fieldset className="flex flex-wrap items-center gap-2">
          <legend className="sr-only">Mărime</legend>
          <span aria-hidden="true" className="w-16 text-sm text-slate-600 dark:text-slate-300">Mărime</span>
          {sizes.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={size === s}
              aria-label={sizeAvailable(s) || size === s ? s : `${s}, stoc epuizat`}
              onClick={() => setSize(s)}
              className={pill(size === s, sizeAvailable(s))}
            >
              {s}
            </button>
          ))}
        </fieldset>
      )}
      {colors.length > 0 && (
        <fieldset className="flex flex-wrap items-center gap-2">
          <legend className="sr-only">Culoare</legend>
          <span aria-hidden="true" className="w-16 text-sm text-slate-600 dark:text-slate-300">Culoare</span>
          {colors.map((c) => (
            <button
              key={c.name}
              type="button"
              title={colorAvailable(c.name!) ? c.name : `${c.name} (stoc epuizat)`}
              aria-label={colorAvailable(c.name!) || color === c.name ? c.name : `${c.name}, stoc epuizat`}
              aria-pressed={color === c.name}
              onClick={() => setColor(c.name)}
              style={{ backgroundColor: c.hex ?? "#e2e8f0" }}
              className={`h-7 w-7 rounded-full border border-slate-300 ring-offset-2 ring-offset-white dark:ring-offset-surface-dark ${
                color === c.name ? "ring-2 ring-primary" : ""
              } ${colorAvailable(c.name!) || color === c.name ? "" : "opacity-30"}`}
            />
          ))}
          {color && <span className="text-sm text-slate-600 dark:text-slate-300">{color}</span>}
        </fieldset>
      )}
      <div className="flex items-center justify-between gap-3">
        <p className="text-xl font-bold text-slate-900 dark:text-white tabular-nums">
          {product.oldPrice && !variant?.price && (
            <s className="block text-sm font-normal text-slate-600 dark:text-slate-300">{formatPrice(product.oldPrice)}</s>
          )}
          {formatPrice(price)}
        </p>
        <button
          type="button"
          disabled={outOfStock}
          onClick={() => {
            addToCart({ id: product.id, name: product.name, image: product.image, price, stock, quantity: 1, size, color });
            setAdded(true);
            setTimeout(() => setAdded(false), 2000);
          }}
          className="flex h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-hover transition-colors disabled:opacity-60"
        >
          {added ? <Check size={18} /> : <ShoppingCart size={18} />}
          <span aria-live="polite">{outOfStock ? "Stoc epuizat" : added ? "Adăugat" : "Adaugă în coș"}</span>
        </button>
      </div>
    </div>
  );
}
