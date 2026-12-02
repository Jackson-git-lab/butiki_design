/*
 * État du prototype partagé entre les écrans (essai, offre, publication, paiements).
 * Rien n'est envoyé à un serveur : tout revient à zéro au rechargement de la page.
 */
import { useSyncExternalStore } from "react"

export type PlanId = "essentiel" | "pro" | "business"
/** Connexion d'un compte marchand du commerçant (Butiki ne détient jamais l'argent). */
export type Connection = { connected: boolean; label: string | null }

/** Une ligne du panier d'un client de la boutique. */
export interface CartLine {
  key: string
  productId: string
  options: Record<string, string>
  qty: number
}

export interface Delivery {
  name: string
  phone: string
  mode: "livraison" | "retrait"
  city: string
  area: string
  landmark: string
}

export type PayMethod = "wave" | "carte" | "livraison"

/** Commande passée dans la boutique d'exemple (rien n'est envoyé). */
export interface PlacedOrder {
  id: string
  lines: CartLine[]
  delivery: Delivery
  method: PayMethod
  subtotal: number
  shipping: number
  total: number
  /** Heure de début de la réservation des articles (15 min pour payer). */
  reservedAt: number
}

export interface ProtoState {
  shopName: string
  /** Couleur des boutons de la boutique, choisie à la création. */
  shopColor: string
  plan: PlanId | null
  published: boolean
  wave: Connection
  card: Connection
  cod: boolean
  /** Simulation : Wave ne répond plus, il est masqué de la boutique. */
  waveDown: boolean
  cart: CartLine[]
  /** Le mini-panier latéral est ouvert. */
  cartOpen: boolean
  delivery: Delivery | null
  order: PlacedOrder | null
}

let state: ProtoState = {
  shopName: "Boutique exemple",
  shopColor: "#3a2fa8",
  plan: null,
  published: false,
  wave: { connected: false, label: null },
  card: { connected: false, label: null },
  cod: false,
  waveDown: false,
  cart: [],
  cartOpen: false,
  delivery: null,
  order: null,
}
const listeners = new Set<() => void>()

export function setProto(patch: Partial<ProtoState>) {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}

export function useProto(): ProtoState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => state,
  )
}

export function getProto(): ProtoState {
  return state
}

/* ------------------------------- Panier ------------------------------- */

export const lineKey = (productId: string, options: Record<string, string>) =>
  [productId, ...Object.entries(options).map(([k, v]) => `${k}=${v}`)].join("|")

export function addToCart(productId: string, options: Record<string, string>, qty: number, max: number) {
  const key = lineKey(productId, options)
  const cart = [...state.cart]
  const i = cart.findIndex((l) => l.key === key)
  if (i >= 0) cart[i] = { ...cart[i]!, qty: Math.min(max, cart[i]!.qty + qty) }
  else cart.push({ key, productId, options, qty: Math.min(max, qty) })
  setProto({ cart, cartOpen: true })
}

export function setLineQty(key: string, qty: number) {
  setProto({ cart: qty <= 0 ? state.cart.filter((l) => l.key !== key) : state.cart.map((l) => (l.key === key ? { ...l, qty } : l)) })
}

export const cartCount = (cart: CartLine[]) => cart.reduce((n, l) => n + l.qty, 0)
