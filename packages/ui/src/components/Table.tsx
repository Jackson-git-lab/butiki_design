import type { ReactNode } from "react";
import { cx } from "../utils";
import { Icon } from "./Icon";

/*
 * Données en liste. Deux présentations à partir des mêmes colonnes :
 *  - écran étroit (< 768 px) : une ligne = une carte lisible, sans défilement horizontal ;
 *  - écran large : vrai tableau, en-tête collant, défilement horizontal dans sa boîte.
 * Les colonnes marquées « primary » forment le titre de la carte sur mobile.
 */

export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  align?: "start" | "end";
  /** Titre de la carte sur mobile (une ou deux colonnes). */
  primary?: boolean;
  /** Masquée sur mobile (information secondaire). */
  hideOnMobile?: boolean;
}

export interface DataTableProps<T> {
  caption: string;
  columns: Array<Column<T>>;
  rows: T[];
  rowKey: (row: T) => string;
  /** Lien de détail de la ligne : toute la carte / ligne devient cliquable. */
  rowHref?: (row: T) => string;
  /** Contenu affiché quand rows est vide (EmptyState). */
  empty?: ReactNode;
  loading?: boolean;
}

export function DataTable<T>({ caption, columns, rows, rowKey, rowHref, empty, loading }: DataTableProps<T>) {
  if (!loading && rows.length === 0 && empty) return <>{empty}</>;
  const primary = columns.filter((c) => c.primary);
  const secondary = columns.filter((c) => !c.primary && !c.hideOnMobile);

  return (
    <div className={cx("bk-table", loading && "is-loading")} aria-busy={loading || undefined}>
      {/* Mobile : liste de cartes */}
      <ul className="bk-table__cards" aria-label={caption}>
        {rows.map((r) => {
          const href = rowHref?.(r);
          const inner = (
            <>
              <div className="bk-table__cardhead">
                {primary.map((c) => (
                  <span key={c.key} className={cx("bk-table__primary", c.align === "end" && "is-end")}>{c.cell(r)}</span>
                ))}
                {href && <Icon name="chevronRight" className="bk-table__chevron" />}
              </div>
              {secondary.length > 0 && (
                <dl className="bk-table__meta">
                  {secondary.map((c) => (
                    <div key={c.key}>
                      <dt>{c.header}</dt>
                      <dd>{c.cell(r)}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </>
          );
          return (
            <li key={rowKey(r)} className={cx("bk-table__card", !href && "is-static")}>
              {href ? <a href={href} className="bk-table__cardlink">{inner}</a> : inner}
            </li>
          );
        })}
      </ul>

      {/* Écran large : tableau */}
      <div className="bk-table__scroll" role="region" aria-label={caption} tabIndex={0}>
        <table>
          <caption className="bk-visually-hidden">{caption}</caption>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" className={cx(c.align === "end" && "is-end")}>{c.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const href = rowHref?.(r);
              return (
                <tr key={rowKey(r)} className={cx(href && "is-link")}>
                  {columns.map((c, i) => (
                    <td key={c.key} className={cx(c.align === "end" && "is-end")}>
                      {href && i === 0 ? <a href={href} className="bk-table__rowlink">{c.cell(r)}</a> : c.cell(r)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
