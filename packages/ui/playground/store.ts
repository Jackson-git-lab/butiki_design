/*
 * État du prototype partagé entre les écrans (essai, offre, publication, paiements).
 * Rien n'est envoyé à un serveur : tout revient à zéro au rechargement de la page.
 */
import { useSyncExternalStore } from "react"

export type PlanId = "essentiel" | "pro" | "business"
/** Connexion d'un compte marchand du commerçant (Butiki ne détient jamais l'argent). */
export type Connection = { connected: boolean; label: string | null }

export interface ProtoState {
  shopName: string
  plan: PlanId | null
  published: boolean
  wave: Connection
  card: Connection
  cod: boolean
}

let state: ProtoState = {
  shopName: "Boutique exemple",
  plan: null,
  published: false,
  wave: { connected: false, label: null },
  card: { connected: false, label: null },
  cod: false,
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
