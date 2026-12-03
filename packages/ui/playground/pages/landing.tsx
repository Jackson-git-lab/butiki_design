import { useEffect, useState, type ReactNode } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowDown01Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Coins01Icon,
  LanguageCircleIcon,
  Link01Icon,
  Menu01Icon,
  SmartPhone01Icon,
  Wifi01Icon,
} from "@hugeicons/core-free-icons"

import { Button } from "../../src/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "../../src/components/ui/sheet"
import { Logo } from "../../src/components/logo"
import { OrderStatusBadge, PaymentStatusBadge } from "../../src/components/commerce"
import { ThemeToggle } from "../../src/components/theme-toggle"
import { cn, formatFCFA } from "../../src/lib/utils"
import { PLANS, TRIAL_DAYS, products } from "../data"

const NB = " "
const NNB = " "
const focusRing = "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"

/** Défilement vers une section, sans casser le routage par « # » du prototype. */
function goTo(id: string, instant = false) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })
  el.focus({ preventScroll: true })
}

function SectionLink({ to, children, className, onNavigate }: { to: string; children: ReactNode; className?: string; onNavigate?: () => void }) {
  return (
    <a
      href={`#/site?section=${to}`}
      className={className}
      onClick={(e) => {
        // Hors de la page d'accueil, la section n'existe pas : on laisse le lien ouvrir l'accueil à la bonne section.
        if (!document.getElementById(to)) return
        e.preventDefault()
        onNavigate?.()
        // Attendre la fermeture du menu mobile avant de défiler.
        window.setTimeout(() => goTo(to), onNavigate ? 320 : 0)
      }}
    >
      {children}
    </a>
  )
}

/* --------------------------------- En-tête --------------------------------- */

/** Sections de l'accueil (to) ou pages du site (href). */
const NAV: Array<{ to: string; label: string; href?: string }> = [
  { to: "fonctionnement", label: "Comment ça marche" },
  { to: "paiements", label: "Paiements" },
  { to: "tarifs", label: "Tarifs", href: "#/site/tarifs" },
  { to: "aide", label: "Aide", href: "#/site/aide" },
]

export function Header() {
  const [menu, setMenu] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <a href="#/site?section=contenu" onClick={(e) => (e.preventDefault(), goTo("contenu"))} className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:shadow-pop">
        Aller au contenu
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-3 sm:gap-6 sm:px-4 md:px-8">
        <a href="#/site" className={cn("shrink-0 rounded-md", focusRing)} aria-label="Butiki, accueil">
          <Logo className="h-6 sm:h-7" title="Butiki" />
        </a>
        <nav aria-label="Menu principal" className="hidden lg:block">
          <ul className="flex gap-6 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                {n.href ? (
                  <a href={n.href} className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">{n.label}</a>
                ) : (
                  <SectionLink to={n.to} className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">{n.label}</SectionLink>
                )}
              </li>
            ))}
            <li>
              <a href="#/boutique" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Boutique d’exemple</a>
            </li>
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="hidden sm:block"><ThemeToggle /></span>
          <Button asChild variant="ghost" className="hidden h-10 rounded-full px-4 sm:inline-flex">
            <a href="#/connexion">Se connecter</a>
          </Button>
          <Button asChild className="h-10 rounded-full px-3.5 sm:px-4">
            <a href="#/bienvenue">Créer ma boutique</a>
          </Button>
          <button
            type="button"
            aria-label="Ouvrir le menu"
            onClick={() => setMenu(true)}
            className={cn("grid size-11 place-items-center rounded-full hover:bg-accent lg:hidden", focusRing)}
          >
            <HugeiconsIcon icon={Menu01Icon} strokeWidth={1.8} className="size-6" />
          </button>
        </div>
      </div>

      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="right" showCloseButton={false} className="w-[85%] gap-0 sm:max-w-sm">
          <div className="flex items-center justify-between px-5 py-3">
            <SheetTitle><Logo className="h-6" /></SheetTitle>
            <SheetClose aria-label="Fermer le menu" className={cn("-mr-2 grid size-11 place-items-center rounded-full text-muted-foreground hover:bg-accent", focusRing)}>
              <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} className="size-5" />
            </SheetClose>
          </div>
          <SheetDescription className="sr-only">Sections de la page</SheetDescription>
          <nav aria-label="Menu" className="flex flex-col gap-0.5 px-2">
            {NAV.map((n) =>
              n.href ? (
                <a key={n.to} href={n.href} onClick={() => setMenu(false)} className={cn("flex min-h-12 items-center rounded-xl px-3 text-lg hover:bg-accent", focusRing)}>
                  {n.label}
                </a>
              ) : (
                <SectionLink key={n.to} to={n.to} onNavigate={() => setMenu(false)} className={cn("flex min-h-12 items-center rounded-xl px-3 text-lg hover:bg-accent", focusRing)}>
                  {n.label}
                </SectionLink>
              ),
            )}
            <a href="#/boutique" className={cn("flex min-h-12 items-center rounded-xl px-3 text-lg hover:bg-accent", focusRing)}>Boutique d’exemple</a>
            <div className="my-2 h-px bg-border/70" />
            <a href="#/connexion" className={cn("flex min-h-12 items-center rounded-xl px-3 text-base text-muted-foreground hover:bg-accent", focusRing)}>Se connecter</a>
            <div className="flex items-center justify-between px-3 py-2 text-base text-muted-foreground">
              Apparence
              <ThemeToggle />
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}

/* ------------------------- Téléphone de démonstration ------------------------- */

/**
 * Le moment fort de la page : une vraie boutique d'exemple dans un téléphone,
 * et la confirmation de paiement qui apparaît une seule fois au chargement.
 */
function PhonePreview() {
  const p = products.find((x) => x.id === "p1")!
  const [paid, setPaid] = useState(false)
  useEffect(() => {
    const t = window.setTimeout(() => setPaid(true), 900)
    return () => window.clearTimeout(t)
  }, [])
  return (
    <figure className="relative mx-auto w-[min(300px,78vw)]">
      <div className="relative overflow-hidden rounded-[2.6rem] border-[10px] border-[#1d1d1f] bg-[#f2f2f7] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.35)] dark:border-[#3a3a3c]">
        <div aria-hidden className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#1d1d1f]" />
        {/* Écran : boutique d'exemple, en couleurs fixes, comme une capture */}
        <div className="flex flex-col text-[#1d1d1f]" aria-hidden>
          <div className="flex items-center justify-between bg-white px-4 pt-9 pb-3">
            <span className="text-[13px] font-semibold">Boutique exemple</span>
            <span className="relative grid size-6 place-items-center">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></svg>
              <span className="absolute -top-1 -right-1 grid size-3.5 place-items-center rounded-full bg-[#3a2fa8] text-[8px] font-semibold text-white">1</span>
            </span>
          </div>
          <img src={p.images[0]!.src} alt="" width={400} height={400} className="aspect-square w-full object-cover" />
          <div className="flex flex-col gap-1.5 bg-white px-4 pt-3 pb-5">
            <span className="text-[15px] font-semibold">{p.name}</span>
            <span className="flex items-baseline gap-2 text-[13px] tabular">
              <span className="font-semibold">{formatFCFA(p.price)}</span>
              <s className="text-[#6e6e73]">{formatFCFA(p.compareAt!)}</s>
            </span>
            <span className="mt-1 flex gap-1.5">
              <span className="rounded-full px-2.5 py-1 text-[11px] shadow-[inset_0_0_0_1.5px_#1d1d1f]">Vert et jaune</span>
              <span className="rounded-full px-2.5 py-1 text-[11px] shadow-[inset_0_0_0_1px_#d2d2d7]">Bleu nuit</span>
            </span>
            <span className="mt-2 grid h-9 place-items-center rounded-full bg-[#3a2fa8] text-[12px] font-medium text-white">Payer avec Wave</span>
          </div>
        </div>
      </div>
      {/* Confirmation qui glisse depuis le haut */}
      <div
        aria-hidden
        className={cn(
          "absolute top-[46%] -left-3 right-6 flex items-center gap-2.5 rounded-2xl bg-white/95 p-3 text-[#1d1d1f] shadow-[0_12px_40px_-8px_rgb(0_0_0/0.3)] backdrop-blur transition-all duration-700 ease-[var(--ease-apple)] motion-reduce:transition-none sm:-left-14 sm:right-10",
          paid ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
        )}
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#e8f5ec] text-[#1a7f37]">
          <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} className="size-5" />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-[13px] font-semibold">Commande n°{NB}1049 payée</span>
          <span className="truncate text-[12px] text-[#6e6e73]">{formatFCFA(p.price)} sur votre compte Wave</span>
        </span>
      </div>
      <figcaption className="mt-4 text-center text-xs text-muted-foreground">Boutique d’exemple, créée avec Butiki</figcaption>
    </figure>
  )
}

/* ------------------------------ Aperçus d'interface ------------------------------ */

function Feature({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-3xl bg-card shadow-card">
      <div className="flex min-h-48 items-center justify-center bg-muted/60 p-5" aria-hidden>
        {children}
      </div>
      <div className="flex flex-col gap-1.5 p-6">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="text-pretty text-muted-foreground">{text}</p>
      </div>
    </li>
  )
}

function OrdersPreview() {
  const rows = [
    { n: "1049", who: "Client exemple 1", t: 15000, s: <PaymentStatusBadge status="reussi" /> },
    { n: "1048", who: "Client exemple 2", t: 26000, s: <OrderStatusBadge status="expediee" /> },
    { n: "1047", who: "Client exemple 3", t: 9000, s: <PaymentStatusBadge status="a_la_livraison" /> },
  ]
  return (
    <ul className="w-full max-w-xs overflow-hidden rounded-2xl bg-card text-sm shadow-card">
      {rows.map((r) => (
        <li key={r.n} className="flex items-center gap-3 border-b border-border/70 px-3.5 py-2.5 last:border-0">
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="font-medium tabular">n°{NB}{r.n}</span>
            <span className="truncate text-xs text-muted-foreground">{r.who}</span>
          </span>
          {r.s}
        </li>
      ))}
    </ul>
  )
}

function SharePreview() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <div className="self-end rounded-2xl rounded-br-md bg-[#d9fdd3] px-3.5 py-2.5 text-sm text-[#1d1d1f] shadow-sm">
        Nouveaux sacs en pagne{NB}! Commandez ici{NB}:
        <span className="mt-1 block font-medium text-[#0b6bcb] underline">exemple.butiki.ci</span>
      </div>
      <div className="flex items-center gap-2 self-start rounded-full bg-card px-3 py-2 text-xs shadow-card">
        <HugeiconsIcon icon={Link01Icon} strokeWidth={2} className="size-4 text-muted-foreground" />
        Lien copié, prêt à partager
      </div>
    </div>
  )
}

function StatsPreview() {
  const days = [
    ["L", 40],
    ["M", 65],
    ["M", 50],
    ["J", 80],
    ["V", 95],
    ["S", 70],
    ["D", 30],
  ] as const
  return (
    <div className="flex w-full max-w-xs flex-col gap-3 rounded-2xl bg-card p-4 shadow-card">
      <div className="flex items-baseline justify-between">
        <span className="text-xs text-muted-foreground">Ventes de la semaine</span>
        <span className="text-[11px] text-muted-foreground">Exemple</span>
      </div>
      <div className="flex h-24 items-end gap-2">
        {days.map(([d, h], i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center gap-1">
            <div className="flex w-full flex-1 items-end">
              <div className="w-full rounded-md bg-primary/80" style={{ height: `${h}%` }} />
            </div>
            <span className="text-[10px] text-muted-foreground">{d}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function StockPreview() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      {[
        { img: "/exemples/bracelet-1.webp", name: "Bracelet en perles", left: 2 },
        { img: "/exemples/karite-1.webp", name: "Beurre de karité pur", left: 1 },
      ].map((r) => (
        <div key={r.name} className="flex items-center gap-3 rounded-2xl bg-card p-2.5 shadow-card">
          <img src={r.img} alt="" width={44} height={44} className="size-11 rounded-xl object-cover" />
          <span className="flex min-w-0 flex-1 flex-col text-sm">
            <span className="truncate font-medium">{r.name}</span>
            <span className="text-xs font-medium text-warning">Plus que {r.left} en stock</span>
          </span>
        </div>
      ))}
    </div>
  )
}

/* ---------------------------------- FAQ ---------------------------------- */

const FAQ: Array<[string, ReactNode]> = [
  [
    "Où arrive l’argent de mes ventes ?",
    "Directement sur votre compte. Vous connectez votre compte Wave Business et, si vous le souhaitez, votre compte marchand pour la carte. Butiki ne reçoit jamais l’argent de vos clients et ne le garde pas.",
  ],
  [
    "Butiki prend-il une commission sur mes ventes ?",
    "Non. Vous payez seulement votre abonnement mensuel. Wave et le prestataire carte prélèvent leurs propres frais, selon leurs conditions.",
  ],
  [
    "Faut-il un compte Wave Business ?",
    "Pour encaisser par Wave dans votre boutique, oui. Wave demande en général une pièce d’identité et un registre du commerce. Sans compte, vous pouvez quand même vendre avec le paiement à la livraison.",
  ],
  [
    "Que se passe-t-il à la fin de l’essai ?",
    `Pendant ${TRIAL_DAYS}${NB}jours, vous préparez votre boutique gratuitement. Pour la mettre en ligne, vous choisissez une offre et payez le premier mois. Sans offre, rien n’est supprimé : votre compte est simplement mis en pause.`,
  ],
  [
    "Mes clients doivent-ils créer un compte ?",
    "Non. Ils commandent avec leur nom et leur numéro de téléphone, puis suivent leur commande avec le lien reçu par SMS.",
  ],
  [
    "Est-ce que ça marche avec une petite connexion ?",
    "Oui. Les boutiques sont légères et s’ouvrent vite en 3G. L’espace commerçant fonctionne aussi bien sur téléphone que sur ordinateur.",
  ],
  ["Puis-je changer d’offre ?", "Oui, à tout moment depuis « Offre et facturation ». Le changement s’applique au mois suivant."],
]

/* ---------------------------------- Page ---------------------------------- */

export function LandingPage({ section }: { section: string | null }) {
  useEffect(() => {
    if (section) window.setTimeout(() => goTo(section, true), 50)
  }, [section])

  return (
    <div className="flex min-h-svh flex-col overflow-x-clip bg-background">
      <Header />

      <main id="contenu" tabIndex={-1} className="outline-none">
        {/* Promesse */}
        <section aria-labelledby="hero" className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:px-8 md:pt-20 md:pb-24">
          <div className="flex flex-col gap-6">
            <h1 id="hero" className="text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance md:text-[4.25rem]">
              Votre boutique en ligne, prête ce soir<span aria-hidden className="ml-[0.05em] inline-block size-[0.17em] rounded-full bg-safran" />
            </h1>
            <p className="max-w-lg text-lg text-pretty text-muted-foreground md:text-xl">
              Ajoutez vos produits depuis votre téléphone, partagez votre lien sur WhatsApp et encaissez par Wave, par carte ou à la livraison.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="h-13 rounded-full px-7 text-base">
                <a href="#/bienvenue">Créer ma boutique</a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="h-13 rounded-full px-6 text-base">
                <a href="#/boutique">Voir une boutique d’exemple</a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              {TRIAL_DAYS}{NB}jours pour préparer votre boutique, puis dès {formatFCFA(PLANS[0]!.price)} par mois. Aucune commission de Butiki sur vos ventes.
            </p>
          </div>
          <PhonePreview />
        </section>

        {/* Comment ça marche : une vraie suite d'étapes, donc numérotée */}
        <section id="fonctionnement" tabIndex={-1} aria-labelledby="how" className="scroll-mt-20 border-y border-border/60 bg-card outline-none">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-8 md:py-24">
            <h2 id="how" className="max-w-xl text-3xl font-semibold tracking-tight text-balance md:text-[2.75rem] md:leading-[1.08]">
              Trois étapes, sans rien installer
            </h2>
            <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
              {[
                ["Créez votre boutique", "Votre numéro de téléphone, le nom de la boutique, un modèle. Votre adresse en ligne est réservée tout de suite."],
                ["Ajoutez vos produits", "Prenez vos photos avec le téléphone, indiquez le prix dans votre monnaie, les tailles et les coloris. Le stock se met à jour à chaque vente."],
                ["Partagez votre lien", "Sur WhatsApp, Facebook ou TikTok. Vos clients commandent en trois écrans, et vous êtes prévenu à chaque commande."],
              ].map(([t, d], i) => (
                <li key={t} className="flex flex-col gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-foreground text-sm font-semibold text-background tabular">{i + 1}</span>
                  <h3 className="text-xl font-semibold tracking-tight">{t}</h3>
                  <p className="text-pretty text-muted-foreground">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Encaisser */}
        <section id="paiements" tabIndex={-1} aria-labelledby="pay" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 outline-none md:px-8 md:py-24">
          <div className="grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center md:gap-16">
            <div className="flex flex-col gap-4">
              <h2 id="pay" className="text-3xl font-semibold tracking-tight text-balance md:text-[2.75rem] md:leading-[1.08]">
                L’argent va directement sur votre compte
              </h2>
              <p className="text-lg text-pretty text-muted-foreground">
                Vous connectez votre propre compte Wave Business et votre compte marchand pour la carte. Vos clients paient, vous recevez. Butiki ne touche jamais l’argent de vos ventes.
              </p>
            </div>
            <ul className="flex flex-col gap-3">
              {[
                { t: "Wave", d: "Le client confirme dans son application Wave. Sur ordinateur, il scanne un QR code.", note: "Compte Wave Business nécessaire" },
                { t: "Carte Visa", d: "Paiement sur la page sécurisée de la banque du client.", note: "Compte marchand carte nécessaire" },
                { t: "À la livraison", d: "Le client paie en espèces ou par Wave quand il reçoit sa commande.", note: "Aucun compte nécessaire" },
              ].map((m) => (
                <li key={m.t} className="flex flex-col gap-1 rounded-2xl bg-card p-5 shadow-card">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold">{m.t}</h3>
                    <span className="text-xs text-muted-foreground">{m.note}</span>
                  </div>
                  <p className="text-pretty text-muted-foreground">{m.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Fonctions */}
        <section aria-labelledby="features" className="bg-card">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-8 md:py-24">
            <h2 id="features" className="max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-[2.75rem] md:leading-[1.08]">
              Tout pour vendre, au même endroit
            </h2>
            <ul className="grid gap-5 md:grid-cols-2">
              <Feature title="Les commandes en un coup d’œil" text="Chaque commande avec son paiement et sa livraison. Vous passez de « À préparer » à « Expédiée » en un geste.">
                <OrdersPreview />
              </Feature>
              <Feature title="Le stock suit vos ventes" text="Le stock baisse à chaque vente. Vous êtes prévenu avant d’être en rupture.">
                <StockPreview />
              </Feature>
              <Feature title="Un lien à partager partout" text="Votre boutique a sa propre adresse. Partagez-la ou partagez un produit précis, avec sa photo.">
                <SharePreview />
              </Feature>
              <Feature title="Vos chiffres, simplement" text="Ventes du jour et de la semaine, produits les plus vendus, moyens de paiement utilisés.">
                <StatsPreview />
              </Feature>
            </ul>
          </div>
        </section>

        {/* Pensé pour ici */}
        <section aria-labelledby="local" className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-8 md:py-24">
          <h2 id="local" className="max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-[2.75rem] md:leading-[1.08]">
            Pensé pour les commerçants d’ici
          </h2>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Wifi01Icon, t: "Rapide en 3G", d: "Des boutiques légères, qui s’ouvrent vite même avec une petite connexion." },
              { icon: SmartPhone01Icon, t: "Tout depuis le téléphone", d: "Créer, ajouter un produit, suivre une commande : tout se fait sur mobile." },
              { icon: Coins01Icon, t: "Dans votre monnaie", d: "FCFA, franc guinéen, dalasi, leone ou shilling\u00a0: vos prix et vos ventes, sans conversion." },
              { icon: LanguageCircleIcon, t: "En français", d: "L’interface, l’aide et l’assistance sont en français." },
            ].map((f) => (
              <li key={f.t} className="flex flex-col gap-2">
                <HugeiconsIcon icon={f.icon} strokeWidth={1.6} className="size-7 text-primary-ink" />
                <h3 className="mt-1 text-lg font-semibold">{f.t}</h3>
                <p className="text-pretty text-muted-foreground">{f.d}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Offres */}
        <section id="tarifs" tabIndex={-1} aria-labelledby="plans" className="scroll-mt-20 border-y border-border/60 bg-card outline-none">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-8 md:py-24">
            <div className="flex flex-col gap-3">
              <h2 id="plans" className="text-3xl font-semibold tracking-tight md:text-[2.75rem] md:leading-[1.08]">Un prix fixe chaque mois</h2>
              <p className="max-w-xl text-lg text-pretty text-muted-foreground">
                {TRIAL_DAYS}{NB}jours pour préparer votre boutique sans payer. Vous choisissez une offre au moment de la mettre en ligne.
              </p>
            </div>
            <ul className="grid gap-5 md:grid-cols-3">
              {PLANS.map((p) => (
                <li key={p.id} className="flex flex-col gap-5 rounded-3xl bg-background p-6 md:p-7">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-semibold">{p.name}</h3>
                    <p className="text-muted-foreground">{p.summary}</p>
                  </div>
                  <p className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-semibold tracking-tight tabular">{formatFCFA(p.price)}</span>
                    <span className="text-muted-foreground">par mois</span>
                  </p>
                  {p.indicative && <p className="-mt-3 text-xs text-muted-foreground">Prix indicatif, confirmé au lancement.</p>}
                  <ul className="flex flex-1 flex-col gap-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm">
                        <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} className="mt-px size-[18px] shrink-0 text-primary-ink" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-card text-base">
                    <a href="#/bienvenue">Commencer l’essai</a>
                  </Button>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">Les frais de Wave et du prestataire carte s’ajoutent, selon leurs propres conditions. Butiki n’en touche aucune part.</p>
          </div>
        </section>

        {/* Questions */}
        <section id="questions" tabIndex={-1} aria-labelledby="faq" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-16 outline-none md:px-8 md:py-24">
          <h2 id="faq" className="mb-8 text-3xl font-semibold tracking-tight md:text-[2.75rem]">Questions fréquentes</h2>
          <div className="flex flex-col border-t border-border/70">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b border-border/70">
                <summary className={cn("flex min-h-16 cursor-pointer list-none items-center gap-4 py-3 text-lg font-medium [&::-webkit-details-marker]:hidden", focusRing)}>
                  <span className="flex-1">{q}</span>
                  <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="pb-5 text-pretty text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Dernier appel */}
        <section aria-labelledby="cta" className="px-4 pb-16 md:px-8 md:pb-24">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 rounded-[2rem] bg-[#1d1d1f] px-6 py-12 text-white md:items-center md:px-12 md:py-20 md:text-center dark:bg-card">
            <h2 id="cta" className="max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-5xl md:leading-[1.05]">
              Ouvrez votre boutique aujourd’hui<span aria-hidden className="ml-[0.05em] inline-block size-[0.17em] rounded-full bg-safran" />
            </h2>
            <p className="max-w-lg text-lg text-pretty text-white/70 dark:text-muted-foreground">
              {TRIAL_DAYS}{NB}jours pour tout préparer. Vous ne payez qu’au moment de mettre la boutique en ligne.
            </p>
            <Button asChild size="lg" className="h-13 rounded-full bg-white px-7 text-base text-[#1d1d1f] hover:bg-white/90 dark:bg-primary dark:text-primary-foreground">
              <a href="#/bienvenue">Créer ma boutique</a>
            </Button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

/** Pied de page du site, commun à toutes ses pages. */
export function SiteFooter() {
  return (
  <footer className="border-t border-border/60 bg-card">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 text-sm sm:grid-cols-2 md:grid-cols-4 md:px-8">
      <div className="flex flex-col gap-3">
        <Logo className="h-6 self-start" />
        <p className="text-muted-foreground">La boutique en ligne des commerçants d’Afrique de l’Ouest.</p>
      </div>
      <nav aria-label="Produit" className="flex flex-col gap-0.5">
        <p className="mb-1 font-medium">Produit</p>
        <SectionLink to="fonctionnement" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Comment ça marche</SectionLink>
        <a href="#/site/tarifs" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Tarifs</a>
        <a href="#/boutique" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Boutique d’exemple</a>
      </nav>
      <nav aria-label="Aide" className="flex flex-col gap-0.5">
        <p className="mb-1 font-medium">Aide</p>
        <SectionLink to="questions" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Questions fréquentes</SectionLink>
        <a href="#/site/aide" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Centre d’aide</a>
        <a href="#/connexion" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Se connecter</a>
      </nav>
      <nav aria-label="Informations légales" className="flex flex-col gap-0.5">
        <p className="mb-1 font-medium">Légal</p>
        <a href="#/site/cgu" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Conditions d’utilisation</a>
        <a href="#/site/confidentialite" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Confidentialité</a>
        <a href="#/site/mentions" className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground">Mentions légales</a>
      </nav>
    </div>
    <div className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground md:flex-row md:justify-between md:px-8">
        <p>© 2026 Butiki</p>
        <p className="max-w-xl md:text-right">
          Wave et Visa sont des marques de leurs propriétaires. Butiki n’est ni partenaire ni affilié à ces sociétés{NNB};
          il se connecte aux comptes que les commerçants ouvrent eux-mêmes.
        </p>
      </div>
    </div>
  </footer>
  )
}

/** Pages annexes du site, à rédiger (aide et textes légaux). */
export function SitePendingPage({ title }: { title: string }) {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <Header />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-start gap-4 px-4 py-16">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="text-muted-foreground">
          Cette page reste à rédiger{title === "Centre d’aide" ? "" : " avec un juriste (loi ivoirienne n° 2013-450 pour la confidentialité)"}. Elle n’est pas encore dans le prototype.
        </p>
        <Button asChild variant="outline" className="h-11 rounded-full px-5">
          <a href="#/site">Retour à l’accueil</a>
        </Button>
      </main>
    </div>
  )
}
