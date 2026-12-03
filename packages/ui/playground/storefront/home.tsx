import { HugeiconsIcon } from "@hugeicons/react"
import { DeliveryTruck01Icon, DeliveryReturn01Icon, Wallet01Icon, WhatsappIcon } from "@hugeicons/core-free-icons"

import { Button } from "../../src/components/ui/button"
import { formatFCFA } from "../../src/lib/utils"
import { shopExample } from "../data"
import { useProto } from "../store"
import { categories, collectionHref, NB, ProductCard, SectionTitle, StoreFrame, visibleProducts } from "./frame"

const newest = [...visibleProducts].sort((a, b) => a.addedDaysAgo - b.addedDaysAgo).slice(0, 4)
const SMALL_PRICE = 5000
const small = visibleProducts.filter((p) => p.price <= SMALL_PRICE && p.stock > 0).slice(0, 4)

function ProductRow({ items }: { items: typeof visibleProducts }) {
  return (
    // Sur mobile : une rangée qu'on fait glisser ; sur ordinateur : une grille de 4.
    <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
      {items.map((p) => (
        <li key={p.id} className="w-[44%] shrink-0 snap-start md:w-auto">
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  )
}

/** Accueil de la boutique, composé de sections comme un thème Shopify. */
export function StoreHomePage() {
  const proto = useProto()
  const methods = [proto.wave.connected && "Wave", proto.card.connected && "carte", proto.cod && "à la livraison"].filter(Boolean) as string[]
  const cover = (c: string) => visibleProducts.find((p) => p.category === c)?.images[0]

  return (
    <StoreFrame>
      {/* Bannière pleine largeur : image choisie par le commerçant */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-[#efe8de]">
        {/* Mobile : la photo au-dessus du texte. Ordinateur : le texte posé sur la photo. */}
        <img src="/exemples/banniere.svg" alt="" width={1600} height={900} className="aspect-[16/10] w-full object-cover object-[75%_50%] md:absolute md:inset-0 md:aspect-auto md:size-full md:object-right" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#efe8de] via-[#efe8de]/70 to-transparent md:block" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 md:min-h-[520px] md:justify-center md:px-8 md:py-10">
          <h1 id="hero-title" className="max-w-md text-[2.25rem] leading-[1.05] font-semibold tracking-tight text-balance text-[#1d1d1f] md:text-[3.25rem]">
            Le pagne, cousu main à Abidjan
          </h1>
          <p className="max-w-sm text-pretty text-[#3a3a3c] md:text-lg">{proto.tagline} Nouvelles pièces chaque semaine.</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button asChild size="lg" className="h-12 rounded-full px-6 text-base">
              <a href={collectionHref()}>Découvrir la boutique</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-[#1d1d1f]/15 bg-white/70 px-6 text-base text-[#1d1d1f] hover:bg-white">
              <a href={collectionHref("Mode")}>Voir la mode</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Réassurance */}
      <section aria-label="Nos engagements" className="border-b border-border/60 bg-card">
        <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-5 text-sm sm:grid-cols-3 md:px-8">
          {[
            { icon: DeliveryTruck01Icon, t: `Livraison en 24 à 48${NB}h`, s: Number.isFinite(proto.freeFrom) ? `Offerte dès ${formatFCFA(proto.freeFrom)} à Abidjan` : "Dans toute la ville d’Abidjan" },
            { icon: Wallet01Icon, t: "Paiement simple", s: methods.length ? `Par ${methods.join(", ")}` : "Moyens de paiement à connecter" },
            { icon: DeliveryReturn01Icon, t: "Échange sous 7 jours", s: "Si la taille ne convient pas" },
          ].map((r) => (
            <li key={r.t} className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-muted">
                <HugeiconsIcon icon={r.icon} strokeWidth={1.8} className="size-5" />
              </span>
              <span className="flex flex-col">
                <span className="font-medium">{r.t}</span>
                <span className="text-muted-foreground">{r.s}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-4 pt-10 md:gap-20 md:px-8 md:pt-14">
        {/* Rayons */}
        <section aria-labelledby="cats" className="flex flex-col gap-5">
          <SectionTitle id="cats">Nos rayons</SectionTitle>
          <ul className="grid grid-cols-3 gap-3 md:gap-5">
            {categories.map((c) => {
              const img = cover(c)
              const n = visibleProducts.filter((p) => p.category === c).length
              return (
                <li key={c}>
                  <a href={collectionHref(c)} className="group flex flex-col gap-2 rounded-2xl focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
                    <span className="overflow-hidden rounded-2xl bg-muted">
                      {img && <img src={img.src} alt="" width={400} height={400} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-500 ease-[var(--ease-apple)] group-hover:scale-[1.04] motion-reduce:transition-none" />}
                    </span>
                    <span className="flex flex-col px-0.5">
                      <span className="font-medium">{c}</span>
                      <span className="text-xs text-muted-foreground tabular">{n} produit{n > 1 ? "s" : ""}</span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </section>

        {/* Nouveautés */}
        <section aria-labelledby="new" className="flex flex-col gap-5">
          <SectionTitle id="new" href={`${collectionHref()}?tri=nouveautes`}>Nouveautés</SectionTitle>
          <ProductRow items={newest} />
        </section>

        {/* Image et texte : l'histoire de la boutique */}
        <section aria-labelledby="story" className="grid overflow-hidden rounded-3xl bg-card shadow-card md:grid-cols-2">
          <img src="/exemples/sac-3.svg" alt="Gros plan sur un pagne et une couture d’anse" width={800} height={800} loading="lazy" className="aspect-[4/3] w-full object-cover md:aspect-auto md:h-full" />
          <div className="flex flex-col justify-center gap-3 p-6 md:p-12">
            <h2 id="story" className="text-2xl font-semibold tracking-tight text-balance md:text-[2rem]">Chaque pièce est coupée et cousue à la main</h2>
            <p className="text-pretty text-muted-foreground md:text-lg">
              Nous choisissons nos pagnes au marché d’Adjamé, puis l’atelier de Cocody les transforme en sacs et en vêtements, en petites séries.
            </p>
            <a href="#/boutique/a-propos" className="inline-flex min-h-11 items-center self-start text-sm font-medium text-primary-ink underline-offset-2 hover:underline">Notre histoire</a>
          </div>
        </section>

        {/* Petits prix */}
        {small.length > 0 && (
          <section aria-labelledby="small" className="flex flex-col gap-5">
            <SectionTitle id="small" href={`${collectionHref()}?prix=petit`}>À moins de {formatFCFA(SMALL_PRICE)}</SectionTitle>
            <ProductRow items={small} />
          </section>
        )}

        {/* Contact direct */}
        <section aria-labelledby="ask" className="flex flex-col items-center gap-3 rounded-3xl bg-muted px-6 py-10 text-center md:py-14">
          <h2 id="ask" className="text-2xl font-semibold tracking-tight">Une question sur un produit{" "}?</h2>
          <p className="max-w-md text-pretty text-muted-foreground">Taille, coloris, délai{NB}: écrivez-nous, nous répondons dans la journée.</p>
          <Button asChild size="lg" variant="outline" className="mt-1 h-12 rounded-full bg-card px-6 text-base">
            <a href={`https://wa.me/225${shopExample.phone.replace(/\s/g, "")}`} target="_blank" rel="noreferrer">
              <HugeiconsIcon icon={WhatsappIcon} strokeWidth={2} />
              Écrire sur WhatsApp
            </a>
          </Button>
        </section>
      </div>
    </StoreFrame>
  )
}
