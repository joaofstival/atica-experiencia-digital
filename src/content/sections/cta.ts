/**
 * CTA final e fechamento (footer, créditos, 404) — dono: S5.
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

export const footerContent = {
  address: "Onde",
  hours: "Quando",
  contact: "Contato",
  social: "Redes",
  nav: "Ir para",
  credits: "Créditos das imagens",
  top: "Voltar ao topo",
  placeholder: "perfil de demonstração",
  contactNote: "Telefone e e-mail de demonstração",
};

export const creditsContent = {
  title: "Créditos",
  lead: "Fotos e vídeo desta demonstração são provisórios. Vêm de bancos de imagens com licença de uso comercial e serão trocados pelas fotos da casa de verdade.",
  note: "As licenças não exigem atribuição. A gente credita mesmo assim.",
  back: "Voltar ao início",
  open: "Ver na fonte",
  count: "{n} mídias",
  /** nomes das áreas do conteúdo, na ordem em que aparecem */
  areas: {
    hero: "Abertura",
    manifesto: "A Casa",
    build: "Montagem",
    products: "Cardápio",
    showcase: "Assinaturas",
    ingredients: "Ingredientes",
    processContent: "Preparo",
    campaign: "Campanha",
    sidesContent: "Acompanha",
    pizzaContent: "ATIÇA Forno",
    testimonials: "Depoimentos",
    cta: "Fechamento",
    checkout: "Pedido",
    brand: "Marca",
  } as Record<string, string>,
};

export const notFoundContent = {
  code: "Erro 404",
  title: "Alguém pegou essa fatia.",
  text: "A página que você procurava saiu do cardápio. O resto da pizza continua aqui.",
  menu: "Ver o que está na chapa",
  home: "Voltar ao início",
};
