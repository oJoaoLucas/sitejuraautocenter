import { MapaConsentido } from "@/components/mapa-consentido";
import Link from "next/link";
import type { Metadata } from "next";
import { Diferenciais } from "@/components/diferenciais";
import { Faq } from "@/components/faq";
import { FaqSchema } from "@/components/faq-schema";
import { Foto } from "@/components/foto";
import { OndeEstamosCarrossel } from "@/components/carrossel";
import { InstagramIcon, PhoneIcon, PinIcon, StarIcon, Stars, WhatsAppIcon } from "@/components/icons";
import { SoNaViagem } from "@/components/promo";
import { ChecklistViagem } from "@/components/natal";
import { AbertoAgora } from "@/components/aberto-agora";
import { BalcaoPneu } from "@/components/balcao-pneu";
import { Reveal } from "@/components/reveal";
import { Servicos } from "@/components/servicos";
import { Btn, BtnWhats, Eyebrow, SpeedBars, Wrap } from "@/components/ui";
import { avaliacoesGoogle, cta, faq, site, telefoneFixoLink } from "@/lib/site";

export const metadata: Metadata = {
  description:
    "Pneus, alinhamento, balanceamento, freios, suspensão, troca de óleo e revisão em Araras/SP. Desde 2019, mais de 10 mil carros e nota 4,9 no Google.",
};

export default function Home() {
  return (
    <>
      <FaqSchema itens={faq} />

      {/* ============================================================
          1. CAPA: BALCÃO DO PNEU (20/12/2026, dono escolheu a versão B)
          Celular (B2): faixa com a foto da prateleira, fundo claro e os
          aros em botões. Computador (B3): foto grande à direita, título
          à esquerda e o balcão num cartão claro por cima.
          ============================================================ */}
      <section id="orcamento" className="relative scroll-mt-20 overflow-hidden bg-[#f3f3f2] text-ink lg:flex lg:min-h-[100svh] lg:items-center lg:bg-ink lg:pt-[150px] lg:pb-14 lg:text-cream">
        <div className="relative h-[232px] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[38%] lg:h-auto">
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
          <h1 className="text-[clamp(2.9rem,12vw,3.4rem)] leading-[0.92] text-ink lg:text-cream lg:max-w-[620px] lg:text-[clamp(3.8rem,5.6vw,5.4rem)] lg:[text-shadow:0_2px_24px_rgb(0_0_0/0.6)]">
            <span className="lg:hidden">Qual o aro do seu carro?</span>
            <span className="hidden lg:block">Pneu novo pro seu carro</span>
            <span className="mt-2 hidden bg-jura px-3 pt-1 text-white lg:inline-block">é no Jura.</span>
          </h1>

          <div className="mt-3 lg:mt-8 lg:w-[560px] lg:rounded-[18px] lg:bg-[#f4f4f3] lg:p-6 lg:text-ink lg:shadow-[0_20px_50px_rgb(0_0_0/0.45)]">
            <p className="mb-4 flex flex-wrap items-center gap-2.5 text-[0.9rem] text-[#555]">
              Tá na lateral do pneu:
              <span className="rounded-[4px] bg-ink px-2 pt-1 pb-0.5 font-display text-[1.4rem] leading-none tracking-[0.06em] text-white">
                175/65 R<span className="text-jura-text">14</span>
              </span>
            </p>
            <BalcaoPneu local="capa" />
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

      <SoNaViagem>
        <ChecklistViagem />
      </SoNaViagem>

      {/* ============================================================
          3. SERVIÇOS
          Grid bento: pneus ocupa 2x2 porque é a especialidade que
          traz cliente. Os ícones são os oficiais do brand book.
          ============================================================ */}
      <section id="servicos" className="scroll-mt-20 py-14 lg:py-20">
        <Wrap>
          <Reveal className="mb-10 max-w-2xl lg:mb-12">
            <Eyebrow>O que fazemos</Eyebrow>
            <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
              Especialistas em <span className="text-jura-title">suspensão, freios e pneus</span>
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Pneu, alinhamento, balanceamento, freios, suspensão, amortecedores, óleo e revisão —
              o que a maior parte dos carros de Araras precisa, feito bem feito.
            </p>
            <SpeedBars className="mt-6" />
          </Reveal>

          <Servicos />

          <p className="mt-6 text-[0.9rem] text-muted">
            Quer mais detalhes? Veja a página de{" "}
            <Link href="/pneus" className="text-cream underline underline-offset-4">pneus</Link>, de{" "}
            <Link href="/freios" className="text-cream underline underline-offset-4">freios</Link>, de{" "}
            <Link href="/alinhamento-e-balanceamento" className="text-cream underline underline-offset-4">alinhamento e balanceamento</Link> ou de{" "}
            <Link href="/suspensao" className="text-cream underline underline-offset-4">suspensão e amortecedores</Link>.
          </p>
        </Wrap>
      </section>

      {/* ============================================================
          6. AVALIAÇÕES DO GOOGLE
          Depoimentos reais, copiados do perfil do Jura no Google
          (prints em /avaliacoes). Nunca inventar depoimento.
          ============================================================ */}
      <section id="avaliacoes" className="scroll-mt-20 border-y border-line bg-ink-deep py-14 lg:py-20">
        <Wrap>
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <Eyebrow>Quem já passou por aqui</Eyebrow>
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

          <div className="no-scrollbar -mx-5 grid snap-x snap-mandatory grid-flow-col auto-cols-[minmax(292px,1fr)] gap-3.5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
            {avaliacoesGoogle.map((a) => (
              <figure
                key={a.nome}
                className="flex snap-start flex-col gap-3.5 rounded-md border border-line bg-surface p-6"
              >
                <Stars className="size-[17px]" />
                <p className="line-clamp-6 text-[0.9rem] leading-relaxed text-soft">{a.texto}</p>
                <figcaption className="mt-auto border-t border-line pt-3.5">
                  <b className="block font-ui text-[0.9rem] font-bold text-cream">{a.nome}</b>
                </figcaption>
              </figure>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-8 flex justify-center">
            <Btn href={site.avaliarUrl} variant="ghost" external>
              <Stars className="size-4" />
              Deixar uma avaliação
            </Btn>
          </Reveal>
        </Wrap>
      </section>

      {/* ============================================================
          4. ONDE ESTAMOS
          Mapa + endereço + a fachada, pra pessoa reconhecer o lugar
          quando chegar na rua.
          ============================================================ */}
      <section
        id="onde-estamos"
        className="scroll-mt-20 border-y border-line bg-ink-deep py-14 lg:py-20"
      >
        <Wrap>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="text-[clamp(2rem,5vw,2.75rem)]">Como chegar no Jura</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Avenida Loreto, 889, no Campinho, com estacionamento próprio ao lado da loja.
            </p>
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="grid content-start gap-6">
              <div className="h-[220px] overflow-hidden rounded-md border border-line bg-surface">
                <MapaConsentido />
              </div>

              <div className="border-l-[3px] border-jura pl-4.5">
                <h3 className="mb-1.5 font-ui text-[1.05rem] font-bold">Endereço</h3>
                <address className="text-[0.95rem] leading-relaxed text-muted not-italic">
                  {site.endereco.rua}
                  <br />
                  {site.endereco.bairro}, {site.endereco.cidade}/{site.endereco.uf}
                  <br />
                  CEP {site.endereco.cep}
                </address>
              </div>

              <div className="border-l-[3px] border-jura pl-4.5">
                <h3 className="mb-1.5 font-ui text-[1.05rem] font-bold">Horário</h3>
                <ul className="grid gap-1.5 text-[0.95rem]">
                  {site.horario.map((h) => (
                    <li key={h.dia} className="flex max-w-80 justify-between gap-4 text-muted">
                      <span>{h.dia}</span>
                      <b className="font-semibold text-cream">{h.hora}</b>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[0.85rem] text-soft">
                  Por ordem de chegada. Em dia cheio, quanto mais cedo melhor.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Btn href={site.mapsUrl} variant="red" external evento="tracar_rota_click">
                  <PinIcon className="size-5" />
                  Traçar rota
                </Btn>
                <Btn href={cta.whatsFila} variant="quiet" external evento="fila_click">
                  Ver como está a fila
                </Btn>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="grid content-start gap-6">
              <OndeEstamosCarrossel />

              {/* Contato direto: número que se lê e se disca, sem esconder atrás
                  de só um botão de WhatsApp. Quatro contatos, bem encaixados em 2x2. */}
              <div className="grid gap-3 rounded-md border border-line bg-surface px-5 py-5 sm:grid-cols-2">
                <a
                  href={cta.whatsPrincipal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-jura-text"
                >
                  <WhatsAppIcon className="size-5 shrink-0 text-whats" />
                  <span>
                    <span className="block text-[0.72rem] tracking-[0.08em] text-soft uppercase">
                      WhatsApp
                    </span>
                    <b className="font-ui text-[0.975rem] font-bold">{site.whatsappExibicao}</b>
                  </span>
                </a>
                <a
                  href={telefoneFixoLink}
                  className="flex items-center gap-3 transition-colors hover:text-jura-text"
                >
                  <PhoneIcon className="size-5 shrink-0 text-jura-title" />
                  <span>
                    <span className="block text-[0.72rem] tracking-[0.08em] text-soft uppercase">
                      Telefone fixo
                    </span>
                    <b className="font-ui text-[0.975rem] font-bold">{site.telefoneFixo}</b>
                  </span>
                </a>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-jura-text"
                >
                  <InstagramIcon className="size-5 shrink-0" />
                  <span>
                    <span className="block text-[0.72rem] tracking-[0.08em] text-soft uppercase">
                      Instagram
                    </span>
                    <b className="font-ui text-[0.975rem] font-bold">@{site.instagram}</b>
                  </span>
                </a>
                <a
                  href={site.perfilGoogleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-jura-text"
                >
                  <StarIcon className="size-5 shrink-0 text-offer" />
                  <span>
                    <span className="block text-[0.72rem] tracking-[0.08em] text-soft uppercase">
                      Google
                    </span>
                    <b className="font-ui text-[0.975rem] font-bold">Ver perfil</b>
                  </span>
                </a>
              </div>
            </Reveal>
          </div>
        </Wrap>
      </section>

      {/* ============================================================
          5. POR QUE O JURA
          Pilha numerada sem cards, sobre a textura de pneu da marca.
          ============================================================ */}
      <section id="por-que" className="tread-bg relative scroll-mt-20 overflow-hidden py-14 lg:py-20">
        <Wrap className="relative">
          <Reveal className="max-w-2xl">
            <Eyebrow>Por que escolher o Jura</Eyebrow>
            <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
              Por que o povo volta <span className="text-jura-title">pro Jura</span>
            </h2>
          </Reveal>

          <Diferenciais />
        </Wrap>
      </section>

      {/* ============================================================
          8. DÚVIDAS
          ============================================================ */}
      <section id="duvidas" className="scroll-mt-20 border-t border-line py-14 lg:py-20">
        <Wrap>
          <Reveal className="max-w-2xl">
            <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
              Perguntas que a gente <span className="text-jura-title">ouve todo dia</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Faq />
          </Reveal>
        </Wrap>
      </section>

      {/* ============================================================
          9. CTA FINAL
          ============================================================ */}
      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#1a0d11_0%,var(--color-ink)_55%)] py-14 lg:py-20">
        <Wrap className="relative">
          <Reveal className="max-w-2xl">
            <SpeedBars className="mb-6" />
            <h2 className="text-[clamp(2.25rem,6vw,3.5rem)]">
              Seu carro pediu cuidado?
              <br />
              <span className="text-jura-title">Vem pro Jura.</span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <BtnWhats href={cta.whatsPrincipal} className="max-sm:w-full" local="cta-final">
                Chamar no WhatsApp
              </BtnWhats>
              <Btn
                href={site.mapsUrl}
                variant="ghost"
                className="max-sm:w-full"
                external
                evento="tracar_rota_click"
                local="cta-final"
              >
                Traçar rota
              </Btn>
            </div>
            <p className="mt-6 text-[0.875rem] text-soft">
              Ou passa na{" "}
              <Link href="#onde-estamos" className="inline-flex min-h-11 items-center text-muted underline underline-offset-4 transition-colors hover:text-jura-text">
                Avenida Loreto, 889
              </Link>
              , de segunda a sábado.
            </p>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
