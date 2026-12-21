import { supabase } from "./supabase";

export type ProductDocument = { id: string; title: string; url: string; sizeBytes: number | null };

export type Variant = {
  id: string;
  size?: string;
  colorName?: string;
  colorHex?: string;
  stock: number;
  price?: number; // overrides the product price when set
};

export type Product = {
  id: string; // uuid
  slug: string;
  brand: string;
  brandSlug: string;
  name: string;
  image: string;
  type: "purchasable" | "quote"; // de_cumparat | la_oferta
  price?: number; // RON; only for purchasable products
  oldPrice?: number;
  stock?: number;
  tag?: string;
  tagColor?: string;
  variants: Variant[]; // empty = single stock number on the product
  shortDesc?: string;
  desc?: string;
  documents: ProductDocument[];
};

export type Brand = { id: string; name: string; slug: string };

export const formatPrice = (value: number) => `${value.toLocaleString("ro-RO")} Lei`;

const SELECT = "id, slug, nume, tip, descriere, descriere_scurta, imagine_url, eticheta, pret, pret_vechi, stoc, variante_produs(id, marime, culoare_nume, culoare_hex, stoc, pret, ordine), branduri(nume, slug), documente_produs(id, titlu, cale_fisier, marime_octeti, ordine)";

type Row = {
  id: string; slug: string; nume: string; tip: "de_cumparat" | "la_oferta";
  descriere: string | null; descriere_scurta: string | null; imagine_url: string | null; eticheta: string | null;
  pret: number | null; pret_vechi: number | null; stoc: number | null;
  variante_produs: { id: string; marime: string | null; culoare_nume: string | null; culoare_hex: string | null; stoc: number; pret: number | null; ordine: number }[];
  branduri: { nume: string; slug: string } | null;
  documente_produs: { id: string; titlu: string; cale_fisier: string; marime_octeti: number | null; ordine: number }[];
};

// A document is either an uploaded file (bucket path) or an external link (https://…).
const docUrl = (path: string) => /^https?:\/\//.test(path) ? path : supabase.storage.from("documente-produse").getPublicUrl(path).data.publicUrl;

function toProduct(r: Row): Product {
  return {
    id: r.id,
    slug: r.slug,
    brand: r.branduri?.nume ?? "",
    brandSlug: r.branduri?.slug ?? "",
    name: r.nume,
    image: r.imagine_url ?? "",
    type: r.tip === "de_cumparat" ? "purchasable" : "quote",
    price: r.tip === "de_cumparat" ? (r.pret ?? undefined) : undefined,
    oldPrice: r.pret_vechi ?? undefined,
    stock: r.stoc ?? undefined,
    tag: r.eticheta ?? undefined,
    tagColor: r.eticheta?.startsWith("-") ? "bg-emerald-700" : "bg-red-600",
    variants: [...(r.variante_produs ?? [])]
      .sort((a, b) => a.ordine - b.ordine)
      .map((v) => ({
        id: v.id,
        size: v.marime ?? undefined,
        colorName: v.culoare_nume ?? undefined,
        colorHex: v.culoare_hex ?? undefined,
        stock: v.stoc,
        price: v.pret ?? undefined,
      })),
    shortDesc: r.descriere_scurta ?? undefined,
    desc: r.descriere ?? undefined,
    documents: [...r.documente_produs]
      .sort((a, b) => a.ordine - b.ordine)
      .map((d) => ({ id: d.id, title: d.titlu, url: docUrl(d.cale_fisier), sizeBytes: d.marime_octeti })),
  };
}

// Listed first, in this order: lasers, then other equipment. Consumables and the rest follow.
const FEATURED = [
  "leonardo-duster", "leonardo-dual-200", "leonardo-dual-100", "leonardo-dual-45", "leonardo-mini", "leonardo-mini-blue",
  "reger-morcellator-shaver", "leonardo-depthcontrol", "elves-smart-pullback",
];
export const featuredRank = (p: Product) => {
  const i = FEATURED.indexOf(p.slug);
  return i === -1 ? FEATURED.length : i;
};

export async function fetchProducts(brandSlug?: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from("produse")
    .select(SELECT)
    .eq("publicat", true)
    .order("creat_la", { ascending: false });
  if (error) {
    console.error("fetchProducts", error.message);
    return [];
  }
  // Featured products first, then those that can be bought directly, then offer-only ones. Array.sort is stable,
  // so each group keeps the newest-first order from the query.
  const all = (data as unknown as Row[]).map(toProduct).sort((a, b) => featuredRank(a) - featuredRank(b) || Number(b.type === "purchasable") - Number(a.type === "purchasable"));
  return brandSlug ? all.filter((p) => p.brandSlug === brandSlug) : all;
}

export async function fetchProduct(slugOrId: string): Promise<Product | null> {
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slugOrId);
  const { data } = await supabase
    .from("produse")
    .select(SELECT)
    .eq("publicat", true)
    .eq(isUuid ? "id" : "slug", slugOrId)
    .maybeSingle();
  return data ? toProduct(data as unknown as Row) : null;
}

export async function fetchBrands(): Promise<Brand[]> {
  const { data } = await supabase.from("branduri").select("id, nume, slug").order("nume");
  return (data ?? []).map((b) => ({ id: b.id, name: b.nume, slug: b.slug }));
}
