# Direção de arte — ATIÇA

> **Marca fictícia, criada para demonstração.** Nada aqui descreve um restaurante real.

## 1. Conceito

**"A fome é uma brasa. A gente só atiça."**
Smash burger de chapa quente, com a crosta no centro da história. Cada seção mostra o lanche de um jeito diferente, e o scroll conta o ritual: acender, prensar, empilhar, derreter, servir. O nome também serve para pizzaria (atiçar o forno), o que sustenta a seção ATIÇA Forno.

Objetivo comercial: o dono de restaurante precisa sentir vontade de pedir antes de chegar ao fim da página, e entender que um site pode ser mais que um cardápio.

Referências estudadas (sem copiar layouts): Crav Burgers (acabamento de transições), More Nutrition (frames atrelados ao scroll), Tripletta Pizza e Balans Kitchen (ritmo e profundidade), Burger King por JKR (tipografia que parece comida), Shake Shack por Pentagram (contenção), Burger & Beyond (cardápio curto com lanches-estrela), Five Guys (personalização), Domino's (acompanhar o pedido).

## 2. Marca

- **Wordmark**: ATIÇA em Anybody larga e pesada. A **cedilha do Ç é uma gota** de molho/queijo; a gota volta como elemento gráfico nas transições.
- **Marca secundária**: o "°" de temperatura, usado como selo (ex.: "220°").
- **Voz**: PT-BR direto, sensorial, frases curtas, sem exagero publicitário. Exemplos: "Pede guardanapo." · "Queijo sem dó." · "Smash na chapa. Sem pressa no resto." · "Crosta é sabor." · "A chapa já está quente."

## 3. Paleta

| Token | Hex | Uso |
|---|---|---|
| carvão | `#14100D` | fundo das cenas escuras |
| fuligem | `#2B211B` | superfícies e linhas no escuro |
| papel | `#F1E8D8` | papel manteiga, seções claras |
| brasa | `#FF4F1A` | destaque quente; sobre papel, só em títulos grandes (contraste) |
| cheddar | `#F6A800` | queijo, CTAs, preços |
| picles | `#A4B93B` | acento mínimo (vegetal, selo "demo") |

Paleta **Forno** (pizzaria): farinha `#F4EEE3`, tomate `#C42A1C`, manjericão `#2F5B36`, lenha `#1B1511`.

Temas prontos (`data-theme`): `carvao`, `papel`, `brasa`, `cheddar`, `picles`, `forno`, `lenha`. Cada um define fundo, texto, texto secundário (AA garantido), destaque, destaque 2, superfície e linha. Use os tokens (`var(--fg)`, `var(--accent)`…) em vez de hex soltos.

## 4. Tipografia

| Fonte | Papel | Como usar |
|---|---|---|
| **Anybody** (variável: largura 50–150, peso 100–900) | títulos, nomes de lanche, números grandes | `.t-display`. A largura é a assinatura: anime `--wdth` (ex.: de 50 a 150) para o texto "ser prensado" como um smash. Caixa alta, entrelinha 0.86. |
| **Fraunces** itálico (eixos SOFT/WONK/opsz) | voz editorial, notas de chef, citações | `.t-serif`. Bom para anotações ao lado das fotos. |
| **Martian Mono** | comanda, preços, rótulos, contadores, índices | `.t-mono`. Caixa alta, espaçamento 0.04em. |

Nada de Inter, Poppins, Montserrat ou fontes de sistema em títulos.

## 5. Elementos gráficos próprios

- **Disco prensado com borda rendada**: círculo com borda irregular (como a beira de um smash). Serve de máscara (clip-path/SVG), botão e transição.
- **Gota-cedilha**: a gota do Ç; usada em transições e marcadores.
- **Marcas de chapa**: linhas paralelas queimadas, como grelha.
- **Carimbos circulares** com texto girando ("FEITO NA HORA · SMASH NA CHAPA ·"), em SVG `textPath`.
- **Papel de comanda picotado** (borda serrilhada via `mask`), em fonte mono.
- **Setas de anotação desenhadas a traço** (SVG + DrawSVG) ligando notas de chef aos ingredientes.
- **Grão de filme global** (já aplicado no layout): unifica fotos de fontes diferentes.

## 6. Linguagem de movimento

Seis gestos-assinatura. Cada seção tem um gesto principal, e **duas seções vizinhas nunca repetem o mesmo gesto**. Ninguém usa o "fade de baixo para cima" genérico.

| Gesto | O que é | Técnica sugerida |
|---|---|---|
| **Faísca** | algo acende do escuro (brilho, partículas raras) | opacidade + brilho radial, partículas em canvas/SVG em pequeno número |
| **Smash** | prensar, achatar e espalhar | `scaleY` ↓ + `scaleX` ↑ com a curva `smash`; eixo de largura da fonte (`--wdth`) |
| **Gota** | bordas que pingam, queijo derretendo | clip-path/SVG com bordas que escorrem, curva `gota`, MorphSVG |
| **Empilha** | camadas que caem com peso e assentam | `yPercent` + leve squash ao assentar, curva `empilha` |
| **Calor** | o ar treme, a temperatura sobe | distorção sutil (SVG `feTurbulence`/`feDisplacementMap` animado), contadores de temperatura |
| **Fumaça** | a cena se revela pela fumaça ou por uma luz que segue o cursor | máscara radial que segue o cursor; no mobile, varredura pelo scroll |

Curvas GSAP prontas: `"smash"`, `"gota"`, `"empilha"`, `"brasa"` (em `lib/gsap.ts`).

## 7. Roteiro da página

Orçamento de rolagem = máximo no desktop; no mobile, cerca de 60%.

| # | Seção · tema | Gesto principal | Cena | Passa para a próxima com | Rolagem | Dono |
|---|---|---|---|---|---|---|
| 0 | Intro (1ª visita) | Faísca | faísca no escuro acende e vira a máscara circular que revela o hero; ATIÇA é prensada (wdth 50→150) e a cedilha pinga. Máx. 1,6 s, pulável, nunca trava o scroll | — | — | S1 |
| 1 | Header | — | wordmark, links mono, "Comanda (n)". Some ao descer, volta ao subir; cor segue o tema. Índice lateral clicável (no mobile, barra de progresso) | — | — | S1 |
| 2 | Hero · carvão | Smash (título) + profundidade | foto-âncora grande; ATIÇA gigante entre o fundo e o recorte do lanche; lanche entra com escala e desfoque; ingredientes recortados surgem um a um em camadas de parallax; câmera respira e segue o mouse | "mergulho na crosta": a câmera entra no lanche até um macro da crosta, que vira o fundo do manifesto | 250vh | S1 |
| 3 | A Casa · carvão→papel | Faísca | manifesto editorial; as palavras acendem como brasa durante a leitura; fotos de tamanhos variados com parallax; contadores (dados ilustrativos) | costura **gota** (cheddar escorre e a tela esfria para papel) | 150vh | S1 |
| 4 | Montagem · papel | Empilha | fixa na tela; o lanche "explodido" se encaixa: pão, molho (traço desenhado), carne (bola que vira disco prensado), queijo (derrete), vegetais (vêm da profundidade), pão de cima (tudo comprime e assenta). Anotação de chef por camada. Botões explodir/montar e "Quero esse" | costura **disco** | 300vh | S2 |
| 5 | Assinaturas · por produto | um por lanche (abaixo) | 5 lanches, cada um com cena própria; índice 01/05 fixo; a miniatura do próximo cresce até ocupar a tela e vira a cena seguinte (clip-path + Flip) | costura **fumaça** (para o carvão) | 600vh | S3 |
| 6 | Ingredientes · carvão | Voo em arco | ingredientes saem da foto em trajetórias curvas (MotionPath) enquanto a foto se expande; o molho desenha traços. Depois, galeria horizontal fixa: Pão, Carne, Queijo, Molhos, Horta, com macros e vídeos curtos em máscaras no formato de cada ingrediente | **fatia** (corte de faca, dentro da S2) | 250vh | S2 |
| 7 | Preparo · carvão | Calor + frames | Bola → Smash → Crosta → Queijo → Montagem/Embrulho. Smash em sequência de frames controlada pelo scroll; outros passos em vídeos curtos, cada um com transição diferente; cronômetro e temperatura contando | costura **rasgo** (o papel do embrulho rasga) | 300vh | S2 |
| 8 | Campanha · brasa | Tipografia-máscara + velocidade | a palavra "FOME" gigante com a foto dentro das letras; a foto rompe as letras e vira tela cheia; pôsteres sobrepostos inclinam com o mouse; letreiro entorta com a velocidade do scroll. Selo "campanha demonstrativa" | costura **corte** | 200vh | S1 |
| 9 | Acompanha · papel | Empilha (queda na bandeja) | fritas, onion rings, shakes e bebidas caem na bandeja; prateleira arrastável com inércia; "+" rápido com voo até a comanda; sugestão de combo | o brilho do forno a lenha troca a paleta (entrada da S5) | 150vh | S4 |
| 10 | ATIÇA Forno · forno | Giro + frames | a identidade troca ao vivo para a paleta Forno, selo "mesmo sistema, outro cardápio"; pizza inteira gira com o scroll e ingredientes orbitam; fatia levanta com o queijo esticando (frames); sabores trocam como um toca-discos; macro da massa e da borda | costura **corte** | 300vh | S5 |
| 11 | Depoimentos · carvão | Balanço | trilho de comandas: tickets pendurados balançam com a velocidade do scroll e "imprimem" o texto ao passar pelo centro. Carimbo DEPOIMENTO FICTÍCIO em cada um | o último ticket vira o botão do CTA | 150vh | S5 |
| 12 | CTA · cheddar | Smash (botão) | "Fome acesa?"; botão-hambúrguer que se prensa ao clicar; canais (site, WhatsApp, retirada) do config, marcados como demo; "Aberto agora" calculado pelos horários | gota final | 100vh | S5 |
| 13 | Footer · carvão | Estica | wordmark gigante que se estica (wdth) quando a página chega ao fim; endereço, horários, contatos, redes (placeholders), navegação, aviso de demonstração, link para /creditos | — | 100vh | S5 |

### As 5 assinaturas (S3)

| Lanche | Composição (fictícia) | Gesto e cena |
|---|---|---|
| **O Atiça** (`o-atica`) | smash duplo, cheddar, picles, cebola na chapa, molho da casa | **Smash**: o nome, alto e estreito, é prensado até ficar largo enquanto a foto cai e se revela por um disco de borda rendada. É também o **produto em destaque**: fica fixo enquanto surgem ao redor ingredientes → diferenciais → modo de preparo → texturas (macros) → características |
| **Brasa Negra** (`brasa-negra`) | blend defumado, provolone maçaricado, cebola caramelizada, barbecue de rapadura, pão australiano | **Fumaça**: escuro total, lanterna que segue o cursor (no mobile, varredura pelo scroll); fumaça e brasas sobem |
| **Derrete** (`derrete`) | quatro fatias de cheddar + creme de cheddar | **Gota**: onda de queijo sobe e cobre a tela; o lanche mergulha e emerge pingando; letras derretem |
| **Horta Bruta** (`horta-bruta`) | vegetariano: cogumelos, rúcula, tomate assado, maionese verde | **Explosão**: ingredientes se espalham numa natureza-morta editorial com anotações botânicas e voltam ao lugar |
| **Fogo Alto** (`fogo-alto`) | jalapeño, pepper jack, maionese de chipotle, cebola crispy | **Calor**: trilho horizontal, ar tremendo sobre a foto, medidor de ardência enchendo, pimentas cruzando a tela |

## 8. Fotografia

- **Cenas carvão**: luz lateral quente, fundo escuro, brilho na gordura e no queijo.
- **Cenas papel**: fundo claro, sombra de contato curta.
- **Textura macro**: crosta, queijo, miolo do pão, gotas de molho.
- **Vapor e fumaça reais** quando der.
- **Sem** logos, marcas, embalagens identificáveis ou rostos reconhecíveis. Nada de campanhas de outras marcas.
- Fontes: Unsplash e Pexels (uso comercial permitido; guardamos crédito). Fotos provisórias: serão trocadas pelas do cliente.
- Para combinar fotos de fontes diferentes: prefira a mesma temperatura de luz, use `--warm` no otimizador quando ajudar e confie no grão global.

## 9. Selos de demonstração

Visíveis e honestos, no estilo da marca (mono, pequenos, sem esconder):
"marca fictícia · demonstração", "dados ilustrativos", "depoimento fictício", "campanha demonstrativa", "pedido de demonstração", "preços ilustrativos".
**Nunca** inventar certificação, prêmio, procedência, fornecedor ou informação real sobre ingredientes.

## 10. Proibido

- Cards genéricos com cantos arredondados em tudo, sombras pesadas, gradientes aleatórios.
- Bloco "3 colunas de benefícios com ícone".
- Ícones de template e emojis como ícone.
- A mesma animação em várias seções; fade-up genérico.
- Texto em inglês na interface (exceto nomes próprios).
- Elementos puramente decorativos sem relação com a comida ou com a ação de pedir.
