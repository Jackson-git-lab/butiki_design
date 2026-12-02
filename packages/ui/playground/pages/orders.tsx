import { useMemo, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Download04Icon, FilterHorizontalIcon, PlusSignIcon, Search01Icon } from "@hugeicons/core-free-icons"

import { Button } from "../../src/components/ui/button"
import { Card } from "../../src/components/ui/card"
import { Checkbox } from "../../src/components/ui/checkbox"
import { Input } from "../../src/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../src/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "../../src/components/ui/toggle-group"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "../../src/components/ui/empty"
import { OrderStatusBadge, PageHeader, PaymentStatusBadge, Price } from "../../src/components/commerce"
import { orders, type ExampleOrder } from "../data"
import { ExampleNotice } from "./shared"

const views: Array<{ id: string; label: string; filter: (o: ExampleOrder) => boolean }> = [
  { id: "toutes", label: "Toutes", filter: () => true },
  { id: "a_traiter", label: "À traiter", filter: (o) => o.status === "nouvelle" || o.status === "payee" || o.status === "en_preparation" },
  { id: "non_payees", label: "Non payées", filter: (o) => o.payment === "en_attente" || o.payment === "echoue" || o.payment === "a_la_livraison" },
  { id: "expediees", label: "Expédiées", filter: (o) => o.status === "expediee" },
  { id: "terminees", label: "Terminées", filter: (o) => ["livree", "annulee", "remboursee"].includes(o.status) },
]

export function OrdersPage() {
  const [view, setView] = useState("toutes")
  const [q, setQ] = useState("")
  const [selected, setSelected] = useState<Set<string>>(new Set())

  const rows = useMemo(() => {
    const f = views.find((v) => v.id === view)?.filter ?? (() => true)
    const term = q.trim().toLowerCase()
    return orders.filter(f).filter((o) => !term || o.id.includes(term) || o.customer.toLowerCase().includes(term) || o.phone.replace(/\s/g, "").includes(term.replace(/\s/g, "")))
  }, [view, q])

  const allChecked = rows.length > 0 && rows.every((r) => selected.has(r.id))
  const toggleAll = () => setSelected(allChecked ? new Set() : new Set(rows.map((r) => r.id)))
  const toggle = (id: string) =>
    setSelected((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  return (
    <div className="flex flex-col gap-5">
      <ExampleNotice />
      <PageHeader
        title="Commandes"
        actions={
          <>
            <Button variant="outline">
              <HugeiconsIcon icon={Download04Icon} strokeWidth={2} />
              Exporter
            </Button>
            <Button>
              <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} />
              Créer une commande
            </Button>
          </>
        }
      />

      <Card className="gap-0 overflow-hidden py-0">
        <div className="flex flex-col gap-3 border-b border-border/70 px-3 pt-3 pb-3 md:flex-row md:items-center md:px-4">
          <ToggleGroup
            type="single"
            value={view}
            onValueChange={(v) => v && setView(v)}
            aria-label="Afficher les commandes"
            className="max-w-full justify-start gap-1 overflow-x-auto [scrollbar-width:none]"
          >
            {views.map((v) => (
              <ToggleGroupItem
                key={v.id}
                value={v.id}
                className="h-8 flex-none rounded-lg! px-3 text-[13px] text-foreground/75 data-[state=on]:bg-secondary data-[state=on]:font-semibold data-[state=on]:text-foreground"
              >
                {v.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <div className="flex items-center gap-2 md:ml-auto">
            <div className="relative flex-1 md:w-64 md:flex-none">
              <HugeiconsIcon icon={Search01Icon} strokeWidth={2} className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="N°, client ou téléphone"
                aria-label="Rechercher une commande"
                className="pl-9"
                type="search"
              />
            </div>
            <Button variant="outline" size="icon" aria-label="Filtres" className="size-11 md:size-9">
              <HugeiconsIcon icon={FilterHorizontalIcon} strokeWidth={2} />
            </Button>
          </div>
        </div>

        {selected.size > 0 && (
          <div className="flex items-center gap-3 border-b border-border/70 bg-info-soft/60 px-4 py-2 text-sm md:px-5" role="status">
            <span className="font-medium tabular">{selected.size} sélectionnée{selected.size > 1 ? "s" : ""}</span>
            <Button size="sm" variant="outline">Marquer comme expédiées</Button>
            <Button size="sm" variant="ghost" onClick={() => setSelected(new Set())}>Annuler</Button>
          </div>
        )}

        {rows.length === 0 ? (
          <Empty className="py-12">
            <EmptyHeader>
              <EmptyMedia variant="icon"><HugeiconsIcon icon={Search01Icon} strokeWidth={2} /></EmptyMedia>
              <EmptyTitle>Aucune commande trouvée</EmptyTitle>
              <EmptyDescription>Vérifiez le numéro ou essayez avec le téléphone du client.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <>
            {/* Mobile : liste */}
            <ul className="md:hidden" aria-label="Commandes">
              {rows.map((o) => (
                <li key={o.id} className="border-b border-border/70 last:border-0">
                  <a href={`#/commandes/${o.id}`} className="flex gap-3 px-4 py-3.5 active:bg-muted/60">
                    <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="text-[15px] font-semibold tabular">n° {o.id}</span>
                        <Price amount={o.total} className="text-[15px]" />
                      </span>
                      <span className="truncate text-[13px] text-muted-foreground">{o.customer} · {o.date}</span>
                      <span className="flex flex-wrap gap-1.5">
                        <PaymentStatusBadge status={o.payment} />
                        <OrderStatusBadge status={o.status} />
                      </span>
                    </span>
                    <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} className="mt-1 size-4 text-muted-foreground/70" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Bureau : tableau */}
            <Table className="hidden md:table">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-10">
                    <Checkbox checked={allChecked} onCheckedChange={toggleAll} aria-label="Tout sélectionner" />
                  </TableHead>
                  <TableHead>Commande</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>Paiement</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Articles</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((o) => (
                  <TableRow key={o.id} data-state={selected.has(o.id) ? "selected" : undefined} className="relative cursor-pointer">
                    <TableCell className="relative z-10">
                      <Checkbox checked={selected.has(o.id)} onCheckedChange={() => toggle(o.id)} aria-label={`Sélectionner la commande ${o.id}`} />
                    </TableCell>
                    <TableCell className="font-semibold tabular">
                      <a href={`#/commandes/${o.id}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset">
                        n° {o.id}
                      </a>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{o.date}</TableCell>
                    <TableCell>{o.customer}</TableCell>
                    <TableCell className="text-right"><Price amount={o.total} /></TableCell>
                    <TableCell><PaymentStatusBadge status={o.payment} /></TableCell>
                    <TableCell><OrderStatusBadge status={o.status} /></TableCell>
                    <TableCell className="text-muted-foreground tabular">{o.items} article{o.items > 1 ? "s" : ""}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </>
        )}
      </Card>
      <p className="text-center text-xs text-muted-foreground tabular">{rows.length} commande{rows.length > 1 ? "s" : ""}</p>
    </div>
  )
}
