import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowLeft01Icon,
  CheckmarkCircle02Icon,
  DeliveryTruck01Icon,
  MinusSignIcon,
  PlusSignIcon,
  ShoppingBag02Icon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons"
import { toast } from "sonner"

import { Button } from "../../src/components/ui/button"
import { ProductGallery } from "../../src/components/product-gallery"
import { ThemeToggle } from "../../src/components/theme-toggle"
import { formatFCFA } from "../../src/lib/utils"
import { cn } from "../../src/lib/utils"
import { LOW_STOCK, products, SHIPPING } from "../data"
import { useProto } from "../store"
import { ExampleNotice } from "./shared"

const NB = " "

/** Page produit vue par un client de la boutique : galerie, options, panier, détails. */
export function StorefrontProductPage({ id }: { id: string }) {
  const proto = useProto()
  const product = products.find((p) => p.id === id)
  const [choice, setChoice] = useState<Record<string, string>>(() => Object.fromEntries((product?.options ?? []).map((o) => [o.name, o.values[0] ?? ""])))
  const [qty, setQty] = useState(1)
  const [cart, setCart] = useState(0)

  if (!product) {
    return (
      <StoreFrame shopName={proto.shopName} cart={cart}>
        <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-24 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Ce produit n’existe pas</h1>
          <p className="text-muted-foreground">Il a peut-être été retiré de la boutique.</p>
          <Button asChild variant="outline">
            <a href="#/produits">Retour aux produits</a>
          </Button>
        </div>
      </StoreFrame>
    )
  }

  const soldOut = product.stock <= 0
  const few = !soldOut && product.stock <= LOW_STOCK
  const discount = product.compareAt && product.compareAt > product.price ? Math.round((1 - product.price / product.compareAt) * 100) : 0
  const methods = [proto.wave.connected && "Wave", proto.card.connected && "Carte Visa", proto.cod && "Paiement à la livraison"].filter(Boolean) as string[]

  const add = () => {
    setCart((c) => c + qty)
    const opts = product.options.map((o) => choice[o.name]).filter(Boolean).join(", ")
    toast.success("Ajouté au panier", { description: `${qty} × ${product.name}${opts ? ` (${opts})` : ""}` })
  }

  return (
    <StoreFrame shopName={proto.shopName} cart={cart}>
      <div className="mx-auto w-full max-w-6xl px-4 pt-4 pb-32 md:px-8 md:pt-8 md:pb-16">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <a
            href={`#/produits/${product.id}`}
            className="inline-flex min-h-11 items-center gap-1 rounded-lg pr-2 text-sm text-muted-foreground hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none md:min-h-8"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} className="size-4" />
            Revenir à la fiche du produit
          </a>
          <ExampleNotice />
        </div>
        {product.status === "brouillon" && (
          <p role="note" className="mb-4 rounded-xl bg-warning-soft px-4 py-3 text-sm text-warning">
            <span className="font-medium">Brouillon.</span> Vos clients ne voient pas encore ce produit{NB}: passez-le «{NB}En vente{NB}» pour le publier.
          </p>
        )}

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10">
          <ProductGallery images={product.images} className="md:sticky md:top-20 md:self-start" />

          <div className="flex min-w-0 flex-col gap-6">
            <div className="flex flex-col gap-2">
              <p className="text-sm text-muted-foreground">{product.category}</p>
              <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight text-balance md:text-[2rem]">{product.name}</h1>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 tabular">
                <span className="text-xl font-semibold">{formatFCFA(product.price)}</span>
                {discount > 0 && (
                  <>
                    <s className="text-muted-foreground">
                      <span className="sr-only">Prix avant réduction{NB}: </span>
                      {formatFCFA(product.compareAt!)}
                    </s>
                    <span className="rounded-full bg-success-soft px-2 py-0.5 text-xs font-medium text-success">−{discount}{NB}%</span>
                  </>
                )}
              </div>
              <StockLine soldOut={soldOut} few={few} stock={product.stock} />
            </div>

            {product.options.map((o) => (
              <fieldset key={o.name} className="flex flex-col gap-2.5">
                <legend className="mb-2.5 text-sm">
                  <span className="font-medium">{o.name}</span>
                  <span className="text-muted-foreground">{NB}: {choice[o.name]}</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {o.values.map((v) => (
                    <label key={v} className="relative">
                      <input
                        type="radio"
                        name={`opt-${o.name}`}
                        value={v}
                        checked={choice[o.name] === v}
                        onChange={() => setChoice((c) => ({ ...c, [o.name]: v }))}
                        className="peer sr-only"
                      />
                      <span className="inline-flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-full bg-card px-4 text-sm shadow-[inset_0_0_0_1px_var(--border)] transition-[box-shadow,background-color] duration-150 hover:shadow-[inset_0_0_0_1px_var(--muted-foreground)] peer-checked:font-medium peer-checked:shadow-[inset_0_0_0_2px_var(--foreground)] peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/50">
                        {v}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}

            {!soldOut && (
              <div className="flex flex-col gap-2.5">
                <span id="qty-label" className="text-sm font-medium">Quantité</span>
                <div role="group" aria-labelledby="qty-label" className="inline-flex h-11 items-center self-start rounded-full bg-card shadow-[inset_0_0_0_1px_var(--border)]">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                    aria-label="Retirer un"
                    className="grid size-11 place-items-center rounded-full text-foreground hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none disabled:text-muted-foreground/50 disabled:hover:bg-transparent"
                  >
                    <HugeiconsIcon icon={MinusSignIcon} strokeWidth={2} className="size-4" />
                  </button>
                  <output aria-live="polite" className="w-8 text-center font-medium tabular">{qty}</output>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                    disabled={qty >= product.stock}
                    aria-label="Ajouter un"
                    className="grid size-11 place-items-center rounded-full text-foreground hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none disabled:text-muted-foreground/50 disabled:hover:bg-transparent"
                  >
                    <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} className="size-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Ordinateur : bouton dans le flux. Mobile : barre collée en bas (plus bas). */}
            <Button size="lg" className="hidden h-12 rounded-full text-base md:inline-flex" disabled={soldOut} onClick={add}>
              <HugeiconsIcon icon={ShoppingBag02Icon} strokeWidth={2} />
              {soldOut ? "Épuisé" : "Ajouter au panier"}
            </Button>

            {product.description && (
              <section aria-labelledby="desc-title" className="flex flex-col gap-2">
                <h2 id="desc-title" className="text-base font-semibold">Description</h2>
                <p className="leading-relaxed text-pretty text-foreground/85">{product.description}</p>
              </section>
            )}

            {product.details.length > 0 && (
              <section aria-labelledby="details-title" className="flex flex-col gap-2">
                <h2 id="details-title" className="text-base font-semibold">Caractéristiques</h2>
                <dl className="overflow-hidden rounded-xl bg-card shadow-card">
                  {product.details.map((d) => (
                    <div key={d.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 border-b border-border/70 px-4 py-3 text-sm last:border-0">
                      <dt className="text-muted-foreground">{d.label}</dt>
                      <dd>{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <section aria-label="Livraison et paiement" className="flex flex-col gap-1 rounded-xl bg-card p-1 shadow-card">
              <InfoRow icon={DeliveryTruck01Icon} title="Livraison">
                {formatFCFA(SHIPPING)} à Abidjan. Le commerçant vous appelle pour convenir de l’heure.
              </InfoRow>
              <InfoRow icon={Wallet01Icon} title="Paiement">
                {methods.length ? (
                  methods.join(", ") + "."
                ) : (
                  <>Aucun moyen de paiement n’est encore connecté. <a href="#/paiements" className="font-medium text-primary-ink underline-offset-2 hover:underline">Connecter Wave ou la carte</a></>
                )}
              </InfoRow>
            </section>
          </div>
        </div>
      </div>

      {/* Barre d'achat mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border/60 bg-background/85 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
        <div className="flex items-center gap-3">
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-xs text-muted-foreground">{product.name}</span>
            <span className="font-semibold tabular">{formatFCFA(product.price * (soldOut ? 1 : qty))}</span>
          </div>
          <Button size="lg" className="ml-auto h-12 flex-1 rounded-full text-base" disabled={soldOut} onClick={add}>
            {soldOut ? "Épuisé" : "Ajouter au panier"}
          </Button>
        </div>
      </div>
    </StoreFrame>
  )
}

function StockLine({ soldOut, few, stock }: { soldOut: boolean; few: boolean; stock: number }) {
  if (soldOut) return <p className="text-sm font-medium text-danger">Épuisé pour le moment</p>
  if (few)
    return (
      <p className="flex items-center gap-1.5 text-sm font-medium text-warning">
        <span aria-hidden className="size-1.5 rounded-full bg-warning" />
        Plus que {stock} en stock
      </p>
    )
  return (
    <p className="flex items-center gap-1.5 text-sm text-success">
      <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} className="size-4" />
      En stock
    </p>
  )
}

function InfoRow({ icon, title, children }: { icon: typeof Wallet01Icon; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-lg px-3 py-3">
      <HugeiconsIcon icon={icon} strokeWidth={1.8} className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
      <div className="flex flex-col gap-0.5 text-sm">
        <span className="font-medium">{title}</span>
        <span className="text-muted-foreground">{children}</span>
      </div>
    </div>
  )
}

/** En-tête de la boutique, séparé de l'administration. */
function StoreFrame({ shopName, cart, children }: { shopName: string; cart: number; children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 md:px-8">
          <a href="#/boutique/produit/p1" className="truncate text-lg font-semibold tracking-tight">{shopName}</a>
          <div className="ml-auto flex items-center gap-1">
            <ThemeToggle />
            <span
              role="status"
              aria-label={cart ? `Panier${NB}: ${cart} article${cart > 1 ? "s" : ""}` : "Panier vide"}
              className="relative grid size-11 place-items-center rounded-full text-foreground"
            >
              <HugeiconsIcon icon={ShoppingBag02Icon} strokeWidth={1.8} className="size-6" />
              {cart > 0 && (
                <span className={cn("absolute top-1 right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-semibold text-primary-foreground tabular")}>{cart}</span>
              )}
            </span>
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  )
}
