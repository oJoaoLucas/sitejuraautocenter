import { MapaConsentido } from "@/components/mapa-consentido";
import Link from "next/link";
import type { Metadata } from "next";
import { Diferenciais } from "@/components/diferenciais";
import { Faq } from "@/components/faq";
import { FaqSchema } from "@/components/faq-schema";
import { Foto } from "@/components/foto";
import { OndeEstamosCarrossel } from "@/components/carrossel";
import { ArrowIcon, InstagramIcon, PhoneIcon, PinIcon, StarIcon, Stars, WhatsAppIcon } from "@/components/icons";
import { ListaBlack, SeloBlack } from "@/components/black-november";
import { SoNaPromo, SoNaViagem } from "@/components/promo";
import { ChecklistViagem, SeloViagem, whatsRevisaoFimDeAno } from "@/components/natal";
import { QuoteForm } from "@/components/quote-form";
import { Reveal } from "@/components/reveal";
import { Servicos } from "@/components/servicos";
import { Btn, BtnWhats, Eyebrow, SpeedBars, Wrap } from "@/components/ui";
import { campanhaDoDia, ehViagem } from "@/lib/epoca";
import { avaliacoesGoogle, celularLink, cta, faq, site, telefoneFixoLink } from "@/lib/site";

export const metadata: Metadata = {
  description:
    "Pneus, alinhamento, balanceamento, freios, suspensão, troca de óleo e revisão em Araras/SP. Desde 2019, mais de 10 mil carros e nota 4,9 no Google.",
};

/* Só a foto da campanha que vale no dia do build ganha prioridade: as duas com `priority`
   viravam dois preloads e a capa demorava mais (20/12/2026, LCP 3,5 s no celular). */
const viagemNoBuild = ehViagem(campanhaDoDia()?.id ?? null);

export default function Home() {
  return (
    <>
      <FaqSchema itens={faq} />

      {/* ============================================================
          1. HERO
          Foto real do galpão com overlay. Conteúdo à esquerda, não
          centralizado: o olho brasileiro lê da esquerda e a foto
          respira à direita.
          ============================================================ */}
      <section className="relative flex min-h-[90dvh] items-end overflow-hidden pt-[76px]">
        <div className="absolute inset-0">
          <SoNaViagem
            fallback={
              <Foto
                src="/img/fachada-hero.webp"
                alt="Fachada do Jura Auto Center aberta na Avenida Loreto, 889, em Araras"
                fill
                priority={!viagemNoBuild}
                sizes="100vw"
                className="object-cover object-[58%_42%]"
              />
            }
          >
            {/* Dezembro: a fachada à noite, com o letreiro aceso (clima de fim de ano, foto real). */}
            <Foto
              src="/img/fachada-noite.webp"
              alt="Fachada do Jura Auto Center à noite, com o letreiro aceso, na Avenida Loreto, 889, em Araras"
              fill
              priority={viagemNoBuild}
              sizes="100vw"
              className="object-cover object-[60%_45%]"
            />
          </SoNaViagem>
          {/* No computador a camada clareia à direita pra fachada aparecer; o texto
              fica sobre a parte escura da esquerda. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(178deg,rgb(20_20_20/0.82)_0%,rgb(20_20_20/0.5)_34%,rgb(20_20_20/0.97)_92%),linear-gradient(92deg,rgb(20_20_20/0.92)_0%,rgb(20_20_20/0.28)_62%)] lg:bg-[linear-gradient(180deg,rgb(20_20_20/0.55)_0%,rgb(20_20_20/0.12)_38%,rgb(20_20_20/0.9)_94%),linear-gradient(90deg,rgb(20_20_20/0.94)_0%,rgb(20_20_20/0.7)_38%,rgb(20_20_20/0.05)_72%)]"
          />
        </div>

        <Wrap className="relative pb-14 sm:pb-20 lg:pb-24">
          <div className="max-w-3xl">
            {/* Único elemento pequeno do hero: a prova social que o brand book pede acima da dobra */}
            <Reveal className="mb-6 inline-flex items-center gap-2.5 rounded-sm border border-line bg-surface/80 px-3.5 py-2 text-[0.8125rem] text-muted backdrop-blur-sm">
              <Stars className="size-[15px]" />
              <span>
                <b className="font-ui font-extrabold text-cream">{site.prova.nota}</b> no Google,
                mais de {site.prova.avaliacoes} avaliações
              </span>
            </Reveal>

            <SoNaViagem>
              <SeloViagem />
            </SoNaViagem>
            <Reveal>
              <h1 className="mb-4 text-[clamp(2.75rem,7.5vw,4.5rem)] [text-shadow:0_2px_24px_rgb(0_0_0/0.6)]">
                <span className="block">Pneu, freio e suspensão</span>
                <span className="block text-jura-title">é no Jura.</span>
              </h1>
            </Reveal>

            <Reveal>
              <p className="mb-8 max-w-lg text-[1.075rem] leading-relaxed text-[#e4e4e4]">
                <SoNaViagem
                  fallback={
                    <>
                      Em Araras desde 2019, cuidando de quem depende do carro todo dia.
                      Peça seu orçamento pelo WhatsApp.
                    </>
                  }
                >
                  Vai pegar estrada no fim de ano? A gente revisa pneu, freio e suspensão antes da viagem.
                  Peça pelo WhatsApp.
                </SoNaViagem>
              </p>
            </Reveal>

            <Reveal className="flex flex-wrap gap-3.5">
              <SoNaViagem
                fallback={
                  <BtnWhats href={cta.whatsPrincipal} className="max-sm:w-full" local="hero">
                    Chamar no WhatsApp
                  </BtnWhats>
                }
              >
                <BtnWhats href={whatsRevisaoFimDeAno} className="max-sm:w-full" local="hero-revisao">
                  Pedir revisão no WhatsApp
                </BtnWhats>
              </SoNaViagem>
              <Btn href={celularLink} variant="red" className="max-sm:w-full" evento="ligar_agora_click" local="hero">
                <PhoneIcon className="size-5 shrink-0" />
                Ligar agora
              </Btn>
            </Reveal>
            <p className="mt-4 text-[0.875rem] text-muted">
              Pagamento em até <b className="font-ui font-bold text-cream">10x no cartão</b>
            </p>

            {/* Números discretos logo abaixo do CTA: o cliente já lê de cara,
                sem precisar descer a página. */}
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-line/60 pt-5 text-[0.8125rem] text-soft">
              <span>
                <b className="font-ui font-bold text-cream">{site.prova.anos}</b> anos em Araras
              </span>
              <span>
                <b className="font-ui font-bold text-cream">{site.prova.carros}+</b> carros
                atendidos
              </span>
            </div>
          </div>
        </Wrap>
      </section>

      <SoNaViagem>
        <ChecklistViagem />
      </SoNaViagem>

      {/* ============================================================
          2. ORÇAMENTO DE PNEU
          Logo abaixo da apresentação: quem vem de anúncio de pneu vê o
          formulário sem rolar por serviço nenhum. Abre o WhatsApp com a
          mensagem pronta, o menor atrito entre dúvida e conversa.
          ============================================================ */}
      <section
        id="orcamento"
        className="relative scroll-mt-20 overflow-hidden border-b border-line py-14 lg:bg-ink-deep lg:py-20"
      >
        {/* Fundo só no mobile: a foto do pneu com degradê escuro por
            trás do formulário, em vez de uma figura separada grande.
            No desktop ela some daqui e volta como a foto ao lado. */}
        <div className="absolute inset-0 lg:hidden">
          <Foto src="/img/pneus-estoque.webp" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(16_16_16/0.8)_0%,rgb(16_16_16/0.92)_40%,rgb(16_16_16/0.98)_100%)]" />
        </div>

        <Wrap className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <SoNaPromo
                fallback={
                  <SoNaViagem
                    fallback={
                      <>
                        <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
                          Peça seu orçamento de pneus <span className="text-jura-title">pelo WhatsApp</span>
                        </h2>
                        <p className="mt-4 leading-relaxed text-muted">
                          Diz a medida que está escrita no seu pneu e quantos você precisa. A gente responde
                          com o preço à vista e o parcelado.
                        </p>
                      </>
                    }
                  >
                    <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
                      Pneu novo pra <span className="text-jura-title">viagem de fim de ano</span>
                    </h2>
                    <p className="mt-4 leading-relaxed text-muted">
                      Diz a medida que está escrita no seu pneu e quantos você precisa. A gente responde
                      pelo WhatsApp com o preço à vista e o parcelado no cartão.
                    </p>
                  </SoNaViagem>
                }
              >
                <SeloBlack />
                <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
                  Pneu com <span className="text-jura-title">preço de Black</span> o mês inteiro
                </h2>
                <p className="mt-4 leading-relaxed text-muted">
                  Diz a medida que está escrita no seu pneu e quantos você precisa. A gente responde
                  pelo WhatsApp com o preço de Black, à vista e parcelado.
                </p>
                {/* No computador a arte ao lado já traz a lista. */}
                <ListaBlack className="mt-6 lg:hidden" />
              </SoNaPromo>
              <QuoteForm local="home" enxuto />
              <p className="mt-6 text-[0.875rem] text-soft">
                Quer ver tudo sobre pneus?{" "}
                <Link
                  href="/pneus"
                  className="inline-flex min-h-11 items-center text-muted underline underline-offset-4 transition-colors hover:text-jura-text"
                >
                  Página de pneus
                </Link>
              </p>
            </Reveal>

            <Reveal delay={0.12} className="hidden lg:block">
              <SoNaPromo
                fallback={
                  <figure className="overflow-hidden rounded-md border border-line">
                    <Foto
                      src="/img/pneus-estoque.webp"
                      alt="Pneus novos no estoque do Jura Auto Center"
                      width={1000}
                      height={850}
                      sizes="45vw"
                      className="aspect-[4/3.4] w-full object-cover"
                    />
                  </figure>
                }
              >
                <figure className="mx-auto max-w-[460px] overflow-hidden rounded-md border border-line">
                  <Foto
                    src="/img/black-november.webp"
                    alt="Black November no Jura: preço de Black em pneus nacionais 175/65 R14 e 175/70 R13, importados aro 15 e remoldados aro 13, 14 e 15"
                    width={1080}
                    height={1350}
                    sizes="460px"
                    className="h-auto w-full"
                  />
                </figure>
              </SoNaPromo>
            </Reveal>
          </div>
        </Wrap>
      </section>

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
          7. PRÉVIA DA HISTÓRIA
          ============================================================ */}
      <section className="py-14 lg:py-20">
        <Wrap>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-18">
            <Reveal>
              <figure className="relative overflow-hidden rounded-md border border-line">
                <Foto
                  src="/img/loja-antiga-2019.webp"
                  alt="A primeira loja do Jura Auto Center em Araras, antes da mudança"
                  width={1200}
                  height={750}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[16/10] w-full object-cover saturate-[0.85] contrast-[1.05]"
                />
                <span className="absolute top-4 left-4 skew-jura rounded-sm bg-jura px-3 py-1.5">
                  <span className="unskew-jura block font-ui text-[0.72rem] font-extrabold tracking-[0.08em] text-white uppercase">
                    A loja de 2019
                  </span>
                </span>
              </figure>
            </Reveal>

            <Reveal delay={0.12}>
              <Eyebrow>De onde a gente veio</Eyebrow>
              <h2 className="mb-4 text-[clamp(2rem,5vw,2.75rem)]">
                Tudo começou em <span className="text-jura-title">um lugar bem menor</span>
              </h2>
              <p className="leading-relaxed text-muted">
                Em 15 de junho de 2019 o Jura abriu a porta pela primeira vez, num ponto pequeno,
                com muito menos ferramenta e nenhum cliente na agenda. Cinco anos depois veio o
                auto center novo, os elevadores e o paredão de pneus que você vê hoje.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Quem mudou de endereço foi a loja. O jeito de atender continuou igual.
              </p>
              <Btn href="/historia" variant="ghost" className="mt-7">
                Conheça a história
                <ArrowIcon className="size-5" />
              </Btn>
            </Reveal>
          </div>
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
