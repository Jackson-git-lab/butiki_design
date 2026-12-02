import { HugeiconsIcon } from "@hugeicons/react"
import {
  Call02Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  DeliveryTruck01Icon,
  Location01Icon,
  MoreHorizontalIcon,
  PrinterIcon,
  WhatsappIcon,
  ShoppingBag01Icon,
  CreditCardIcon,
} from "@hugeicons/core-free-icons"
import { toast } from "sonner"

import { Button } from "../../src/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "../../src/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../src/components/ui/dropdown-menu"
import { Separator } from "../../src/components/ui/separator"
import { OrderStatusBadge, PageHeader, PaymentStatusBadge, Price } from "../../src/components/commerce"
import { formatFCFA } from "../../src/lib/utils"
import { orderLines, orders } from "../data"
import { ExampleNotice, Thumb } from "./shared"

const timeline = [
  { icon: ShoppingBag01Icon, label: "Commande passée sur la boutique", time: "14:32" },
  { icon: CreditCardIcon, label: "Paiement Wave confirmé", time: "14:33" },
  { icon: CheckmarkCircle02Icon, label: "SMS de confirmation envoyé au client", time: "14:33" },
]

export function OrderDetailPage({ id }: { id: string }) {
  const o = orders.find((x) => x.id === id) ?? orders[0]!
  const subtotal = orderLines.reduce((s, l) => s + l.qty * l.price, 0)
  const shipping = 1500

  return (
    <div className="flex flex-col gap-5">
      <ExampleNotice />
      <PageHeader
        back={{ href: "#/commandes", label: "Retour aux commandes" }}
        title={<span className="tabular">n° {o.id}</span>}
        meta={
          <span className="flex flex-wrap items-center gap-1.5">
            <PaymentStatusBadge status={o.payment} />
            <OrderStatusBadge status={o.status} />
            <span className="ml-1 text-sm text-muted-foreground">{o.date}</span>
          </span>
        }
        actions={
          <>
            <Button variant="outline">
              <HugeiconsIcon icon={PrinterIcon} strokeWidth={2} />
              Imprimer
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Plus d’actions" className="size-9 flex-none!">
                  <HugeiconsIcon icon={MoreHorizontalIcon} strokeWidth={2} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>Modifier la commande</DropdownMenuItem>
                <DropdownMenuItem>Rembourser</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">Annuler la commande</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-5">
          {/* Articles et action principale */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <OrderStatusBadge status="en_preparation" />
                <span className="tabular">{orderLines.length} articles</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col">
              {orderLines.map((l) => (
                <div key={l.name} className="flex items-center gap-3 border-b border-border/70 py-3 first:pt-0 last:border-0">
                  <Thumb hue={l.hue} className="size-12" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{l.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{l.variant}</p>
                    <p className="text-xs text-muted-foreground tabular sm:hidden">{formatFCFA(l.price)} × {l.qty}</p>
                  </div>
                  <span className="hidden text-sm text-muted-foreground tabular sm:inline">{formatFCFA(l.price)} × {l.qty}</span>
                  <Price amount={l.price * l.qty} className="shrink-0 justify-end text-sm sm:w-24" />
                </div>
              ))}
              <div className="flex justify-end pt-4">
                <Button
                  className="w-full sm:w-auto"
                  onClick={() => toast.success("Commande marquée comme expédiée", { description: "Le client reçoit un SMS avec le lien de suivi." })}
                >
                  <HugeiconsIcon icon={DeliveryTruck01Icon} strokeWidth={2} />
                  Marquer comme expédiée
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Paiement */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PaymentStatusBadge status={o.payment} />
                <span>{o.method}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-[1fr_auto] gap-y-2 text-sm">
                <dt className="text-muted-foreground">Sous-total</dt>
                <dd className="text-right tabular">{formatFCFA(subtotal)}</dd>
                <dt className="text-muted-foreground">Livraison ({o.city})</dt>
                <dd className="text-right tabular">{formatFCFA(shipping)}</dd>
                <dt className="font-semibold">Total</dt>
                <dd className="text-right font-semibold tabular">{formatFCFA(subtotal + shipping)}</dd>
              </dl>
              <Separator className="my-4" />
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-muted-foreground">Payé par le client</span>
                <span className="font-medium tabular">{formatFCFA(subtotal + shipping)}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Transaction Wave : EXEMPLE-0000. Reversement prévu selon votre calendrier de paiement.</p>
            </CardContent>
          </Card>

          {/* Historique */}
          <Card>
            <CardHeader>
              <CardTitle>Historique</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="relative flex flex-col gap-4 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-border">
                {timeline.map((t) => (
                  <li key={t.label} className="relative flex items-center gap-3">
                    <span className="z-10 grid size-8 place-items-center rounded-full bg-card shadow-card">
                      <HugeiconsIcon icon={t.icon} strokeWidth={1.9} className="size-4 text-muted-foreground" />
                    </span>
                    <span className="flex-1 text-sm">{t.label}</span>
                    <span className="text-xs text-muted-foreground tabular">{t.time}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* Colonne client */}
        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Client</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <p className="font-medium">{o.customer}</p>
              <p className="text-muted-foreground">1 commande</p>
              <div className="flex items-center gap-2">
                <HugeiconsIcon icon={Call02Icon} strokeWidth={1.9} className="size-4 text-muted-foreground" />
                <span className="tabular">+225 {o.phone}</span>
                <Button variant="ghost" size="icon-sm" aria-label="Copier le numéro" className="ml-auto" onClick={() => toast("Numéro copié")}>
                  <HugeiconsIcon icon={Copy01Icon} strokeWidth={2} />
                </Button>
              </div>
              <Button variant="outline" className="w-full">
                <HugeiconsIcon icon={WhatsappIcon} strokeWidth={2} />
                Écrire sur WhatsApp
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Livraison</CardTitle>
              <CardAction>
                <Button variant="ghost" size="sm">Modifier</Button>
              </CardAction>
            </CardHeader>
            <CardContent className="flex gap-2 text-sm">
              <HugeiconsIcon icon={Location01Icon} strokeWidth={1.9} className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div>
                <p>{o.city}, Abidjan</p>
                <p className="text-muted-foreground">Repère : exemple de repère indiqué par le client</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Note</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">Aucune note du client.</CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
