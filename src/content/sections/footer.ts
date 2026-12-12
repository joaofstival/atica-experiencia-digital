/**
 * Fechamento: rodapé, créditos, 404 e rótulo curto do selo — dono: S5.
 */
export const demoBadgeContent = {
  /** texto do chip no celular; no desktop aparece brand.demo.notice */
  short: "Demo",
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
