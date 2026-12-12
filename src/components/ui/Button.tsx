/**
 * Botão da marca — API final da Fase 0. Dono: S4 (pode refinar visual e animação sem mudar as props).
 *
 * - Com `href` vira <Link> (interno) ou <a target="_blank"> (externo/mailto/tel).
 * - `variant`: "primary" (cheddar), "ghost" (contorno), "ticket" (comanda, mono, borda picotada).
 * - `cursor`: rótulo do cursor customizado ao passar o mouse (vira data-cursor).
 */
import clsx from "clsx";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "ghost" | "ticket";
type Size = "md" | "lg";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  cursor?: string;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = CommonProps & {
  href: string;
  /** força abrir fora do site (padrão: detecta http/mailto/tel) */
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type NativeButtonProps = CommonProps & { href?: undefined } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "className" | "children"
  >;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const OWN_PROPS = new Set(["variant", "size", "cursor", "className", "children", "href", "external"]);

function nativeProps(props: object): Record<string, unknown> {
  return Object.fromEntries(Object.entries(props).filter(([key]) => !OWN_PROPS.has(key)));
}

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", cursor, className, children } = props;
  const cls = clsx(styles.button, styles[variant], styles[size], className);
  const inner = <span className={styles.label}>{children}</span>;

  if (props.href !== undefined) {
    const rest = nativeProps(props) as AnchorHTMLAttributes<HTMLAnchorElement>;
    const isExternal = props.external ?? /^(https?:|mailto:|tel:)/.test(props.href);
    if (isExternal) {
      return (
        <a href={props.href} className={cls} data-cursor={cursor} target="_blank" rel="noreferrer" {...rest}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={props.href} className={cls} data-cursor={cursor} {...rest}>
        {inner}
      </Link>
    );
  }

  const rest = nativeProps(props) as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={cls} data-cursor={cursor} {...rest}>
      {inner}
    </button>
  );
}
