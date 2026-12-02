import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  BankIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  CreditCardIcon,
  DeliveryTruck01Icon,
  InformationCircleIcon,
  SmartPhone01Icon,
  Tick02Icon,
  Upload04Icon,
} from "@hugeicons/core-free-icons"
import { toast } from "sonner"

import { Alert, AlertDescription, AlertTitle } from "../../src/components/ui/alert"
import { Badge } from "../../src/components/ui/badge"
import { Button } from "../../src/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "../../src/components/ui/card"
import { Checkbox } from "../../src/components/ui/checkbox"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "../../src/components/ui/empty"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "../../src/components/ui/field"
import { Input } from "../../src/components/ui/input"
import { Label } from "../../src/components/ui/label"
import { RadioGroup, RadioGroupItem } from "../../src/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../src/components/ui/select"
import { Switch } from "../../src/components/ui/switch"
import { MetricCard, PageHeader } from "../../src/components/commerce"
import { cn, formatFCFA } from "../../src/lib/utils"
import { exampleBalance } from "../data"
import { setProto, useProto } from "../store"
import { ExampleNotice } from "./shared"

const NB = " "
const STEPS = ["Identité", "Reversement", "Vérification"] as const

export function PaymentsPage() {
  const proto = useProto()
  return (
    <div className="flex flex-col gap-5">
      <ExampleNotice />
      <PageHeader
        title="Paiements"
        meta={
          proto.payments === "active" ? (
            <Badge variant="success"><HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} className="size-3.5!" />Activés</Badge>
          ) : proto.payments === "pending" ? (
            <Badge variant="warning"><HugeiconsIcon icon={Clock01Icon} strokeWidth={2} className="size-3.5!" />En vérification</Badge>
          ) : (
            <Badge variant="neutral">À activer</Badge>
          )
        }
      />

      {proto.payments === "inactive" && <Activation />}
      {proto.payments === "pending" && (
        <Alert variant="warning">
          <HugeiconsIcon icon={Clock01Icon} strokeWidth={2} />
          <AlertTitle>Vérification en cours</AlertTitle>
          <AlertDescription>
            <p>Le prestataire de paiement vérifie vos informations. Vous serez prévenu par SMS dès que Wave et la carte seront activés.</p>
            <Button variant="outline" size="sm" className="mt-2 bg-card" onClick={() => setProto({ payments: "active" })}>
              Prototype : afficher l’état validé
            </Button>
          </AlertDescription>
        </Alert>
      )}
      {proto.payments === "active" && <ActiveView />}

      <MethodsCard />
    </div>
  )
}

/* ------------------------------ Activation ------------------------------ */

function Stepper({ step }: { step: number }) {
  return (
    <ol className="flex min-w-0 items-center gap-2" aria-label="Étapes de l’activation">
      {STEPS.map((s, i) => (
        <li key={s} className={cn("flex min-w-0 items-center gap-2", i === step ? "flex-1" : "flex-none sm:flex-1")} aria-current={i === step ? "step" : undefined}>
          <span
            className={cn(
              "grid size-6 shrink-0 place-items-center rounded-full text-xs font-semibold tabular",
              i < step ? "bg-success text-white dark:text-black" : i === step ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
            )}
          >
            {i < step ? <HugeiconsIcon icon={Tick02Icon} strokeWidth={2.5} className="size-3.5" /> : i + 1}
          </span>
          <span className={cn("min-w-0 truncate text-sm", i === step ? "font-semibold" : "sr-only text-muted-foreground sm:not-sr-only")}>{s}</span>
          {i < STEPS.length - 1 && <span className="hidden h-px flex-1 bg-border sm:block" aria-hidden />}
        </li>
      ))}
    </ol>
  )
}

function Activation() {
  const [step, setStep] = useState(0)
  const [docType, setDocType] = useState("cni")
  const [docNumber, setDocNumber] = useState("")
  const [docFile, setDocFile] = useState<string | null>(null)
  const [payout, setPayout] = useState<"wave" | "banque">("wave")
  const [wave, setWave] = useState("")
  const [holder, setHolder] = useState("")
  const [rib, setRib] = useState("")
  const [accept, setAccept] = useState(false)
  const [tried, setTried] = useState(false)

  const waveDigits = wave.replace(/\D/g, "")
  const errors = {
    docNumber: docNumber.trim().length < 5 ? "Indiquez le numéro inscrit sur votre pièce." : null,
    docFile: !docFile ? "Ajoutez une photo lisible de la pièce, recto et verso." : null,
    wave: payout === "wave" && waveDigits.length !== 10 ? "Le numéro doit compter 10 chiffres (ex. 07 00 00 00 00)." : null,
    holder: payout === "banque" && holder.trim().length < 3 ? "Indiquez le nom du titulaire du compte." : null,
    rib: payout === "banque" && rib.replace(/\s/g, "").length < 20 ? "Le RIB compte au moins 20 caractères." : null,
    accept: !accept ? "Acceptez les conditions pour continuer." : null,
  }
  const stepValid = [!errors.docNumber && !errors.docFile, !errors.wave && !errors.holder && !errors.rib, !errors.accept]
  const show = (k: keyof typeof errors) => (tried ? errors[k] : null)

  const next = () => {
    if (!stepValid[step]) {
      setTried(true)
      return
    }
    setTried(false)
    if (step < 2) setStep(step + 1)
    else {
      setProto({ payments: "pending", payoutAccount: payout === "wave" ? `Wave •• ${waveDigits.slice(-4)}` : `Compte bancaire •• ${rib.replace(/\s/g, "").slice(-4)}` })
      toast.success("Informations envoyées", { description: "Vous serez prévenu par SMS après la vérification." })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Activer les paiements en ligne</CardTitle>
        <CardDescription>
          Pour recevoir les paiements Wave et carte, le prestataire de paiement agréé doit vérifier votre identité. L’argent des ventes vous est ensuite reversé automatiquement.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <Stepper step={step} />

        {step === 0 && (
          <FieldGroup className="gap-5">
            <Field>
              <FieldLabel htmlFor="doc-type">Pièce d’identité</FieldLabel>
              <Select value={docType} onValueChange={setDocType}>
                <SelectTrigger id="doc-type" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cni">Carte nationale d’identité</SelectItem>
                  <SelectItem value="passeport">Passeport</SelectItem>
                  <SelectItem value="sejour">Carte de séjour</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field data-invalid={!!show("docNumber") || undefined}>
              <FieldLabel htmlFor="doc-number">Numéro de la pièce</FieldLabel>
              <Input id="doc-number" value={docNumber} onChange={(e) => setDocNumber(e.target.value)} autoComplete="off" aria-invalid={!!show("docNumber") || undefined} />
              {show("docNumber") && <FieldError>{show("docNumber")}</FieldError>}
            </Field>
            <Field data-invalid={!!show("docFile") || undefined}>
              <FieldLabel htmlFor="doc-file">Photo de la pièce</FieldLabel>
              <label
                htmlFor="doc-file"
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-xl border-[1.5px] border-dashed px-4 py-4 transition-colors hover:bg-muted focus-within:ring-[3px] focus-within:ring-ring/50",
                  show("docFile") ? "border-danger" : "border-input",
                )}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-muted">
                  <HugeiconsIcon icon={docFile ? CheckmarkCircle02Icon : Upload04Icon} strokeWidth={1.8} className={cn("size-5", docFile ? "text-success" : "text-primary-ink")} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{docFile ?? "Prendre ou choisir une photo"}</span>
                  <span className="block text-xs text-muted-foreground">Recto et verso, bien éclairés, sans reflet</span>
                </span>
                <input id="doc-file" type="file" accept="image/*,application/pdf" className="sr-only" onChange={(e) => setDocFile(e.target.files?.[0]?.name ?? null)} />
              </label>
              {show("docFile") && <FieldError>{show("docFile")}</FieldError>}
            </Field>
          </FieldGroup>
        )}

        {step === 1 && (
          <FieldGroup className="gap-5">
            <RadioGroup value={payout} onValueChange={(v) => setPayout(v as "wave" | "banque")} aria-label="Où recevoir votre argent" className="gap-2">
              {[
                { v: "wave", label: "Sur mon compte Wave", desc: "Le plus simple : l’argent arrive sur votre téléphone.", icon: SmartPhone01Icon },
                { v: "banque", label: "Sur mon compte bancaire", desc: "Virement sur un compte à votre nom.", icon: BankIcon },
              ].map((m) => (
                <Label
                  key={m.v}
                  htmlFor={`po-${m.v}`}
                  className="flex cursor-pointer items-center gap-3 rounded-xl bg-card p-3.5 font-normal shadow-card transition-shadow has-[[data-state=checked]]:shadow-[0_0_0_2px_var(--primary)]"
                >
                  <RadioGroupItem value={m.v} id={`po-${m.v}`} />
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-sm font-medium">{m.label}</span>
                    <span className="text-xs text-muted-foreground">{m.desc}</span>
                  </span>
                  <HugeiconsIcon icon={m.icon} strokeWidth={1.8} className="size-5 text-muted-foreground" />
                </Label>
              ))}
            </RadioGroup>
            {payout === "wave" ? (
              <Field data-invalid={!!show("wave") || undefined}>
                <FieldLabel htmlFor="wave-number">Numéro Wave</FieldLabel>
                <div className="flex gap-2">
                  <span className="inline-flex h-11 items-center rounded-lg bg-secondary px-3 text-sm tabular md:h-9">+225</span>
                  <Input id="wave-number" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="07 00 00 00 00" value={wave} onChange={(e) => setWave(e.target.value)} aria-invalid={!!show("wave") || undefined} />
                </div>
                {show("wave") ? <FieldError>{show("wave")}</FieldError> : <FieldDescription>Le compte Wave doit être à votre nom.</FieldDescription>}
              </Field>
            ) : (
              <>
                <Field data-invalid={!!show("holder") || undefined}>
                  <FieldLabel htmlFor="holder">Titulaire du compte</FieldLabel>
                  <Input id="holder" autoComplete="name" value={holder} onChange={(e) => setHolder(e.target.value)} aria-invalid={!!show("holder") || undefined} />
                  {show("holder") && <FieldError>{show("holder")}</FieldError>}
                </Field>
                <Field data-invalid={!!show("rib") || undefined}>
                  <FieldLabel htmlFor="rib">RIB</FieldLabel>
                  <Input id="rib" autoComplete="off" className="tabular" value={rib} onChange={(e) => setRib(e.target.value.toUpperCase())} aria-invalid={!!show("rib") || undefined} />
                  {show("rib") ? <FieldError>{show("rib")}</FieldError> : <FieldDescription>Il figure sur votre relevé ou dans l’application de votre banque.</FieldDescription>}
                </Field>
              </>
            )}
          </FieldGroup>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-4">
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-xl bg-muted/60 p-4 text-sm">
              <dt className="text-muted-foreground">Pièce</dt>
              <dd className="truncate">{{ cni: "Carte nationale d’identité", passeport: "Passeport", sejour: "Carte de séjour" }[docType]} n°{NB}{docNumber}</dd>
              <dt className="text-muted-foreground">Reversements</dt>
              <dd className="truncate tabular">{payout === "wave" ? `Wave +225${NB}${wave}` : `${holder}, RIB ${rib}`}</dd>
            </dl>
            <Field data-invalid={!!show("accept") || undefined}>
              <div className="flex items-start gap-3">
                <Checkbox id="accept" checked={accept} onCheckedChange={(c) => setAccept(c === true)} className="mt-0.5" aria-invalid={!!show("accept") || undefined} />
                <Label htmlFor="accept" className="text-sm leading-snug font-normal">
                  J’accepte que mes informations soient transmises au prestataire de paiement agréé pour la vérification, et j’accepte ses conditions d’utilisation.
                </Label>
              </div>
              {show("accept") && <FieldError>{show("accept")}</FieldError>}
            </Field>
          </div>
        )}

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          {step > 0 && (
            <Button variant="outline" onClick={() => { setTried(false); setStep(step - 1) }}>Retour</Button>
          )}
          <Button onClick={next}>{step < 2 ? "Continuer" : "Envoyer pour vérification"}</Button>
        </div>
      </CardContent>
    </Card>
  )
}

/* ---------------------------- Paiements activés ---------------------------- */

function ActiveView() {
  const proto = useProto()
  return (
    <>
      <section aria-label="Soldes" className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
        <MetricCard label="À reverser" value={formatFCFA(exampleBalance)} hint="Paiements en ligne reçus, pas encore reversés" />
        <MetricCard label="Prochain reversement" value={null} hint="Selon le calendrier du prestataire, à confirmer" />
      </section>
      <Card>
        <CardHeader>
          <CardTitle>Compte de reversement</CardTitle>
          <CardDescription className="tabular">{proto.payoutAccount ?? "Wave •• 0101"}</CardDescription>
          <CardAction>
            <Button variant="ghost" size="sm" onClick={() => setProto({ payments: "inactive" })}>Modifier</Button>
          </CardAction>
        </CardHeader>
      </Card>
      <Card className="py-0">
        <CardHeader className="pt-5">
          <CardTitle>Reversements</CardTitle>
        </CardHeader>
        <Empty className="py-8">
          <EmptyHeader>
            <EmptyTitle>Pas encore de reversement</EmptyTitle>
            <EmptyDescription>Chaque reversement apparaîtra ici avec sa date, son montant et les commandes qu’il couvre.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Card>
    </>
  )
}

/* ------------------------- Moyens de paiement et frais ------------------------- */

function MethodsCard() {
  const proto = useProto()
  const online = proto.payments === "active" ? "Actif" : proto.payments === "pending" ? "En vérification" : "À activer"
  const tone = proto.payments === "active" ? "success" : proto.payments === "pending" ? "warning" : "neutral"
  return (
    <Card className="gap-0 pb-0">
      <CardHeader className="pb-3">
        <CardTitle>Moyens de paiement</CardTitle>
        <CardDescription>Aucune commission Butiki sur vos ventes. Seuls les frais de Wave et de la carte s’appliquent.</CardDescription>
      </CardHeader>
      <ul className="border-t border-border/70">
        {[
          { icon: SmartPhone01Icon, name: "Wave", fee: "Frais Wave : à confirmer avec le prestataire" },
          { icon: CreditCardIcon, name: "Carte Visa", fee: "Frais carte : à confirmer avec le prestataire" },
        ].map((m) => (
          <li key={m.name} className="flex items-center gap-3 border-b border-border/70 px-5 py-3.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted">
              <HugeiconsIcon icon={m.icon} strokeWidth={1.8} className="size-5 text-muted-foreground" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">{m.name}</span>
              <span className="block text-xs text-muted-foreground">{m.fee.replace(" : ", `${NB}: `)}</span>
            </span>
            <Badge variant={tone}>{online}</Badge>
          </li>
        ))}
        <li className="flex items-center gap-3 px-5 py-3.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted">
            <HugeiconsIcon icon={DeliveryTruck01Icon} strokeWidth={1.8} className="size-5 text-muted-foreground" />
          </span>
          <span className="min-w-0 flex-1">
            <Label htmlFor="cod" className="block text-sm font-medium">Paiement à la livraison</Label>
            <span className="block text-xs text-muted-foreground">Le client paie le livreur en espèces. Sans frais.</span>
          </span>
          <Switch
            id="cod"
            checked={proto.cod}
            onCheckedChange={(c) => {
              setProto({ cod: c })
              toast.success(c ? "Paiement à la livraison activé" : "Paiement à la livraison désactivé")
            }}
          />
        </li>
      </ul>
      <p className="flex items-start gap-2 border-t border-border/70 px-5 py-3 text-xs text-muted-foreground">
        <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={2} className="mt-px size-3.5 shrink-0" />
        Les paiements sont traités par un prestataire agréé par la BCEAO. Butiki ne voit jamais les numéros de carte.
      </p>
    </Card>
  )
}
