import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ImageAdd01Icon } from "@hugeicons/core-free-icons"
import { toast } from "sonner"

import { Button } from "../../src/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../src/components/ui/card"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "../../src/components/ui/field"
import { Input } from "../../src/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "../../src/components/ui/input-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../src/components/ui/select"
import { Switch } from "../../src/components/ui/switch"
import { Textarea } from "../../src/components/ui/textarea"
import { Label } from "../../src/components/ui/label"
import { PageHeader } from "../../src/components/commerce"
import { parseAmount } from "../../src/lib/utils"
import { ExampleNotice } from "./shared"

const group = new Intl.NumberFormat("fr-FR")

function MoneyInput({ id, value, onChange, invalid }: { id: string; value: number | null; onChange: (v: number | null) => void; invalid?: boolean }) {
  return (
    <InputGroup className="h-11 rounded-lg bg-card md:h-9">
      <InputGroupInput
        id={id}
        inputMode="numeric"
        autoComplete="off"
        aria-invalid={invalid || undefined}
        className="tabular"
        value={value == null ? "" : group.format(value)}
        onChange={(e) => onChange(parseAmount(e.target.value))}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupText>FCFA</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  )
}

export function ProductNewPage() {
  const [name, setName] = useState("")
  const [price, setPrice] = useState<number | null>(null)
  const [compare, setCompare] = useState<number | null>(null)
  const [track, setTrack] = useState(true)
  const [tried, setTried] = useState(false)
  const nameMissing = tried && name.trim() === ""
  const priceMissing = tried && price == null
  const compareInvalid = compare != null && price != null && compare <= price

  return (
    <form
      className="flex flex-col gap-5"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        setTried(true)
        if (price != null && name.trim() !== "" && !compareInvalid) {
          toast.success("Produit enregistré", { description: "Il est visible dans votre boutique." })
          window.location.hash = "/produits"
        }
      }}
    >
      <ExampleNotice />
      <PageHeader back={{ href: "#/produits", label: "Retour aux produits" }} title="Ajouter un produit" />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardContent>
              <FieldGroup className="gap-5">
                <Field data-invalid={nameMissing || undefined}>
                  <FieldLabel htmlFor="name">Nom du produit</FieldLabel>
                  <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex. : Robe en pagne, taille unique" aria-invalid={nameMissing || undefined} />
                  {nameMissing && <FieldError>Donnez un nom à votre produit : c’est ce que vos clients chercheront.</FieldError>}
                </Field>
                <Field>
                  <FieldLabel htmlFor="desc">Description</FieldLabel>
                  <Textarea id="desc" rows={4} placeholder="Matière, tailles, entretien…" />
                  <FieldDescription>Facultatif. Quelques lignes suffisent.</FieldDescription>
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Photos</CardTitle>
              <CardDescription>Jusqu’à 8 photos. Elles sont allégées sur votre téléphone avant l’envoi.</CardDescription>
            </CardHeader>
            <CardContent>
              <label
                htmlFor="photos"
                className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-[1.5px] border-dashed border-input bg-muted/40 px-4 py-10 text-center transition-colors hover:bg-muted focus-within:ring-[3px] focus-within:ring-ring/50"
              >
                <span className="grid size-11 place-items-center rounded-full bg-card shadow-card">
                  <HugeiconsIcon icon={ImageAdd01Icon} strokeWidth={1.8} className="size-5 text-primary-ink" />
                </span>
                <span className="text-sm font-medium">Prendre ou choisir des photos</span>
                <span className="text-xs text-muted-foreground">JPG, PNG ou WebP</span>
                <input id="photos" type="file" accept="image/*" multiple className="sr-only" />
              </label>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Prix</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field data-invalid={priceMissing || undefined}>
                  <FieldLabel htmlFor="price">Prix</FieldLabel>
                  <MoneyInput id="price" value={price} onChange={setPrice} invalid={priceMissing} />
                  {priceMissing ? <FieldError>Indiquez le prix payé par le client.</FieldError> : <FieldDescription>Le prix payé par le client.</FieldDescription>}
                </Field>
                <Field data-invalid={compareInvalid || undefined}>
                  <FieldLabel htmlFor="compare">Prix avant réduction</FieldLabel>
                  <MoneyInput id="compare" value={compare} onChange={setCompare} invalid={compareInvalid} />
                  {compareInvalid ? (
                    <FieldError>Il doit être plus élevé que le prix, sinon la réduction n’apparaît pas.</FieldError>
                  ) : (
                    <FieldDescription>Facultatif. Affiché barré.</FieldDescription>
                  )}
                </Field>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Stock</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label htmlFor="track" className="text-sm">Suivre le stock</Label>
                  <p className="text-xs text-muted-foreground">Le produit s’affiche « Épuisé » à zéro.</p>
                </div>
                <Switch id="track" checked={track} onCheckedChange={setTrack} />
              </div>
              {track && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="qty">Quantité disponible</FieldLabel>
                    <Input id="qty" inputMode="numeric" pattern="[0-9]*" defaultValue="0" className="tabular" onInput={(e) => (e.currentTarget.value = e.currentTarget.value.replace(/\D+/g, ""))} />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="alert">Me prévenir sous</FieldLabel>
                    <Input id="alert" inputMode="numeric" pattern="[0-9]*" defaultValue="3" className="tabular" onInput={(e) => (e.currentTarget.value = e.currentTarget.value.replace(/\D+/g, ""))} />
                  </Field>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Visibilité</CardTitle>
            </CardHeader>
            <CardContent>
              <Select defaultValue="actif">
                <SelectTrigger className="w-full" aria-label="Visibilité du produit">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="actif">En vente</SelectItem>
                  <SelectItem value="brouillon">Brouillon</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Catégorie</CardTitle>
            </CardHeader>
            <CardContent>
              <Select>
                <SelectTrigger className="w-full" aria-label="Catégorie">
                  <SelectValue placeholder="Choisir une catégorie" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mode">Mode</SelectItem>
                  <SelectItem value="beaute">Beauté</SelectItem>
                  <SelectItem value="alimentation">Alimentation</SelectItem>
                  <SelectItem value="artisanat">Artisanat</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Barre d'enregistrement : collée en bas sur mobile, au-dessus des onglets */}
      <div className="sticky bottom-[calc(3.5rem+env(safe-area-inset-bottom)+0.75rem)] z-20 flex justify-end gap-2 rounded-2xl bg-card/85 p-2 shadow-pop backdrop-blur-xl md:static md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none">
        <Button type="button" variant="ghost" asChild className="flex-1 md:flex-none">
          <a href="#/produits">Annuler</a>
        </Button>
        <Button type="submit" className="flex-1 md:flex-none">Enregistrer</Button>
      </div>
    </form>
  )
}
