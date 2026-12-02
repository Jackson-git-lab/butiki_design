/*
 * DONNÉES D'EXEMPLE : uniquement pour le prototype du design system.
 * Aucune n'est une vraie boutique, une vraie commande ou un vrai client.
 * Tous les chiffres affichés (compteurs, totaux) sont calculés à partir d'ici,
 * pour rester cohérents d'un écran à l'autre.
 */
import type { OrderStatus, PaymentStatus } from "../src/components/commerce"

export const SHIPPING = 1500

export interface OrderLine {
  name: string
  variant: string
  qty: number
  price: number
}

export interface ExampleOrder {
  id: string
  date: string
  today: boolean
  time: string
  customer: string
  phone: string
  total: number
  payment: PaymentStatus
  method: "Wave" | "Carte Visa" | "À la livraison"
  status: OrderStatus
  city: string
}

export const orders: ExampleOrder[] = [
  { id: "1048", date: "Aujourd’hui, 14:32", today: true, time: "14:32", customer: "Client exemple 1", phone: "07 00 00 01 01", total: 26000, payment: "reussi", method: "Wave", status: "payee", city: "Cocody" },
  { id: "1047", date: "Aujourd’hui, 11:05", today: true, time: "11:05", customer: "Client exemple 2", phone: "05 00 00 02 02", total: 9000, payment: "a_la_livraison", method: "À la livraison", status: "nouvelle", city: "Yopougon" },
  { id: "1046", date: "Aujourd’hui, 09:47", today: true, time: "09:47", customer: "Client exemple 3", phone: "01 00 00 03 03", total: 41000, payment: "en_attente", method: "Wave", status: "nouvelle", city: "Marcory" },
  { id: "1045", date: "Hier, 18:20", today: false, time: "18:20", customer: "Client exemple 4", phone: "07 00 00 04 04", total: 15000, payment: "reussi", method: "Carte Visa", status: "en_preparation", city: "Plateau" },
  { id: "1044", date: "Hier, 16:02", today: false, time: "16:02", customer: "Client exemple 5", phone: "05 00 00 05 05", total: 32500, payment: "reussi", method: "Wave", status: "expediee", city: "Bingerville" },
  { id: "1043", date: "Hier, 10:14", today: false, time: "10:14", customer: "Client exemple 6", phone: "01 00 00 06 06", total: 7500, payment: "echoue", method: "Wave", status: "annulee", city: "Abobo" },
  { id: "1042", date: "29 nov., 15:40", today: false, time: "15:40", customer: "Client exemple 7", phone: "07 00 00 07 07", total: 18000, payment: "reussi", method: "Wave", status: "livree", city: "Treichville" },
  { id: "1041", date: "28 nov., 12:09", today: false, time: "12:09", customer: "Client exemple 8", phone: "05 00 00 08 08", total: 56000, payment: "rembourse", method: "Carte Visa", status: "remboursee", city: "Cocody" },
]

/** Nombre d'articles par commande (exemple). */
const ITEMS: Record<string, number> = { "1048": 3, "1047": 1, "1046": 3, "1045": 1, "1044": 4, "1043": 1, "1042": 2, "1041": 5 }

/** Lignes d'une commande : leur somme plus la livraison égale toujours le total. */
export function linesOf(o: ExampleOrder): OrderLine[] {
  const items = ITEMS[o.id] ?? 1
  const subtotal = o.total - SHIPPING
  if (items === 1) return [{ name: "Produit exemple A", variant: "Taille unique", qty: 1, price: subtotal }]
  const second = 2500
  return [
    { name: "Produit exemple A", variant: "Taille M · Bleu", qty: 1, price: subtotal - (items - 1) * second },
    { name: "Produit exemple B", variant: "Format standard", qty: items - 1, price: second },
  ]
}

export const itemCount = (o: ExampleOrder) => linesOf(o).reduce((n, l) => n + l.qty, 0)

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

export interface ExampleProduct {
  id: string
  name: string
  price: number
  stock: number
  status: "actif" | "brouillon"
}

export const products: ExampleProduct[] = [
  { id: "p1", name: "Produit exemple A", price: 15000, stock: 12, status: "actif" },
  { id: "p2", name: "Produit exemple B", price: 2500, stock: 2, status: "actif" },
  { id: "p3", name: "Produit exemple C", price: 8000, stock: 1, status: "actif" },
  { id: "p4", name: "Produit exemple D", price: 22000, stock: 6, status: "actif" },
  { id: "p5", name: "Produit exemple E", price: 4500, stock: 0, status: "brouillon" },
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

/** Solde encaissé en ligne, pas encore reversé (exemple) : commandes payées non remboursées. */
export const exampleBalance = orders.filter((o) => o.payment === "reussi").reduce((s, o) => s + o.total, 0)
