/*
 * DONNÉES D'EXEMPLE : uniquement pour le prototype du design system.
 * Aucune n'est une vraie boutique, une vraie commande ou un vrai client.
 */
import type { OrderStatus, PaymentStatus } from "../src/components/commerce"

export interface ExampleOrder {
  id: string
  date: string
  customer: string
  phone: string
  total: number
  payment: PaymentStatus
  method: "Wave" | "Carte Visa" | "À la livraison"
  status: OrderStatus
  items: number
  city: string
}

export const orders: ExampleOrder[] = [
  { id: "1048", date: "Aujourd’hui, 14:32", customer: "Client exemple 1", phone: "07 00 00 01 01", total: 24500, payment: "reussi", method: "Wave", status: "payee", items: 2, city: "Cocody" },
  { id: "1047", date: "Aujourd’hui, 11:05", customer: "Client exemple 2", phone: "05 00 00 02 02", total: 9000, payment: "a_la_livraison", method: "À la livraison", status: "nouvelle", items: 1, city: "Yopougon" },
  { id: "1046", date: "Aujourd’hui, 09:47", customer: "Client exemple 3", phone: "01 00 00 03 03", total: 41000, payment: "en_attente", method: "Wave", status: "nouvelle", items: 3, city: "Marcory" },
  { id: "1045", date: "Hier, 18:20", customer: "Client exemple 4", phone: "07 00 00 04 04", total: 15000, payment: "reussi", method: "Carte Visa", status: "en_preparation", items: 1, city: "Plateau" },
  { id: "1044", date: "Hier, 16:02", customer: "Client exemple 5", phone: "05 00 00 05 05", total: 32500, payment: "reussi", method: "Wave", status: "expediee", items: 4, city: "Bingerville" },
  { id: "1043", date: "Hier, 10:14", customer: "Client exemple 6", phone: "01 00 00 06 06", total: 7500, payment: "echoue", method: "Wave", status: "annulee", items: 1, city: "Abobo" },
  { id: "1042", date: "29 nov., 15:40", customer: "Client exemple 7", phone: "07 00 00 07 07", total: 18000, payment: "reussi", method: "Wave", status: "livree", items: 2, city: "Treichville" },
  { id: "1041", date: "28 nov., 12:09", customer: "Client exemple 8", phone: "05 00 00 08 08", total: 56000, payment: "rembourse", method: "Carte Visa", status: "remboursee", items: 5, city: "Cocody" },
]

export const orderLines = [
  { name: "Produit exemple A", variant: "Taille M · Bleu", qty: 1, price: 15000, hue: 248 },
  { name: "Produit exemple B", variant: "Format standard", qty: 2, price: 4750, hue: 38 },
]
