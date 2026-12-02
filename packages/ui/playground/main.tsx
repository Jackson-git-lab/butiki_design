import { StrictMode, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "../src/styles.css";
import "./playground.css";
import {
  AppHeader, Badge, LargeTitle, Button, Card, Checkbox, DataTable, Dialog, EmptyState, Icon, IconButton, iconNames, Menu,
  OrderStatusBadge, Pagination, PaymentStatusBadge, PhoneField, Price, PriceField, RadioGroup, Select, Sidebar,
  Skeleton, Switch, TabBar, Tabs, TextArea, TextField, ToastProvider, useToast, type Column, type NavItem, type OrderStatus,
} from "../src";

/* Les données ci-dessous sont des exemples de démonstration du design system, pas des données réelles. */
type ExampleOrder = { id: string; client: string; total: number; status: OrderStatus; date: string; pay: string };
const exampleOrders: ExampleOrder[] = [
  { id: "1042", client: "Client exemple A", total: 18500, status: "payee", date: "2 déc.", pay: "Wave" },
  { id: "1041", client: "Client exemple B", total: 7000, status: "nouvelle", date: "2 déc.", pay: "À la livraison" },
  { id: "1040", client: "Client exemple C", total: 42000, status: "expediee", date: "1 déc.", pay: "Carte Visa" },
  { id: "1039", client: "Client exemple D", total: 12500, status: "annulee", date: "30 nov.", pay: "Wave" },
];
const columns: Array<Column<ExampleOrder>> = [
  { key: "id", header: "Commande", cell: (o) => `n° ${o.id}`, primary: true },
  { key: "total", header: "Total", cell: (o) => <Price amount={o.total} />, align: "end", primary: true },
  { key: "client", header: "Client", cell: (o) => o.client },
  { key: "status", header: "Statut", cell: (o) => <OrderStatusBadge status={o.status} /> },
  { key: "pay", header: "Paiement", cell: (o) => o.pay, hideOnMobile: true },
  { key: "date", header: "Date", cell: (o) => o.date },
];

const nav: NavItem[] = [
  { id: "accueil", label: "Accueil", icon: "home", href: "#" },
  { id: "commandes", label: "Commandes", icon: "orders", href: "#", badge: 3 },
  { id: "produits", label: "Produits", icon: "product", href: "#" },
  { id: "boutique", label: "Boutique", icon: "store", href: "#" },
  { id: "plus", label: "Plus", icon: "menu", href: "#" },
];

const swatches = [
  ["Indigo", "--bk-indigo", "Actions, liens, focus"],
  ["Safran", "--bk-safran", "Accent de marque, jamais de texte"],
  ["Encre", "--bk-text", "Texte principal"],
  ["Gris", "--bk-text-2", "Texte secondaire"],
  ["Surface", "--bk-surface", "Fonds de section"],
  ["Réussite", "--bk-success", "Payée, livrée"],
  ["Attente", "--bk-warning", "En attente de paiement"],
  ["Erreur", "--bk-danger", "Échouée, annulée"],
] as const;

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="pg-section" aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`} className="bk-title2">{title}</h2>
      {children}
    </section>
  );
}

function Demo() {
  const toast = useToast();
  const [tab, setTab] = useState("toutes");
  const [seg, setSeg] = useState("jour");
  const [dialog, setDialog] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [page, setPage] = useState(1);
  const [pay, setPay] = useState("wave");
  const [price, setPrice] = useState<number | null>(15000);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState<"auto" | "light" | "dark">("auto");

  const applyTheme = (t: "auto" | "light" | "dark") => {
    setTheme(t);
    if (t === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", t);
  };

  return (
    <>
      <AppHeader
        title="Design system"
        large
        actions={
          <Menu
            label="Thème"
            icon="settings"
            items={[
              { label: `Automatique${theme === "auto" ? " (actif)" : ""}`, onSelect: () => applyTheme("auto") },
              { label: `Clair${theme === "light" ? " (actif)" : ""}`, onSelect: () => applyTheme("light") },
              { label: `Sombre${theme === "dark" ? " (actif)" : ""}`, onSelect: () => applyTheme("dark") },
            ]}
          />
        }
      />
      <main className="pg-main">
        <LargeTitle>Design system</LargeTitle>
        <p className="bk-body-lg bk-secondary pg-intro">
          Composants de Butiki, pensés d’abord pour un téléphone Android d’entrée de gamme : cibles tactiles de 48 px,
          contrastes lisibles en plein soleil, police du système, aucune dépendance.
        </p>

        <Section id="couleurs" title="Couleurs">
          <div className="pg-swatches">
            {swatches.map(([name, v, use]) => (
              <div key={v} className="pg-swatch">
                <span style={{ background: `var(${v})` }} />
                <strong className="bk-callout">{name}</strong>
                <span className="bk-footnote bk-secondary">{use}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section id="typo" title="Typographie">
          <Card tone="surface" padding="lg" className="pg-stack">
            <p className="bk-display" style={{ margin: 0 }}>Votre boutique en ligne</p>
            <p className="bk-title1" style={{ margin: 0 }}>Titre 1, 28 px</p>
            <p className="bk-title2" style={{ margin: 0 }}>Titre 2, 22 px</p>
            <p className="bk-title3" style={{ margin: 0 }}>Titre 3, 20 px</p>
            <p className="bk-body" style={{ margin: 0 }}>Texte courant, 16 px. Les clients paient par Wave, par carte Visa ou à la livraison.</p>
            <p className="bk-footnote bk-secondary" style={{ margin: 0 }}>Note, 13 px. Frais Wave et carte affichés avant validation.</p>
          </Card>
        </Section>

        <Section id="boutons" title="Boutons">
          <div className="pg-row">
            <Button>Créer ma boutique</Button>
            <Button variant="secondary">Voir un exemple</Button>
            <Button variant="tertiary" iconStart="share">Partager</Button>
            <Button variant="danger" iconStart="trash">Supprimer</Button>
          </div>
          <div className="pg-row">
            <Button size="sm">Petit</Button>
            <Button size="lg" iconEnd="chevronRight">Continuer</Button>
            <Button disabled>Désactivé</Button>
            <Button
              loading={loading}
              loadingLabel="Publication en cours"
              onClick={() => {
                setLoading(true);
                window.setTimeout(() => { setLoading(false); toast({ title: "Boutique publiée", tone: "success" }); }, 1500);
              }}
            >
              Publier
            </Button>
          </div>
          <div className="pg-row">
            <IconButton icon="search" label="Rechercher" />
            <IconButton icon="share" label="Partager" variant="filled" />
            <IconButton icon="close" label="Fermer" variant="filled" size="sm" />
          </div>
          <Button block size="lg">Payer 18 500 FCFA</Button>
        </Section>

        <Section id="champs" title="Champs">
          <div className="pg-grid">
            <TextField label="Nom de la boutique" placeholder="Ex. : Chez Awa" hint="Vos clients verront ce nom." />
            <PhoneField label="Numéro de téléphone" placeholder="07 00 00 00 00" />
            <PriceField label="Prix" value={price} onValueChange={setPrice} hint="Le prix que paie le client." />
            <TextField label="Code promo" optional />
            <Select
              label="Ville de livraison"
              placeholder="Choisir une ville"
              options={[{ value: "abidjan", label: "Abidjan" }, { value: "bouake", label: "Bouaké" }, { value: "yamoussoukro", label: "Yamoussoukro" }]}
            />
            <TextField label="Quartier" defaultValue="Cocody" error="Indiquez aussi un repère pour le livreur (ex. : près de la pharmacie)." />
          </div>
          <TextArea label="Description du produit" optional rows={3} />
        </Section>

        <Section id="choix" title="Choix">
          <div className="pg-grid">
            <RadioGroup
              legend="Moyen de paiement"
              name="pay"
              appearance="card"
              value={pay}
              onChange={setPay}
              options={[
                { value: "wave", label: "Wave", description: "Vous confirmez dans l’application Wave." },
                { value: "visa", label: "Carte Visa", description: "Page sécurisée du prestataire." },
                { value: "cod", label: "À la livraison", description: "Vous payez le livreur." },
              ]}
            />
            <div className="pg-stack">
              <Checkbox label="Retrait en boutique" description="Le client vient chercher sa commande." defaultChecked />
              <Checkbox label="Livraison à domicile" />
              <Switch label="Paiement à la livraison" description="Activé pour toutes les zones." defaultChecked />
              <Switch label="Boutique publiée" />
            </div>
          </div>
        </Section>

        <Section id="statuts" title="Badges et statuts">
          <div className="pg-row">
            {(["nouvelle", "payee", "en_preparation", "expediee", "livree", "annulee", "remboursee"] as const).map((s) => (
              <OrderStatusBadge key={s} status={s} />
            ))}
          </div>
          <div className="pg-row">
            {(["en_attente", "reussi", "echoue", "expire"] as const).map((s) => <PaymentStatusBadge key={s} status={s} />)}
            <Badge>Brouillon</Badge>
            <Badge tone="info" icon="info">Offre Pro</Badge>
          </div>
        </Section>

        <Section id="cartes" title="Cartes et prix">
          <div className="pg-grid">
            <Card padding="none">
              <div className="pg-product-img" aria-hidden="true"><Icon name="image" size="2rem" /></div>
              <div style={{ padding: "var(--bk-space-4)", display: "grid", gap: 4 }}>
                <span className="bk-callout">Nom du produit</span>
                <Price amount={12500} compareAt={15000} />
              </div>
            </Card>
            <Card tone="surface" padding="lg" className="pg-stack">
              <span className="bk-footnote bk-secondary">Ventes du jour</span>
              <span className="bk-title1 bk-num">–</span>
              <span className="bk-footnote bk-secondary">Les chiffres apparaîtront après votre première vente.</span>
            </Card>
          </div>
        </Section>

        <Section id="onglets" title="Onglets">
          <Tabs
            label="Filtrer les commandes"
            value={tab}
            onChange={setTab}
            items={[
              { id: "toutes", label: "Toutes", panel: <p className="bk-secondary">Toutes les commandes.</p> },
              { id: "apayer", label: "À préparer", count: 3, panel: <p className="bk-secondary">Commandes payées à préparer.</p> },
              { id: "envoyees", label: "Expédiées", panel: <p className="bk-secondary">Commandes en route.</p> },
              { id: "terminees", label: "Terminées", panel: <p className="bk-secondary">Livrées, annulées ou remboursées.</p> },
            ]}
          />
          <Tabs
            label="Période"
            appearance="segmented"
            value={seg}
            onChange={setSeg}
            items={[
              { id: "jour", label: "Jour", panel: null },
              { id: "semaine", label: "Semaine", panel: null },
              { id: "mois", label: "Mois", panel: null },
            ]}
          />
        </Section>

        <Section id="tableau" title="Tableau (exemple)">
          <DataTable caption="Commandes (exemple)" columns={columns} rows={exampleOrders} rowKey={(o) => o.id} rowHref={(o) => `#commande-${o.id}`} />
          <Pagination page={page} pageCount={4} onChange={setPage} />
        </Section>

        <Section id="overlays" title="Menus, dialogues et notifications">
          <div className="pg-row">
            <Menu
              label="Actions du produit"
              showLabel
              align="start"
              items={[
                { label: "Modifier", icon: "edit", onSelect: () => toast({ title: "Modifier : ouvert" }) },
                { label: "Partager sur WhatsApp", icon: "share", onSelect: () => toast({ title: "Lien copié", tone: "success" }) },
                { label: "Supprimer", icon: "trash", tone: "danger", onSelect: () => setDialog(true) },
              ]}
            />
            <Button variant="secondary" onClick={() => setSheet(true)}>Ouvrir une feuille</Button>
            <Button variant="secondary" onClick={() => toast({ title: "Produit enregistré", description: "Il est visible dans votre boutique.", tone: "success", action: { label: "Voir", onClick: () => {} } })}>
              Notification
            </Button>
            <Button variant="secondary" onClick={() => toast({ title: "Paiement échoué", description: "Wave n’a pas confirmé. Le client peut réessayer.", tone: "danger", duration: 0 })}>
              Erreur
            </Button>
          </div>
          <Dialog
            open={dialog}
            onClose={() => setDialog(false)}
            title="Supprimer ce produit ?"
            description="Il disparaîtra de votre boutique. Les commandes passées restent dans l’historique."
            hideClose
            actions={
              <>
                <Button variant="secondary" onClick={() => setDialog(false)}>Annuler</Button>
                <Button variant="danger" onClick={() => { setDialog(false); toast({ title: "Produit supprimé" }); }}>Supprimer</Button>
              </>
            }
          />
          <Dialog
            open={sheet}
            onClose={() => setSheet(false)}
            variant="sheet"
            title="Ajouter un produit"
            description="Glissez vers le bas pour fermer."
            actions={<Button block onClick={() => setSheet(false)}>Enregistrer</Button>}
          >
            <div className="pg-stack">
              <TextField label="Nom du produit" />
              <PriceField label="Prix" />
            </div>
          </Dialog>
        </Section>

        <Section id="chargement" title="Chargement et état vide">
          <div className="pg-grid">
            <Card className="pg-stack" role="status" aria-busy="true" aria-label="Chargement des produits">
              <Skeleton shape="rect" height={120} />
              <Skeleton width="70%" />
              <Skeleton width="40%" />
            </Card>
            <Card>
              <EmptyState
                icon="product"
                title="Ajoutez votre premier produit"
                description="Une photo, un nom et un prix suffisent pour commencer à vendre."
                action={<Button iconStart="plus">Ajouter un produit</Button>}
              />
            </Card>
          </div>
        </Section>

        <Section id="icones" title="Icônes">
          <div className="pg-icons">
            {iconNames.map((n) => (
              <span key={n} className="pg-icon"><Icon name={n} size="1.5rem" /><span className="bk-caption bk-secondary">{n}</span></span>
            ))}
          </div>
        </Section>

        <Section id="navigation" title="Navigation">
          <p className="bk-callout bk-secondary">Mobile : barre d’onglets en bas de l’écran (visible en bas de cette page sous 1 024 px). Grand écran : barre latérale.</p>
          <div className="pg-sidebar-demo">
            <Sidebar label="Navigation (aperçu)" items={nav} current="commandes" header={<img src="/butiki-logo.svg" alt="Butiki" width={120} height={40} />} />
          </div>
        </Section>
      </main>
      <TabBar label="Navigation principale" items={nav} current="accueil" onNavigate={(_, e) => e.preventDefault()} />
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ToastProvider>
      <Demo />
    </ToastProvider>
  </StrictMode>,
);
