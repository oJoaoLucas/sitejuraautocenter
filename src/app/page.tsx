import type { Metadata } from "next";
import { Diferenciais } from "@/components/diferenciais";
import { Faq } from "@/components/faq";
import { FaqSchema } from "@/components/faq-schema";
import { Foto } from "@/components/foto";
import { HomeAvaliacoes } from "@/components/home-avaliacoes";
import { HomeComoChegar } from "@/components/home-como-chegar";
import { PinIcon, Stars } from "@/components/icons";
import { SoNaViagem } from "@/components/promo";
import { ChecklistViagem } from "@/components/natal";
import { AbertoAgora } from "@/components/aberto-agora";
import { BalcaoPneu } from "@/components/balcao-pneu";
import { Reveal } from "@/components/reveal";
import { Servicos } from "@/components/servicos";
import { Btn, BtnWhats, SpeedBars, Wrap } from "@/components/ui";
import { cta, faq, site } from "@/lib/site";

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
          2. SERVIÇOS: título e foto à esquerda (computador), lista à direita.
          Pneu leva pro balcão da capa; os outros, pra página do serviço.
          ============================================================ */}
      <section id="servicos" className="scroll-mt-20 py-14 lg:py-24">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <SpeedBars className="mb-5" />
              <h2 className="text-[clamp(2.3rem,7vw,3.6rem)] leading-[0.95]">
                O que o Jura <span className="text-jura-title">faz</span>
              </h2>
              <p className="mt-4 max-w-[40ch] leading-relaxed text-muted">
                Pneu, suspensão e freio são a casa. Óleo e revisão também.
              </p>
              <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-[14px] lg:block">
                <Foto src="/img/oficina-elevadores.webp" alt="Box com elevadores do Jura Auto Center" fill sizes="30vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <Servicos />
              <p className="mt-5 text-[0.9rem] text-soft">
                Não achou o que precisa?{" "}
                <a href={cta.whatsPrincipal} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-cream underline underline-offset-4 hover:text-jura-text">
                  Pergunta no WhatsApp
                </a>
                .
              </p>
            </Reveal>
          </div>
        </Wrap>
      </section>

      {/* ============================================================
          3. AVALIAÇÕES DO GOOGLE: faixa clara, quebra o ritmo escuro.
          Depoimentos reais (avaliacoesGoogle). Nunca inventar.
          ============================================================ */}
      <section id="avaliacoes" className="scroll-mt-20 bg-[#f3f3f2] py-14 text-ink lg:py-20">
        <Wrap>
          <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div className="flex items-center gap-4">
              <span className="font-display text-[5rem] leading-[0.8] text-ink lg:text-[6.5rem]">{site.prova.nota}</span>
              <div>
                <Stars className="size-5" />
                <p className="mt-1.5 font-ui text-[0.9rem] leading-tight font-bold">
                  nota no Google
                  <span className="block font-normal text-[#666]">mais de {site.prova.avaliacoes} avaliações</span>
                </p>
              </div>
            </div>
            <Btn href={site.avaliarUrl} variant="red" external className="max-sm:w-full">
              <Stars className="size-4" />
              Deixar uma avaliação
            </Btn>
          </Reveal>
          <HomeAvaliacoes />
        </Wrap>
      </section>

      {/* ============================================================
          4. COMO CHEGAR (sem mapa: vídeo da fachada + botão do Google Maps)
          ============================================================ */}
      <HomeComoChegar />

      {/* ============================================================
          5. POR QUE O POVO VOLTA: faixa vermelha, três motivos e três números.
          ============================================================ */}
      <section id="por-que" className="scroll-mt-20 bg-jura py-14 text-white lg:py-20">
        <Wrap>
          <Reveal>
            <h2 className="text-[clamp(2.2rem,7vw,3.6rem)] leading-[0.95] text-white">
              Por que o povo volta pro Jura
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <Diferenciais />
          </Reveal>
        </Wrap>
      </section>

      {/* ============================================================
          6. DÚVIDAS: título de um lado, perguntas do outro (computador)
          ============================================================ */}
      <section id="duvidas" className="scroll-mt-20 py-14 lg:py-20">
        <Wrap>
          <div className="grid gap-2 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <Reveal>
              <h2 className="text-[clamp(2rem,6vw,3rem)] leading-[0.95]">
                Perguntas que a gente <span className="text-jura-title">ouve todo dia</span>
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <Faq />
            </Reveal>
          </div>
        </Wrap>
      </section>

      {/* ============================================================
          7. CHAMADA FINAL, curta
          ============================================================ */}
      <section className="bg-[linear-gradient(120deg,#1a0d11_0%,var(--color-ink)_60%)] py-12 lg:py-16">
        <Wrap className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <Reveal>
            <p className="font-ui text-[clamp(2.2rem,8vw,3.6rem)] leading-none font-black italic">
              Vem pro <span className="text-jura-title">Jura!</span>
            </p>
            <p className="mt-2 text-[0.95rem] text-muted">{site.endereco.rua}, {site.endereco.bairro}. Segunda a sábado, por ordem de chegada.</p>
          </Reveal>
          <Reveal delay={0.05} className="flex flex-wrap gap-3.5">
            <BtnWhats href={cta.whatsPrincipal} className="max-sm:w-full" local="cta-final">
              Chamar no WhatsApp
            </BtnWhats>
            <Btn href={site.mapsUrl} variant="ghost" className="max-sm:w-full" external evento="tracar_rota_click" local="cta-final">
              <PinIcon className="size-5" />
              Traçar rota
            </Btn>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
