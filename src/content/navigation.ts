/**
 * Navegação principal (header e footer) — dono: S1.
 * Links com "#" apontam para ids de seção definidos em content/sections.ts.
 */
export interface NavItem {
  label: string;
  href: string;
}

export const navigation: NavItem[] = [
  { label: "Cardápio", href: "/cardapio" },
  { label: "A Casa", href: "/#a-casa" },
  { label: "Forno", href: "/#forno" },
  { label: "Pedir", href: "/#pedir" },
];
