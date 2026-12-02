import { HugeiconsIcon } from "@hugeicons/react"
import { InformationCircleIcon } from "@hugeicons/core-free-icons"

/** Rappel visible : le prototype n'affiche que des données inventées pour la démonstration. */
export function ExampleNotice() {
  return (
    <p className="flex items-center gap-2 self-start rounded-full bg-info-soft px-3 py-1 text-xs font-medium text-info">
      <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={2} className="size-3.5" />
      Prototype : données d’exemple
    </p>
  )
}

/** Vignette produit de remplacement (pas de photo réelle dans le prototype). */
export function Thumb({ hue = 248, className = "size-10" }: { hue?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`${className} shrink-0 rounded-lg shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)]`}
      style={{ background: `hsl(${hue} 30% 88%)` }}
    />
  )
}
