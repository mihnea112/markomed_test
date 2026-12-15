"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { clearCart, lineKey, setQuantity, useCart, type CartItem } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

const ORDER_EMAIL = "office@markomed.ro";

const fields = [
  { name: "name", label: "Nume și prenume", auto: "name", wide: true },
  { name: "email", label: "Email", type: "email", auto: "email" },
  { name: "phone", label: "Telefon", type: "tel", auto: "tel" },
  { name: "address", label: "Adresă", auto: "street-address", wide: true },
  { name: "city", label: "Localitate", auto: "address-level2" },
  { name: "county", label: "Județ", auto: "address-level1" },
];

const card = "rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark p-6 md:p-8";
const input =
  "mt-2 w-full rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-3 text-slate-900 dark:text-white";
const step =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200";

const variant = (item: CartItem) => [item.size && `Mărime ${item.size}`, item.color].filter(Boolean).join(", ");

export default function CheckoutClient() {
  const { items, total } = useCart();
  const [order, setOrder] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = [
      "Comandă MARKO MED",
      "",
      ...items.map(
        (i) =>
          `${i.quantity} x ${i.name}${variant(i) ? ` (${variant(i)})` : ""} - ${formatPrice(i.price * i.quantity)}`,
      ),
      `Total produse: ${formatPrice(total)}`,
      "",
      ...fields.map((f) => `${f.label}: ${data.get(f.name)}`),
      `Observații: ${data.get("notes") || "-"}`,
    ].join("\n");
    setOrder(text);
    window.location.href = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent("Comandă nouă")}&body=${encodeURIComponent(text)}`;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Finalizare comandă</h1>

      {items.length === 0 ? (
        <div className={`${card} mt-8 text-center`}>
          <p className="text-lg text-slate-700 dark:text-slate-200">Coșul tău este gol.</p>
          <Link href="/catalog" className="mt-5 inline-block rounded-md bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-hover">
            Explorează Produsele
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <form onSubmit={submit} className={`${card} min-w-0 lg:col-span-7 order-2 lg:order-1`}>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Date de livrare</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {fields.map((f) => (
                <label key={f.name} className={`text-sm font-semibold text-slate-700 dark:text-slate-200 ${f.wide ? "sm:col-span-2" : ""}`}>
                  {f.label}
                  <input name={f.name} type={f.type ?? "text"} autoComplete={f.auto} required className={input} />
                </label>
              ))}
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200 sm:col-span-2">
                Observații (opțional)
                <textarea name="notes" rows={3} className={input} />
              </label>
            </div>
            <button type="submit" className="mt-6 w-full rounded-md bg-primary px-6 py-3.5 font-semibold text-white hover:bg-primary-hover transition-colors">
              Trimite comanda pe email
            </button>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Se deschide aplicația ta de email cu comanda completată. Nu se face nicio plată pe site;
              confirmăm comanda, livrarea și plata prin răspuns.
            </p>
            {order && (
              <div role="status" className="mt-6 border-t border-slate-200 dark:border-slate-700 pt-6">
                <label className="text-sm font-semibold text-slate-900 dark:text-white">
                  Comanda nu este trimisă până nu expediezi emailul. Dacă nu s-a deschis nimic, copiază textul
                  de mai jos și trimite-l la {ORDER_EMAIL}.
                  <textarea readOnly value={order} rows={10} className={`${input} font-normal`} />
                </label>
              </div>
            )}
          </form>

          <aside className={`${card} min-w-0 lg:col-span-5 order-1 lg:order-2 lg:sticky lg:top-24`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Coșul tău</h2>
              <button type="button" onClick={clearCart} className="text-sm font-semibold text-accent hover:underline">
                Golește coșul
              </button>
            </div>
            <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-700">
              {items.map((item) => {
                const p = item;
                const key = lineKey(item);
                return (
                  <li key={key} className="flex gap-4 py-5">
                    {p.image ? <img src={p.image} alt="" className="h-20 w-20 shrink-0 rounded-md bg-white object-contain p-1" /> : <span aria-hidden="true" className="h-20 w-20 shrink-0 rounded-md bg-white" />}
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-900 dark:text-white">{p.name}</p>
                      {variant(item) && <p className="text-sm text-slate-600 dark:text-slate-300">{variant(item)}</p>}
                      <div className="mt-3 flex items-center gap-2">
                        <button type="button" className={step} aria-label={`Scade cantitatea: ${p.name}`} onClick={() => setQuantity(key, item.quantity - 1)}>
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center font-semibold tabular-nums">{item.quantity}</span>
                        <button type="button" className={step} aria-label={`Crește cantitatea: ${p.name}`} onClick={() => setQuantity(key, item.quantity + 1)}>
                          <Plus size={16} />
                        </button>
                        <button type="button" className={`${step} ml-auto`} aria-label={`Șterge: ${p.name}`} onClick={() => setQuantity(key, 0)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <p className="font-semibold text-slate-900 dark:text-white tabular-nums">{formatPrice(p.price * item.quantity)}</p>
                  </li>
                );
              })}
            </ul>
            <p className="flex items-baseline justify-between border-t border-slate-300 dark:border-slate-600 pt-4 text-xl font-bold text-slate-900 dark:text-white">
              <span>Total produse</span>
              <span className="tabular-nums">{formatPrice(total)}</span>
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Costul livrării se confirmă separat.</p>
          </aside>
        </div>
      )}
    </div>
  );
}
