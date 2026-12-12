"use client";
/**
 * Adicionar à comanda a partir de qualquer seção. Dono: S4.
 *
 *   const addToCart = useAddToCart();
 *   <button onClick={(e) => addToCart({ productId: "o-atica" }, { source: photoRef.current })}>Quero esse</button>
 *
 * Faz três coisas: adiciona a linha, dispara o voo até a comanda e anuncia o aviso.
 */
import { useCallback } from "react";
import { assetUrl } from "@/components/media/Media";
import { notify } from "@/components/ui/notify";
import { getProduct } from "@/content/menu";
import { fill, ui } from "@/content/ui";
import { useCart, type CartLineInput } from "@/lib/cart/store";
import { defaultSelections } from "./defaults";
import { flyToCart } from "./fly-to-cart";

export interface AddToCartOptions {
  /** elemento de onde a foto sai voando */
  source?: HTMLElement | null;
  /** imagem do voo (padrão: foto do produto) */
  image?: string;
  /** não mostrar aviso */
  silent?: boolean;
  /** abrir a comanda depois de adicionar */
  openCart?: boolean;
}

export function useAddToCart() {
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);

  return useCallback(
    (input: CartLineInput, options: AddToCartOptions = {}): string | null => {
      const product = getProduct(input.productId);
      if (!product) {
        console.warn(`[comanda] produto desconhecido: ${input.productId}`);
        return null;
      }
      // sem escolhas, valem as padrão: todo "+" gera a mesma linha do detalhe
      const lineId = add({ ...input, selections: input.selections ?? defaultSelections(product) });
      void flyToCart(options.source, {
        image: options.image ?? assetUrl(product.cutout ?? product.image),
        round: !options.image && !product.cutout,
      });
      if (!options.silent) notify(fill(ui.cart.added, { name: product.name }));
      if (options.openCart) open();
      return lineId;
    },
    [add, open],
  );
}
