import type { MetadataRoute } from "next";
import { fetchPartners, fetchSpecialties, fetchBrand } from "@/lib/branduri";
import { fetchProducts } from "@/lib/products";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, partners] = await Promise.all([fetchProducts(), fetchPartners()]);
  const brands = await Promise.all(partners.map(async ({ slug }) => {
    const brand = await fetchBrand(slug);
    const specialties = brand ? await fetchSpecialties(brand.id) : [];
    return [`/branduri/${slug}`, ...specialties.map((s) => `/branduri/${slug}/${s.slug}`)];
  }));
  const paths = ["/", "/about", "/catalog", "/partners", "/contact", "/protectie-date", ...brands.flat(), ...products.map((p) => `/product/${p.slug}`)];
  return paths.map((path) => ({ url: `https://markomed.ro${path}` }));
}
