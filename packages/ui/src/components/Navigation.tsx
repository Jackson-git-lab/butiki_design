import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../utils";
import { Icon, type IconName } from "./Icon";

/* ================================= Tabs =================================== */
/* Onglets à activation manuelle d'après les pratiques ARIA : ← → Début Fin.  */

export interface TabItem { id: string; label: string; count?: number; panel: ReactNode }

export interface TabsProps {
  label: string;
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  /** « segmented » : contrôle segmenté (2 à 4 choix courts). « underline » : onglets de page. */
  appearance?: "segmented" | "underline";
}

export function Tabs({ label, items, value, onChange, appearance = "underline" }: TabsProps) {
  const base = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = items.findIndex((t) => t.id === value);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % items.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    if (next < 0) return;
    e.preventDefault();
    const target = items[next];
    if (!target) return;
    onChange(target.id);
    listRef.current?.querySelector<HTMLButtonElement>(`#${CSS.escape(`${base}-tab-${target.id}`)}`)?.focus();
  };
  return (
    <div className={cx("bk-tabs", `bk-tabs--${appearance}`)}>
      <div className="bk-tabs__list" role="tablist" aria-label={label} ref={listRef} onKeyDown={onKeyDown}>
        {items.map((t) => {
          const selected = t.id === value;
          return (
            <button
              key={t.id}
              id={`${base}-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${base}-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              className="bk-tabs__tab"
              onClick={() => onChange(t.id)}
            >
              {t.label}
              {t.count != null && <span className="bk-tabs__count bk-num">{t.count}</span>}
            </button>
          );
        })}
      </div>
      {items.map((t) => (
        <div
          key={t.id}
          id={`${base}-panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${t.id}`}
          hidden={t.id !== value}
          tabIndex={0}
          className="bk-tabs__panel"
        >
          {t.id === value && t.panel}
        </div>
      ))}
    </div>
  );
}

/* =============================== AppHeader ================================ */
/* Barre du haut translucide : le contenu défile dessous. Titre court et précis. */

export interface AppHeaderProps {
  title: string;
  /** Bouton retour (écrans de détail sur mobile). */
  back?: { label: string; href?: string; onClick?: () => void };
  actions?: ReactNode;
  /** Écran racine : le titre n'est pas répété dans la barre, il est affiché par <LargeTitle> dans le contenu. */
  large?: boolean;
}

export function AppHeader({ title, back, actions, large }: AppHeaderProps) {
  const BackTag = back?.href ? "a" : "button";
  return (
    <header className={cx("bk-appheader", large && "bk-appheader--large")}>
        <div className="bk-appheader__bar">
          <div className="bk-appheader__lead">
            {back && (
              <BackTag
                className="bk-appheader__back"
                {...(back.href ? { href: back.href } : { type: "button" as const })}
                onClick={back.onClick}
              >
                <Icon name="chevronLeft" size="1.5rem" />
                <span>{back.label}</span>
              </BackTag>
            )}
          </div>
          {!large && <h1 className="bk-appheader__title">{title}</h1>}
          <div className="bk-appheader__actions">{actions}</div>
      </div>
    </header>
  );
}

/** Grand titre d'écran racine, à placer en tête de <main> avec une AppHeader `large`. */
export function LargeTitle({ children }: { children: ReactNode }) {
  return <h1 className="bk-largetitle">{children}</h1>;
}

/* ================================ TabBar ================================== */
/* Navigation principale sur mobile : 4 ou 5 destinations, toujours visibles.  */

export interface NavItem {
  id: string;
  label: string;
  icon: IconName;
  href: string;
  /** Pastille numérique, ex. nouvelles commandes. */
  badge?: number;
}

export interface NavProps {
  label: string;
  items: NavItem[];
  current: string;
  onNavigate?: (id: string, e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function TabBar({ label, items, current, onNavigate }: NavProps) {
  // Les notifications s'affichent au-dessus de la barre tant qu'elle est montée.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--bk-toast-offset", "3.5rem");
    return () => {
      root.style.removeProperty("--bk-toast-offset");
    };
  }, []);
  return (
    <nav className="bk-tabbar" aria-label={label}>
      <ul>
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={it.href}
              className="bk-tabbar__item"
              aria-current={it.id === current ? "page" : undefined}
              onClick={(e) => onNavigate?.(it.id, e)}
            >
              <span className="bk-tabbar__icon">
                <Icon name={it.icon} size="1.5rem" />
                {it.badge ? <span className="bk-navbadge bk-num" aria-hidden="true">{it.badge > 99 ? "99+" : it.badge}</span> : null}
              </span>
              <span className="bk-tabbar__label">{it.label}</span>
              {it.badge ? <span className="bk-visually-hidden">, {it.badge} nouveaux</span> : null}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ================================ Sidebar ================================= */
/* Même destinations que la TabBar, en colonne sur grand écran.                */

export function Sidebar({ label, items, current, onNavigate, header, footer }: NavProps & { header?: ReactNode; footer?: ReactNode }) {
  return (
    <nav className="bk-sidebar" aria-label={label}>
      {header && <div className="bk-sidebar__header">{header}</div>}
      <ul>
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={it.href}
              className="bk-sidebar__item"
              aria-current={it.id === current ? "page" : undefined}
              onClick={(e) => onNavigate?.(it.id, e)}
            >
              <Icon name={it.icon} />
              <span className="bk-sidebar__label">{it.label}</span>
              {it.badge ? (
                <span className="bk-sidebar__badge bk-num">
                  {it.badge}
                  <span className="bk-visually-hidden"> nouveaux</span>
                </span>
              ) : null}
            </a>
          </li>
        ))}
      </ul>
      {footer && <div className="bk-sidebar__footer">{footer}</div>}
    </nav>
  );
}

/* ============================== Pagination ================================ */
/* Sur mobile : Précédent / Suivant et la position. Pas de rangée de numéros.  */

export interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  label?: string;
}

export function Pagination({ page, pageCount, onChange, label = "Pagination" }: PaginationProps) {
  if (pageCount <= 1) return null;
  return (
    <nav className="bk-pagination" aria-label={label}>
      <button type="button" className="bk-btn bk-btn--secondary bk-btn--sm" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        <span className="bk-btn__content"><Icon name="chevronLeft" size="1.1em" /><span>Précédent</span></span>
      </button>
      <span className="bk-pagination__status bk-num" aria-live="polite">
        Page {page} sur {pageCount}
      </span>
      <button type="button" className="bk-btn bk-btn--secondary bk-btn--sm" disabled={page >= pageCount} onClick={() => onChange(page + 1)}>
        <span className="bk-btn__content"><span>Suivant</span><Icon name="chevronRight" size="1.1em" /></span>
      </button>
    </nav>
  );
}
