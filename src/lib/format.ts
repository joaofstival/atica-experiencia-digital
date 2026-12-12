/** Formatação (Fase 0). */
import { brand } from "@/content/brand";

const money = new Intl.NumberFormat(brand.locale, { style: "currency", currency: brand.currency });

/** Centavos → "R$ 42,00". */
export const formatMoney = (cents: number) => money.format(cents / 100);

/** Número com zeros à esquerda: pad(3) → "03". */
export const pad = (n: number, size = 2) => String(n).padStart(size, "0");

/** Número no formato local com casas decimais fixas. */
export const formatNumber = (value: number, decimals = 0) =>
  new Intl.NumberFormat(brand.locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
