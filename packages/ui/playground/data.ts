/*
 * DONNÉES D'EXEMPLE : uniquement pour le prototype du design system.
 * Aucune n'est une vraie boutique, une vraie commande ou un vrai client.
 * Tous les chiffres affichés (compteurs, totaux) sont calculés à partir d'ici,
 * pour rester cohérents d'un écran à l'autre.
 */
import type { OrderStatus, PaymentStatus } from "../src/components/commerce"

export const SHIPPING = 1500

export interface OrderLine {
  productId: string
  name: string
  variant: string
  qty: number
  price: number
  image: string
}


export interface ProductImage {
  src: string
  /** Texte alternatif lu aux personnes aveugles ou malvoyantes. */
  alt: string
}

export interface ProductOption {
  name: string
  values: string[]
}

export interface ExampleProduct {
  id: string
  name: string
  price: number
  /** Prix avant réduction, affiché barré. */
  compareAt?: number
  stock: number
  status: "actif" | "brouillon"
  category: string
  images: ProductImage[]
  description: string
  /** Caractéristiques affichées en tableau sur la page produit. */
  details: Array<{ label: string; value: string }>
  options: ProductOption[]
  /** Ajouté il y a N jours : sert au tri « Nouveautés ». */
  addedDaysAgo: number
}

const img = (file: string, alt: string): ProductImage => ({ src: `/exemples/${file}.svg`, alt })

export const products: ExampleProduct[] = [
  {
    id: "p1",
    addedDaysAgo: 40,
    name: "Sac cabas en pagne",
    price: 15000,
    compareAt: 18000,
    stock: 12,
    status: "actif",
    category: "Mode",
    images: [
      img("sac-1", "Sac cabas en pagne vert, motif de cercles jaunes, vu de face"),
      img("sac-2", "Le même sac ouvert, avec sa poche intérieure"),
      img("sac-3", "Gros plan sur le tissu et la couture de l’anse"),
      img("sac-4", "Le sac dans sa version bleu nuit"),
      img("sac-5", "Les deux coloris côte à côte"),
    ],
    description:
      "Grand sac cabas cousu à la main à Abidjan dans un pagne 100 % coton. Doublure intérieure, poche zippée et anses renforcées en cuir. Il porte facilement un ordinateur portable de 14 pouces ou les courses de la semaine.",
    details: [
      { label: "Matière", value: "Pagne 100 % coton, anses en cuir" },
      { label: "Dimensions", value: "40 × 35 × 12 cm" },
      { label: "Fabrication", value: "Cousu main à Abidjan" },
      { label: "Entretien", value: "Lavage à la main, à l’eau froide" },
    ],
    options: [{ name: "Coloris", values: ["Vert et jaune", "Bleu nuit"] }],
  },
  {
    id: "p2",
    addedDaysAgo: 25,
    name: "Bracelet en perles",
    price: 2500,
    stock: 2,
    status: "actif",
    category: "Bijoux",
    images: [img("bracelet-1", "Bracelet de perles colorées posé en cercle"), img("bracelet-2", "Les perles alignées sur leur fil")],
    description: "Bracelet élastique en perles de verre, assemblé à la main. Taille unique, s’adapte à la plupart des poignets.",
    details: [
      { label: "Matière", value: "Perles de verre, fil élastique" },
      { label: "Taille", value: "Unique (16 à 19 cm)" },
    ],
    options: [],
  },
  {
    id: "p3",
    addedDaysAgo: 60,
    name: "Beurre de karité pur",
    price: 8000,
    stock: 1,
    status: "actif",
    category: "Beauté",
    images: [img("karite-1", "Pot de beurre de karité avec son étiquette")],
    description: "Beurre de karité brut, non raffiné, pour la peau et les cheveux. Pot de 250 g.",
    details: [
      { label: "Contenance", value: "250 g" },
      { label: "Origine", value: "Nord de la Côte d’Ivoire" },
    ],
    options: [],
  },
  {
    id: "p4",
    addedDaysAgo: 12,
    name: "Robe longue en pagne",
    price: 22000,
    stock: 6,
    status: "actif",
    category: "Mode",
    images: [
      img("robe-1", "Robe longue en pagne bordeaux à motifs jaunes, vue de face"),
      img("robe-2", "La même robe dans un pagne bleu canard"),
      img("robe-3", "La robe portée avec une ceinture"),
    ],
    description: "Robe longue coupe droite à manches courtes, en pagne wax. Ceinture assortie fournie.",
    details: [
      { label: "Matière", value: "Wax 100 % coton" },
      { label: "Coupe", value: "Droite, longueur cheville" },
    ],
    options: [
      { name: "Taille", values: ["S", "M", "L", "XL"] },
      { name: "Coloris", values: ["Bordeaux", "Bleu canard"] },
    ],
  },
  {
    id: "p5",
    addedDaysAgo: 3,
    name: "Foulard en wax",
    price: 4500,
    stock: 0,
    status: "brouillon",
    category: "Mode",
    images: [img("foulard-1", "Foulard en wax bleu et jaune posé à plat")],
    description: "Foulard carré en wax, ourlets cousus main.",
    details: [{ label: "Dimensions", value: "90 × 90 cm" }],
    options: [],
  },
  {
    id: "p6",
    addedDaysAgo: 2,
    name: "Pochette en pagne",
    price: 7500,
    stock: 9,
    status: "actif",
    category: "Mode",
    images: [img("pochette-1", "Pochette en pagne orange à motifs bleus, rabat en cuir"), img("pochette-2", "La pochette avec sa chaînette dorée")],
    description: "Pochette doublée à rabat aimanté, cousue dans un pagne wax. Chaînette amovible pour la porter à l’épaule.",
    details: [
      { label: "Matière", value: "Wax 100 % coton, rabat en cuir" },
      { label: "Dimensions", value: "24 × 14 cm" },
    ],
    options: [],
  },
  {
    id: "p7",
    addedDaysAgo: 6,
    name: "Collier en perles",
    price: 4000,
    stock: 7,
    status: "actif",
    category: "Bijoux",
    images: [img("collier-1", "Collier de perles colorées posé en arc")],
    description: "Collier en perles de verre et de bois, fermoir doré. Assemblé à la main.",
    details: [
      { label: "Longueur", value: "45 cm" },
      { label: "Matière", value: "Perles de verre et de bois" },
    ],
    options: [],
  },
  {
    id: "p8",
    addedDaysAgo: 30,
    name: "Savon noir artisanal",
    price: 2000,
    stock: 24,
    status: "actif",
    category: "Beauté",
    images: [img("savon-1", "Pain de savon noir posé à plat")],
    description: "Savon noir traditionnel à l’huile de palme et au beurre de karité, pour le corps et le visage.",
    details: [
      { label: "Poids", value: "200 g" },
      { label: "Peau", value: "Tous types de peau" },
    ],
    options: [],
  },
  {
    id: "p9",
    addedDaysAgo: 1,
    name: "Boucles d’oreilles en wax",
    price: 3500,
    compareAt: 4500,
    stock: 3,
    status: "actif",
    category: "Bijoux",
    images: [img("boucles-1", "Paire de boucles d’oreilles rondes en wax bordeaux, cerclées de doré")],
    description: "Boucles d’oreilles légères, tissu wax tendu sur un cercle doré. Crochets sans nickel.",
    details: [
      { label: "Diamètre", value: "5 cm" },
      { label: "Attache", value: "Crochet sans nickel" },
    ],
    options: [],
  },
  {
    id: "p10",
    addedDaysAgo: 4,
    name: "Chemise en wax",
    price: 16000,
    stock: 10,
    status: "actif",
    category: "Mode",
    images: [img("chemise-1", "Chemise à manches courtes en wax bleu nuit, vue de face"), img("chemise-2", "La même chemise en wax vert")],
    description: "Chemise coupe droite à manches courtes, boutons nacrés. Coupée et cousue à Abidjan.",
    details: [
      { label: "Matière", value: "Wax 100 % coton" },
      { label: "Coupe", value: "Droite" },
    ],
    options: [
      { name: "Taille", values: ["M", "L", "XL", "XXL"] },
      { name: "Coloris", values: ["Bleu nuit", "Vert"] },
    ],
  },
  {
    id: "p11",
    addedDaysAgo: 18,
    name: "Huile de coco vierge",
    price: 5000,
    stock: 0,
    status: "actif",
    category: "Beauté",
    images: [img("coco-1", "Flacon d’huile de coco avec étiquette verte")],
    description: "Huile de coco pressée à froid, pour les cheveux, la peau et la cuisine. Flacon de 250 ml.",
    details: [{ label: "Contenance", value: "250 ml" }],
    options: [],
  },
]
/** Seuil d'alerte de stock (exemple). */
export const LOW_STOCK = 3
export const lowStock = products.filter((p) => p.status === "actif" && p.stock > 0 && p.stock <= LOW_STOCK).length

/* ------------------------------ Essai et offres ------------------------------ */
/** Durée de l'essai : paramètre de la plateforme, 14 jours par défaut (à confirmer). */
export const TRIAL_DAYS = 14
/** Jours restants dans l'exemple. */
export const TRIAL_DAYS_LEFT = 12

export interface Plan {
  id: "essentiel" | "pro" | "business"
  name: string
  price: number
  /** Prix encore indicatif dans le cahier des charges (A.6). */
  indicative?: boolean
  summary: string
  features: string[]
}

/** Offres et contenus repris du cahier des charges (A.6). */
export const PLANS: Plan[] = [
  {
    id: "essentiel",
    name: "Essentiel",
    price: 5000,
    summary: "Pour démarrer et vendre en ligne.",
    features: ["1 boutique, jusqu’à 200 produits", "Adresse de boutique Butiki incluse", "Wave, carte Visa et paiement à la livraison", "Codes promo", "Statistiques de base"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 15000,
    indicative: true,
    summary: "Pour grandir avec une équipe.",
    features: ["Produits illimités", "Votre propre nom de domaine", "3 employés", "Import de produits par fichier", "Notifications WhatsApp", "Statistiques détaillées"],
  },
  {
    id: "business",
    name: "Business",
    price: 40000,
    summary: "Pour plusieurs points de vente.",
    features: ["Tout le contenu de Pro", "10 employés", "Plusieurs points de retrait", "Assistance prioritaire", "Export comptable"],
  },
]

/* ------------------------------ Boutique d'exemple ------------------------------ */

/** Réglages de la boutique d'exemple, faits par le commerçant dans « Boutique » et « Livraison ». */
export const shopExample = {
  /** Livraison offerte à partir de ce montant d'articles (réglage de Livraison). */
  freeShippingFrom: 30000,
  phone: "07 00 00 00 00",
  address: "Cocody, Riviera 2, Abidjan",
  hours: `Du lundi au samedi, de 9 h à 19 h`,
  tagline: "Sacs, bijoux et soins faits main à Abidjan.",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "TikTok", href: "https://www.tiktok.com/" },
  ],
}

/* --------------------------------- Livraison --------------------------------- */

export interface DeliveryZone {
  id: string
  name: string
  /** Communes ou quartiers couverts. */
  areas: string[]
  fee: number
  delay: string
}

/** Zones et frais par commune (réglage « Livraison » du commerçant, exemple). */
export const zonesExample: DeliveryZone[] = [
  { id: "z1", name: "Abidjan centre", areas: ["Cocody", "Plateau", "Marcory", "Treichville", "Adjamé"], fee: SHIPPING, delay: "24 h" },
  { id: "z2", name: "Abidjan nord et ouest", areas: ["Yopougon", "Abobo", "Attécoubé", "Koumassi", "Port-Bouët"], fee: 2000, delay: "24 à 48 h" },
  { id: "z3", name: "Bingerville", areas: ["Bingerville"], fee: 2500, delay: "48 h" },
]

export const zoneOf = (city: string, zones: DeliveryZone[] = zonesExample) => zones.find((z) => z.areas.includes(city))

/** Frais de livraison à domicile : selon la commune, offerts au-delà d'un montant d'articles. */
export const shippingFor = (subtotal: number, city?: string, zones: DeliveryZone[] = zonesExample, freeFrom = shopExample.freeShippingFrom) =>
  subtotal >= freeFrom ? 0 : (city ? zoneOf(city, zones)?.fee : undefined) ?? SHIPPING

/* ------------------------------ Commandes d'exemple ------------------------------ */

export interface ExampleOrder {
  id: string
  date: string
  today: boolean
  time: string
  customer: string
  phone: string
  /** Lignes reprises du catalogue : prix et photos identiques à la fiche produit. */
  lines: OrderLine[]
  subtotal: number
  /** Frais de livraison selon la règle de la boutique (offerte dès 30 000 FCFA). */
  shipping: number
  total: number
  payment: PaymentStatus
  method: "Wave" | "Carte Visa" | "À la livraison"
  status: OrderStatus
  city: string
}

type Draft = Omit<ExampleOrder, "lines" | "subtotal" | "shipping" | "total"> & { items: Array<[productId: string, qty: number, variant?: string]> }

function build(d: Draft): ExampleOrder {
  const { items, ...rest } = d
  const lines = items.map(([id, qty, variant]) => {
    const p = products.find((x) => x.id === id)!
    return { productId: id, name: p.name, variant: variant ?? "", qty, price: p.price, image: p.images[0]!.src }
  })
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0)
  const shipping = shippingFor(subtotal, rest.city)
  return { ...rest, lines, subtotal, shipping, total: subtotal + shipping }
}

export const orders: ExampleOrder[] = ([
  { id: "1048", date: "Aujourd’hui, 14:32", today: true, time: "14:32", customer: "Client exemple 1", phone: "07 00 00 01 01", payment: "reussi", method: "Wave", status: "payee", city: "Cocody",
    items: [["p4", 1, "Taille M, Bordeaux"], ["p2", 1]] },
  { id: "1047", date: "Aujourd’hui, 11:05", today: true, time: "11:05", customer: "Client exemple 2", phone: "05 00 00 02 02", payment: "a_la_livraison", method: "À la livraison", status: "nouvelle", city: "Yopougon",
    items: [["p6", 1]] },
  { id: "1046", date: "Aujourd’hui, 09:47", today: true, time: "09:47", customer: "Client exemple 3", phone: "01 00 00 03 03", payment: "en_attente", method: "Wave", status: "nouvelle", city: "Marcory",
    items: [["p4", 1, "Taille L, Bleu canard"], ["p1", 1, "Vert et jaune"]] },
  { id: "1045", date: "Hier, 18:20", today: false, time: "18:20", customer: "Client exemple 4", phone: "07 00 00 04 04", payment: "reussi", method: "Carte Visa", status: "en_preparation", city: "Plateau",
    items: [["p1", 1, "Bleu nuit"]] },
  { id: "1044", date: "Hier, 16:02", today: false, time: "16:02", customer: "Client exemple 5", phone: "05 00 00 05 05", payment: "reussi", method: "Wave", status: "expediee", city: "Bingerville",
    items: [["p10", 1, "Taille L, Bleu nuit"], ["p7", 1], ["p2", 2]] },
  { id: "1043", date: "Hier, 10:14", today: false, time: "10:14", customer: "Client exemple 6", phone: "01 00 00 06 06", payment: "echoue", method: "Wave", status: "annulee", city: "Abobo",
    items: [["p9", 1], ["p8", 1]] },
  { id: "1042", date: "29 nov., 15:40", today: false, time: "15:40", customer: "Client exemple 7", phone: "07 00 00 07 07", payment: "reussi", method: "Wave", status: "livree", city: "Treichville",
    items: [["p3", 1], ["p8", 2]] },
  { id: "1041", date: "28 nov., 12:09", today: false, time: "12:09", customer: "Client exemple 1", phone: "07 00 00 01 01", payment: "rembourse", method: "Carte Visa", status: "remboursee", city: "Cocody",
    items: [["p4", 2, "Taille S, Bordeaux"], ["p6", 1]] },
] satisfies Draft[]).map(build)

export const linesOf = (o: ExampleOrder) => o.lines
export const itemCount = (o: ExampleOrder) => o.lines.reduce((n, l) => n + l.qty, 0)

/** Commandes à traiter : nouvelles, payées à préparer, en préparation. */
export const isToHandle = (o: ExampleOrder) => o.status === "nouvelle" || o.status === "payee" || o.status === "en_preparation"
/** Commandes à préparer : payées ou à payer à la livraison, pas encore expédiées. */
export const isToPrepare = (o: ExampleOrder) =>
  (o.status === "payee" || o.status === "en_preparation") || (o.status === "nouvelle" && o.payment === "a_la_livraison")

export const stats = {
  toHandle: orders.filter(isToHandle).length,
  toPrepare: orders.filter(isToPrepare).length,
  failedPayments: orders.filter((o) => o.payment === "echoue").length,
  todayOrders: orders.filter((o) => o.today).length,
  /** Ventes du jour : uniquement l'argent réellement encaissé. */
  todaySales: orders.filter((o) => o.today && o.payment === "reussi").reduce((s, o) => s + o.total, 0),
}

/* ------------------------------- Clients d'exemple ------------------------------- */

export interface ExampleCustomer {
  phone: string
  name: string
  city: string
  orders: ExampleOrder[]
  /** Montant réellement encaissé (paiements réussis). */
  spent: number
  lastDate: string
}

/** Clients déduits des commandes : un client = un numéro de téléphone. */
export const customers: ExampleCustomer[] = Object.values(
  orders.reduce<Record<string, ExampleOrder[]>>((acc, o) => ((acc[o.phone] ??= []).push(o), acc), {}),
).map((os) => ({
  phone: os[0]!.phone,
  name: os[0]!.customer,
  city: os[0]!.city,
  orders: os,
  spent: os.filter((o) => o.payment === "reussi").reduce((s, o) => s + o.total, 0),
  lastDate: os[0]!.date,
}))

/* ------------------------------- Codes promo d'exemple ------------------------------- */

export interface PromoCode {
  code: string
  kind: "pourcentage" | "montant" | "livraison"
  value: number
  /** Montant minimum d'articles, en FCFA. */
  minimum: number
  uses: number
  limit: number | null
  ends: string | null
  active: boolean
}

export const promosExample: PromoCode[] = [
  { code: "BIENVENUE10", kind: "pourcentage", value: 10, minimum: 0, uses: 4, limit: null, ends: null, active: true },
  { code: "TABASKI", kind: "montant", value: 2000, minimum: 15000, uses: 0, limit: 50, ends: "31 déc. 2026", active: true },
  { code: "LIVRAISONOFFERTE", kind: "livraison", value: 0, minimum: 10000, uses: 11, limit: null, ends: "30 nov. 2026", active: false },
]

/** Remise d'un code sur un panier. null si le code ne s'applique pas. */
export function promoDiscount(p: PromoCode, subtotal: number, shipping: number): { amount: number; label: string } | null {
  if (!p.active || subtotal < p.minimum) return null
  if (p.kind === "pourcentage") return { amount: Math.round((subtotal * p.value) / 100), label: `−${p.value} %` }
  if (p.kind === "montant") return { amount: Math.min(p.value, subtotal), label: "Remise" }
  return { amount: shipping, label: "Livraison offerte" }
}

/* --------------------------------- Équipe --------------------------------- */

export interface TeamMember {
  name: string
  phone: string
  role: "Propriétaire" | "Employé"
  status: "actif" | "invité"
}

export const teamExample: TeamMember[] = [{ name: "Commerçant exemple", phone: "07 00 00 00 00", role: "Propriétaire", status: "actif" }]

/* ------------------------------- Visites d'exemple ------------------------------- */

/** Visites des 7 derniers jours (exemple : dans le vrai produit, mesurées par la vitrine). */
export const visitsWeek = [96, 120, 88, 140, 165, 150, 182]
