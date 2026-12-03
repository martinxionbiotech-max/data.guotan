/* ------------------------------------------------------------------ */
/* CHARCOAL HUB — size-class helpers.                                  */
/*                                                                     */
/* A size class is a nominal cube edge (25/26/27 mm). Product records  */
/* carry a free-text `size` string, so the link between a class and a  */
/* record is computed from the declared dimensions instead of matched  */
/* by product name (the two naming conventions never agreed).          */
/*                                                                     */
/* Everything here is arithmetic on published values. An implied piece */
/* mass is division, not a measurement, and is labelled as such in the */
/* page copy.                                                          */
/* ------------------------------------------------------------------ */
import type { CollectionEntry } from 'astro:content';

export type SizeEntry = CollectionEntry<'sizes'>;
export type ProductEntry = CollectionEntry<'products'>;

/** Cube edge in mm from "25 × 25 × 25 mm (nominal)", or null. */
export function cubeEdgeMm(size: string | null | undefined): number | null {
  if (!size) return null;
  const m = size.match(
    /^\s*(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*mm/i,
  );
  if (!m) return null;
  const a = Number(m[1]);
  const b = Number(m[2]);
  const c = Number(m[3]);
  return a === b && b === c ? a : null;
}

/** Product records whose declared size is this cube class. */
export function productsInClass(products: ProductEntry[], diameter: number | null): ProductEntry[] {
  if (diameter === null) return [];
  return products
    .filter((p) => cubeEdgeMm(p.data.size) === diameter)
    .sort((a, b) => a.data.product_name.localeCompare(b.data.product_name));
}

/** Round number for display without pretending to more precision. */
export function oneDecimal(n: number): string {
  return (Math.round(n * 10) / 10).toFixed(1);
}

/** Implied average piece mass in grams, from the published piece count. */
export function impliedPieceMassG(piecesPerKg: number | null): number | null {
  if (!piecesPerKg) return null;
  return 1000 / piecesPerKg;
}

/** Cube count for a pack weight, rounded — arithmetic on an approximate count. */
export function cubesInPack(piecesPerKg: number | null, kg: number): number | null {
  if (!piecesPerKg) return null;
  return Math.round(piecesPerKg * kg);
}
