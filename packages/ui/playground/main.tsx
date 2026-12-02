import { StrictMode, useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import {
  Analytics01Icon,
  DiscountTagIcon,
  Home01Icon,
  PackageIcon,
  ShoppingBag01Icon,
  Store01Icon,
  UserGroupIcon,
  Wallet01Icon,
  DeliveryTruck01Icon,
  PaintBoardIcon,
} from "@hugeicons/core-free-icons"

import "../src/styles/globals.css"
import { AdminShell, type ShellNavGroup } from "../src/components/admin-shell"
import { Toaster } from "../src/components/ui/sonner"
import { TooltipProvider } from "../src/components/ui/tooltip"
import { SearchDialog } from "./pages/search"
import { HomePage } from "./pages/home"
import { OrdersPage } from "./pages/orders"
import { OrderDetailPage } from "./pages/order-detail"
import { ProductNewPage } from "./pages/product-new"
import { ComponentsPage } from "./pages/components"

const nav: ShellNavGroup[] = [
  {
    items: [
      { id: "accueil", label: "Accueil", href: "#/", icon: Home01Icon, tab: true },
      { id: "commandes", label: "Commandes", href: "#/commandes", icon: ShoppingBag01Icon, badge: 3, tab: true },
      { id: "produits", label: "Produits", href: "#/produits/nouveau", icon: PackageIcon, tab: true },
      { id: "clients", label: "Clients", href: "#/", icon: UserGroupIcon },
      { id: "statistiques", label: "Statistiques", href: "#/", icon: Analytics01Icon, tab: true },
      { id: "marketing", label: "Marketing", href: "#/", icon: DiscountTagIcon },
    ],
  },
  {
    label: "Boutique",
    items: [
      { id: "apparence", label: "Apparence", href: "#/", icon: PaintBoardIcon },
      { id: "livraison", label: "Livraison", href: "#/", icon: DeliveryTruck01Icon },
      { id: "paiements", label: "Paiements", href: "#/", icon: Wallet01Icon },
    ],
  },
  {
    label: "Prototype",
    items: [{ id: "composants", label: "Composants", href: "#/composants", icon: Store01Icon }],
  },
]

function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || "/")
  useEffect(() => {
    const on = () => {
      setRoute(window.location.hash.slice(1) || "/")
      window.scrollTo({ top: 0 })
    }
    window.addEventListener("hashchange", on)
    return () => window.removeEventListener("hashchange", on)
  }, [])
  return route
}

function App() {
  const route = useHashRoute()
  const [search, setSearch] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const apply = () => {
      const forced = new URLSearchParams(window.location.search).get("theme")
      document.documentElement.classList.toggle("dark", forced ? forced === "dark" : mq.matches)
    }
    apply()
    mq.addEventListener("change", apply)
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setSearch((s) => !s)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      mq.removeEventListener("change", apply)
      window.removeEventListener("keydown", onKey)
    }
  }, [])

  let current = "accueil"
  let page = <HomePage />
  if (route === "/commandes") { current = "commandes"; page = <OrdersPage /> }
  else if (route.startsWith("/commandes/")) { current = "commandes"; page = <OrderDetailPage id={route.split("/")[2] ?? ""} /> }
  else if (route.startsWith("/produits")) { current = "produits"; page = <ProductNewPage /> }
  else if (route === "/composants") { current = "composants"; page = <ComponentsPage /> }

  return (
    <TooltipProvider delayDuration={300}>
      <AdminShell
        nav={nav}
        current={current}
        shop={{ name: "Boutique exemple", url: "exemple.butiki.ci" }}
        user={{ name: "Commerçant exemple", initials: "CE" }}
        onSearch={() => setSearch(true)}
      >
        {page}
      </AdminShell>
      <SearchDialog open={search} onOpenChange={setSearch} />
      <Toaster position="top-center" />
    </TooltipProvider>
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
