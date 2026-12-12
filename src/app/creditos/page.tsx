/**
 * /creditos — créditos de todas as fotos e vídeos. Dono: S5.
 * A lista é montada sozinha a partir de src/content (todo ImageAsset/VideoAsset com `credit`).
 */
import type { Metadata } from "next";
import { siteContent } from "@/content";
import { brand } from "@/content/brand";
import { collectCredits } from "@/lib/credits";
import styles from "./creditos.module.css";

export const metadata: Metadata = { title: "Créditos das imagens" };

export default function CreditosPage() {
  const credits = collectCredits(siteContent);
  return (
    <div className={styles.page} data-theme="papel">
      <h1 className="t-display">Créditos</h1>
      <p className={styles.intro}>
        {brand.demo.notice}. As fotos e vídeos abaixo são provisórios, vêm de bancos de imagens com licença de
        uso comercial e serão trocados pelas fotos do cliente.
      </p>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Autor</th>
            <th scope="col">Fonte</th>
            <th scope="col">Licença</th>
            <th scope="col">Onde aparece</th>
          </tr>
        </thead>
        <tbody>
          {credits.map((credit) => (
            <tr key={credit.url}>
              <td>
                <a href={credit.url} target="_blank" rel="noreferrer">
                  {credit.author}
                </a>
              </td>
              <td>{credit.source}</td>
              <td>{credit.license}</td>
              <td>{credit.usedIn.join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
