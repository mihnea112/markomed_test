export type TipProdus = "de_cumparat" | "la_oferta";
export type StareLead = "nou" | "contactat" | "oferta_trimisa" | "negociere" | "castigat" | "pierdut";

export type Brand = {
  id: string;
  nume: string;
  slug: string;
  logo_url: string | null;
  tara?: string | null;
  descriere_scurta?: string | null;
  descriere?: string | null;
  imagine_url?: string | null;
  site_web?: string | null;
  partener?: boolean;
  ordine?: number;
};

export type Specialitate = {
  id: string;
  brand_id: string;
  slug: string;
  nume: string;
  titlu: string | null;
  rezumat: string | null;
  cum_functioneaza: string | null;
  beneficii: string[];
  videouri: string[];
  intrebari: { intrebare: string; raspuns: string }[];
  brosura_url: string | null;
  imagine_url: string | null;
  ordine: number;
  publicat: boolean;
};

export type Produs = {
  id: string;
  slug: string;
  nume: string;
  brand_id: string;
  tip: TipProdus;
  descriere: string | null;
  descriere_scurta: string | null;
  imagine_url: string | null;
  eticheta: string | null;
  pret: number | null;
  pret_vechi: number | null;
  moneda: string;
  stoc: number | null;
  publicat: boolean;
  actualizat_la: string;
  branduri?: { nume: string } | null;
  variante_produs?: { stoc: number }[];
};

export type VariantaProdus = {
  id: string;
  produs_id: string;
  marime: string | null;
  culoare_nume: string | null;
  culoare_hex: string | null;
  stoc: number;
  pret: number | null;
  ordine: number;
};

export type DocumentProdus = {
  id: string;
  produs_id: string;
  titlu: string;
  cale_fisier: string;
  nume_fisier: string;
  tip_mime: string | null;
  marime_octeti: number | null;
};

export type Lead = {
  id: string;
  produs_id: string | null;
  nume_produs: string | null;
  nume: string;
  email: string;
  mesaj: string;
  stare: StareLead;
  creat_la: string;
  actualizat_la: string;
};

export type ActivitateLead = {
  id: string;
  lead_id: string;
  tip: "nota" | "schimbare_stare";
  continut: string | null;
  din_stare: StareLead | null;
  in_stare: StareLead | null;
  autor_email: string | null;
  creat_la: string;
};
