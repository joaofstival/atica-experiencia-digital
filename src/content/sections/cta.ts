/**
 * CTA final — dono: S5.
 * Os canais de pedido vêm de brand.orderLinks.
 */
export interface CtaContent {
  title: string;
  subtitle: string;
  buttonLabel: string;
  /** rótulo do botão quando já há itens na comanda */
  buttonLabelWithCart: string;
  href: string;
  checkoutHref: string;
  channelsTitle: string;
  channelNotes: Record<"site" | "whatsapp" | "delivery" | "retirada", string>;
  demoChannel: string;
  status: {
    open: string;
    closed: string;
    closesAt: string;
    opensAt: string;
    today: string;
    tomorrow: string;
    weekdays: string[];
    note: string;
    loading: string;
  };
}

export const cta: CtaContent = {
  title: "Fome acesa?",
  subtitle: "Aperta o burger. O resto a chapa resolve.",
  buttonLabel: "Pedir agora",
  buttonLabelWithCart: "Fechar a comanda",
  href: "/cardapio",
  checkoutHref: "/pedido",
  channelsTitle: "Por onde pedir",
  channelNotes: {
    site: "Pedido simulado, direto no cardápio",
    whatsapp: "Espaço para o número da casa",
    delivery: "Espaço para o app parceiro",
    retirada: "Retirada simulada, sem taxa",
  },
  demoChannel: "Demonstração · canal desligado",
  status: {
    open: "Aberto agora",
    closed: "Fechado",
    closesAt: "fecha às {time}",
    opensAt: "abre {day} às {time}",
    today: "hoje",
    tomorrow: "amanhã",
    weekdays: ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"],
    note: "Horários ilustrativos",
    loading: "Conferindo o horário…",
  },
};
