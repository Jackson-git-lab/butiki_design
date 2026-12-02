import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, ArrowRight01Icon, PlusSignIcon } from "@hugeicons/core-free-icons"

import { Badge } from "../../src/components/ui/badge"
import { Button } from "../../src/components/ui/button"
import { Card } from "../../src/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../src/components/ui/table"
import { PageHeader, Price } from "../../src/components/commerce"
import { cn } from "../../src/lib/utils"
import { LOW_STOCK, products, type ExampleProduct } from "../data"
import { ExampleNotice, Thumb } from "./shared"

function Stock({ p }: { p: ExampleProduct }) {
  if (p.stock === 0) return <span className="text-muted-foreground tabular">Épuisé</span>
  const low = p.stock <= LOW_STOCK
  return (
    <span className={cn("inline-flex items-center gap-1 tabular", low && "font-medium text-warning")}>
      {low && <HugeiconsIcon icon={Alert02Icon} strokeWidth={2} className="size-3.5" />}
      {p.stock} en stock
      {low && <span className="sr-only">, bientôt épuisé</span>}
    </span>
  )
}

function Visibility({ p }: { p: ExampleProduct }) {
  return p.status === "actif" ? <Badge variant="success">En vente</Badge> : <Badge variant="neutral">Brouillon</Badge>
}

export function ProductsPage() {
  return (
    <div className="flex flex-col gap-5">
      <ExampleNotice />
      <PageHeader
        title="Produits"
        actions={
          <Button asChild>
            <a href="#/produits/nouveau">
              <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} />
              Ajouter un produit
            </a>
          </Button>
        }
      />
      <Card className="gap-0 overflow-hidden py-0">
        <ul className="md:hidden" aria-label="Produits">
          {products.map((p) => (
            <li key={p.id} className="border-b border-border/70 last:border-0">
              <a href={`#/produits/${p.id}`} className="flex items-center gap-3 px-4 py-3 active:bg-muted/60">
                <Thumb src={p.images[0]?.src} className="size-12" />
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="truncate text-[15px] font-medium">{p.name}</span>
                  <span className="text-[13px]"><Stock p={p} /></span>
                </span>
                <span className="flex flex-col items-end gap-1">
                  <Price amount={p.price} className="text-[15px]" />
                  <Visibility p={p} />
                </span>
                <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} className="size-4 text-muted-foreground/70" />
              </a>
            </li>
          ))}
        </ul>
        <Table className="hidden md:table">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Produit</TableHead>
              <TableHead>Visibilité</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead className="text-right">Prix</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id} className="relative">
                <TableCell>
                  <a href={`#/produits/${p.id}`} className="flex items-center gap-3 font-medium after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset">
                    <Thumb src={p.images[0]?.src} />
                    {p.name}
                  </a>
                </TableCell>
                <TableCell><Visibility p={p} /></TableCell>
                <TableCell><Stock p={p} /></TableCell>
                <TableCell className="text-right"><Price amount={p.price} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      <p className="text-center text-xs text-muted-foreground tabular">{products.length} produits</p>
    </div>
  )
}
