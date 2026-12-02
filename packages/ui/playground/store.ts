/*
 * État du prototype partagé entre les écrans (essai, offre, publication, paiements).
 * Rien n'est envoyé à un serveur : tout revient à zéro au rechargement de la page.
 */
import { useSyncExternalStore } from "react"

export type PlanId = "essentiel" | "pro" | "business"
export type PaymentsState = "inactive" | "pending" | "active"

export interface ProtoState {
  shopName: string
  plan: PlanId | null
  published: boolean
  payments: PaymentsState
  cod: boolean
  payoutAccount: string | null
}

let state: ProtoState = {
  shopName: "Boutique exemple",
  plan: null,
  published: false,
  payments: "inactive",
  cod: false,
  payoutAccount: null,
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
