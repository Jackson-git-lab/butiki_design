import {
  forwardRef,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cx, parseAmount } from "../utils";
import { Icon } from "./Icon";

/* -------------------------------------------------------------------------- */
/* Field : libellé, aide et erreur reliés au contrôle (aria-describedby).      */
/* Le libellé est toujours visible : pas de « placeholder » qui sert de label. */
/* -------------------------------------------------------------------------- */

interface FieldShellProps {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
  children: ReactNode;
  className?: string;
}

function FieldShell({ id, label, hint, error, optional, children, className }: FieldShellProps) {
  return (
    <div className={cx("bk-field", error && "has-error", className)}>
      <label className="bk-field__label" htmlFor={id}>
        {label}
        {optional && <span className="bk-field__optional"> (facultatif)</span>}
      </label>
      {children}
      {error ? (
        <p className="bk-field__error" id={`${id}-error`}>
          <Icon name="alert" size="1rem" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="bk-field__hint" id={`${id}-hint`}>{hint}</p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, hint?: ReactNode, error?: ReactNode) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

interface CommonFieldProps {
  label: string;
  hint?: ReactNode;
  /** Message d'erreur : dit ce qui ne va pas et comment corriger. */
  error?: ReactNode;
  optional?: boolean;
  fieldClassName?: string;
}

/* ------------------------------- TextField -------------------------------- */

export interface TextFieldProps extends CommonFieldProps, Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  prefix?: ReactNode;
  suffix?: ReactNode;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, hint, error, optional, fieldClassName, prefix, suffix, id, className, required, ...rest },
  ref,
) {
  const autoId = useId();
  const fid = id ?? autoId;
  return (
    <FieldShell id={fid} label={label} hint={hint} error={error} optional={optional} className={fieldClassName}>
      <div className={cx("bk-input", rest.disabled && "is-disabled")}>
        {prefix && <span className="bk-input__affix">{prefix}</span>}
        <input
          ref={ref}
          id={fid}
          className={cx("bk-input__control", className)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(fid, hint, error)}
          required={required ?? !optional}
          {...rest}
        />
        {suffix && <span className="bk-input__affix">{suffix}</span>}
      </div>
    </FieldShell>
  );
});

/* ------------------------------- PhoneField ------------------------------- */

export interface PhoneFieldProps extends Omit<TextFieldProps, "type" | "prefix" | "inputMode"> {
  /** Indicatif pays. Lancement : Côte d'Ivoire (+225). */
  countryCode?: string;
}

/** Numéro de téléphone : clavier numérique, indicatif affiché, saisie libre des espaces. */
export const PhoneField = forwardRef<HTMLInputElement, PhoneFieldProps>(function PhoneField(
  { countryCode = "+225", autoComplete = "tel-national", ...rest },
  ref,
) {
  return (
    <TextField
      ref={ref}
      type="tel"
      inputMode="tel"
      autoComplete={autoComplete}
      prefix={<span className="bk-num">{countryCode}</span>}
      {...rest}
    />
  );
});

/* ------------------------------- PriceField ------------------------------- */

export interface PriceFieldProps extends Omit<TextFieldProps, "type" | "suffix" | "inputMode" | "value" | "defaultValue" | "onChange"> {
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (amount: number | null) => void;
}

const group = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

/** Prix en FCFA : clavier numérique, milliers séparés pendant la saisie, valeur entière renvoyée. */
export const PriceField = forwardRef<HTMLInputElement, PriceFieldProps>(function PriceField(
  { value, defaultValue, onValueChange, ...rest },
  ref,
) {
  const [inner, setInner] = useState<number | null>(defaultValue ?? null);
  const amount = value !== undefined ? value : inner;
  return (
    <TextField
      ref={ref}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      suffix="FCFA"
      className="bk-num"
      value={amount == null ? "" : group.format(amount)}
      onChange={(e) => {
        const next = parseAmount(e.target.value);
        if (value === undefined) setInner(next);
        onValueChange?.(next);
      }}
      {...rest}
    />
  );
});

/* -------------------------------- TextArea -------------------------------- */

export interface TextAreaProps extends CommonFieldProps, TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, hint, error, optional, fieldClassName, id, className, rows = 4, required, ...rest },
  ref,
) {
  const autoId = useId();
  const fid = id ?? autoId;
  return (
    <FieldShell id={fid} label={label} hint={hint} error={error} optional={optional} className={fieldClassName}>
      <div className={cx("bk-input", "bk-input--multiline", rest.disabled && "is-disabled")}>
        <textarea
          ref={ref}
          id={fid}
          rows={rows}
          className={cx("bk-input__control", className)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(fid, hint, error)}
          required={required ?? !optional}
          {...rest}
        />
      </div>
    </FieldShell>
  );
});

/* --------------------------------- Select --------------------------------- */
/* Sélecteur natif : le plus léger, et le menu du système est le plus lisible  */
/* et le plus accessible sur Android d'entrée de gamme.                        */

export interface SelectOption { value: string; label: string; disabled?: boolean }

export interface SelectProps extends CommonFieldProps, Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  options: SelectOption[];
  /** Première ligne non sélectionnable, ex. « Choisir une ville ». */
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, hint, error, optional, fieldClassName, id, className, options, placeholder, required, defaultValue, value, ...rest },
  ref,
) {
  const autoId = useId();
  const fid = id ?? autoId;
  const controlled = value !== undefined;
  return (
    <FieldShell id={fid} label={label} hint={hint} error={error} optional={optional} className={fieldClassName}>
      <div className={cx("bk-input", "bk-input--select", rest.disabled && "is-disabled")}>
        <select
          ref={ref}
          id={fid}
          className={cx("bk-input__control", className)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(fid, hint, error)}
          required={required ?? !optional}
          {...(controlled ? { value } : { defaultValue: defaultValue ?? (placeholder ? "" : undefined) })}
          {...rest}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>
          ))}
        </select>
        <Icon name="chevronDown" className="bk-input__chevron" />
      </div>
    </FieldShell>
  );
});

/* ------------------------- Checkbox, Radio, Switch ------------------------ */

export interface ChoiceProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: ReactNode;
  description?: ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, ChoiceProps>(function Checkbox(
  { label, description, id, className, ...rest },
  ref,
) {
  const autoId = useId();
  const fid = id ?? autoId;
  return (
    <div className={cx("bk-choice", className)}>
      <span className="bk-choice__box bk-choice__box--check">
        <input ref={ref} id={fid} type="checkbox" aria-describedby={description ? `${fid}-desc` : undefined} {...rest} />
        <span className="bk-choice__mark" aria-hidden="true"><Icon name="check" size="0.875rem" strokeWidth={2.5} /></span>
      </span>
      <span className="bk-choice__text">
        <label htmlFor={fid}>{label}</label>
        {description && <span id={`${fid}-desc`} className="bk-choice__desc">{description}</span>}
      </span>
    </div>
  );
});

export const Radio = forwardRef<HTMLInputElement, ChoiceProps>(function Radio(
  { label, description, id, className, ...rest },
  ref,
) {
  const autoId = useId();
  const fid = id ?? autoId;
  return (
    <div className={cx("bk-choice", className)}>
      <span className="bk-choice__box bk-choice__box--radio">
        <input ref={ref} id={fid} type="radio" aria-describedby={description ? `${fid}-desc` : undefined} {...rest} />
        <span className="bk-choice__mark" aria-hidden="true" />
      </span>
      <span className="bk-choice__text">
        <label htmlFor={fid}>{label}</label>
        {description && <span id={`${fid}-desc`} className="bk-choice__desc">{description}</span>}
      </span>
    </div>
  );
});

export interface RadioGroupProps {
  legend: string;
  name: string;
  options: Array<{ value: string; label: ReactNode; description?: ReactNode; disabled?: boolean }>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  error?: ReactNode;
  /** « card » : chaque option dans une carte cliquable (moyens de paiement, offres). */
  appearance?: "list" | "card";
}

export function RadioGroup({ legend, name, options, value, defaultValue, onChange, error, appearance = "list" }: RadioGroupProps) {
  const errId = useId();
  return (
    <fieldset className={cx("bk-radiogroup", `bk-radiogroup--${appearance}`, error && "has-error")} aria-describedby={error ? errId : undefined}>
      <legend className="bk-field__label">{legend}</legend>
      <div className="bk-radiogroup__items">
        {options.map((o) => (
          <Radio
            key={o.value}
            name={name}
            value={o.value}
            label={o.label}
            description={o.description}
            disabled={o.disabled}
            className={appearance === "card" ? "bk-choice--card" : undefined}
            {...(value !== undefined ? { checked: value === o.value } : { defaultChecked: defaultValue === o.value })}
            onChange={(e) => e.target.checked && onChange?.(o.value)}
          />
        ))}
      </div>
      {error && (
        <p className="bk-field__error" id={errId}>
          <Icon name="alert" size="1rem" />
          <span>{error}</span>
        </p>
      )}
    </fieldset>
  );
}

export const Switch = forwardRef<HTMLInputElement, ChoiceProps>(function Switch(
  { label, description, id, className, ...rest },
  ref,
) {
  const autoId = useId();
  const fid = id ?? autoId;
  return (
    <div className={cx("bk-switch", className)}>
      <span className="bk-choice__text">
        <label htmlFor={fid}>{label}</label>
        {description && <span id={`${fid}-desc`} className="bk-choice__desc">{description}</span>}
      </span>
      <span className="bk-switch__track">
        <input ref={ref} id={fid} type="checkbox" role="switch" aria-describedby={description ? `${fid}-desc` : undefined} {...rest} />
        <span className="bk-switch__ui" aria-hidden="true"><span className="bk-switch__thumb" /></span>
      </span>
    </div>
  );
});
