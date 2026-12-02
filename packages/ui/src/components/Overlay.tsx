import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { cx } from "../utils";
import { Icon, type IconName } from "./Icon";
import { IconButton } from "./Button";

/* ================================ Dialog ================================== */
/*
 * Repose sur <dialog> natif : piège du focus, touche Échap et arrière-plan inerte
 * sont gérés par le navigateur, sans code supplémentaire.
 * variant="sheet" : feuille ancrée en bas de l'écran sur mobile, glissable vers le bas
 * pour fermer ; dialogue centré à partir de 768 px.
 */

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  /** Boutons d'action, du moins important au plus important (le principal en dernier, à droite / en bas). */
  actions?: ReactNode;
  variant?: "dialog" | "sheet";
  /** Masque le bouton de fermeture : pour une confirmation où il faut choisir. */
  hideClose?: boolean;
  className?: string;
}

const EXIT_MS = 200;

/** Projection de l'élan, d'après Apple (WWDC 2018) : où la feuille s'arrêterait si on la lâchait. */
function project(velocityPxPerS: number, decelerationRate = 0.998) {
  return ((velocityPxPerS / 1000) * decelerationRate) / (1 - decelerationRate);
}

/** Résistance progressive au-delà de la limite (effet élastique). */
function rubberband(overshoot: number, dimension: number, constant = 0.55) {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

export function Dialog({ open, onClose, title, description, children, actions, variant = "dialog", hideClose, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();
  const [closing, setClosing] = useState(false);
  const drag = useRef<{ startY: number; lastY: number; lastT: number; v: number; dy: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      setClosing(false);
      el.showModal();
      document.documentElement.classList.add("bk-scroll-lock");
    } else if (!open && el.open) {
      setClosing(true);
      const t = window.setTimeout(() => {
        el.close();
        setClosing(false);
        document.documentElement.classList.remove("bk-scroll-lock");
      }, EXIT_MS);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  useEffect(() => () => document.documentElement.classList.remove("bk-scroll-lock"), []);

  // Échap : on passe par onClose pour garder l'état React maître de l'ouverture.
  const onCancel = (e: React.SyntheticEvent) => {
    e.preventDefault();
    onClose();
  };

  // Clic sur le fond (hors du panneau) : ferme.
  const onBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  /* --- Glisser pour fermer (feuille) : suivi 1:1, élan projeté, retour amorti --- */
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (variant !== "sheet" || e.button !== 0) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { startY: e.clientY, lastY: e.clientY, lastT: e.timeStamp, v: 0, dy: 0 };
    panelRef.current?.classList.add("is-dragging");
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const panel = panelRef.current;
    if (!d || !panel) return;
    const dt = Math.max(1, e.timeStamp - d.lastT);
    d.v = ((e.clientY - d.lastY) / dt) * 1000;
    d.lastY = e.clientY;
    d.lastT = e.timeStamp;
    const raw = e.clientY - d.startY;
    d.dy = raw >= 0 ? raw : rubberband(raw, panel.offsetHeight);
    panel.style.transform = `translateY(${d.dy}px)`;
  };
  const onPointerUp = () => {
    const d = drag.current;
    const panel = panelRef.current;
    drag.current = null;
    if (!d || !panel) return;
    panel.classList.remove("is-dragging");
    const projected = d.dy + project(d.v);
    if (projected > panel.offsetHeight * 0.5) {
      panel.style.transform = `translateY(${panel.offsetHeight}px)`;
      window.setTimeout(onClose, 10);
    } else {
      panel.style.transform = "";
    }
  };

  useEffect(() => {
    if (open && panelRef.current) panelRef.current.style.transform = "";
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={cx("bk-dialog", `bk-dialog--${variant}`, closing && "is-closing", className)}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onCancel={onCancel}
      onClick={onBackdrop}
    >
      <div className="bk-dialog__panel" ref={panelRef}>
        {variant === "sheet" && (
          <div
            className="bk-dialog__grabber"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            aria-hidden="true"
          >
            <span />
          </div>
        )}
        <header className="bk-dialog__header">
          <div className="bk-dialog__titles">
            <h2 id={titleId} className="bk-dialog__title">{title}</h2>
            {description && <p id={descId} className="bk-dialog__desc">{description}</p>}
          </div>
          {!hideClose && <IconButton icon="close" label="Fermer" variant="filled" size="sm" onClick={onClose} />}
        </header>
        {children && <div className="bk-dialog__body">{children}</div>}
        {actions && <footer className="bk-dialog__actions">{actions}</footer>}
      </div>
    </dialog>
  );
}

/* ================================= Menu =================================== */
/* Menu déroulant d'actions. Clavier : ↑ ↓ Début Fin, Échap, Tab ferme.        */
/* Le menu naît de son bouton (transform-origin) et y retourne à la fermeture. */

export interface MenuItem {
  label: string;
  icon?: IconName;
  onSelect: () => void;
  tone?: "default" | "danger";
  disabled?: boolean;
}

export interface MenuProps {
  /** Libellé du bouton (ou son aria-label s'il n'affiche qu'une icône). */
  label: string;
  items: MenuItem[];
  icon?: IconName;
  align?: "start" | "end";
  /** Affiche le libellé dans le bouton ; sinon bouton icône seul. */
  showLabel?: boolean;
}

export function Menu({ label, items, icon = "more", align = "end", showLabel }: MenuProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const menuId = useId();

  const focusItem = (index: number) => {
    const els = listRef.current?.querySelectorAll<HTMLButtonElement>("[role=menuitem]:not(:disabled)");
    if (!els || els.length === 0) return;
    const i = (index + els.length) % els.length;
    els[i]?.focus();
  };

  useEffect(() => {
    if (!open) return;
    focusItem(0);
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const onKeyDown = (e: ReactKeyboardEvent<HTMLUListElement>) => {
    const els = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>("[role=menuitem]:not(:disabled)") ?? []);
    const current = els.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "ArrowDown") { e.preventDefault(); focusItem(current + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); focusItem(current - 1); }
    else if (e.key === "Home") { e.preventDefault(); focusItem(0); }
    else if (e.key === "End") { e.preventDefault(); focusItem(els.length - 1); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); btnRef.current?.focus(); }
    else if (e.key === "Tab") { setOpen(false); }
  };

  return (
    <div className={cx("bk-menu", `bk-menu--${align}`)} ref={wrapRef}>
      <button
        ref={btnRef}
        type="button"
        className={cx(showLabel ? "bk-btn bk-btn--secondary bk-btn--sm" : "bk-iconbtn bk-iconbtn--plain bk-iconbtn--md")}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={showLabel ? undefined : label}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); }
        }}
      >
        {showLabel ? (
          <span className="bk-btn__content"><span>{label}</span><Icon name="chevronDown" size="1.1em" /></span>
        ) : (
          <Icon name={icon} />
        )}
      </button>
      <ul
        ref={listRef}
        id={menuId}
        role="menu"
        aria-label={label}
        className={cx("bk-menu__list", open && "is-open")}
        hidden={!open}
        onKeyDown={onKeyDown}
      >
        {items.map((item) => (
          <li key={item.label} role="none">
            <button
              type="button"
              role="menuitem"
              tabIndex={-1}
              disabled={item.disabled}
              className={cx("bk-menu__item", item.tone === "danger" && "is-danger")}
              onClick={() => {
                setOpen(false);
                btnRef.current?.focus();
                item.onSelect();
              }}
            >
              {item.icon && <Icon name={item.icon} />}
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ================================= Toast ================================== */
/* Confirmations courtes. Le même verbe que l'action : « Publier » → « Publiée ». */

export interface ToastOptions {
  title: string;
  description?: string;
  tone?: "neutral" | "success" | "danger";
  action?: { label: string; onClick: () => void };
  /** Durée en ms. Défaut 5 000 ; 0 = reste jusqu'à fermeture (erreurs importantes). */
  duration?: number;
}

interface ToastItem extends ToastOptions { id: number }

const ToastContext = createContext<((t: ToastOptions) => void) | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast doit être utilisé dans <ToastProvider>.");
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  const dismiss = useCallback((id: number) => setItems((xs) => xs.filter((x) => x.id !== id)), []);
  const push = useCallback((t: ToastOptions) => {
    const id = nextId.current++;
    setItems((xs) => [...xs.slice(-2), { ...t, id }]); // trois au plus à l'écran
  }, []);
  const value = useMemo(() => push, [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {/* Deux régions : polie pour les confirmations, assertive pour les erreurs. */}
      <section className="bk-toasts" aria-label="Notifications">
        <div className="bk-toasts__region" role="alert">
          {items.filter((t) => t.tone === "danger").map((t) => <Toast key={t.id} item={t} onDismiss={dismiss} />)}
        </div>
        <div className="bk-toasts__region" aria-live="polite">
          {items.filter((t) => t.tone !== "danger").map((t) => <Toast key={t.id} item={t} onDismiss={dismiss} />)}
        </div>
      </section>
    </ToastContext.Provider>
  );
}

function Toast({ item, onDismiss }: { item: ToastItem; onDismiss: (id: number) => void }) {
  const [paused, setPaused] = useState(false);
  const duration = item.duration ?? 5000;
  useEffect(() => {
    if (!duration || paused) return;
    const t = window.setTimeout(() => onDismiss(item.id), duration);
    return () => window.clearTimeout(t);
  }, [duration, paused, item.id, onDismiss]);

  const icon: IconName = item.tone === "success" ? "check" : item.tone === "danger" ? "alert" : "info";
  return (
    <div
      className={cx("bk-toast", `bk-toast--${item.tone ?? "neutral"}`)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="bk-toast__icon"><Icon name={icon} size="1.125rem" strokeWidth={2.25} /></span>
      <div className="bk-toast__text">
        <p className="bk-toast__title">{item.title}</p>
        {item.description && <p className="bk-toast__desc">{item.description}</p>}
      </div>
      {item.action && (
        <button type="button" className="bk-toast__action" onClick={() => { item.action?.onClick(); onDismiss(item.id); }}>
          {item.action.label}
        </button>
      )}
      <button type="button" className="bk-toast__close" aria-label="Fermer la notification" onClick={() => onDismiss(item.id)}>
        <Icon name="close" size="1rem" />
      </button>
    </div>
  );
}
