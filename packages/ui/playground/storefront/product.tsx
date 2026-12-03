import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowDown01Icon,
  ArrowLeft01Icon,
  CheckmarkCircle02Icon,
  DeliveryTruck01Icon,
  MinusSignIcon,
  PlusSignIcon,
  Share08Icon,
  ShoppingBag02Icon,
  Wallet01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { toast } from "sonner"

import { Button } from "../../src/components/ui/button"
import { ProductGallery } from "../../src/components/product-gallery"
import { formatFCFA } from "../../src/lib/utils"
import { LOW_STOCK, products, shopExample } from "../data"
import { addToCart, setProto, useProto } from "../store"
import { collectionHref, NB, ProductCard, SectionTitle, StoreFrame, visibleProducts } from "./frame"

/** Page produit vue par un client de la boutique : galerie, options, panier, détails. */
export function StorefrontProductPage({ id }: { id: string }) {
  const proto = useProto()
  const product = products.find((p) => p.id === id)
  const [choice, setChoice] = useState<Record<string, string>>(() => Object.fromEntries((product?.options ?? []).map((o) => [o.name, o.values[0] ?? ""])))
  const [qty, setQty] = useState(1)

  if (!product) {
    return (
      <StoreFrame>
        <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-24 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Ce produit n’existe pas</h1>
          <p className="text-muted-foreground">Il a peut-être été retiré de la boutique.</p>
          <Button asChild variant="outline">
            <a href="#/boutique">Voir tous les produits</a>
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
    // Le mini-panier s'ouvre sur le côté : le client voit ce qu'il a ajouté sans quitter la page.
    addToCart(product.id, choice, qty, product.stock)
    setQty(1)
  }
  const buyNow = () => {
    addToCart(product.id, choice, qty, product.stock)
    setProto({ cartOpen: false })
    window.location.hash = "/boutique/commande"
  }
  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: product.name, url })
      else {
        await navigator.clipboard.writeText(url)
        toast.success("Lien copié", { description: "Collez-le dans WhatsApp pour l’envoyer." })
      }
    } catch {
      /* partage annulé par le client */
    }
  }
  const related = [
    ...visibleProducts.filter((p) => p.category === product.category && p.id !== product.id),
    ...visibleProducts.filter((p) => p.category !== product.category),
  ].slice(0, 4)

  return (
    <StoreFrame>
      <div className="mx-auto w-full max-w-6xl px-4 pt-4 pb-32 md:px-8 md:pt-8 md:pb-16">
        <nav aria-label="Fil d’Ariane" className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
          <a href="#/boutique" className="inline-flex min-h-11 items-center gap-1 rounded-lg pr-1 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none md:min-h-8">
            <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} className="size-4" />
            Boutique
          </a>
          <span aria-hidden>/</span>
          <a href={collectionHref(product.category)} className="inline-flex min-h-11 items-center rounded-lg px-1 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none md:min-h-8">
            {product.category}
          </a>
        </nav>
        {product.status === "brouillon" && (
          <p role="note" className="mb-4 rounded-xl bg-warning-soft px-4 py-3 text-sm text-warning">
            <span className="font-medium">Brouillon.</span> Vos clients ne voient pas encore ce produit{NB}: passez-le «{NB}En vente{NB}» pour le publier.
          </p>
        )}

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10">
          <ProductGallery images={product.images} className="md:sticky md:top-20 md:self-start" />

          <div className="flex min-w-0 flex-col gap-6">
            <div className="flex flex-col gap-2">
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

            {/* Ordinateur : boutons dans le flux. Mobile : barre collée en bas (plus bas). */}
            {soldOut ? (
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full text-base">
                <a href={`https://wa.me/225${shopExample.phone.replace(/\s/g, "")}`} target="_blank" rel="noreferrer">
                  <HugeiconsIcon icon={WhatsappIcon} strokeWidth={2} />
                  Demander le retour en stock
                </a>
              </Button>
            ) : (
              <div className="hidden flex-col gap-2 md:flex">
                <Button size="lg" className="h-12 rounded-full text-base" onClick={add}>
                  <HugeiconsIcon icon={ShoppingBag02Icon} strokeWidth={2} />
                  Ajouter au panier
                </Button>
                <Button size="lg" variant="outline" className="h-12 rounded-full bg-card text-base" onClick={buyNow}>
                  Acheter maintenant
                </Button>
              </div>
            )}

            {product.description && (
              <section aria-labelledby="desc-title" className="flex flex-col gap-2">
                <h2 id="desc-title" className="text-base font-semibold">Description</h2>
                <p className="leading-relaxed text-pretty text-foreground/85">{product.description}</p>
              </section>
            )}

            <div className="flex flex-col border-t border-border/70">
              {product.details.length > 0 && (
                <Disclosure title="Caractéristiques" open>
                  <dl className="flex flex-col">
                    {product.details.map((d) => (
                      <div key={d.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 border-b border-border/50 py-2.5 text-sm last:border-0">
                        <dt className="text-muted-foreground">{d.label}</dt>
                        <dd>{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Disclosure>
              )}
              <Disclosure title="Livraison et retours" icon={DeliveryTruck01Icon}>
                <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-muted-foreground">
                  <li>Livraison à Abidjan en 24 à 48{NB}h, dès {formatFCFA(Math.min(...proto.zones.map((z) => z.fee)))} selon la commune.{Number.isFinite(proto.freeFrom) && <> Offerte dès {formatFCFA(proto.freeFrom)} d’achats.</>}</li>
                  {proto.pickup && <li>Retrait gratuit à la boutique, {shopExample.address}.</li>}
                  <li>Échange possible sous 7{NB}jours si la taille ne convient pas.</li>
                </ul>
                <a href="#/boutique/livraison-retours" className="mt-1 inline-flex min-h-11 items-center text-sm font-medium text-primary-ink underline-offset-2 hover:underline">Conditions complètes</a>
              </Disclosure>
              <Disclosure title="Paiement" icon={Wallet01Icon}>
                <p className="text-sm text-muted-foreground">
                  {methods.length
                    ? `${methods.join(", ")}. Le paiement va directement à la boutique.`
                    : `Aucun moyen de paiement n’est encore connecté. Utilisez «${NB}Simuler${NB}» en haut de la page pour en connecter un.`}
                </p>
              </Disclosure>
            </div>

            <button
              type="button"
              onClick={share}
              className="inline-flex min-h-11 items-center gap-2 self-start rounded-full text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <HugeiconsIcon icon={Share08Icon} strokeWidth={2} className="size-4" />
              Partager ce produit
            </button>
          </div>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related" className="mt-16 flex flex-col gap-5">
            <SectionTitle id="related" href={collectionHref(product.category)} linkLabel={`Tout le rayon ${product.category}`}>Vous aimerez aussi</SectionTitle>
            <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
              {related.map((p) => (
                <li key={p.id} className="w-[44%] shrink-0 snap-start md:w-auto">
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </section>
        )}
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

/** Bloc dépliable, natif (léger, accessible au clavier et au lecteur d'écran). */
function Disclosure({ title, icon, open, children }: { title: string; icon?: typeof Wallet01Icon; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-b border-border/70">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 font-medium focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
        {icon && <HugeiconsIcon icon={icon} strokeWidth={1.8} className="size-5 text-muted-foreground" />}
        <span className="flex-1">{title}</span>
        <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} className="size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className="pb-4">{children}</div>
    </details>
  )
}

