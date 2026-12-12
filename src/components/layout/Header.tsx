/**
 * Header minimalista. Dono: S1.
 *
 * Fase 0: versão estática mínima. S1 implementa: some ao descer e volta ao subir,
 * cor acompanhando o tema da seção (html[data-page-theme] e --page-fg), microinterações.
 * Se usar usePathname aqui, envolva o componente que usa em <Suspense> (cacheComponents).
 */
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { CartButton } from "@/components/cart/CartButton";
import { brand } from "@/content/brand";
import { navigation } from "@/content/navigation";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.home} aria-label={`${brand.name}, início`}>
        <Logo decorative />
      </Link>
      <nav aria-label="Principal" className={styles.nav}>
        <ul role="list">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <CartButton />
    </header>
  );
}
