import { HugeiconsIcon } from "@hugeicons/react"
import { Image01Icon, InformationCircleIcon } from "@hugeicons/core-free-icons"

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
export function Thumb({ className = "size-10" }: { hue?: number; className?: string }) {
  return (
    <span aria-hidden className={`${className} grid shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]`}>
      <HugeiconsIcon icon={Image01Icon} strokeWidth={1.6} className="size-5" />
    </span>
  )
}
