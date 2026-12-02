import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils";
import { Icon, type IconName } from "./Icon";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Occupe toute la largeur : usage par défaut pour l'action principale d'un écran mobile. */
  block?: boolean;
  /** Bloque le bouton et affiche un indicateur ; le libellé reste lisible pour l'accessibilité. */
  loading?: boolean;
  /** Libellé annoncé pendant le chargement, ex. « Paiement en cours ». */
  loadingLabel?: string;
  iconStart?: IconName;
  iconEnd?: IconName;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", block, loading, loadingLabel, iconStart, iconEnd, className, children, disabled, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx("bk-btn", `bk-btn--${variant}`, `bk-btn--${size}`, block && "bk-btn--block", loading && "is-loading", className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <Spinner className="bk-btn__spinner" />}
      <span className="bk-btn__content">
        {iconStart && <Icon name={iconStart} size="1.25em" />}
        <span>{children}</span>
        {iconEnd && <Icon name={iconEnd} size="1.25em" />}
      </span>
      {loading && loadingLabel && <span className="bk-visually-hidden" role="status">{loadingLabel}</span>}
    </button>
  );
});

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  icon: IconName;
  /** Obligatoire : l'icône seule ne dit rien à un lecteur d'écran. */
  label: string;
  variant?: "plain" | "filled";
  size?: ButtonSize;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, variant = "plain", size = "md", className, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cx("bk-iconbtn", `bk-iconbtn--${variant}`, `bk-iconbtn--${size}`, className)}
      {...rest}
    >
      <Icon name={icon} size={size === "lg" ? "1.5rem" : "1.25rem"} />
    </button>
  );
});

export function Spinner({ className, label }: { className?: string; label?: string }) {
  return (
    <span className={cx("bk-spinner", className)} role={label ? "status" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <svg viewBox="0 0 24 24" width="1.25em" height="1.25em" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}
