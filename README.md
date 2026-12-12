# ATIÇA · experiência digital imersiva para restaurantes

Protótipo comercial de site para restaurantes, demonstrado com uma hamburgueria premium **fictícia** (ATIÇA) e uma seção de pizzaria (ATIÇA Forno). O scroll conta a história do lanche, cada produto tem cena própria e o pedido é simulado de ponta a ponta (sem pagamento ou entrega reais).

Tudo o que muda de um cliente para outro (marca, cores, fotos, produtos, preços, contato, links) fica em `src/content` e `src/assets/media`.

## Rodar

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
```

Teste de movimento reduzido: `http://localhost:3000/?motion=reduce`.

## Documentação

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): stack, contratos, padrões, mídia, critérios de aceite, guia white-label.
- [docs/ART-DIRECTION.md](docs/ART-DIRECTION.md): marca, paleta, tipografia, gestos de movimento, roteiro da página.

## Imagens

Fotos e vídeos provisórios de Unsplash e Pexels (uso comercial permitido), listados com autor e licença em `/creditos`. Serão substituídos pelas fotos de cada cliente.

> Marca, produtos, preços, depoimentos e dados são fictícios e servem só para demonstração.
