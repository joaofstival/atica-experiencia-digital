/**
 * Voo da foto do produto até a comanda. API final da Fase 0; dono: S4.
 *
 * Contrato: `source` é o elemento de onde a foto sai (a foto do produto); o destino é o
 * elemento com [data-cart-target] (o botão Comanda do header). A Promise resolve quando
 * a animação termina (ou na hora, com movimento reduzido).
 *
 * Fase 0: não anima — apenas resolve.
 */
export interface FlyToCartOptions {
  /** URL da imagem que voa (padrão: a imagem dentro de `source`) */
  image?: string;
}

export function flyToCart(source: HTMLElement | null | undefined, options: FlyToCartOptions = {}): Promise<void> {
  void source;
  void options;
  return Promise.resolve();
}
