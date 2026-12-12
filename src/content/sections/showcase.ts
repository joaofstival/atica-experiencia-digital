/**
 * Vitrine das 5 assinaturas — dono: S3.
 * A ordem dos produtos vem daqui; os dados de cada produto vêm de content/menu/burgers.ts.
 */
export interface ShowcaseContent {
  title: string;
  intro: string;
  productIds: string[];
}

export const showcase: ShowcaseContent = {
  title: "Assinaturas",
  intro: "", // TODO(S3)
  productIds: ["o-atica", "brasa-negra", "derrete", "horta-bruta", "fogo-alto"],
};
