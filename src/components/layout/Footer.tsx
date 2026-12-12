/**
 * Footer completo. Dono: S5.
 *
 * Fase 0: versão funcional mínima, com todos os dados vindos de content/brand.ts e
 * content/navigation.ts. S5 implementa: wordmark gigante que se estica quando a página
 * chega ao fim, composição editorial, link para /creditos.
 */
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { brand } from "@/content/brand";
import { navigation } from "@/content/navigation";
import styles from "./Footer.module.css";

export function Footer() {
  const { address, contact, hours, social } = brand;
  return (
    <footer className={styles.footer} data-theme="carvao">
      <div className={styles.grid}>
        <div>
          <h2 className={styles.label}>Endereço</h2>
          <address className={styles.text}>
            {address.street}
            <br />
            {address.district} · {address.city}/{address.state}
          </address>
        </div>
        <div>
          <h2 className={styles.label}>Horários</h2>
          <ul className={styles.text} role="list">
            {hours.map((slot) => (
              <li key={slot.label}>
                {slot.label} · {slot.open}–{slot.close}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={styles.label}>Contato</h2>
          <p className={styles.text}>
            {contact.phone}
            <br />
            {contact.email}
          </p>
        </div>
        <div>
          <h2 className={styles.label}>Redes</h2>
          <ul className={styles.text} role="list">
            {social.map((item) => (
              <li key={item.id}>
                <a href={item.url}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Rodapé">
          <h2 className={styles.label}>Navegar</h2>
          <ul className={styles.text} role="list">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/creditos">Créditos das imagens</Link>
            </li>
          </ul>
        </nav>
      </div>
      <p className={styles.demo}>
        {brand.demo.notice}. {brand.demo.detail}
      </p>
      <Logo className={styles.wordmark} decorative />
    </footer>
  );
}
