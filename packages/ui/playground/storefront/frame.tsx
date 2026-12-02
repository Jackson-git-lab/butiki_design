import { useEffect, useState, type ReactNode } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft01Icon, Settings02Icon, ShoppingBag02Icon, WifiDisconnected01Icon } from "@hugeicons/core-free-icons"

import { Button } from "../../src/components/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "../../src/components/ui/popover"
import { Switch } from "../../src/components/ui/switch"
import { ThemeToggle } from "../../src/components/theme-toggle"
import { Price } from "../../src/components/commerce"
import { cn } from "../../src/lib/utils"
import type { ExampleProduct } from "../data"
import { cartCount, setProto, useProto } from "../store"

export const NB = " "

/* --------------------------- Couleur de la boutique --------------------------- */

function mix(hex: string, target: number, t: number) {
  const n = parseInt(hex.slice(1), 16)
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (target - v) * t))
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`
}

/**
 * La couleur choisie par le commerçant remplace l'indigo de Butiki dans sa boutique.
 * Les 6 couleurs proposées gardent un contraste d'au moins 4,5:1 avec le texte blanc.
 * En sombre, la couleur sert de fond de bouton ; une version éclaircie sert de texte.
 * Le quasi-noir devient blanc en sombre, sinon les boutons disparaîtraient.
 */
function storeThemeCss(color: string) {
  const isInk = color.toLowerCase() === "#1d1d1f"
  return `
.store-theme{--primary:${color};--primary-foreground:#fff;--primary-ink:${color};--ring:${color}}
.dark .store-theme{--primary:${isInk ? "#f5f5f7" : mix(color, 255, 0.12)};--primary-foreground:${isInk ? "#1d1d1f" : "#fff"};--primary-ink:${mix(color, 255, 0.55)};--ring:${mix(color, 255, 0.4)}}`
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

/* ------------------------------- Cadre ------------------------------- */

export function StoreFrame({ children, minimal = false }: { children: ReactNode; minimal?: boolean }) {
  const proto = useProto()
  const online = useOnline()
  const count = cartCount(proto.cart)
  return (
    <div className="store-theme flex min-h-svh flex-col bg-background">
      <style>{storeThemeCss(proto.shopColor)}</style>

      {/* Barre d'aperçu : réservée au commerçant qui regarde sa boutique */}
      <aside aria-label="Aperçu pour le commerçant" className="border-b border-info/15 bg-info-soft text-info">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-2 text-sm md:px-8">
          <a href="#/produits" className="inline-flex min-h-8 items-center gap-1 font-medium underline-offset-2 hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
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

      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 md:px-8">
          <a href="#/boutique" className="truncate rounded-md text-lg font-semibold tracking-tight focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
            {proto.shopName}
          </a>
          {!minimal && (
            <div className="ml-auto flex items-center gap-1">
              <ThemeToggle />
              <a
                href="#/boutique/panier"
                aria-label={count ? `Panier${NB}: ${count} article${count > 1 ? "s" : ""}` : "Panier vide"}
                className="relative grid size-11 place-items-center rounded-full text-foreground hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <HugeiconsIcon icon={ShoppingBag02Icon} strokeWidth={1.8} className="size-6" />
                {count > 0 && (
                  <span aria-hidden className="absolute top-1 right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-semibold text-primary-foreground tabular">
                    {count}
                  </span>
                )}
              </a>
            </div>
          )}
          {minimal && <div className="ml-auto"><ThemeToggle /></div>}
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
        <footer className="border-t border-border/60">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
            <nav aria-label="Informations" className="flex gap-5">
              <a href="#/boutique/a-propos" className="hover:text-foreground">À propos</a>
              <a href="#/boutique/contact" className="hover:text-foreground">Contact</a>
            </nav>
            <p>Boutique créée avec Butiki</p>
          </div>
        </footer>
      )}
    </div>
  )
}

/* ------------------------------- Carte produit ------------------------------- */

export function ProductCard({ product }: { product: ExampleProduct }) {
  const soldOut = product.stock <= 0
  const cover = product.images[0]
  return (
    <a
      href={`#/boutique/produit/${product.id}`}
      className="group flex flex-col gap-2.5 rounded-2xl focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
    >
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
        {soldOut ? (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium">Épuisé</span>
        ) : product.compareAt && product.compareAt > product.price ? (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium text-success">
            −{Math.round((1 - product.price / product.compareAt) * 100)}{NB}%
          </span>
        ) : null}
      </div>
      <div className="flex flex-col gap-0.5 px-0.5">
        <span className="text-[0.9375rem] leading-snug font-medium">{product.name}</span>
        <Price amount={product.price} compareAt={product.compareAt} className="text-sm" />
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
          className="-ml-2 grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none md:size-9"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} className="size-5" />
        </a>
      )}
      <h1 className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">{children}</h1>
    </div>
  )
}
