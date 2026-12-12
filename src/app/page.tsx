/**
 * Home: a página como um filme (Fase 0 — não editar nas sessões).
 *
 * A ordem, o tema e as costuras vêm de content/sections.ts. Para tirar uma seção de um
 * cliente, remova-a de lá. Cada id abaixo aponta para o componente da seção.
 */
import { Fragment } from "react";
import type { ComponentType } from "react";
import { SectionRail } from "@/components/layout/SectionRail";
import { SectionShell, type SectionProps } from "@/components/layout/SectionShell";
import { Seam } from "@/components/ui/Seam";
import { sections } from "@/content/sections";
import { BuildSection } from "@/sections/build";
import { CampaignSection } from "@/sections/campaign";
import { CtaSection } from "@/sections/cta";
import { HeroSection } from "@/sections/hero";
import { IngredientsSection } from "@/sections/ingredients";
import { Intro } from "@/sections/intro";
import { ManifestoSection } from "@/sections/manifesto";
import { PizzaSection } from "@/sections/pizza";
import { ProcessSection } from "@/sections/process";
import { ShowcaseSection } from "@/sections/showcase";
import { SidesSection } from "@/sections/sides";
import { TestimonialsSection } from "@/sections/testimonials";

const registry: Record<string, ComponentType<SectionProps>> = {
  hero: HeroSection,
  "a-casa": ManifestoSection,
  montagem: BuildSection,
  assinaturas: ShowcaseSection,
  ingredientes: IngredientsSection,
  preparo: ProcessSection,
  campanha: CampaignSection,
  acompanha: SidesSection,
  forno: PizzaSection,
  depoimentos: TestimonialsSection,
  pedir: CtaSection,
};

const visible = sections.filter((meta) => meta.id in registry);

export default function Home() {
  return (
    <>
      <Intro />
      <SectionRail />
      {visible.map((meta, index) => {
        const next = visible[index + 1];
        const SectionComponent = registry[meta.id];
        return (
          <Fragment key={meta.id}>
            <SectionShell meta={meta}>
              <SectionComponent meta={meta} />
            </SectionShell>
            {meta.seam && next ? <Seam variant={meta.seam} from={meta.theme} to={next.theme} /> : null}
          </Fragment>
        );
      })}
    </>
  );
}
