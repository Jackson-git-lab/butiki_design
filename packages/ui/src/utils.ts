/** Assemble des noms de classes en ignorant les valeurs fausses. */
export function cx(...parts: unknown[]): string {
  return parts.filter((p): p is string => typeof p === "string" && p.length > 0).join(" ");
}

const fcfa = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

/**
 * Formate un montant entier en FCFA : 15000 → « 15 000 FCFA ».
 * Espace fine insécable entre les milliers (norme fr-FR) et insécable avant l'unité,
 * pour que le prix ne soit jamais coupé en fin de ligne.
 */
export function formatFCFA(amount: number): string {
  return `${fcfa.format(Math.round(amount))} FCFA`;
}

/** Ne garde que les chiffres d'une saisie : « 15 000 » → 15000. */
export function parseAmount(input: string): number | null {
  const digits = input.replace(/\D+/g, "");
  return digits ? Number(digits) : null;
}

let idCounter = 0;
/** Identifiant stable pour relier libellés et messages (préférer useId dans les composants). */
export function uniqueId(prefix = "bk"): string {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}
