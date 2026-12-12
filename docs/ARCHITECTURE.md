# Arquitetura — ATIÇA

Protótipo comercial de site para restaurantes. A demonstração é uma hamburgueria fictícia (ATIÇA) com uma seção de pizzaria (ATIÇA Forno) que prova que o mesmo sistema serve para outro cardápio. Tudo o que muda de um cliente para outro mora em `src/content/*` e `src/assets/media/*`: trocar de cliente é trocar dados e fotos, sem mexer em componente.

Leia também: [ART-DIRECTION.md](./ART-DIRECTION.md) (marca, gestos de movimento, roteiro da página).

---

## 1. Stack

| Peça | Versão | Para quê |
|---|---|---|
| Next.js (App Router, Turbopack) | 16.5.1 | rotas, imagens, fontes |
| React | 19.3.1 | UI (inclui `<ViewTransition>`) |
| TypeScript | 5 | tipos e contratos |
| GSAP + `@gsap/react` | 3.15.1 / 2.1.2 | ScrollTrigger, SplitText, Flip, DrawSVG, MorphSVG, MotionPath, CustomEase, Observer, Inertia, ScrollTo (todos gratuitos, inclusive uso comercial) |
| Lenis | 1.3.30 | scroll suave sincronizado ao ScrollTrigger |
| Motion (`motion/react`) | 15.0.2 | microinterações, comanda, layout |
| Zustand | 5.1.0 | comanda (carrinho) salva no localStorage |
| CSS Modules | — | estilos por componente; tokens em variáveis CSS |
| sharp, ffmpeg, Swift/Vision | — | scripts de mídia (otimizar, recortar fundo, frames, vídeo) |

Gerenciador: **pnpm**. Não adicione dependências; se for indispensável, peça no relatório.

## 2. Comandos

```bash
pnpm install                 # primeira coisa num worktree novo
pnpm dev --port 3101         # S1=3101, S2=3102, S3=3103, S4=3104, S5=3105 (base: 3000)
pnpm build
pnpm lint
pnpm typecheck               # next typegen && tsc --noEmit
pnpm media:optimize <entrada> <saida> [--max 2400] [--q 82] [--ext webp] [--warm]
pnpm media:cutout <entrada> <saida.png|.webp> [--crop] [--instance N]
pnpm media:frames <video> <pasta> [inicio_s] [duracao_s] [fps=20] [largura=1280] [qualidade=70]
pnpm media:video <entrada> <saida.mp4> [inicio_s] [duracao_s=6] [altura=720] [crf=28]
```

No navegador do app, `.claude/launch.json` já tem um servidor por sessão: `atica-s1` … `atica-s5` (e `atica` na porta 3000).
Teste de movimento reduzido: abra a página com `?motion=reduce` (vale para a aba inteira; `?motion=full` desfaz).

## 3. Next.js 16.5: o que muda (leia antes de codar)

A documentação da versão instalada está em `node_modules/next/dist/docs/`. Pontos que já pegaram a gente:

- **Cache Components e Partial Prefetching estão ligados** (`next.config.ts`).
  - Em Client Components, **não** use `Date.now()`, `new Date()`, `Math.random()` ou `crypto.randomUUID()` durante o render. Use dentro de efeitos ou handlers.
  - `useSearchParams` sempre dentro de `<Suspense>`. Faça o mesmo com `usePathname`/`useParams` em componentes do layout.
  - `params` e `searchParams` (props de page/layout) são Promises e precisam ser lidos **dentro de `<Suspense>`, num componente filho**, nunca com `await` no topo da página (Instant Navigations). Modelo: `src/app/cardapio/[slug]/page.tsx`.
  - `generateStaticParams` precisa devolver ao menos um item.
  - Ao navegar, rotas anteriores ficam montadas e escondidas (Activity): efeitos são limpos ao esconder e rodam de novo ao mostrar. Sempre limpe ScrollTriggers e listeners (o `useGSAP`/`useSectionMotion` faz isso).
- **`next/image`**: `preload` substitui `priority`. Qualidades aceitas: 60, 75, 85.
- **View Transitions** do React 19.3 (`<ViewTransition>`) funcionam sem configuração: `node_modules/next/dist/docs/app/guides/view-transitions.md`.
- `next dev` reescreve um bloco do `AGENTS.md`. Se aparecer como alteração, pode commitar junto.

## 4. Estrutura e donos

Cada arquivo tem **um** dono. Edite só os seus; o resto é leitura. Precisa mudar um arquivo de outro dono ou da Fase 0? Escreva o pedido no relatório final (arquivo, mudança, motivo).

```
src/
  app/                      rotas (layout, page e globals.css são da Fase 0)
  assets/media/<área>/      fotos importadas estaticamente (dimensões e blur automáticos)
  components/
    brand/                  Logo                                    S1
    cart/                   CartButton, CartDrawer, flyToCart, useAddToCart   S4
    layout/                 Header, SectionRail (S1) · Footer, DemoBadge (S5) · SectionShell, Placeholder (F0)
    media/                  Media, LazyVideo, FrameSequence          F0
    product/                ProductDetail e afins                    S3
    ui/                     Button, Magnetic, RevealText, Counter, Seam, TransitionLink, Cursor, PageTransition, Toaster, notify   S4
  content/                  TUDO o que muda de cliente para cliente
  lib/                      gsap, motion, smooth-scroll, theme, theme-scroller, format, credits, cart/   F0 (cart/store.ts: S4)
  sections/<nome>/          uma pasta por seção da home
public/media/{video,frames}/<área>/
scripts/                    otimizar, recortar, frames, vídeo        F0
docs/                       este arquivo e a direção de arte         F0
```

| Dono | Arquivos |
|---|---|
| **F0** (ninguém edita) | `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/app/icon.svg`, `src/content/{types,sections,index,shared-media}.ts`, `src/content/menu/index.ts`, `src/lib/*` (menos `cart/store.ts`), `src/components/media/*`, `src/components/layout/{SectionShell,Placeholder}*`, `src/assets/media/shared/*`, `next.config.ts`, `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `eslint.config.mjs`, `scripts/*`, `docs/*`, `CLAUDE.md`, `.claude/launch.json` |
| **S1** Abertura e voz da marca | `src/sections/{intro,hero,manifesto,campaign}/**`, `src/components/brand/**`, `src/components/layout/{Header,SectionRail}*`, `src/content/sections/{hero,manifesto,campaign}.ts`, `src/content/navigation.ts`, mídias em `assets/media/{hero,manifesto,campaign}/` e `public/media/*/{hero,manifesto,campaign}/` |
| **S2** Montagem, ingredientes, preparo | `src/sections/{build,ingredients,process}/**`, `src/content/sections/{build,ingredients,process}.ts`, mídias em `assets/media/{build,ingredients,process}/` e `public/media/*/{build,ingredients,process}/` |
| **S3** Cardápio e produtos | `src/sections/showcase/**`, `src/components/product/**`, `src/app/cardapio/**`, `src/app/@modal/**`, `src/content/menu/burgers.ts`, `src/content/sections/showcase.ts`, mídias em `assets/media/{showcase,burgers}/` e `public/media/*/showcase/` |
| **S4** Pedido e interação | `src/components/cart/**`, `src/components/ui/**`, `src/app/pedido/**`, `src/sections/sides/**`, `src/content/menu/{sides,drinks}.ts`, `src/content/sections/{sides,checkout}.ts`, `src/content/ui.ts`, `src/lib/cart/store.ts`, mídias em `assets/media/sides/` e `public/media/*/sides/` |
| **S5** Pizzaria, prova social, fechamento | `src/sections/{pizza,testimonials,cta}/**`, `src/components/layout/{Footer,DemoBadge}*`, `src/app/creditos/**`, `src/app/not-found*`, `src/content/menu/pizzas.ts`, `src/content/sections/{pizza,testimonials,cta}.ts`, `src/content/brand.ts`, mídias em `assets/media/{pizza,testimonials,cta}/` e `public/media/*/pizza/` |

## 5. Contratos

### Conteúdo (`src/content`)

- Tipos compartilhados em `content/types.ts` (Brand, ThemeName, ImageAsset, VideoAsset, FrameSequenceAsset, Credit, Product, OptionGroup, Addon, Category, SectionMeta…). Tipos específicos de uma seção ficam no arquivo de conteúdo dela (ex.: `HeroContent` em `content/sections/hero.ts`); pode mudá-los à vontade se o arquivo for seu.
- **Ids de produto estáveis** (usados no carrinho e em links entre seções): `o-atica`, `brasa-negra`, `derrete`, `horta-bruta`, `fogo-alto` (S3). Acompanhamentos e bebidas (S4) e pizzas (S5) ganham ids definidos pelos donos.
- Preços sempre em **centavos** (`4200` = R$ 42,00). Formate com `formatMoney()` de `lib/format`.
- Textos de interface reutilizáveis (comanda, botões) em `content/ui.ts`, com `fill("{name} na comanda", { name })`.
- A ordem da home, o tema de cada seção e as costuras estão em `content/sections.ts`.

### Comanda (carrinho)

```ts
import { useAddToCart } from "@/components/cart/useAddToCart";
const addToCart = useAddToCart();
addToCart({ productId: "o-atica", quantity: 1, selections: { ponto: ["ao-ponto"] }, addons: { bacon: 1 }, removed: ["picles"], notes: "" },
          { source: photoRef.current /* foto que voa */, openCart: false, silent: false });
```

- `useCart` (Zustand): `lines`, `isOpen`, `addedTick`, `add`, `setQuantity`, `remove`, `clear`, `open`, `close`, `toggle`. `useCartCount()` dá o total de itens.
- Preço: `unitPrice(product, line)`, `lineTotal(line)`, `cartTotals(lines, "entrega" | "retirada")`, `describeLine(line)` em `lib/cart/pricing.ts`.
- O botão do header tem `data-cart-target`: é o destino do voo (`flyToCart`).
- Tudo é simulado: nenhuma integração real de pagamento ou entrega.

### Componentes compartilhados (API final; S4 refina o visual sem mudar as props)

| Componente | Uso |
|---|---|
| `Button` | `variant` primary/ghost/ticket, `size` md/lg, `href` vira link, `cursor` vira `data-cursor` |
| `Magnetic` | envolve um botão; o filho segue o cursor (só com mouse) |
| `RevealText` | texto revelado por linhas/palavras/letras com máscara (use com parcimônia) |
| `Counter` | número que conta ao entrar na tela; valor final sempre acessível |
| `Seam` | costura entre seções; inserida pelo `page.tsx` a partir de `sections.ts` |
| `TransitionLink` | link com transição de página |
| `Cursor` | cursor customizado: qualquer elemento com `data-cursor="Ver"` mostra o rótulo |
| `notify(msg)` + `Toaster` | aviso curto anunciado para leitores de tela |
| `CartButton`, `CartDrawer`, `flyToCart()` | comanda |

### Mídia

```tsx
import { Media } from "@/components/media/Media";
<Media asset={image} sizes="(min-width: 1024px) 50vw, 100vw" fill />      // sizes é obrigatório
<Media asset={hero.image} sizes="100vw" fill preload />                   // preload só na imagem principal (LCP)
<LazyVideo video={clip} playing={isActive} />                             // só baixa e toca quando visível
<FrameSequence ref={seq} frames={smashFrames} />                          // seq.current?.setProgress(0..1)
<FrameSequence frames={smashFrames} scrollTrigger={{ start: "top top", end: "+=150%" }} />
```

Com `fill`, o pai precisa de `position: relative` e tamanho. Os três componentes respeitam movimento reduzido (mostram imagem/pôster estático).

### Movimento e scroll

- `@/lib/gsap` exporta `gsap`, `ScrollTrigger`, `SplitText`, `Flip`, `DrawSVGPlugin`, `MorphSVGPlugin`, `MotionPathPlugin`, `CustomEase`, `Observer`, `InertiaPlugin`, `ScrollToPlugin`, `useGSAP` já registrados. Curvas próprias: `"smash"`, `"gota"`, `"empilha"`, `"brasa"`.
- `@/lib/motion`: `ease`, `dur`, `springs` (Motion), `MQ`, `useSectionMotion`, `useReducedMotion`, `isReducedMotion`, `useMediaQuery`.
- `@/lib/smooth-scroll`: `scrollToTarget("#forno")`, `lockScroll()`/`unlockScroll()` (sempre em pares, ao abrir/fechar painéis), `getLenis()`.

### Tema e cores

- Qualquer elemento com `data-theme="carvao|papel|brasa|cheddar|picles|forno|lenha"` recebe `--bg`, `--fg`, `--muted`, `--accent`, `--accent2`, `--surface`, `--line` e `color: var(--fg)`. Paleta crua em `--c-carvao`, `--c-papel`, `--c-brasa`, `--c-cheddar`, `--c-picles`, `--c-fuligem`, `--c-farinha`, `--c-tomate`, `--c-manjericao`, `--c-lenha`.
- O **ThemeScroller** pega o `[data-theme]` mais interno que cruza o centro da tela e anima `--page-bg`, `--page-fg` e `--page-accent` no `<html>` (o fundo da página). Também escreve `html[data-page-theme]`. Por isso as seções são **transparentes por padrão**, e a cor flui de uma seção para outra mesmo vindo de sessões diferentes. Para uma borda dura, ponha `background: var(--bg)` no seu wrapper.
- Sub-cenas podem ter `data-theme` próprio (ex.: cada lanche da vitrine). O mais interno vence.
- Camadas: `--z-rail` 40, `--z-header` 50, `--z-drawer` 80, `--z-modal` 90, `--z-toast` 95, `--z-cursor` 100, `--z-intro` 110, `--z-grain` 120.
- Tipografia: `.t-display` (Anybody; largura via `--wdth`, 50–150), `.t-serif` (Fraunces itálico), `.t-mono` (Martian Mono). Escala fluida `--step--2` … `--step-7`, espaços `--space-3xs` … `--space-3xl`, `--gutter`, `--header-h`.

## 6. Padrão de seção

```
src/sections/<nome>/
  index.tsx            recebe { meta } — NÃO renderiza <section> (o SectionShell já faz, com id e data-theme)
  <nome>.module.css
  animation.ts         timelines e ScrollTriggers da seção
  <Parte>.tsx          subcomponentes, se precisar
```

```tsx
"use client";
import { useRef } from "react";
import type { SectionProps } from "@/components/layout/SectionShell";
import { build } from "@/content/sections/build";
import { useSectionMotion } from "@/lib/motion";
import { buildTimeline } from "./animation";
import styles from "./build.module.css";

export function BuildSection({ meta }: SectionProps) {
  const root = useRef<HTMLDivElement>(null);
  useSectionMotion(root, (c) => buildTimeline(root.current!, c));
  return <div ref={root} className={styles.root}>…</div>;
}
```

```ts
// animation.ts
import { gsap } from "@/lib/gsap";
import { ease, type MotionConditions } from "@/lib/motion";

export function buildTimeline(root: HTMLElement, { isDesktop, reduce }: MotionConditions) {
  if (reduce) return; // composição final estática, sem pin e sem scrub
  gsap.timeline({
    scrollTrigger: { trigger: root, start: "top top", end: isDesktop ? "+=300%" : "+=180%", scrub: 0.6, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
  }).from(root.querySelectorAll("[data-layer]"), { yPercent: -140, stagger: 0.2, ease: ease.empilha });
}
```

Regras:

- Seletores em texto ficam restritos ao escopo do `useSectionMotion`. Tudo o que for criado ali é desfeito sozinho.
- **Três versões sempre**: desktop, mobile (pin mais curto ou nenhum, sem efeito de cursor: `canHover` falso) e movimento reduzido (composição final estática, sem pin, sem scrub).
- Anime só `transform`, `opacity`, `clip-path`, variáveis CSS (`--wdth`, cores) e, com moderação, `filter`. Nunca propriedades de layout.
- Reserve o espaço de toda mídia (`aspect-ratio` ou altura definida): zero layout shift.
- Nunca deixe `markers: true` no código commitado. Nunca carregue seções com `dynamic(…, { ssr: false })` (bagunça a ordem dos pins).
- `ScrollTrigger.refresh()` já roda quando as fontes e a página terminam de carregar. Se sua seção muda de altura depois, chame de novo.
- Use o orçamento de rolagem da seção (tabela no ART-DIRECTION.md). No mobile, cerca de 60%.
- Botões de pedido usam `useAddToCart` com `source` (a foto) para o voo até a comanda.

## 7. Mídia

**Onde guardar**: fotos em `src/assets/media/<área>/` (import estático → dimensões e blur automáticos); vídeos em `public/media/video/<área>/`; frames em `public/media/frames/<área>/<nome>/`.

**Fluxo**:

1. Achar a foto navegando no Unsplash ou no Pexels pelo navegador, como uma pessoa faria (página de busca → página da foto). Na página da foto, anote autor, URL da página e licença. Nunca use APIs internas ou não documentadas (ex.: `unsplash.com/napi/...`) nem raspadores.
2. Baixar o arquivo de imagem direto da CDN, por exemplo `https://images.unsplash.com/photo-<id>?w=2400&q=85&fm=jpg` ou `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?w=2400`. Guarde o bruto fora do projeto (pasta temporária).
3. `pnpm media:optimize bruto.jpg src/assets/media/<área>/nome.jpg` (máx. 2400 px; `.webp` para recortes).
4. Fundo transparente: `pnpm media:cutout entrada.jpg saida.png --crop`, depois otimize para `.webp`. Confira a borda do recorte sobre um fundo colorido.
5. Vídeo: `pnpm media:video bruto.mp4 public/media/video/<área>/nome.mp4 <inicio> <duracao>` (H.264 720p, 4–8 s, até 3 MB, gera pôster). Vídeos do Pexels (licença Pexels) servem.
6. Frames para scroll: `pnpm media:frames bruto.mp4 public/media/frames/<área>/<nome> <inicio> <duracao> 20 1280 70` (no máximo ~90 frames).
7. Registrar no seu arquivo de conteúdo como `ImageAsset`/`VideoAsset`/`FrameSequenceAsset` **com `credit`** `{ author, source, url, license }` e `alt` em PT-BR. A página `/creditos` lista tudo sozinha.

**Licenças**: Unsplash (Licença Unsplash) e Pexels (Licença Pexels) permitem uso comercial sem atribuição obrigatória; guardamos o crédito mesmo assim. Evite fotos com marcas, logos, embalagens identificáveis ou rostos reconhecíveis. Nada de material de campanha de outras marcas.

**Foto-âncora** (o lanche-assinatura usado por S1, S2 e S3): `src/assets/media/shared/` → `anchorBurger`, `anchorBurgerCutout` (recorte alinhado, mesmo tamanho), `anchorBurgerCutoutCrop` (recorte justo), em `content/shared-media.ts`.

## 8. Critérios de aceite (todas as sessões)

- Seções completas, com fotos reais e créditos, sem imagem quebrada.
- Animações para desktop, mobile e movimento reduzido; nenhuma animação genérica repetida de outra seção.
- `pnpm build`, `pnpm lint` e `pnpm typecheck` passando.
- Conferido no navegador em 1440×900 e 390×844, e com `?motion=reduce`, sem erros no console e sem 404 de mídia.
- Acessibilidade: HTML semântico, títulos em ordem, `alt` em todas as fotos de conteúdo, foco visível, tudo operável por teclado, contraste AA nos textos, painéis com foco preso e ESC.
- Selos visíveis onde couber: "marca fictícia · demonstração", "dados ilustrativos", "depoimento fictício", "pedido de demonstração". Nada de certificação, procedência ou informação real inventada sobre ingredientes.
- Performance: a imagem do hero é a única com `preload`; o resto é lazy com `sizes` corretos; vídeos com `preload="none"`.

## 9. Git e relatório

- Trabalhe só no seu branch (worktree). Commits pequenos, mensagens em PT-BR. Sem merge, sem push, sem rebase em branch de outra sessão.
- Relatório final (última mensagem):
  1. O que foi feito (seções, cenas, interações).
  2. Mídias usadas (quantas, de onde) e onde estão os créditos.
  3. Como testar (porta, rotas, o que observar).
  4. Pendências e limitações conhecidas.
  5. Pedidos fora da sua área (arquivo, mudança, motivo).

## 10. White-label: trocar de cliente

1. `content/brand.ts`: nome, wordmark, paleta e temas, contato, endereço, horários, redes, links de pedido, taxa de entrega, aviso de demonstração (`demo.enabled: false` para um cliente real).
2. `content/menu/*`: produtos, categorias, preços (centavos), opções e adicionais.
3. `content/sections/*`: textos e mídias de cada seção. `content/sections.ts`: ordem, temas e quais seções aparecem (tirar uma seção da lista a remove da home).
4. `content/ui.ts`: vocabulário da interface (ex.: "Comanda" → "Pedido").
5. Fotos novas em `src/assets/media/*` e `public/media/*`, com crédito ou marcadas como do cliente.
6. `pnpm build` e revisão visual.
