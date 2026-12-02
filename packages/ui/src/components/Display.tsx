import type { HTMLAttributes, ReactNode } from "react";
import { cx, formatFCFA } from "../utils";
import { Icon, type IconName } from "./Icon";

/* --------------------------------- Card ---------------------------------- */

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "section" | "article" | "li";
  /** « surface » : gris clair sur fond blanc. « elevated » : blanc avec contour, pour un fond gris. */
  tone?: "surface" | "elevated";
  padding?: "none" | "sm" | "md" | "lg";
}

export function Card({ as: Tag = "div", tone = "elevated", padding = "md", className, ...rest }: CardProps) {
  return <Tag className={cx("bk-card", `bk-card--${tone}`, `bk-card--pad-${padding}`, className)} {...rest} />;
}

/* --------------------------------- Badge --------------------------------- */

export type BadgeTone = "neutral" | "info" | "success" | "warning" | "danger";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  icon?: IconName;
}

export function Badge({ tone = "neutral", icon, className, children, ...rest }: BadgeProps) {
  return (
    <span className={cx("bk-badge", `bk-badge--${tone}`, className)} {...rest}>
      {icon && <Icon name={icon} size="0.875rem" strokeWidth={2.25} />}
      {children}
    </span>
  );
}

/* ------------------------------ StatusBadge ------------------------------ */
/* Statuts du cahier des charges (A.5.1 et B.6). Un état = un libellé + une icône  */
/* + une couleur : jamais la couleur seule.                                        */

export type OrderStatus = "nouvelle" | "payee" | "en_preparation" | "expediee" | "livree" | "annulee" | "remboursee";
export type PaymentStatus = "en_attente" | "reussi" | "echoue" | "expire" | "rembourse";

const orderMap: Record<OrderStatus, { label: string; tone: BadgeTone; icon: IconName }> = {
  nouvelle: { label: "Nouvelle", tone: "info", icon: "info" },
  payee: { label: "Payée", tone: "success", icon: "check" },
  en_preparation: { label: "En préparation", tone: "neutral", icon: "product" },
  expediee: { label: "Expédiée", tone: "info", icon: "truck" },
  livree: { label: "Livrée", tone: "success", icon: "check" },
  annulee: { label: "Annulée", tone: "danger", icon: "close" },
  remboursee: { label: "Remboursée", tone: "neutral", icon: "wallet" },
};

const paymentMap: Record<PaymentStatus, { label: string; tone: BadgeTone; icon: IconName }> = {
  en_attente: { label: "En attente de paiement", tone: "warning", icon: "clock" },
  reussi: { label: "Paiement reçu", tone: "success", icon: "check" },
  echoue: { label: "Paiement échoué", tone: "danger", icon: "alert" },
  expire: { label: "Délai dépassé", tone: "danger", icon: "clock" },
  rembourse: { label: "Remboursé", tone: "neutral", icon: "wallet" },
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const s = orderMap[status];
  return <Badge tone={s.tone} icon={s.icon}>{s.label}</Badge>;
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const s = paymentMap[status];
  return <Badge tone={s.tone} icon={s.icon}>{s.label}</Badge>;
}

/* -------------------------------- Skeleton ------------------------------- */

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  width?: string | number;
  height?: string | number;
  shape?: "text" | "rect" | "circle";
}

/** Bloc de chargement. Décoratif : l'état « chargement » est annoncé par le conteneur (aria-busy). */
export function Skeleton({ width = "100%", height, shape = "text", className, style, ...rest }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cx("bk-skeleton", `bk-skeleton--${shape}`, className)}
      style={{ width, height: height ?? (shape === "text" ? "1em" : undefined), ...style }}
      {...rest}
    />
  );
}

/* ------------------------------- EmptyState ------------------------------ */
/* Un écran vide est une invitation à agir : on dit quoi faire, avec un bouton. */

export interface EmptyStateProps {
  icon?: IconName;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon = "bag", title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cx("bk-empty", className)}>
      <span className="bk-empty__icon"><Icon name={icon} size="1.75rem" /></span>
      <h3 className="bk-empty__title">{title}</h3>
      {description && <p className="bk-empty__desc">{description}</p>}
      {action && <div className="bk-empty__action">{action}</div>}
    </div>
  );
}

/* ------------------------------ Price ------------------------------------ */

export function Price({ amount, compareAt, className }: { amount: number; compareAt?: number; className?: string }) {
  return (
    <span className={cx("bk-price", className)}>
      <span className="bk-price__now">{formatFCFA(amount)}</span>
      {compareAt != null && compareAt > amount && (
        <s className="bk-price__was">
          <span className="bk-visually-hidden">Prix avant réduction : </span>
          {formatFCFA(compareAt)}
        </s>
      )}
    </span>
  );
}
