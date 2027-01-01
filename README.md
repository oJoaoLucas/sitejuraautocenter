<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/logo/jura-branco.png" />
  <img src="public/logo/jura-original.png" alt="Jura Auto Center" width="220" />
</picture>

# Jura Auto Center — site oficial

**Pneu, freio e suspensão em Araras/SP.** Um site rápido, feito pra virar conversa no WhatsApp,<br/>
que **troca de roupa sozinho conforme a época do ano**: Black November, Natal e o verão de janeiro.

[**juraautocenter.com.br**](https://juraautocenter.com.br)

![Next.js 16](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs&logoColor=white) ![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white) ![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white) ![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-f38020?logo=cloudflare&logoColor=white) ![100% estático](https://img.shields.io/badge/site-100%25%20est%C3%A1tico-c8102e)

</div>

---

## Um site, várias estações

O site lê a data e muda **faixa do topo, primeira tela, logo e chamadas** no dia certo, sem precisar publicar de novo.
Passou a campanha, ele volta ao normal sozinho.

| Quando | Campanha | O que muda |
|---|---|---|
| 01/11 → 30/11 | **Black November** | Faixa "Pedir preço", selo da Black e pneus da promoção no orçamento |
| 01/12 → 17/12 | **Vai viajar?** | Logo com gorro, pisca-pisca, "Revisão de fim de ano" e checklist antes de viajar |
| 18/12 → 24/12 | **Última semana** | "Ainda dá tempo de revisar antes do Natal" |
| 25/12 | **Feliz Natal** | Faixa só de recado, sem botão |
| 26/12 → 31/12 | **Boas festas** | Clima de fim de ano e aviso do recesso |
| 01/01 → 03/01 | **Feliz 2027** | Logo com óculos de sol, onda de verão e aviso de quando reabre |
| 04/01 → 17/01 | **Voltou de viagem?** | Chamada pra conferir alinhamento e pneus depois da estrada |
| 18/01 → 31/01 | **Vai viajar?** | Chamada pra revisar pneu, freio e suspensão antes de sair |

O calendário todo mora em [`src/lib/epoca.ts`](src/lib/epoca.ts), com testes em [`tests/epoca.test.mjs`](tests/epoca.test.mjs).

---

## Black November

<p align="center">
  <img src="docs/prints/black-desktop.webp" alt="Página inicial na Black November" width="100%" />
</p>

<table>
  <tr>
    <td width="62%"><img src="docs/prints/black-pneus.webp" alt="Página de pneus com o orçamento da Black November" /></td>
    <td width="38%" align="center"><img src="docs/prints/black-celular.webp" alt="Black November no celular" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Página de pneus: a medida da promoção vira botão e preenche o orçamento</sub></td>
    <td align="center"><sub>No celular</sub></td>
  </tr>
</table>

---

## Natal: revisão de fim de ano

<p align="center">
  <img src="docs/prints/natal-desktop.webp" alt="Página inicial no Natal, com gorro no logo e pisca-pisca" width="100%" />
</p>

<table>
  <tr>
    <td width="62%"><img src="docs/prints/natal-checklist.webp" alt="Checklist antes de viajar com a árvore de pneus" /></td>
    <td width="38%" align="center"><img src="docs/prints/natal-celular.webp" alt="Natal no celular" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Checklist antes de viajar, com a árvore de pneus</sub></td>
    <td align="center"><sub>No celular</sub></td>
  </tr>
</table>

---

## O que o site faz

- **Orçamento que vira WhatsApp.** O cliente informa a medida do pneu (ou avisa que vai mandar foto) e a quantidade,
  e o site abre o WhatsApp com a mensagem pronta. Nada é enviado pra servidor nenhum.
- **Uma página por serviço:** pneus, freios, suspensão, alinhamento e balanceamento, troca de óleo e revisão,
  cada uma com como funciona, avaliações e dúvidas frequentes.
- **Prova social na primeira tela:** nota 4,9 no Google com mais de 300 avaliações e mais de 10 mil carros atendidos.
- **Rápido de verdade:** export estático, fotos pré-otimizadas em WebP com `srcset`, sem banco e sem backend.
- **Privacidade levada a sério:** aviso de cookies com Aceitar e Recusar, mapa só depois do aceite, medição de
  anúncios sem personalização e política de privacidade que descreve o que o site realmente faz.
- **Funciona sem JavaScript:** sem JS, os controles que dependem de script somem e aparece um link direto de contato.
- **Movimento com respeito:** o pisca-pisca de Natal fica parado pra quem pede menos movimento no sistema.
- **Fácil de manter:** telefone, endereço, horário, serviços, avaliações e FAQ ficam num arquivo só,
  [`src/lib/site.ts`](src/lib/site.ts). Mudou ali, mudou no site inteiro.

---

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) com `output: "export"` |
| Interface | React 19, Tailwind CSS 4, Motion |
| Linguagem | TypeScript |
| Hospedagem | Cloudflare Pages (headers de segurança e CSP em `public/_headers`) |
| Testes | `node --test` (regras, calendário, consentimento, export) + ESLint + `tsc` |

---

## Rodando localmente

O `next dev` com Turbopack quebra nesse projeto por causa do `next/font` (veja o topo de `next.config.ts`).
Use sempre o build de produção:

```bash
npm install
npm run build
npx serve out -p 3000
```

**Ver outra estação:** só em `localhost`, dá pra simular o dia pela URL.

```text
http://localhost:3000/?data=2026-11-20   → Black November
http://localhost:3000/?data=2026-12-10   → Natal (Vai viajar?)
http://localhost:3000/?data=2027-01-12   → Voltou de viagem?
http://localhost:3000/?data=2027-01-20   → Vai viajar? (verão)
```

Em produção o parâmetro é ignorado: vale sempre a data de verdade.

**Testes:**

```bash
npm run build
node --test tests/*.test.mjs
npm run lint
npx tsc --noEmit --incremental false
```

Os testes do export leem o HTML de `out/`, então gere o build antes.

---

## Estrutura

```text
src/
├── app/          páginas: home, /pneus, /freios, /suspensao, /alinhamento-e-balanceamento,
│                 /troca-de-oleo, /revisao, /historia, /privacidade
├── components/   um componente por bloco visual (faixa, Black November, Natal, orçamento…)
└── lib/
    ├── site.ts   conteúdo do site inteiro (fonte única)
    ├── epoca.ts  calendário das campanhas
    └── promo.ts  pneus da Black November
public/
├── img/ e logo/  originais + variantes otimizadas em WebP
└── _headers      segurança e CSP do Cloudflare Pages
docs/prints/     prints deste README
```

<details>
<summary><b>Detalhes técnicos</b> (deploy, imagens e privacidade)</summary>

### Deploy

Cloudflare Pages com build `npm run build` e saída `web/out`. O `output: "export"` gera `out/` porque o Pages serve
arquivo estático, sem o servidor do Next. Isso também desliga a otimização do `next/image`: por isso as fotos em
`public/img/` já saem pré-otimizadas do próprio repositório.

Security headers e CSP (em `Report-Only`) ficam em `public/_headers`, que o Cloudflare Pages lê sozinho, e não em
`next.config.ts`, que o export estático ignora.

### Imagens responsivas

Fotos e logo têm variantes em WebP em `public/img/otimizadas/` e `public/logo/otimizadas/`; os originais ficam
intactos. O componente `Foto` usa o manifest gerado e `srcset`, inclusive no logo do cabeçalho e do rodapé. Fotos com
qualidade 72; o logo sem perdas depois de redimensionar. Pra regenerar:

```bash
npm run imagens:otimizar
npm run build
```

O script usa o Sharp que já vem com o Next (nenhuma dependência nova), só mexe nas pastas de variantes e em
`src/lib/imagens-otimizadas.json`, e confere que cada original manteve o hash.

### Privacidade

- A medição do Google Ads vale desde a primeira visita, sempre com personalização negada; o mapa começa desligado.
- O aviso tem só **Aceitar** e **Recusar**. Aceitar libera o mapa e mantém a medição; recusar bloqueia os dois, não
  carrega o script, tenta apagar os cookies `_gcl_` do domínio e recarrega a página.
- O link **Cookies** no rodapé reabre o mesmo aviso. A escolha (`jura-privacidade-v1`) vale 180 dias; se o
  armazenamento falhar, vale só na visita.
- Em `localhost` a tag fica bloqueada mesmo com aceite, e contatos e rotas aparecem só no console como `[Jura local]`.

</details>

---

<div align="center">

**Jura Auto Center** · Av. Loreto, 889 · Araras/SP · desde 2019<br/>
[Site](https://juraautocenter.com.br) · [Instagram](https://instagram.com/juraautocenter) · [Avaliações no Google](https://www.google.com/maps?cid=1526924904733249290)

<sub>Feito por <a href="https://github.com/oJoaoLucas">João Lucas</a></sub>

</div>
