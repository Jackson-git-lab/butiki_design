import { HugeiconsIcon } from "@hugeicons/react"
import { Delete02Icon, MinusSignIcon, PlusSignIcon } from "@hugeicons/core-free-icons"

import { products } from "../data"
import type { CartLine } from "../store"

export const productOf = (l: CartLine) => products.find((p) => p.id === l.productId)!
export const cartSubtotal = (cart: CartLine[]) => cart.reduce((s, l) => s + productOf(l).price * l.qty, 0)
export const optionText = (l: CartLine) => Object.values(l.options).join(", ")

export function Stepper({ value, max, onChange, label }: { value: number; max: number; onChange: (v: number) => void; label: string }) {
  const btn =
    "grid size-11 place-items-center rounded-full hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none disabled:text-muted-foreground/50 disabled:hover:bg-transparent md:size-9"
  return (
    <div role="group" aria-label={`Quantité de ${label}`} className="inline-flex items-center rounded-full bg-background shadow-[inset_0_0_0_1px_var(--border)]">
      <button type="button" className={btn} onClick={() => onChange(value - 1)} aria-label={value === 1 ? `Retirer ${label} du panier` : "Retirer un"}>
        <HugeiconsIcon icon={value === 1 ? Delete02Icon : MinusSignIcon} strokeWidth={2} className="size-4" />
      </button>
      <output aria-live="polite" className="w-7 text-center text-sm font-medium tabular">{value}</output>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Ajouter un">
        <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} className="size-4" />
      </button>
    </div>
  )
}

