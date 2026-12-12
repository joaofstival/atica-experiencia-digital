/**
 * Textos de interface (microcopy) — dono: S4.
 * Ficam aqui para que outro cliente possa trocar o vocabulário (ex.: "Comanda" → "Pedido")
 * sem mexer nos componentes. Use {name}, {n} como marcadores.
 */
export const ui = {
  skipLink: "Pular para o conteúdo",
  cart: {
    title: "Comanda",
    open: "Abrir comanda",
    close: "Fechar comanda",
    empty: "Comanda vazia. A chapa já está quente.",
    browse: "Ver o cardápio",
    itemsLabel: "{n} itens",
    itemLabel: "1 item",
    subtotal: "Subtotal",
    deliveryFee: "Entrega (demo)",
    total: "Total",
    checkout: "Fechar pedido",
    remove: "Tirar da comanda",
    increase: "Mais um",
    decrease: "Menos um",
    added: "{name} na comanda",
    demoNote: "Pedido de demonstração: nada é cobrado nem entregue.",
    slip: "via de demonstração · não é documento fiscal",
    minOrder: "Faltam {price} para o pedido mínimo de entrega.",
    upsell: "Falta a bebida?",
    upsellAdd: "Adicionar {name} · {price}",
    status: "Comanda: {items}. Total {price}.",
    statusEmpty: "Comanda vazia.",
    emptySuggestion: "Começa pelo da casa",
  },
  product: {
    add: "Quero esse",
    addWithPrice: "Adicionar · {price}",
    quantity: "Quantidade",
    ingredients: "Vai no lanche",
    highlights: "Por que pedir",
    details: "Ver detalhes",
    back: "Voltar ao cardápio",
  },
  menu: {
    title: "Cardápio",
    intro: "Cardápio curto, feito na hora. Preços ilustrativos.",
  },
} as const;

/** Troca {chave} pelos valores informados. */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
