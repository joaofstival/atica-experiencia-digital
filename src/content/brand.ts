/**
 * Marca e dados do estabelecimento.
 * Dono após a Fase 0: S5 (Footer, CTA, contato). As outras sessões só leem.
 *
 * ATIÇA é uma marca FICTÍCIA criada para demonstração. Endereço, telefone,
 * e-mail, horários e links são placeholders — trocar pelos dados do cliente.
 */
import type { Brand } from "./types";

const palette = {
  carvao: "#14100D",
  fuligem: "#2B211B",
  papel: "#F1E8D8",
  brasa: "#FF4F1A",
  cheddar: "#F6A800",
  picles: "#A4B93B",
  // paleta Forno (pizzaria)
  farinha: "#F4EEE3",
  tomate: "#C42A1C",
  manjericao: "#2F5B36",
  lenha: "#1B1511",
} as const;

export const brand: Brand = {
  name: "ATIÇA",
  shortName: "Atiça",
  tagline: "A fome é uma brasa. A gente só atiça.",
  description:
    "Smash burger de chapa quente. Marca fictícia criada para demonstrar uma experiência digital para restaurantes.",
  logo: { wordmark: "ATIÇA", alt: "ATIÇA" },
  palette,
  themes: {
    carvao: {
      bg: palette.carvao,
      fg: palette.papel,
      muted: "#B3A594",
      accent: palette.cheddar,
      accent2: palette.brasa,
      surface: palette.fuligem,
      line: "rgba(241, 232, 216, 0.16)",
    },
    papel: {
      bg: palette.papel,
      fg: palette.carvao,
      muted: "#5F5246",
      accent: palette.brasa,
      accent2: palette.cheddar,
      surface: "#E7DAC3",
      line: "rgba(20, 16, 13, 0.16)",
    },
    brasa: {
      bg: palette.brasa,
      fg: palette.carvao,
      muted: "#4A1606",
      accent: palette.papel,
      accent2: palette.cheddar,
      surface: "#E8410F",
      line: "rgba(20, 16, 13, 0.22)",
    },
    cheddar: {
      bg: palette.cheddar,
      fg: palette.carvao,
      muted: "#4F3700",
      accent: palette.carvao,
      accent2: palette.brasa,
      surface: "#E79C00",
      line: "rgba(20, 16, 13, 0.22)",
    },
    picles: {
      bg: "#E2E5C7",
      fg: palette.carvao,
      muted: "#4C5226",
      accent: "#55691A",
      accent2: palette.brasa,
      surface: "#D5DAB3",
      line: "rgba(20, 16, 13, 0.16)",
    },
    forno: {
      bg: palette.farinha,
      fg: palette.lenha,
      muted: "#65574B",
      accent: palette.tomate,
      accent2: palette.manjericao,
      surface: "#EAE0D0",
      line: "rgba(27, 21, 17, 0.16)",
    },
    lenha: {
      bg: palette.lenha,
      fg: palette.farinha,
      muted: "#B7A898",
      accent: "#E8553F",
      accent2: "#7FA77E",
      surface: "#2A211B",
      line: "rgba(244, 238, 227, 0.16)",
    },
  },
  defaultTheme: "carvao",
  locale: "pt-BR",
  currency: "BRL",
  contact: {
    phone: "(00) 0000-0000",
    whatsapp: "",
    email: "contato@atica.demo",
  },
  address: {
    street: "Rua da Brasa, 220",
    district: "Bairro Demonstração",
    city: "Cidade Fictícia",
    state: "UF",
    zip: "00000-000",
  },
  hours: [
    { days: [2, 3, 4], open: "18:00", close: "23:30", label: "Ter a Qui" },
    { days: [5, 6], open: "18:00", close: "00:30", label: "Sex e Sáb" },
    { days: [0], open: "12:00", close: "23:00", label: "Dom" },
  ],
  social: [
    { id: "instagram", label: "Instagram", url: "#" },
    { id: "tiktok", label: "TikTok", url: "#" },
  ],
  orderLinks: [
    { id: "site", label: "Pedir pelo site", url: "/cardapio", kind: "site" },
    { id: "whatsapp", label: "WhatsApp", url: "#", kind: "whatsapp", demo: true },
    { id: "retirada", label: "Retirar no balcão", url: "/cardapio", kind: "retirada" },
    { id: "delivery", label: "App de delivery", url: "#", kind: "delivery", demo: true },
  ],
  delivery: { fee: 799, minOrder: 3000, etaMinutes: [35, 50] },
  demo: {
    enabled: true,
    notice: "Marca fictícia · demonstração",
    detail:
      "ATIÇA é uma marca criada para demonstrar o conceito. Produtos, preços, endereço, horários e depoimentos são inventados, e nenhum pedido é cobrado ou entregue. As fotos são provisórias, de bancos de imagem (veja /creditos).",
  },
  studio: { name: "Estúdio de demonstração", url: "#" },
  seo: {
    title: "ATIÇA · smash burger (demonstração)",
    description:
      "Experiência digital imersiva para restaurantes: smash burger de chapa quente, pedido simulado e adaptação para pizzaria. Marca fictícia.",
  },
};
