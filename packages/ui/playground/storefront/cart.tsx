import { HugeiconsIcon } from "@hugeicons/react"
import { ShoppingBag02Icon } from "@hugeicons/core-free-icons"

import { Button } from "../../src/components/ui/button"
import { formatFCFA } from "../../src/lib/utils"
import { cartCount, setLineQty, useProto } from "../store"
import { FreeShippingMeter, NB, StoreFrame, StoreTitle } from "./frame"
import { cartSubtotal, optionText, productOf, Stepper } from "./lib"

export { cartSubtotal, optionText, productOf }

/** Panier : modifier les quantités, voir le total, passer commande. */
export function CartPage() {
  const { cart } = useProto()
  const subtotal = cartSubtotal(cart)
  const count = cartCount(cart)

  return (
    <StoreFrame>
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 pt-5 pb-36 md:px-8 md:pt-10 md:pb-16">
        <StoreTitle back={{ href: "#/boutique", label: "Continuer mes achats" }}>Panier</StoreTitle>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-3xl bg-card px-6 py-16 text-center shadow-card">
            <HugeiconsIcon icon={ShoppingBag02Icon} strokeWidth={1.6} className="size-10 text-muted-foreground" />
            <p className="text-lg font-medium">Votre panier est vide</p>
            <p className="max-w-xs text-muted-foreground">Ajoutez un produit depuis sa page, il apparaîtra ici.</p>
            <Button asChild className="mt-2 h-11 rounded-full px-6">
              <a href="#/boutique/collection">Voir les produits</a>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,1fr)_340px] md:items-start">
            <ul className="overflow-hidden rounded-2xl bg-card shadow-card">
              {cart.map((l) => {
                const p = productOf(l)
                return (
                  <li key={l.key} className="flex gap-3 border-b border-border/70 p-3 last:border-0 md:gap-4 md:p-4">
                    <a href={`#/boutique/produit/${p.id}`} tabIndex={-1} aria-label={p.name} className="shrink-0 rounded-xl focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
                      <img src={p.images[0]?.src} alt="" width={96} height={96} className="size-20 rounded-xl bg-muted object-cover md:size-24" />
                    </a>
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <a href={`#/boutique/produit/${p.id}`} className="leading-snug font-medium hover:underline">{p.name}</a>
                          {optionText(l) && <p className="text-sm text-muted-foreground">{optionText(l)}</p>}
                        </div>
                        <span className="shrink-0 font-medium tabular">{formatFCFA(p.price * l.qty)}</span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <Stepper value={l.qty} max={p.stock} label={p.name} onChange={(v) => setLineQty(l.key, v)} />
                        {l.qty >= p.stock && <span className="text-xs text-muted-foreground">Stock maximum</span>}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>

            <section aria-label="Récapitulatif" className="flex flex-col gap-3 rounded-2xl bg-card p-5 shadow-card md:sticky md:top-20">
              <FreeShippingMeter subtotal={subtotal} />
              <dl className="flex flex-col gap-2 border-t border-border/70 pt-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Articles ({count})</dt>
                  <dd className="tabular">{formatFCFA(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Livraison</dt>
                  <dd className="text-muted-foreground">À l’étape suivante</dd>
                </div>
              </dl>
              <div className="flex items-baseline justify-between border-t border-border/70 pt-3">
                <span className="font-medium">Sous-total</span>
                <span className="text-xl font-semibold tabular">{formatFCFA(subtotal)}</span>
              </div>
              <Button asChild size="lg" className="hidden h-12 rounded-full text-base md:inline-flex">
                <a href="#/boutique/commande">Commander</a>
              </Button>
              <p className="text-xs text-muted-foreground">Paiement à l’étape suivante{NB}: vous ne payez rien maintenant.</p>
            </section>
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border/60 bg-background/85 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
          <Button asChild size="lg" className="h-12 w-full rounded-full text-base">
            <a href="#/boutique/commande">Commander pour {formatFCFA(subtotal)}</a>
          </Button>
        </div>
      )}
    </StoreFrame>
  )
}
