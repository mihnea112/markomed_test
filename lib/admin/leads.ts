import type { StareLead } from "./types";

export const STAGES: { key: StareLead; label: string; dot: string }[] = [
  { key: "nou", label: "Nou", dot: "bg-sky-500" },
  { key: "contactat", label: "Contactat", dot: "bg-indigo-500" },
  { key: "oferta_trimisa", label: "Ofertă trimisă", dot: "bg-amber-500" },
  { key: "negociere", label: "Negociere", dot: "bg-orange-500" },
  { key: "castigat", label: "Câștigat", dot: "bg-emerald-600" },
  { key: "pierdut", label: "Pierdut", dot: "bg-slate-400" },
];

export const stageLabel = (s: StareLead | null) => STAGES.find((x) => x.key === s)?.label ?? "";

export const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString("ro-RO", { dateStyle: "medium", timeStyle: "short" });
