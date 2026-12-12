@AGENTS.md

# ATIÇA — experiência digital imersiva para restaurantes

Protótipo comercial white-label (Next.js 16.5 + React 19.3 + TypeScript + GSAP/ScrollTrigger + Lenis + Motion + Zustand, CSS Modules, pnpm). Marca fictícia ATIÇA (smash burger) com seção de pizzaria. Tudo o que muda de cliente para cliente fica em `src/content/*` e `src/assets/media/*`.

**Antes de codar, leia `docs/ARCHITECTURE.md` (contratos, donos, padrões) e `docs/ART-DIRECTION.md` (marca, gestos, roteiro).**

## Regras essenciais

- Edite só os arquivos da sua área (tabela de donos em `docs/ARCHITECTURE.md` §4). Pedidos de mudança em outros arquivos vão no relatório final.
- Não mexa em `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/content/types.ts`, `src/lib/*` (exceto se for dono), `package.json`. Não adicione dependências.
- Textos, preços, contatos e mídias ficam em `src/content`, nunca fixos em componente. Preços em centavos.
- Toda animação: `useSectionMotion` (useGSAP + matchMedia) com versões desktop, mobile e movimento reduzido. Só transform/opacity/clip-path/variáveis CSS. Sem `markers` no commit.
- Next 16.5 com Cache Components: nada de `Date.now()`/`Math.random()` no render de Client Components; `params`/`searchParams` lidos dentro de `<Suspense>` num componente filho; `useSearchParams` dentro de `<Suspense>`.
- Imagens via `<Media>` (com `sizes`), vídeos via `<LazyVideo>`, frames via `<FrameSequence>`. Toda mídia de banco com `credit` e `alt` em PT-BR.
- Nada de integrações reais de pagamento/entrega; nada de certificações ou procedência inventadas; selos de demonstração visíveis.
- Git: só no seu branch; sem merge, push ou rebase.

## Comandos

`pnpm install` · `pnpm dev --port <porta>` · `pnpm build` · `pnpm lint` · `pnpm typecheck` · `pnpm media:{optimize,cutout,frames,video}`
Portas: S1 3101 · S2 3102 · S3 3103 · S4 3104 · S5 3105 (configs `atica-sN` em `.claude/launch.json`). Teste com `?motion=reduce`.
