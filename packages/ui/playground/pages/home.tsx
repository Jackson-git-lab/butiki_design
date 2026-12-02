import { HugeiconsIcon } from "@hugeicons/react"
import {
  Alert02Icon,
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Link02Icon,
  PackageIcon,
  PackageOutOfStockIcon,
  PlusSignIcon,
  Share01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { toast } from "sonner"

import { Button } from "../../src/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "../../src/components/ui/card"
import { Progress } from "../../src/components/ui/progress"
import { MetricCard, OrderStatusBadge, PageHeader, Price } from "../../src/components/commerce"
import { lowStock, orders, products, stats } from "../data"
import { useState } from "react"
import { formatFCFA } from "../../src/lib/utils"
import { ExampleNotice } from "./shared"
import { useProto } from "../store"

const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`

const SHOP_URL = "exemple.butiki.ci"

async function copyShopLink() {
  try {
    await navigator.clipboard.writeText(`https://${SHOP_URL}`)
    toast.success("Lien copié", { description: "Collez-le dans WhatsApp ou vos réseaux." })
  } catch {
    toast.error("Copie impossible", { description: `Copiez le lien à la main : ${SHOP_URL}` })
  }
}


export function HomePage() {
  const proto = useProto()
  const setup: Array<{ label: string; done: boolean; detail?: string; href?: string; action?: () => void }> = [
    { label: "Ajouter votre logo", done: true },
    { label: "Ajouter 5 produits", done: products.length >= 5, detail: `${Math.min(products.length, 5)} sur 5` },
    { label: "Activer Wave et la carte", done: proto.payments === "active", detail: proto.payments === "pending" ? "Vérification en cours" : "Pour encaisser en ligne", href: "#/paiements" },
    { label: "Définir vos zones de livraison", done: false, href: "#/livraison" },
    { label: "Choisir une offre et publier", done: proto.published, detail: "Pour ouvrir votre boutique au public", href: "#/offres" },
  ]
  const done = setup.filter((s) => s.done).length
  const [guide, setGuide] = useState(true)
  return (
    <div className="flex flex-col gap-5">
      <ExampleNotice />
      <PageHeader
        title="Bonjour"
        actions={
          <>
{proto.published && (
            <Button variant="outline" onClick={copyShopLink}>
              <HugeiconsIcon icon={Share01Icon} strokeWidth={2} />
              Partager
            </Button>
            )}
            <Button asChild>
              <a href="#/produits/nouveau">
                <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} />
                Ajouter un produit
              </a>
            </Button>
          </>
        }
      />

      {/* Guide de démarrage */}
      {guide && (
      <Card>
        <CardHeader>
          <CardTitle>Préparez votre boutique</CardTitle>
          <CardDescription className="tabular">{done} étapes sur {setup.length} terminées</CardDescription>
          <CardAction>
            <Button variant="ghost" size="sm" onClick={() => setGuide(false)}>Masquer</Button>
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <Progress value={(done / setup.length) * 100} className="mb-3 h-1.5" aria-label="Progression de la préparation" />
          <ul className="-mx-2 flex flex-col">
            {setup.map((s) => {
              const inner = (
                <>
                  {s.done ? (
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} className="size-5 shrink-0 text-success" />
                  ) : (
                    <span className="size-5 shrink-0 rounded-full border-[1.5px] border-dashed border-muted-foreground/50" aria-hidden />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className={s.done ? "text-sm text-muted-foreground line-through decoration-muted-foreground/40" : "text-sm font-medium"}>{s.label}</span>
                    {s.detail && <span className="block text-xs text-muted-foreground tabular">{s.detail}</span>}
                  </span>
                  <span className="sr-only">{s.done ? "Terminé" : "À faire"}</span>
                  {!s.done && <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} className="size-4 text-muted-foreground" />}
                </>
              )
              const cls = "flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left"
              const interactive = `${cls} transition-colors hover:bg-foreground/[0.035] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none`
              return (
                <li key={s.label}>
                  {s.done ? (
                    <div className={cls}>{inner}</div>
                  ) : s.href ? (
                    <a href={s.href} className={interactive}>{inner}</a>
                  ) : (
                    <button type="button" onClick={s.action} className={interactive}>{inner}</button>
                  )}
                </li>
              )
            })}
          </ul>
        </CardContent>
      </Card>
      )}

      {/* Indicateurs */}
      <section aria-label="Indicateurs du jour" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricCard label="Encaissé aujourd’hui" value={formatFCFA(stats.todaySales)} delta={12} />
        <MetricCard label="Commandes aujourd’hui" value={String(stats.todayOrders)} delta={-8} />
        <MetricCard label="Visites de la boutique" value="182" delta={21} />
        <MetricCard label="Taux de conversion" value={`${((stats.todayOrders / 182) * 100).toLocaleString("fr-FR", { maximumFractionDigits: 1 })}\u00a0%`} hint="Visites qui commandent" />
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* Dernières commandes */}
        <Card className="gap-0 pb-0">
          <CardHeader className="pb-3">
            <CardTitle>Dernières commandes</CardTitle>
            <CardAction>
              <Button variant="ghost" size="sm" asChild>
                <a href="#/commandes">
                  Tout voir
                  <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
                </a>
              </Button>
            </CardAction>
          </CardHeader>
          <ul className="border-t border-border/70">
            {orders.slice(0, 5).map((o) => (
              <li key={o.id} className="border-b border-border/70 last:border-0">
                <a href={`#/commandes/${o.id}`} className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-muted/50 focus-visible:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-sm font-medium tabular">n° {o.id}</span>
                    <span className="block truncate text-xs text-muted-foreground">{o.customer} · {o.date}</span>
                  </span>
                  <span className="hidden sm:block"><OrderStatusBadge status={o.status} /></span>
                  <Price amount={o.total} className="text-sm" />
                </a>
              </li>
            ))}
          </ul>
        </Card>

        {/* À traiter */}
        <div className="flex flex-col gap-5">
          <Card className="gap-3">
            <CardHeader>
              <CardTitle>À traiter</CardTitle>
            </CardHeader>
            <CardContent className="-mx-2 flex flex-col px-5">
              <TodoRow icon={PackageIcon} tone="text-primary-ink" label={plural(stats.toPrepare, "commande à préparer", "commandes à préparer")} href="#/commandes?vue=a_traiter" />
              <TodoRow icon={Alert02Icon} tone="text-danger" label={plural(stats.failedPayments, "paiement échoué", "paiements échoués")} href="#/commandes?vue=non_payees" />
              <TodoRow icon={PackageOutOfStockIcon} tone="text-warning" label={plural(lowStock, "produit bientôt épuisé", "produits bientôt épuisés")} href="#/produits" />
            </CardContent>
          </Card>
          {proto.published ? (
          <Card className="gap-3">
            <CardHeader>
              <CardTitle>Votre boutique est en ligne</CardTitle>
              <CardDescription>Partagez son lien dans vos statuts WhatsApp.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm">
                <HugeiconsIcon icon={Link02Icon} strokeWidth={2} className="size-4 text-muted-foreground" />
                <span className="truncate">{SHOP_URL}</span>
              </div>
              <Button onClick={copyShopLink}>
                <HugeiconsIcon icon={WhatsappIcon} strokeWidth={2} />
                Partager sur WhatsApp
              </Button>
            </CardContent>
          </Card>
          ) : (
          <Card className="gap-3">
            <CardHeader>
              <CardTitle>Votre boutique n’est pas encore en ligne</CardTitle>
              <CardDescription>Choisissez une offre pour l’ouvrir au public. Tout ce que vous avez préparé est conservé.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <a href="#/offres">Choisir une offre</a>
              </Button>
            </CardContent>
          </Card>
          )}
        </div>
      </div>
    </div>
  )
}

function TodoRow({ icon, tone, label, href }: { icon: typeof PackageIcon; tone: string; label: string; href: string }) {
  return (
    <a href={href} className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-foreground/[0.035] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
      <span className="grid size-8 place-items-center rounded-lg bg-muted">
        <HugeiconsIcon icon={icon} strokeWidth={1.9} className={`size-4.5 ${tone}`} />
      </span>
      <span className="flex-1 text-sm font-medium tabular">{label}</span>
      <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} className="size-4 text-muted-foreground" />
    </a>
  )
}
