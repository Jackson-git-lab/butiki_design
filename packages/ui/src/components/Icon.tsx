import type { SVGProps } from "react";

/**
 * Jeu d'icônes Butiki : grille 24, trait 1,75, extrémités arrondies.
 * Dessiné pour Butiki (aucune dépendance) et chargé en ligne : 0 requête réseau.
 */
const paths = {
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  chevronRight: <path d="M9.5 5.5l6.5 6.5-6.5 6.5" />,
  chevronLeft: <path d="M14.5 5.5L8 12l6.5 6.5" />,
  chevronDown: <path d="M5.5 9.5L12 16l6.5-6.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></>,
  bag: <><path d="M9 7.5V6.5a3 3 0 0 1 6 0v1" /><path d="M5.5 8.5h13l-.9 10.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8z" /></>,
  home: <><path d="M4 10.5L12 4l8 6.5" /><path d="M6 9v10.5h12V9" /></>,
  product: <><path d="M4 8l8-4 8 4-8 4z" /><path d="M4 8v8l8 4 8-4V8" /><path d="M12 12v8" /></>,
  orders: <><path d="M6.5 3.5h11v17l-2.75-1.75L12 20.5l-2.75-1.75L6.5 20.5z" /><path d="M9.5 8.5h5M9.5 12h5" /></>,
  customers: <><circle cx="9" cy="8.5" r="3.5" /><path d="M3 19.5a6 6 0 0 1 12 0" /><path d="M15.5 5.2a3.5 3.5 0 0 1 0 6.6M17.5 14.2a6 6 0 0 1 3.5 5.3" /></>,
  stats: <path d="M5 20V12M10 20V6M15 20v-9M20 20V9" />,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 3.5v2.2M12 18.3v2.2M20.5 12h-2.2M5.7 12H3.5M18 6l-1.6 1.6M7.6 16.4L6 18M18 18l-1.6-1.6M7.6 7.6L6 6" /></>,
  wallet: <><path d="M4.5 7.5h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18V6.5A1.5 1.5 0 0 1 5.5 5h11" /><circle cx="16" cy="13.5" r="1.2" /></>,
  truck: <><path d="M3.5 6.5h10v10h-10z" /><path d="M13.5 10h4l3 3v3.5h-7" /><circle cx="7" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></>,
  store: <><path d="M4 9.5l1.5-5h13L20 9.5" /><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" /><path d="M5.5 12v8h13v-8M10 20v-4.5h4V20" /></>,
  clock: <><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></>,
  alert: <><circle cx="12" cy="12" r="8" /><path d="M12 7.5v5M12 16v.2" /></>,
  info: <><circle cx="12" cy="12" r="8" /><path d="M12 11v5M12 8v.2" /></>,
  menu: <path d="M4.5 7h15M4.5 12h15M4.5 17h15" />,
  more: <><circle cx="6" cy="12" r="1.1" /><circle cx="12" cy="12" r="1.1" /><circle cx="18" cy="12" r="1.1" /></>,
  share: <><path d="M12 15V4M8 7.5L12 3.5l4 4" /><path d="M7 11H5.5v9h13v-9H17" /></>,
  phone: <path d="M7 4h2.5l1.5 4-2 1.3a10 10 0 0 0 5.7 5.7l1.3-2 4 1.5V17a2 2 0 0 1-2.1 2A14.5 14.5 0 0 1 5 6.1 2 2 0 0 1 7 4z" />,
  image: <><rect x="4" y="5" width="16" height="14" rx="2.5" /><circle cx="9" cy="10" r="1.6" /><path d="M20 15.5l-4.5-4.5L6 19" /></>,
  card: <><rect x="3.5" y="6" width="17" height="12" rx="2" /><path d="M3.5 10h17M7 14.5h3" /></>,
  cash: <><rect x="3.5" y="6.5" width="17" height="11" rx="2" /><circle cx="12" cy="12" r="2.5" /></>,
  lock: <><rect x="5.5" y="10.5" width="13" height="9.5" rx="2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></>,
  edit: <path d="M14.5 5.5l4 4L9 19H5v-4z" />,
  trash: <><path d="M5 7h14M10 7V5h4v2" /><path d="M6.5 7l1 12.5h9l1-12.5" /></>,
  external: <><path d="M13.5 5H19v5.5M19 5l-8 8" /><path d="M17 14v5H5V7h5" /></>,
} as const;

export type IconName = keyof typeof paths;

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  /** Taille en px ou valeur CSS. Défaut : 1.25rem (20 px). */
  size?: number | string;
  /** Texte lu par les lecteurs d'écran. Sans lui, l'icône est décorative. */
  label?: string;
}

export function Icon({ name, size = "1.25rem", label, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}

export const iconNames = Object.keys(paths) as IconName[];
