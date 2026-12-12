/**
 * Resumo do pedido de demonstração guardado só nesta aba (sessionStorage), para a tela de
 * confirmação sobreviver a um recarregamento. NENHUM dado pessoal entra aqui.
 */
export interface DemoOrder {
  number: string;
  fulfillment: "entrega" | "retirada";
  paymentId: string;
  total: number;
  items: { name: string; quantity: number }[];
  /** momento do envio, para o status continuar de onde parou */
  startedAt: number;
}

const KEY = "atica-pedido-demo";

/** Chamada no envio (nunca no render): gera o número e marca a hora. */
export function saveOrder(data: Omit<DemoOrder, "number" | "startedAt">) {
  const order: DemoOrder = {
    ...data,
    number: String(1000 + Math.floor(Math.random() * 9000)),
    startedAt: Date.now(),
  };
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(order));
  } catch {
    // sem sessionStorage o resumo fica só na memória
  }
  memory = order;
}

let memory: DemoOrder | null = null;

export function readOrder(): DemoOrder | null {
  if (memory) return memory;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    memory = raw ? (JSON.parse(raw) as DemoOrder) : null;
  } catch {
    memory = null;
  }
  return memory;
}
