import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ComputerIcon, Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons"

import { Button } from "./ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"

export type ThemeChoice = "system" | "light" | "dark"
const KEY = "butiki-theme"

function readChoice(): ThemeChoice {
  try {
    const v = localStorage.getItem(KEY)
    return v === "light" || v === "dark" ? v : "system"
  } catch {
    return "system"
  }
}

function isDark(choice: ThemeChoice) {
  return choice === "dark" || (choice === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)
}

/** Applique le thème sur <html> (classe .dark) et le retient sur cet appareil. */
export function useTheme() {
  const [choice, setChoice] = React.useState<ThemeChoice>(readChoice)
  const [dark, setDark] = React.useState(() => isDark(readChoice()))

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const apply = () => {
      const d = isDark(choice)
      document.documentElement.classList.toggle("dark", d)
      document.documentElement.style.colorScheme = d ? "dark" : "light"
      setDark(d)
    }
    apply()
    try {
      if (choice === "system") localStorage.removeItem(KEY)
      else localStorage.setItem(KEY, choice)
    } catch {
      /* stockage indisponible (navigation privée) : le choix vaut pour la session */
    }
    mq.addEventListener("change", apply)
    return () => mq.removeEventListener("change", apply)
  }, [choice])

  return { choice, setChoice, dark }
}

/** Bouton de la barre du haut : Automatique, Clair ou Sombre. */
export function ThemeToggle() {
  const { choice, setChoice, dark } = useTheme()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Apparence : clair ou sombre" className="size-10 rounded-full">
          <HugeiconsIcon icon={dark ? Moon02Icon : Sun03Icon} strokeWidth={1.8} className="size-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel className="text-xs text-muted-foreground">Apparence</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={choice} onValueChange={(v) => setChoice(v as ThemeChoice)}>
          <DropdownMenuRadioItem value="system">
            <HugeiconsIcon icon={ComputerIcon} strokeWidth={1.8} />
            Automatique
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="light">
            <HugeiconsIcon icon={Sun03Icon} strokeWidth={1.8} />
            Clair
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">
            <HugeiconsIcon icon={Moon02Icon} strokeWidth={1.8} />
            Sombre
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
