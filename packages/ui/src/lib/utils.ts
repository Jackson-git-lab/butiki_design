import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const fcfa = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 })

/** 15000 → « 15 000 FCFA » (espace insécable avant l'unité : le prix n'est jamais coupé). */
export function formatFCFA(amount: number): string {
  return `${fcfa.format(Math.round(amount))} FCFA`
}

/** « 15 000 » → 15000 ; null si vide. */
export function parseAmount(input: string): number | null {
  const digits = input.replace(/\D+/g, "")
  return digits ? Number(digits) : null
}
