import { supabase } from "./supabase";

export type BrandInfo = {
  id: string;
  name: string;
  slug: string;
  country?: string;
  shortDesc?: string;
  desc?: string;
  logo?: string;
  cover?: string;
  website?: string;
};

export type SpecialtySummary = { id: string; slug: string; name: string; summary?: string; image?: string };

export type Specialty = SpecialtySummary & {
  title?: string;
  howItWorks?: string;
  benefits: string[];
  videos: string[];
  faq: { question: string; answer: string }[];
  brochure?: string;
  productIds: string[];
};

type BrandRow = {
  id: string; nume: string; slug: string; tara: string | null; descriere_scurta: string | null;
  descriere: string | null; logo_url: string | null; imagine_url: string | null; site_web: string | null;
};

const BRAND_COLS = "id, nume, slug, tara, descriere_scurta, descriere, logo_url, imagine_url, site_web";

const toBrand = (r: BrandRow): BrandInfo => ({
  id: r.id, name: r.nume, slug: r.slug,
  country: r.tara ?? undefined, shortDesc: r.descriere_scurta ?? undefined, desc: r.descriere ?? undefined,
  logo: r.logo_url ?? undefined, cover: r.imagine_url ?? undefined, website: r.site_web ?? undefined,
});

/** Brands shown on the Furnizori page. */
export async function fetchPartners(): Promise<BrandInfo[]> {
  const { data, error } = await supabase.from("branduri").select(BRAND_COLS).eq("partener", true).order("ordine").order("nume");
  if (!error) return (data as BrandRow[]).map(toBrand);
  // Migration 0004 not applied yet: fall back to the basic brand columns so the page still lists brands.
  console.error("fetchPartners", error.message);
  const basic = await supabase.from("branduri").select("id, nume, slug, logo_url").order("nume");
  return (basic.data ?? []).map((r) => ({ id: r.id, name: r.nume, slug: r.slug, logo: r.logo_url ?? undefined }));
}

export async function fetchBrand(slug: string): Promise<BrandInfo | null> {
  const { data } = await supabase.from("branduri").select(BRAND_COLS).eq("slug", slug).maybeSingle();
  return data ? toBrand(data as BrandRow) : null;
}

type SpecRow = {
  id: string; slug: string; nume: string; titlu: string | null; rezumat: string | null; cum_functioneaza: string | null;
  beneficii: string[]; videouri: string[]; intrebari: { intrebare: string; raspuns: string }[] | null;
  brosura_url: string | null; imagine_url: string | null; specialitate_produse?: { produs_id: string }[];
};

const SPEC_COLS = "id, slug, nume, titlu, rezumat, cum_functioneaza, beneficii, videouri, intrebari, brosura_url, imagine_url, specialitate_produse(produs_id)";

const toSpecialty = (r: SpecRow): Specialty => ({
  id: r.id, slug: r.slug, name: r.nume, summary: r.rezumat ?? undefined, image: r.imagine_url ?? undefined,
  title: r.titlu ?? undefined, howItWorks: r.cum_functioneaza ?? undefined,
  benefits: r.beneficii ?? [], videos: r.videouri ?? [],
  faq: (r.intrebari ?? []).map((q) => ({ question: q.intrebare, answer: q.raspuns })),
  brochure: r.brosura_url ?? undefined,
  productIds: (r.specialitate_produse ?? []).map((p) => p.produs_id),
});

export async function fetchSpecialties(brandId: string): Promise<SpecialtySummary[]> {
  const { data, error } = await supabase
    .from("specialitati").select("id, slug, nume, rezumat, imagine_url")
    .eq("brand_id", brandId).eq("publicat", true).order("ordine").order("nume");
  if (error) { console.error("fetchSpecialties", error.message); return []; }
  return data.map((r) => ({ id: r.id, slug: r.slug, name: r.nume, summary: r.rezumat ?? undefined, image: r.imagine_url ?? undefined }));
}

export async function fetchSpecialty(brandId: string, slug: string): Promise<Specialty | null> {
  const { data } = await supabase
    .from("specialitati").select(SPEC_COLS)
    .eq("brand_id", brandId).eq("slug", slug).eq("publicat", true).maybeSingle();
  return data ? toSpecialty(data as unknown as SpecRow) : null;
}

/** Specialties a product is used in (separate query so the catalog still works if this fails). */
export async function fetchProductSpecialties(productId: string): Promise<{ name: string; slug: string; brandSlug: string }[]> {
  const { data, error } = await supabase
    .from("specialitate_produse")
    .select("specialitati(nume, slug, publicat, ordine, branduri(slug))")
    .eq("produs_id", productId);
  if (error || !data) return [];
  type Row = { specialitati: { nume: string; slug: string; publicat: boolean; ordine: number; branduri: { slug: string } | null } | null };
  return (data as unknown as Row[])
    .map((r) => r.specialitati)
    .filter((s): s is NonNullable<Row["specialitati"]> => !!s && s.publicat && !!s.branduri)
    .sort((a, b) => a.ordine - b.ordine)
    .map((s) => ({ name: s.nume, slug: s.slug, brandSlug: s.branduri!.slug }));
}

/** Embed URL for a YouTube link, or null if it isn't one. */
export function youtubeEmbed(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}
