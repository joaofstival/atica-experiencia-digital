/**
 * Textos e regras do pedido simulado — dono: S4.
 * Nenhuma integração real. Nada de campos de cartão.
 */
export type FulfillmentId = "entrega" | "retirada";

export interface CheckoutContent {
  paymentMethods: { id: string; label: string; note?: string }[];
  statusSteps: { id: string; label: string; seconds: number; note?: string }[];
  warning: string;
}

export const checkout = {
  paymentMethods: [
    { id: "pix", label: "Pix (simulado)", note: "Nenhuma chave é gerada." },
    { id: "cartao-entrega", label: "Cartão na entrega (simulado)", note: "Nenhum dado de cartão é pedido." },
    { id: "dinheiro", label: "Dinheiro", note: "Só para mostrar a escolha." },
  ],
  statusSteps: [
    { id: "recebido", label: "Recebido", seconds: 4, note: "A comanda entrou na cozinha." },
    { id: "chapa", label: "Na chapa", seconds: 8, note: "Bola de carne prensada, crosta subindo." },
    { id: "montando", label: "Montando", seconds: 6, note: "Pão, queijo, molho. Fecha e embrulha." },
    { id: "saiu", label: "Saiu para entrega", seconds: 0, note: "A caminho, ainda quente." },
  ],
  warning: "Pedido de demonstração: nada é enviado. Não use dados reais.",

  /** último status quando o pedido é para retirar */
  pickupReady: { label: "Pronto para retirar", note: "Te espera no balcão." },
  pickupEtaMinutes: [20, 30] as [number, number],

  title: "Fechar pedido",
  stepLabel: "Passo {n} de {total}",
  steps: ["Entrega", "Seus dados", "Pagamento"],
  fulfillment: {
    legend: "Como você quer receber?",
    options: [
      { id: "entrega" as FulfillmentId, label: "Entrega", note: "Levamos até você" },
      { id: "retirada" as FulfillmentId, label: "Retirada", note: "Busque no balcão, sem taxa" },
    ],
  },
  details: {
    legend: "Quem vai matar essa fome?",
    hint: "Invente: estes dados não são salvos nem enviados.",
    fields: {
      name: { label: "Nome", placeholder: "Pessoa de Teste", error: "Diga um nome para chamar o pedido." },
      phone: { label: "Telefone", placeholder: "(00) 90000-0000", error: "Informe um telefone com DDD (10 ou 11 números)." },
      street: { label: "Rua e número", placeholder: "Rua Imaginária, 10", error: "Falta a rua e o número." },
      district: { label: "Bairro", placeholder: "Bairro Teste", error: "Falta o bairro." },
      complement: { label: "Complemento (opcional)", placeholder: "Apto, bloco, referência", error: "" },
    },
  },
  payment: {
    legend: "Como prefere pagar?",
    hint: "É só a escolha. Nada é cobrado.",
    error: "Escolha uma forma de pagamento.",
  },
  actions: { next: "Continuar", back: "Voltar", submit: "Enviar pedido · {price}", sending: "Mandando para a chapa…" },
  summary: {
    title: "Sua comanda",
    edit: "Editar comanda",
    eta: "Tempo estimado (demo)",
    etaValue: "{min} a {max} min",
    pickup: "Retirada",
    free: "grátis",
  },
  minOrder: "Pedido mínimo para entrega: {min}. Faltam {missing}.",
  minOrderFix: "Adicione mais um item ou escolha retirada.",
  empty: { title: "Sua comanda está vazia", text: "A chapa já está quente. Escolha o primeiro.", action: "Ver o cardápio" },
  loading: "Abrindo a comanda…",
  confirmation: {
    seal: "pedido de demonstração",
    stampText: "PEDIDO DE DEMONSTRAÇÃO · NADA SERÁ ENTREGUE · ",
    title: "Pedido",
    numberLabel: "Pedido nº",
    progressLabel: "Andamento do pedido (simulado)",
    itemsTitle: "O que está na chapa",
    paymentLabel: "Pagamento",
    again: "Pedir de novo",
    home: "Voltar ao início",
    none: { title: "Nenhum pedido por aqui", text: "Faça um pedido de demonstração para acompanhar o status." },
  },
} satisfies CheckoutContent & Record<string, unknown>;
