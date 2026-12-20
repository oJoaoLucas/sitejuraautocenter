# Direção visual do site do Jura (reforma de dezembro/2026)

Vale pra qualquer pessoa ou agente que mexer no site. Curto de propósito.

## De onde vem
- Identidade do Instagram do Jura: fundo `#141414`, vermelho `#C8102E` (fundo de botão e faixa) e `#E5304C` (título grande sobre preto), amarelo `#FFC400` só em estrela, selo e barrinha. Bebas Neue nos títulos (caixa alta), Poppins no texto, Montserrat Black Italic só no "Vem pro Jura!".
- Capa nova da home (`src/app/page.tsx`, seção `#orcamento`): é a referência. Celular = página clara (`#f3f3f2`, texto `ink`) com foto em faixa no topo e a faixa vermelha inclinada; computador = escuro com foto grande à direita e um **cartão claro** (`#f4f4f3`, `rounded-[18px]`, sombra forte) por cima.
- Componentes prontos pra reaproveitar: `BalcaoPneu` (aro → medida → quantidade → WhatsApp), `AbertoAgora` (selo do horário), `Btn`/`BtnWhats`, `Foto`, `Faq`, `Stars`, `SpeedBars`, `Wrap`.

## O padrão das páginas
1. **Primeira tela** que responde sem rolar: o que é, onde é e como chamar. Um botão forte só (WhatsApp verde). Foto real.
2. **Cartão claro sobre fundo escuro** é o jeito de destacar a ação (orçamento, resumo do serviço). Não usar cartão em tudo: o resto é lista, foto grande ou texto solto.
3. **Celular primeiro** (390 x 664 com a barra do navegador). Nada maior que uma tela. Botão com 44 px ou mais.
4. **Animação:** só o que responde a toque (aro girando, cartão abrindo). Sem "aparecer ao rolar" novo. O `Reveal` que já existe pode ficar, sem atraso grande.
5. **Foto e vídeo:** só da loja nova (março/2024 em diante), sem ninguém que saiu da equipe. Vídeos curtos da oficina em `~/Desktop/JURA AUTO CENTER/VIDEOS.nosync/Jura - mini vídeos (cor natural)/` (verticais 2160x3840): pra usar, gerar cópia leve com ffmpeg (`-an`, 540x960, `-crf 30`, `-movflags +faststart`, até ~1 MB) em `public/video/`, com pôster `.webp` e `preload="none"`, `muted playsInline loop`, e parado pra quem pede menos movimento. Foto de pessoa (o Juraci ou a equipe): só as que já estão no site. Fotos recusadas pelo dono: IMG_4712 (pilha de pneus) e IMG_0909 (equipe).

## Regras do dono (não quebrar)
- Sempre **"o Jura"** (masculino): "no Jura", "do Jura", nunca "a Jura".
- **Não inventar dado**: preço, prazo, garantia, tempo de serviço, marca, número. Faltou: deixar o campo opcional e vazio no código, com comentário `// a confirmar com o dono`, e o bloco some se estiver vazio.
- Garantia não aparece no site (é só interna).
- Nada de "10x" ou parcelamento novo em chamada; o que já existe fica como está até o dono decidir.
- Freio = ícone de disco com pinça. **Nunca** ícone de ABS (o Jura não faz ABS).
- Atendimento é por ordem de chegada: nunca prometer horário marcado nem prazo de entrega.
- Texto falado, curto, sem travessão, sem emoji, sem "soluções", "excelência", "qualidade garantida". Teste: trocar "Jura" pelo nome de um concorrente; se continuar fazendo sentido, está genérico.
- Commit sem linha `Co-Authored-By`. Não dar `git push`.

## Next.js 16
Ler `node_modules/next/dist/docs/` antes de usar API que você não tem certeza. Site é export estático (`output: "export"`): nada de rota de servidor, `next/image` sem otimizador (usar o componente `Foto`).
