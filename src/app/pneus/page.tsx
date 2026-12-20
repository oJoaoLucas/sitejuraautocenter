import type { Metadata } from "next";
import { Faq } from "@/components/faq";
import { FaqSchema, ServicoSchema } from "@/components/faq-schema";
import { Foto } from "@/components/foto";
import { PhoneIcon, PinIcon, Stars } from "@/components/icons";
import { SeloBlack } from "@/components/black-november";
import { SoNaPromo } from "@/components/promo";
import { AbertoAgora } from "@/components/aberto-agora";
import { BalcaoPneu } from "@/components/balcao-pneu";
import { PneusTipos } from "@/components/pneus-tipos";
import { Reveal } from "@/components/reveal";
import { Btn, BtnWhats, SpeedBars, Wrap } from "@/components/ui";
import {
  avaliacoesGoogle,
  celularLink,
  cta,
  faqPneus,
  pneusPassos,
  site,
} from "@/lib/site";

// 20/12/2026: 755 aparições e 0 clique em 28 dias com "até 10x" no título (e 10x não entra em propaganda).
// Agora o título fala o que a pessoa busca ("loja de pneus", "pneus araras") e a descrição, o que ela recebe.
const titulo = "Loja de pneus em Araras: nacional, importado e remold";
const descricao =
  "Manda a medida ou uma foto do pneu no WhatsApp e recebe o preço na hora. Pneu nacional, importado e remold, montagem na Av. Loreto, 889. Nota 4,9 no Google.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: "/pneus" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.nome,
    title: `${titulo} | ${site.nome}`,
    description: descricao,
    url: "/pneus",
    images: [{ url: "/img/og.jpg", width: 1200, height: 630, alt: "Fachada do Jura Auto Center" }],
  },
};

/** Avaliações que falam de pneu ou de atendimento, na ordem em que aparecem. */
const depoimentos = ["Gedaias Oliveira", "Renato Curtolo", "Gabriela Chinalia de Sena"]
  .map((nome) => avaliacoesGoogle.find((a) => a.nome === nome))
  .filter((a) => a !== undefined);

export default function Pneus() {
  return (
    <>
      <FaqSchema itens={faqPneus} />
      <ServicoSchema nome={titulo} descricao={descricao} rota="/pneus" />

      {/* ============================================================
          1. PRIMEIRA TELA (mesmo padrão da capa da home)
          Celular: fundo claro, foto da prateleira em faixa e o balcão
          (aro, medida, quantidade, WhatsApp). Computador: escuro, foto
          grande à direita e o balcão num cartão claro.
          ============================================================ */}
      <section id="orcamento" className="relative scroll-mt-20 overflow-hidden bg-[#f3f3f2] text-ink lg:flex lg:min-h-[100svh] lg:items-center lg:bg-ink lg:pt-[150px] lg:pb-14 lg:text-cream">
        <div className="relative h-[196px] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[38%] lg:h-auto">
          <Foto
            src="/img/pneus-prateleira.webp"
            alt="Prateleira de pneus novos no estoque do Jura Auto Center"
            fill
            priority
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover object-[60%_45%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(20_20_20/0.7)_0%,rgb(20_20_20/0.1)_45%)] lg:bg-[linear-gradient(90deg,var(--color-ink)_0%,rgb(20_20_20/0)_32%),linear-gradient(180deg,rgb(20_20_20/0.92)_0%,rgb(20_20_20/0.6)_14%,rgb(20_20_20/0)_32%)]" />
          <AbertoAgora className="absolute bottom-[-16px] left-5 z-10 bg-white text-[#1d6b37] shadow-[0_4px_14px_rgb(0_0_0/0.15)] lg:top-[150px] lg:right-8 lg:bottom-auto lg:left-auto lg:bg-ink/80 lg:text-cream lg:backdrop-blur-sm" />
        </div>

        <Wrap className="relative pt-9 pb-10 lg:pt-0 lg:pb-0">
          <span aria-hidden="true" className="absolute top-0 right-0 h-2.5 w-[46%] origin-top-right -skew-x-[24deg] bg-jura lg:hidden" />
          <SoNaPromo>
            <SeloBlack />
          </SoNaPromo>
          <h1 className="text-[clamp(2.3rem,9.4vw,2.9rem)] leading-[0.95] text-ink lg:max-w-[640px] lg:text-[clamp(3.4rem,5vw,4.9rem)] lg:text-cream lg:[text-shadow:0_2px_24px_rgb(0_0_0/0.6)]">
            <span className="block">Pneu nacional, importado e remold</span>
            <span className="mt-2 inline-block bg-jura px-3 pt-1 text-white">em Araras.</span>
          </h1>

          <div className="mt-4 lg:mt-8 lg:w-[560px] lg:rounded-[18px] lg:bg-[#f4f4f3] lg:p-6 lg:text-ink lg:shadow-[0_20px_50px_rgb(0_0_0/0.45)]">
            <p className="mb-4 flex flex-wrap items-center gap-2.5 text-[0.9rem] text-[#555]">
              Qual o aro? A medida tá na lateral do pneu:
              <span className="rounded-[4px] bg-ink px-2 pt-1 pb-0.5 font-display text-[1.4rem] leading-none tracking-[0.06em] text-white">
                175/65 R<span className="text-jura-text">14</span>
              </span>
            </p>
            <BalcaoPneu local="pneus" />
            <div className="mt-5 flex items-center justify-between gap-4 text-[0.85rem] text-[#666]">
              <span className="whitespace-nowrap">
                <Stars className="size-3" />{" "}
                <b className="font-ui text-ink">{site.prova.nota}</b> no Google
              </span>
              <span className="font-ui text-[1.05rem] font-black whitespace-nowrap italic text-ink lg:text-[1.15rem]">
                Vem pro <span className="text-jura">Jura!</span>
              </span>
            </div>
          </div>
        </Wrap>
      </section>

      {/* ============================================================
          2. COMO FUNCIONA + FOTO DO ESTOQUE
          ============================================================ */}
      <section className="py-14 lg:py-20">
        <Wrap>
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <Reveal>
              <figure className="overflow-hidden rounded-md border border-line">
                <Foto
                  src="/img/pneus-estoque.webp"
                  alt="Pneus novos no estoque do Jura Auto Center"
                  width={1000}
                  height={1000}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="aspect-[4/3.4] w-full object-cover"
                />
              </figure>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
                Do pedido à montagem, <span className="text-jura-title">sem complicação</span>
              </h2>
              <ol className="mt-8 grid gap-6">
                {pneusPassos.map((p, i) => (
                  <li key={p.titulo} className="flex gap-4">
                    <span className="grid size-10 shrink-0 skew-jura place-items-center rounded-sm bg-jura">
                      <b className="unskew-jura font-ui text-[0.95rem] font-extrabold text-white">
                        {i + 1}
                      </b>
                    </span>
                    <div>
                      <h3 className="font-ui text-[1.05rem] font-bold">{p.titulo}</h3>
                      <p className="mt-1 text-[0.925rem] leading-relaxed text-muted">{p.texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <BtnWhats href={cta.whatsPneus} className="mt-9 max-sm:w-full" local="como-funciona">
                Pedir preço do pneu
              </BtnWhats>
            </Reveal>
          </div>
        </Wrap>
      </section>

      <PneusTipos />

      {/* ============================================================
          3. AVALIAÇÕES
          Depoimentos reais do Google (mesmos da home).
          ============================================================ */}
      <section id="avaliacoes" className="scroll-mt-20 border-y border-line bg-ink-deep py-14 lg:py-20">
        <Wrap>
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-[clamp(2rem,5vw,2.75rem)]">O que dizem no Google</h2>
              <p className="mt-4 leading-relaxed text-muted">
                Mais de trezentas pessoas de Araras e região já avaliaram o Jura. A nota é essa,
                e ela é pública.
              </p>
            </div>
            <div className="flex items-center gap-4 rounded-md border border-line bg-surface px-5 py-4">
              <span className="font-display text-5xl leading-[0.85] text-offer">
                {site.prova.nota}
              </span>
              <span className="text-[0.8125rem] text-soft">
                <Stars className="mb-1 size-4" />
                <br />
                mais de {site.prova.avaliacoes} avaliações
              </span>
            </div>
          </Reveal>

          <div className="grid gap-3.5 md:grid-cols-3">
            {depoimentos.map((a) => (
              <figure
                key={a.nome}
                className="flex flex-col gap-3.5 rounded-md border border-line bg-surface p-6"
              >
                <Stars className="size-[17px]" />
                <p className="text-[0.9rem] leading-relaxed text-soft">{a.texto}</p>
                <figcaption className="mt-auto border-t border-line pt-3.5">
                  <b className="block font-ui text-[0.9rem] font-bold text-cream">{a.nome}</b>
                </figcaption>
              </figure>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-8 flex flex-wrap justify-center gap-3">
            <Btn href={site.perfilGoogleUrl} variant="ghost" external>
              Ver perfil no Google
            </Btn>
            <Btn href={site.avaliarUrl} variant="quiet" external>
              Deixar uma avaliação
            </Btn>
          </Reveal>
        </Wrap>
      </section>

      {/* ============================================================
          4. DÚVIDAS
          ============================================================ */}
      <section id="duvidas" className="scroll-mt-20 py-14 lg:py-20">
        <Wrap>
          <Reveal className="max-w-2xl">
            <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
              Dúvidas sobre <span className="text-jura-title">pneus</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Faq itens={faqPneus} />
          </Reveal>
        </Wrap>
      </section>

      {/* ============================================================
          5. ONDE ESTAMOS + CTA FINAL
          ============================================================ */}
      <section
        id="onde-estamos"
        className="relative overflow-hidden border-t border-line bg-[linear-gradient(120deg,#1a0d11_0%,var(--color-ink)_55%)] py-14 lg:py-20"
      >
        <Wrap className="relative">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
            <Reveal>
              <SpeedBars className="mb-6" />
              <h2 className="text-[clamp(2.25rem,6vw,3.5rem)]">
                Pneu novo pro seu carro?
                <br />
                <span className="text-jura-title">Vem pro Jura.</span>
              </h2>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Btn href="#orcamento" variant="red" className="max-sm:w-full">
                  Pedir orçamento
                </Btn>
                <BtnWhats href={cta.whatsPneus} className="max-sm:w-full" local="cta-final">
                  Falar no WhatsApp
                </BtnWhats>
                <Btn href={celularLink} variant="red" className="max-sm:w-full" evento="ligar_agora_click" local="cta-final">
                  <PhoneIcon className="size-5 shrink-0" />
                  Ligar agora
                </Btn>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="grid gap-5 rounded-md border border-line bg-surface p-6">
              <div>
                <h3 className="mb-1.5 font-ui text-[1.05rem] font-bold">Endereço</h3>
                <address className="text-[0.95rem] leading-relaxed text-muted not-italic">
                  {site.endereco.rua}, {site.endereco.bairro}
                  <br />
                  {site.endereco.cidade}/{site.endereco.uf} · estacionamento próprio ao lado
                </address>
              </div>
              <ul className="grid gap-1.5 text-[0.95rem]">
                {site.horario.map((h) => (
                  <li key={h.dia} className="flex max-w-80 justify-between gap-4 text-muted">
                    <span>{h.dia}</span>
                    <b className="font-semibold text-cream">{h.hora}</b>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Btn href={site.mapsUrl} variant="red" external evento="tracar_rota_click" local="pneus">
                  <PinIcon className="size-5" />
                  Traçar rota
                </Btn>
                <Btn href={cta.whatsFila} variant="quiet" external evento="fila_click" local="pneus">
                  Ver como está a fila
                </Btn>
              </div>
            </Reveal>
          </div>
        </Wrap>
      </section>
    </>
  );
}
