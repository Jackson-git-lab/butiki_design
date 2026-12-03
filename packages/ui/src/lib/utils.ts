import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

import { getCountry } from "./countries"

const amountFormat = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 })

/**
 * 15000 → « 15 000 FCFA » dans la devise du pays de la boutique (FCFA, GNF, GMD, SLE, UGX).
 * Espace insécable avant l'unité : le prix n'est jamais coupé.
 */
export function formatMoney(amount: number): string {
  return `${amountFormat.format(Math.round(amount))}\u00a0${getCountry().currencyLabel}`
}

/** Ancien nom, gardé pour ne rien casser : suit désormais la devise du pays. */
export const formatFCFA = formatMoney

/** « 15 000 » → 15000 ; null si vide. */
export function parseAmount(input: string): number | null {
  const digits = input.replace(/\D+/g, "")
  return digits ? Number(digits) : null
}
