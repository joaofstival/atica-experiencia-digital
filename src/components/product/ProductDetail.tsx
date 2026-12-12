"use client";
/**
 * Detalhe do produto com personalização. Dono: S3.
 *
 * Fase 0: versão mínima (foto, descrição, ingredientes, quantidade, adicionar).
 * S3 implementa: ponto da carne (optionGroups), itens a retirar (removable), adicionais com
 * preço (addons), observação, preço ao vivo (lib/cart/pricing → unitPrice), versão em painel
 * (@modal) com transição de elemento compartilhado a partir da foto.
 */
import { useRef, useState } from "react";
import { useAddToCart } from "@/components/cart/useAddToCart";
import { Media } from "@/components/media/Media";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/content/types";
import { fill, ui } from "@/content/ui";
import { MAX_QUANTITY } from "@/lib/cart/store";
import { formatMoney } from "@/lib/format";
import styles from "./ProductDetail.module.css";

export function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const photo = useRef<HTMLDivElement>(null);
  const addToCart = useAddToCart();

  return (
    <article className={styles.detail} data-theme={product.theme ?? "papel"}>
      <div ref={photo} className={styles.photo}>
        <Media asset={product.image} sizes="(min-width: 1024px) 50vw, 100vw" fill preload />
      </div>
      <div className={styles.info}>
        <p className="t-mono">{product.tagline}</p>
        <h1 className={`t-display ${styles.name}`}>{product.name}</h1>
        <p className={styles.description}>{product.description}</p>
        <h2 className="t-mono">{ui.product.ingredients}</h2>
        <ul className={styles.ingredients}>
          {product.ingredients.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className={styles.buy}>
          <div className={styles.qty} role="group" aria-label={ui.product.quantity}>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label={ui.cart.decrease}
            >
              −
            </button>
            <output aria-live="polite">{quantity}</output>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
              aria-label={ui.cart.increase}
            >
              +
            </button>
          </div>
          <Button
            size="lg"
            onClick={() => addToCart({ productId: product.id, quantity }, { source: photo.current })}
          >
            {fill(ui.product.addWithPrice, { price: formatMoney(product.price * quantity) })}
          </Button>
        </div>
      </div>
    </article>
  );
}
