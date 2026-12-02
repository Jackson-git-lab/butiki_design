import { useMemo, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import { products } from "../data"
import { useProto } from "../store"
import { NB, ProductCard, StoreFrame } from "./frame"

const visible = products.filter((p) => p.status === "actif")

/** Accueil de la boutique : présentation, recherche, catégories, produits. */
export function StoreHomePage({ category }: { category: string | null }) {
  const proto = useProto()
  const [q, setQ] = useState("")
  const categories = useMemo(() => [...new Set(visible.map((p) => p.category))], [])
  const shown = visible.filter(
    (p) => (!category || p.category === category) && (!q.trim() || p.name.toLowerCase().includes(q.trim().toLowerCase())),
  )
  const hero = visible.find((p) => p.images.length > 1) ?? visible[0]

  return (
    <StoreFrame>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pt-5 pb-16 md:px-8 md:pt-10">
        {/* Bannière : la photo vient du commerçant (ici, celle d'un produit d'exemple) */}
        <section className="grid overflow-hidden rounded-3xl bg-card shadow-card md:h-[380px] md:grid-cols-2">
          <div className="flex flex-col justify-center gap-3 p-6 md:p-10">
            <h1 className="text-[2rem] leading-[1.1] font-semibold tracking-tight text-balance md:text-[2.75rem]">{proto.shopName}</h1>
            <p className="max-w-sm text-pretty text-muted-foreground md:text-lg">
              Sacs, bijoux et soins faits main à Abidjan. Livraison dans toute la ville.
            </p>
          </div>
          {hero && <img src={hero.images[0]!.src} alt="" width={800} height={800} className="aspect-[4/3] w-full object-cover md:aspect-auto md:h-full" />}
        </section>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <nav aria-label="Catégories" className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
              <ul className="flex gap-2">
                {[null, ...categories].map((c) => {
                  const active = (c ?? null) === category
                  return (
                    <li key={c ?? "tout"}>
                      <a
                        href={c ? `#/boutique?categorie=${encodeURIComponent(c)}` : "#/boutique"}
                        aria-current={active ? "page" : undefined}
                        className={
                          "inline-flex h-10 items-center rounded-full px-4 text-sm whitespace-nowrap transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none " +
                          (active ? "bg-foreground font-medium text-background" : "bg-card shadow-[inset_0_0_0_1px_var(--border)] hover:bg-accent")
                        }
                      >
                        {c ?? "Tout"}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <div className="relative md:w-64">
              <HugeiconsIcon icon={Search01Icon} strokeWidth={2} className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Rechercher un produit"
                aria-label="Rechercher un produit"
                className="h-11 w-full rounded-full bg-card pr-4 pl-10 text-base shadow-[inset_0_0_0_1px_var(--border)] outline-none placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 md:h-10 md:text-sm"
              />
            </div>
          </div>

          <h2 className="sr-only">{category ?? "Tous les produits"}</h2>
          <p aria-live="polite" className="sr-only">{shown.length} produit{shown.length > 1 ? "s" : ""}</p>
          {shown.length ? (
            <ul className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
              {shown.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center gap-2 rounded-2xl bg-card px-6 py-14 text-center shadow-card">
              <p className="font-medium">Aucun produit ne correspond à «{NB}{q.trim()}{NB}»</p>
              <button type="button" onClick={() => setQ("")} className="text-sm font-medium text-primary-ink underline-offset-2 hover:underline">
                Voir tous les produits
              </button>
            </div>
          )}
        </div>
      </div>
    </StoreFrame>
  )
}
