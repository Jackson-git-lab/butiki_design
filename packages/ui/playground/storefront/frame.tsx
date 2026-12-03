import { useEffect, useMemo, useState, type ReactNode } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowLeft01Icon,
  Cancel01Icon,
  Menu01Icon,
  Search01Icon,
  Settings02Icon,
  ShoppingBag02Icon,
  UserCircleIcon,
  WifiDisconnected01Icon,
} from "@hugeicons/core-free-icons"

import { toast } from "sonner"

import { Button } from "../../src/components/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "../../src/components/ui/popover"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "../../src/components/ui/sheet"
import { Switch } from "../../src/components/ui/switch"
import { ThemeToggle } from "../../src/components/theme-toggle"
import { Price } from "../../src/components/commerce"
import { cn, formatFCFA } from "../../src/lib/utils"
import { products, shopExample, type ExampleProduct } from "../data"
import { cartCount, setLineQty, setProto, useProto } from "../store"
import { cartSubtotal, optionText, productOf, Stepper } from "./lib"

export const NB = " "
export const visibleProducts = products.filter((p) => p.status === "actif")
export const categories = [...new Set(visibleProducts.map((p) => p.category))]
export const collectionHref = (c?: string | null) => (c ? `#/boutique/collection/${encodeURIComponent(c)}` : "#/boutique/collection")

const focusRing = "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
const iconBtn = cn("relative grid size-11 place-items-center rounded-full text-foreground hover:bg-accent", focusRing)

/* --------------------------- Couleur de la boutique --------------------------- */

function mix(hex: string, target: number, t: number) {
  const n = parseInt(hex.slice(1), 16)
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (target - v) * t))
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`
}

/**
 * La couleur choisie par le commerçant remplace l'indigo de Butiki dans sa boutique.
 * Elle est posée sur <body> pour s'appliquer aussi aux panneaux (menu, panier) ouverts par-dessus la page.
 * Les 6 couleurs proposées gardent un contraste d'au moins 4,5:1 avec le texte blanc.
 * Le quasi-noir devient blanc en sombre, sinon les boutons disparaîtraient.
 */
function storeThemeCss(color: string) {
  const isInk = color.toLowerCase() === "#1d1d1f"
  return `
body.store-theme{--primary:${color};--primary-foreground:#fff;--primary-ink:${color};--ring:${color}}
.dark body.store-theme{--primary:${isInk ? "#f5f5f7" : mix(color, 255, 0.12)};--primary-foreground:${isInk ? "#1d1d1f" : "#fff"};--primary-ink:${mix(color, 255, 0.55)};--ring:${mix(color, 255, 0.4)}}`
}

/* ------------------------- Installation (PWA, A.5.2) ------------------------- */

type InstallEvent = Event & { prompt: () => Promise<void> }
let deferredInstall: InstallEvent | null = null
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault()
    deferredInstall = e as InstallEvent
  })
}

function InstallButton() {
  return (
    <button
      type="button"
      className="inline-flex min-h-8 items-center underline-offset-2 hover:text-foreground hover:underline"
      onClick={async () => {
        if (deferredInstall) {
          await deferredInstall.prompt()
          deferredInstall = null
        } else {
          toast("Ajouter la boutique à l’écran d’accueil", {
            description: "Android\u00a0: menu ⋮ du navigateur, puis «\u00a0Ajouter à l’écran d’accueil\u00a0». iPhone\u00a0: bouton Partager, puis «\u00a0Sur l’écran d’accueil\u00a0».",
          })
        }
      }}
    >
      Installer sur mon téléphone
    </button>
  )
}

/* ------------------------------- Connexion ------------------------------- */

export function useOnline() {
  const [online, setOnline] = useState(() => (typeof navigator === "undefined" ? true : navigator.onLine))
  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)
    window.addEventListener("online", on)
    window.addEventListener("offline", off)
    return () => {
      window.removeEventListener("online", on)
      window.removeEventListener("offline", off)
    }
  }, [])
  return online
}

/* ----------------------------- Panneau prototype ----------------------------- */

/** Réglages de démonstration, clairement séparés de la boutique : ils n'existent pas pour un vrai client. */
function ProtoPanel() {
  const proto = useProto()
  const rows: Array<{ id: string; label: string; hint?: string; checked: boolean; set: (v: boolean) => void }> = [
    { id: "pp-wave", label: "Wave connecté", checked: proto.wave.connected, set: (v) => setProto({ wave: { connected: v, label: v ? "Compte d’exemple" : null } }) },
    { id: "pp-card", label: "Carte connectée", checked: proto.card.connected, set: (v) => setProto({ card: { connected: v, label: v ? "Compte d’exemple" : null } }) },
    { id: "pp-cod", label: "Paiement à la livraison", checked: proto.cod, set: (v) => setProto({ cod: v }) },
    { id: "pp-down", label: "Wave indisponible", hint: "Comme si Wave ne répondait plus", checked: proto.waveDown, set: (v) => setProto({ waveDown: v }) },
    { id: "pp-pub", label: "Boutique publiée", checked: proto.published, set: (v) => setProto({ published: v }) },
  ]
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size="sm" variant="outline" className="h-8 bg-card">
          <HugeiconsIcon icon={Settings02Icon} strokeWidth={2} />
          Simuler
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72">
        <PopoverHeader>
          <PopoverTitle>Réglages du prototype</PopoverTitle>
          <PopoverDescription>Pour voir la boutique dans chaque situation. Vos clients ne voient pas ce menu.</PopoverDescription>
        </PopoverHeader>
        <ul className="mt-3 flex flex-col">
          {rows.map((r) => (
            <li key={r.id} className="flex min-h-11 items-center justify-between gap-3 border-b border-border/70 py-1.5 last:border-0">
              <label htmlFor={r.id} className="flex flex-col text-sm">
                {r.label}
                {r.hint && <span className="text-xs text-muted-foreground">{r.hint}</span>}
              </label>
              <Switch id={r.id} checked={r.checked} onCheckedChange={r.set} />
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}

/* ------------------------------- Panneaux ------------------------------- */

function PanelClose({ label = "Fermer" }: { label?: string }) {
  return (
    <SheetClose className={cn(iconBtn, "-mr-2 text-muted-foreground")} aria-label={label}>
      <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} className="size-5" />
    </SheetClose>
  )
}

/** Barre de progression vers la livraison offerte. */
export function FreeShippingMeter({ subtotal }: { subtotal: number }) {
  const from = useProto().freeFrom
  if (!Number.isFinite(from)) return null
  const left = Math.max(0, from - subtotal)
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm">
        {left === 0 ? (
          <span className="font-medium text-success">La livraison vous est offerte.</span>
        ) : (
          <>
            Plus que <span className="font-semibold tabular">{formatFCFA(left)}</span> pour la livraison offerte.
          </>
        )}
      </p>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
        <div className="h-full rounded-full bg-primary transition-[width] duration-500 ease-[var(--ease-apple)]" style={{ width: `${Math.min(100, (subtotal / from) * 100)}%` }} />
      </div>
    </div>
  )
}

/** Mini-panier qui s'ouvre sur le côté après un ajout, sans quitter la page. */
function CartDrawer() {
  const { cart, cartOpen } = useProto()
  const subtotal = cartSubtotal(cart)
  const count = cartCount(cart)
  return (
    <Sheet open={cartOpen} onOpenChange={(o) => setProto({ cartOpen: o })}>
      <SheetContent side="right" showCloseButton={false} className="w-full gap-0 sm:max-w-md">
        <div className="flex items-center justify-between border-b border-border/70 px-5 py-3">
          <SheetTitle className="text-lg">Panier{count > 0 && <span className="font-normal text-muted-foreground tabular"> ({count})</span>}</SheetTitle>
          <PanelClose label="Fermer le panier" />
        </div>
        <SheetDescription className="sr-only">Articles ajoutés et total</SheetDescription>
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <HugeiconsIcon icon={ShoppingBag02Icon} strokeWidth={1.6} className="size-10 text-muted-foreground" />
            <p className="font-medium">Votre panier est vide</p>
            <Button asChild variant="outline" className="h-11 rounded-full px-6" onClick={() => setProto({ cartOpen: false })}>
              <a href={collectionHref()}>Voir les produits</a>
            </Button>
          </div>
        ) : (
          <>
            <div className="border-b border-border/70 px-5 py-4">
              <FreeShippingMeter subtotal={subtotal} />
            </div>
            <ul className="flex-1 overflow-y-auto px-5">
              {cart.map((l) => {
                const p = productOf(l)
                return (
                  <li key={l.key} className="flex gap-3 border-b border-border/70 py-4 last:border-0">
                    <img src={p.images[0]?.src} alt="" width={80} height={80} className="size-20 shrink-0 rounded-xl bg-muted object-cover" />
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="leading-snug font-medium">{p.name}</p>
                          {optionText(l) && <p className="text-sm text-muted-foreground">{optionText(l)}</p>}
                        </div>
                        <span className="shrink-0 text-sm font-medium tabular">{formatFCFA(p.price * l.qty)}</span>
                      </div>
                      <Stepper value={l.qty} max={p.stock} label={p.name} onChange={(v) => setLineQty(l.key, v)} />
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="flex flex-col gap-3 border-t border-border/70 px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <div className="flex items-baseline justify-between">
                <span className="font-medium">Sous-total</span>
                <span className="text-lg font-semibold tabular">{formatFCFA(subtotal)}</span>
              </div>
              <Button asChild size="lg" className="h-12 rounded-full text-base" onClick={() => setProto({ cartOpen: false })}>
                <a href="#/boutique/commande">Commander</a>
              </Button>
              <Button asChild variant="ghost" className="h-11 rounded-full" onClick={() => setProto({ cartOpen: false })}>
                <a href="#/boutique/panier">Voir le panier</a>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

/** Menu de navigation sur mobile. */
function MenuDrawer({ open, onOpenChange, shopName }: { open: boolean; onOpenChange: (o: boolean) => void; shopName: string }) {
  const link = cn("flex min-h-12 items-center rounded-xl px-3 text-lg hover:bg-accent", focusRing)
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" showCloseButton={false} className="w-[85%] gap-0 sm:max-w-sm">
        <div className="flex items-center justify-between px-5 py-3">
          <SheetTitle className="text-lg">{shopName}</SheetTitle>
          <PanelClose label="Fermer le menu" />
        </div>
        <SheetDescription className="sr-only">Pages de la boutique</SheetDescription>
        <nav aria-label="Menu" className="flex flex-col gap-0.5 px-2" onClick={(e) => (e.target as HTMLElement).closest("a") && onOpenChange(false)}>
          <a href="#/boutique" className={link}>Accueil</a>
          <a href={collectionHref()} className={link}>Tous les produits</a>
          {categories.map((c) => (
            <a key={c} href={collectionHref(c)} className={link}>{c}</a>
          ))}
          <div className="my-2 h-px bg-border/70" />
          <a href="#/boutique/compte" className={cn(link, "text-base text-muted-foreground")}>Mon compte</a>
          <a href="#/boutique/a-propos" className={cn(link, "text-base text-muted-foreground")}>À propos</a>
          <a href="#/boutique/livraison-retours" className={cn(link, "text-base text-muted-foreground")}>Livraison et retours</a>
          <a href="#/boutique/contact" className={cn(link, "text-base text-muted-foreground")}>Contact</a>
        </nav>
      </SheetContent>
    </Sheet>
  )
}

/** Recherche instantanée dans les produits. */
function SearchDrawer({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [q, setQ] = useState("")
  const term = q.trim().toLowerCase()
  const results = useMemo(
    () => (term ? visibleProducts.filter((p) => `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(term)) : []),
    [term],
  )
  return (
    <Sheet
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o)
        if (!o) setQ("")
      }}
    >
      <SheetContent side="top" showCloseButton={false} className="max-h-[85svh] gap-0">
        <SheetTitle className="sr-only">Rechercher</SheetTitle>
        <SheetDescription className="sr-only">Les résultats s’affichent pendant la saisie</SheetDescription>
        <div className="mx-auto flex w-full max-w-3xl items-center gap-2 px-4 py-3">
          <div className="relative flex-1">
            <HugeiconsIcon icon={Search01Icon} strokeWidth={2} className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher un produit"
              aria-label="Rechercher un produit"
              className="h-12 w-full rounded-full bg-muted pr-4 pl-11 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
          </div>
          <PanelClose label="Fermer la recherche" />
        </div>
        {term && (
          <div className="mx-auto w-full max-w-3xl overflow-y-auto px-4 pb-5">
            <p aria-live="polite" className="px-1 pb-2 text-sm text-muted-foreground">
              {results.length ? `${results.length} produit${results.length > 1 ? "s" : ""}` : `Aucun produit pour «${NB}${q.trim()}${NB}»`}
            </p>
            <ul className="flex flex-col">
              {results.map((p) => (
                <li key={p.id}>
                  <a
                    href={`#/boutique/produit/${p.id}`}
                    onClick={() => onOpenChange(false)}
                    className={cn("flex items-center gap-3 rounded-xl p-2 hover:bg-accent/50", focusRing)}
                  >
                    <img src={p.images[0]?.src} alt="" width={56} height={56} className="size-14 rounded-lg bg-muted object-cover" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{p.name}</span>
                      <span className="text-sm text-muted-foreground">{p.category}</span>
                    </span>
                    <Price amount={p.price} className="text-sm" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

/* ------------------------------- Cadre ------------------------------- */

export function StoreFrame({ children, minimal = false }: { children: ReactNode; minimal?: boolean }) {
  const proto = useProto()
  const online = useOnline()
  const count = cartCount(proto.cart)
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)

  useEffect(() => {
    document.body.classList.add("store-theme")
    return () => document.body.classList.remove("store-theme")
  }, [])

  const methods = [proto.wave.connected && "Wave", proto.card.connected && "Carte Visa", proto.cod && "Paiement à la livraison"].filter(Boolean) as string[]

  return (
    // overflow-x-clip : les rangées qu'on fait glisser ne doivent jamais élargir la page (sans casser l'en-tête collant).
    <div className="flex min-h-svh flex-col overflow-x-clip bg-background">
      <style>{storeThemeCss(proto.shopColor)}</style>

      {/* Barre d'aperçu : réservée au commerçant qui regarde sa boutique */}
      <aside aria-label="Aperçu pour le commerçant" className="border-b border-info/15 bg-info-soft text-info">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-2 text-sm md:px-8">
          <a href="#/produits" className={cn("inline-flex min-h-8 items-center gap-1 font-medium underline-offset-2 hover:underline", focusRing)}>
            <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} className="size-4" />
            Administration
          </a>
          <p className="min-w-0 flex-1">
            Aperçu<span className="hidden sm:inline"> de votre boutique, avec des données d’exemple</span>.
            {!proto.published && (
              <>
                {" "}
                <a href="#/boutique/bientot" className="underline underline-offset-2">Ce que voient vos clients</a>
              </>
            )}
          </p>
          <ProtoPanel />
        </div>
      </aside>

      {!minimal && Number.isFinite(proto.freeFrom) && (
        <aside aria-label="Annonce" className="bg-foreground px-4 py-2 text-center text-[0.8125rem] font-medium text-background">
          Livraison offerte dès {formatFCFA(proto.freeFrom)} d’achats à Abidjan
        </aside>
      )}

      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-2 md:flex md:gap-8 md:px-8">
          {!minimal && (
            <button type="button" className={cn(iconBtn, "md:hidden")} aria-label="Ouvrir le menu" onClick={() => setMenu(true)}>
              <HugeiconsIcon icon={Menu01Icon} strokeWidth={1.8} className="size-6" />
            </button>
          )}
          <a href="#/boutique" className={cn("col-start-2 truncate rounded-md text-center text-lg font-semibold tracking-tight md:text-left md:text-xl", focusRing)}>
            {proto.shopName}
          </a>
          {!minimal && (
            <nav aria-label="Menu principal" className="hidden md:block">
              <ul className="flex items-center gap-6 text-sm">
                <li><a href={collectionHref()} className="hover:text-primary-ink">Tous les produits</a></li>
                {categories.map((c) => (
                  <li key={c}><a href={collectionHref(c)} className="hover:text-primary-ink">{c}</a></li>
                ))}
                <li><a href="#/boutique/a-propos" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">À propos</a></li>
              </ul>
            </nav>
          )}
          <div className="col-start-3 flex items-center justify-end gap-0.5 md:ml-auto">
            {!minimal && (
              <button type="button" className={iconBtn} aria-label="Rechercher" onClick={() => setSearch(true)}>
                <HugeiconsIcon icon={Search01Icon} strokeWidth={1.8} className="size-[22px]" />
              </button>
            )}
            <span className="hidden sm:block"><ThemeToggle /></span>
            {!minimal && (
              <a href="#/boutique/compte" className={cn(iconBtn, "hidden md:grid")} aria-label={proto.account ? `Mon compte${NB}: ${proto.account.name}` : "Se connecter"}>
                <HugeiconsIcon icon={UserCircleIcon} strokeWidth={1.8} className="size-6" />
              </a>
            )}
            {!minimal && (
              <button
                type="button"
                className={iconBtn}
                onClick={() => setProto({ cartOpen: true })}
                aria-label={count ? `Panier${NB}: ${count} article${count > 1 ? "s" : ""}` : "Panier vide"}
              >
                <HugeiconsIcon icon={ShoppingBag02Icon} strokeWidth={1.8} className="size-6" />
                {count > 0 && (
                  <span aria-hidden className="absolute top-1 right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-semibold text-primary-foreground tabular">
                    {count}
                  </span>
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      {!online && (
        <div role="status" className="border-b border-warning/15 bg-warning-soft text-warning">
          <p className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-2.5 text-sm font-medium md:px-8">
            <HugeiconsIcon icon={WifiDisconnected01Icon} strokeWidth={2} className="size-4 shrink-0" />
            Pas de connexion. Vous pouvez parcourir les pages déjà vues ; il faudra la connexion pour commander.
          </p>
        </div>
      )}

      <main className="flex-1">{children}</main>

      {!minimal && (
        <footer className="mt-10 border-t border-border/60 bg-card">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm sm:grid-cols-2 md:grid-cols-4 md:px-8">
            <div className="flex flex-col gap-3">
              <p className="text-base font-semibold">{proto.shopName}</p>
              <p className="text-muted-foreground">{proto.tagline}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {shopExample.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-8 items-center text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <nav aria-label="Boutique" className="flex flex-col gap-0.5">
              <p className="mb-1 font-medium">Boutique</p>
              <a href={collectionHref()} className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Tous les produits</a>
              {categories.map((c) => (
                <a key={c} href={collectionHref(c)} className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">{c}</a>
              ))}
            </nav>
            <nav aria-label="Aide" className="flex flex-col gap-0.5">
              <p className="mb-1 font-medium">Aide</p>
              <a href="#/boutique/livraison-retours" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Livraison et retours</a>
              <a href="#/boutique/suivi/exemple" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Suivre une commande</a>
              <a href="#/boutique/contact" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Contact</a>
              <a href="#/boutique/a-propos" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">À propos</a>
            </nav>
            <div className="flex flex-col gap-2">
              <p className="font-medium">Paiement</p>
              {methods.length ? (
                <ul className="flex flex-wrap gap-1.5">
                  {methods.map((m) => (
                    <li key={m} className="rounded-md bg-muted px-2 py-1 text-xs font-medium">{m}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">Aucun moyen de paiement connecté pour l’instant.</p>
              )}
              <p className="text-muted-foreground">{shopExample.phone}</p>
            </div>
          </div>
          <div className="border-t border-border/60">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 text-xs text-muted-foreground md:px-8">
              <span>© 2026 {proto.shopName}</span>
              <InstallButton />
              <span>Boutique créée avec Butiki</span>
            </div>
          </div>
        </footer>
      )}

      <MenuDrawer open={menu} onOpenChange={setMenu} shopName={proto.shopName} />
      <SearchDrawer open={search} onOpenChange={setSearch} />
      <CartDrawer />
    </div>
  )
}

/* ------------------------------- Carte produit ------------------------------- */

export function ProductCard({ product }: { product: ExampleProduct }) {
  const soldOut = product.stock <= 0
  const cover = product.images[0]
  const second = product.images[1]
  const isNew = product.addedDaysAgo <= 7
  return (
    <a href={`#/boutique/produit/${product.id}`} className={cn("group relative flex flex-col gap-2.5 rounded-2xl", focusRing)}>
      <div className="relative overflow-hidden rounded-2xl bg-muted">
        {cover ? (
          <img
            src={cover.src}
            alt={cover.alt}
            width={600}
            height={600}
            loading="lazy"
            className={cn("aspect-square w-full object-cover transition-transform duration-500 ease-[var(--ease-apple)] group-hover:scale-[1.03] motion-reduce:transition-none", soldOut && "opacity-60")}
          />
        ) : (
          <div className="aspect-square w-full" />
        )}
        {/* Au survol sur ordinateur : la deuxième photo */}
        {second && !soldOut && (
          <img
            src={second.src}
            alt=""
            width={600}
            height={600}
            loading="lazy"
            className="absolute inset-0 hidden aspect-square w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none md:block"
          />
        )}
        <div className="absolute top-2.5 left-2.5 flex flex-col items-start gap-1">
          {soldOut ? (
            <span className="rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium">Épuisé</span>
          ) : (
            <>
              {product.compareAt && product.compareAt > product.price && (
                <span className="rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium text-success">
                  −{Math.round((1 - product.price / product.compareAt) * 100)}{NB}%
                </span>
              )}
              {isNew && <span className="rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium">Nouveau</span>}
            </>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-0.5 px-0.5">
        <span className="text-[0.9375rem] leading-snug font-medium">{product.name}</span>
        <Price amount={product.price} compareAt={product.compareAt} className="text-sm" />
        {product.options.length > 0 && !soldOut && (
          <span className="text-xs text-muted-foreground">
            {product.options.map((o) => `${o.values.length} ${o.name.toLowerCase()}${o.values.length > 1 && !o.name.endsWith("s") ? "s" : ""}`).join(", ")}
          </span>
        )}
      </div>
    </a>
  )
}

/** En-tête de page simple dans la boutique. */
export function StoreTitle({ children, back }: { children: ReactNode; back?: { href: string; label: string } }) {
  return (
    <div className="flex items-center gap-2">
      {back && (
        <a
          href={back.href}
          aria-label={back.label}
          className={cn("-ml-2 grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground md:size-9", focusRing)}
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} className="size-5" />
        </a>
      )}
      <h1 className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">{children}</h1>
    </div>
  )
}

/** Titre de section avec lien « Tout voir ». */
export function SectionTitle({ id, children, href, linkLabel = "Tout voir" }: { id: string; children: ReactNode; href?: string; linkLabel?: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 id={id} className="text-xl font-semibold tracking-tight md:text-2xl">{children}</h2>
      {href && (
        <a href={href} className="inline-flex min-h-11 shrink-0 items-center text-sm font-medium text-primary-ink underline-offset-2 hover:underline">
          {linkLabel}
        </a>
      )}
    </div>
  )
}
