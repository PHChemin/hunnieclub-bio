# Direção de arte

Direção visual vigente do site. Preenchida pela skill `design-landing` **antes** de codar o visual e atualizada para o novo estado quando algo muda. Só o que vale hoje — sem alternativas nem histórico (skill `writing-docs`).

## Premissas

Informação inferida que guia o design. Marque `(a confirmar)` até o cliente validar.

- Público: fãs de K-pop que colecionam, os "Hunnies" (a confirmar)
- Tom: exclusivo, acolhedor, autêntico; carinho de fã para fã
- Faixa de preço: não informada
- Esta página é uma bio de presença: marca, frase, a loja em destaque e os canais.
- Vinho `#CF498E` e lilás `#CC81FF` ficam abaixo de 4,5:1 sobre os fundos claros. Por isso aparecem no logotipo, nos grafismos e nos destaques. Texto pequeno e botão principal usam os derivados escuros do vinho (ver Identidade).

## Identidade

| Item | Valor |
| --- | --- |
| Display | O próprio logotipo "Hunnie Club", vetorizado em `public/brand/logo-vinho.svg`. A Tan Nimbus (fonte principal do manual) não entra no site. |
| Corpo | Raleway (variável, local via `@fontsource-variable/raleway`) |
| Mono / apoio | não há |
| Cor da marca | `#CF498E` vinho |
| Cores de apoio | Do manual: `#F2E5F9` lilás claro (fundo da página) · `#F6A4BB` rosa · `#CC81FF` lilás · `#BDDCFF` azul bebê · `#D9D9D9` cinza. Derivados do vinho: `#3D1433` tinta (texto, 12,9:1 sobre o lilás claro) · `#7A3566` tinta suave (texto secundário, 7,8:1 sobre o cartão) · `#B23C78` vinho fundo (botão da Shopee, 5,5:1 com branco) · `#8E2A5D` vinho noite (hover e foco). `#FBF6FD` pérola (cartão). |
| Destaque | Cromado: selo metálico, estrela cromada e smiley cromado das capas de destaque |
| Logo | `public/brand/logo-vinho.svg` (logotipo vetorizado do PNG oficial). Selo: `public/brand/selo-metalico.webp` (500×500). Avatar do Instagram: `public/brand/selo-avatar.webp`. Elementos: `public/brand/estrela-cromada.webp` e `public/brand/smiley-cromado.webp`, recortados das capas de destaque. Originais em `identidade/`, só local. |

## Universo do tema

| Objetos | Materiais / texturas | Gestos / processos | Lugares / luz | Vocabulário |
| --- | --- | --- | --- | --- |
| photocard, toploader, selo de lacre com H, estrela de 4 pontas, estrela e smiley cromados, adesivos | cromado, película holográfica, papel perolado, gota líquida | colecionar, selar, abrir a caixa, colar adesivos no card | quarto de fã, brilho de holograma sob a luz | Hunnies, club, exclusive for hunnies, photocard collection |

**Clichê do segmento que o site evita:** linktree genérico de lista de pílulas sobre fundo chapado, e a estética neon/glitch de K-pop que não é a desta marca.

## Conceito

**Em uma frase:** a bio é o photocard do clube, selado pelo lacre metálico da marca.

**Estrutura da página:** linktree com personalidade. Um único photocard vertical, com moldura interna de cantos recortados (como os cards e a caixa do manual), sobre um fundo lilás com campos de azul bebê e rosa nos cantos.

**Primeiro viewport:** "Exclusive for hunnies", o selo metálico, o logotipo, a frase "Colecionáveis de kpop feitos com carinho.", a chamada de envio e o botão da Shopee. No celular, os primeiros canais aparecem logo abaixo.

**Momento assinatura:** o lacre desce, gira e carimba o cartão. No impacto, o cartão afunda levemente e saem uma onda lilás e oito faíscas de quatro pontas. Depois o lacre flutua, e um brilho cromado atravessa sua silhueta a cada 6 s. Tocar no lacre carimba de novo.

**Movimento:**
- Brilho de holograma, lento no fundo e rápido no toque.
- Entrada em cascata do conteúdo, só com CSS.
- Com mouse, o cartão inclina em 3D seguindo o ponteiro: a película holográfica desliza e os adesivos saltam do plano.
- As estrelas do fundo fazem parallax.
- No toque, a película passa uma vez.
- Com reduced motion, tudo vira fade curto ou estado final.

**Componentes:**
- `StarField` (`handmade/`): fundo com as 7 estrelas cromadas flutuando e brilhos de quatro pontas nas cores da marca. Em tela larga, também o texto vertical "the hunnie club" da capa do manual.
- `HoloCard` (`handmade/`): inclinação 3D e película holográfica.
- `WaxSeal` (`handmade/`): o carimbo.
- `CardStickers` (`handmade/`): três estrelas cromadas coladas nas bordas do cartão.
- `LinkCard` (`site/`): botão com adesivo redondo à esquerda, no formato das capas de destaque, contendo a marca de destino:
  - Shopee: sacola em vinho sobre branco.
  - Instagram: recorte redondo do selo metálico, centrado no medalhão do H (`public/brand/selo-avatar.webp`), como a foto de perfil.
  - HunnieBox: caixa sobre azul bebê, até chegar o logotipo próprio.
  - TikTok: logo sobre rosa.
  - Parcerias: smiley cromado sobre azul bebê.
  
  No hover e no foco, no ritmo calmo de luz pegando numa película (cerca de 0,5 s para acender e 1,8 s de deslize, sem mola):
  - a película holográfica acende e desliza devagar;
  - a borda vira um anel em gradiente das cores da marca;
  - o botão sobe 3 px;
  - o adesivo inclina;
  - uma estrela de quatro pontas surge no canto do adesivo;
  - a seta preenche em vinho (no botão da Shopee, em branco).

**Heurísticas quebradas e por quê:**
- A página inteira é um card flutuando sobre o fundo, sem hero de borda a borda: o card é o objeto do universo do cliente (photocard).
- O título é o logotipo em imagem, com `alt` igual ao nome da marca, porque a fonte de display da identidade não entra no site.

## Microcopy

| Lugar | Texto |
| --- | --- |
| Topo do cartão | ✦ Exclusive for hunnies ✦ |
| Acima da loja | 📦 Enviamos para todo o Brasil. Compre aqui ⤵️ |
| CTA principal | Comprar na Shopee · Loja oficial The Hunnie Club |
| Rodapé | ✦ Thank you for being part of the club ✦ |
