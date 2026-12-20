import Image from "next/image";
import { AbertoAgora } from "@/components/aberto-agora";
import { Faq } from "@/components/faq";
import { FaqSchema, ServicoSchema } from "@/components/faq-schema";
import { Foto } from "@/components/foto";
import { PhoneIcon, PinIcon, Stars } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ServicoVideo } from "@/components/servico-video";
import { Btn, BtnWhats, SpeedBars, Wrap } from "@/components/ui";
import { avaliacoesGoogle, celularLink, cta, site } from "@/lib/site";
import { passosServico, type PaginaServico } from "@/lib/servicos-paginas";

/**
 * Molde das páginas de serviço (freios, suspensão, alinhamento, óleo, revisão).
 * Referência: a página de serviço da Porto Seguro Centro Automotivo, no idioma
 * da capa nova da home.
 * 1. primeira tela (foto, título, WhatsApp, Ligar agora, cartão de resumo)
 * 2. o que é o serviço + sinais 3. o que fazemos 4. como funciona (com vídeo)
 * 5. avaliações 6. dúvidas 7. chamada final + endereço.
 */
export function ServicoPagina({ d }: { d: PaginaServico }) {
  const depoimentos = d.depoimentos
    .map((nome) => avaliacoesGoogle.find((a) => a.nome === nome))
    .filter((a) => a !== undefined);

  /* Linhas do resumo: só entram as que têm dado (duracao, recomendacao, veiculos ainda a confirmar com o dono). */
  const resumo = [
    { rotulo: "Duração média", valor: d.duracao },
    { rotulo: "De quanto em quanto tempo fazer", valor: d.recomendacao },
    { rotulo: "Pra quais carros", valor: d.veiculos },
    { rotulo: "Como é o atendimento", valor: "Por ordem de chegada, sem agendar. O valor é combinado antes de começar." },
  ].filter((l) => l.valor);

  /* Vídeos primeiro, depois as fotos, só duas peças de mídia no "como funciona". */
  const midias = [
    ...(d.videos ?? []).map((v) => ({ tipo: "video" as const, ...v })),
    { tipo: "foto" as const, src: d.fotoPasso, alt: d.altPasso, poster: "" },
    { tipo: "foto" as const, src: d.fotoHero, alt: "Oficina do Jura Auto Center", poster: "" },
  ].slice(0, 2);

  return (
    <>
      <FaqSchema itens={d.faq} />
      <ServicoSchema nome={d.titulo} descricao={d.descricao} rota={d.rota} />

      {/* ============================================================
          1. PRIMEIRA TELA
          Celular: fundo claro, foto em faixa e o resumo em cartão.
          Computador: escuro, foto grande à direita e o resumo em cartão
          claro por cima (mesmo idioma da capa da home).
          ============================================================ */}
      <section
        id="inicio"
        className="relative overflow-hidden bg-[#f3f3f2] pt-[72px] text-ink lg:flex lg:min-h-[100svh] lg:items-center lg:bg-ink lg:pt-[130px] lg:pb-14 lg:text-cream"
      >
        <div className="relative h-[140px] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[34%] lg:h-auto">
          <Foto
            src={d.fotoServico}
            alt={d.altServico}
            fill
            priority
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover object-[50%_40%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgb(20_20_20/0.45)_0%,rgb(20_20_20/0)_40%)] lg:bg-[linear-gradient(90deg,var(--color-ink)_0%,rgb(20_20_20/0)_30%),linear-gradient(180deg,rgb(20_20_20/0.85)_0%,rgb(20_20_20/0)_28%)]"
          />
          <AbertoAgora className="absolute bottom-[-16px] left-5 z-10 bg-white text-[#1d6b37] shadow-[0_4px_14px_rgb(0_0_0/0.15)] lg:top-[130px] lg:right-8 lg:bottom-auto lg:left-auto lg:bg-ink/80 lg:text-cream lg:backdrop-blur-sm" />
        </div>

        <Wrap className="relative pt-8 pb-10 lg:pt-0 lg:pb-0">
          <span aria-hidden="true" className="absolute top-0 right-0 h-2.5 w-[46%] origin-top-right -skew-x-[24deg] bg-jura lg:hidden" />
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_440px] lg:items-center lg:gap-12">
            <div>
              <h1 className="text-[clamp(2.4rem,10vw,3rem)] leading-[0.92] lg:text-[clamp(3.4rem,5vw,4.8rem)] lg:[text-shadow:0_2px_24px_rgb(0_0_0/0.6)]">
                <span className="block">{d.h1[0]}</span>
                <span className="block text-jura lg:text-jura-title">{d.h1[1]}</span>
                <span className="block">{d.h1[2]}</span>
              </h1>

              <p className="mt-3 max-w-lg text-[0.975rem] leading-relaxed text-[#444] lg:mt-5 lg:text-[1.075rem] lg:text-[#e4e4e4]">
                {d.lead}
              </p>

              <div className="mt-5 flex flex-wrap gap-3 lg:mt-7 lg:gap-3.5">
                <BtnWhats href={d.whatsHref} className="max-sm:w-full" local="hero">
                  Pedir no WhatsApp
                </BtnWhats>
                <Btn href={celularLink} variant="red" className="max-sm:w-full" evento="ligar_agora_click" local="hero">
                  <PhoneIcon className="size-5 shrink-0" />
                  Ligar agora
                </Btn>
              </div>

              <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.875rem] text-[#555] lg:text-muted">
                <span className="flex items-center gap-2">
                  <Stars className="size-4" />
                  <b className="font-ui font-bold text-ink lg:text-cream">{site.prova.nota}</b> no Google
                </span>
                <span className="font-ui text-[1rem] font-black italic text-ink lg:text-cream">
                  Vem pro <span className="text-jura">Jura!</span>
                </span>
              </p>
            </div>

            <div className="mt-8 rounded-[18px] bg-white p-5 shadow-[0_8px_30px_rgb(0_0_0/0.1)] lg:mt-0 lg:bg-[#f4f4f3] lg:p-6 lg:text-ink lg:shadow-[0_20px_50px_rgb(0_0_0/0.45)]">
              <h2 className="font-display text-[1.7rem] leading-none text-ink">Resumo</h2>
              <dl className="mt-4 grid gap-3.5">
                {resumo.map((l) => (
                  <div key={l.rotulo}>
                    <dt className="text-[0.8125rem] text-[#666]">{l.rotulo}</dt>
                    <dd className="mt-0.5 font-ui text-[0.95rem] leading-snug font-bold text-ink">{l.valor}</dd>
                  </div>
                ))}
                <div>
                  <dt className="text-[0.8125rem] text-[#666]">O que está incluso</dt>
                  <dd className="mt-1.5">
                    <ul className="grid gap-1.5">
                      {d.faz.map((f) => (
                        <li key={f.titulo} className="flex items-start gap-2.5 font-ui text-[0.9rem] leading-snug font-bold text-ink">
                          <i className="mt-[0.45rem] block h-1.5 w-4 shrink-0 skew-jura rounded-[2px] bg-jura" aria-hidden="true" />
                          {f.titulo}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Wrap>
      </section>

      {/* ============================================================
          2. O QUE É O SERVIÇO + SINAIS
          ============================================================ */}
      <section id="servico" className="scroll-mt-20 py-14 lg:py-20">
        <Wrap>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
                O que é <span className="text-jura-title">o serviço</span>
              </h2>
              <SpeedBars className="mt-5" />
              <p className="mt-6 max-w-xl leading-relaxed text-muted">{d.oQueE}</p>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="text-[clamp(1.75rem,4vw,2.25rem)]">
                Seu carro está <span className="text-jura-title">pedindo?</span>
              </h2>
              <ul className="mt-5 grid gap-3">
                {d.sinais.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[0.95rem] text-muted">
                    <i className="mt-2 block h-2 w-5 shrink-0 skew-jura rounded-[2px] bg-jura" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-[0.875rem] leading-relaxed text-soft">{d.sinaisNota}</p>
            </Reveal>
          </div>
        </Wrap>
      </section>

      {/* ============================================================
          3. O QUE FAZEMOS
          ============================================================ */}
      <section id="faz" className="scroll-mt-20 border-t border-line bg-ink-deep py-14 lg:py-20">
        <Wrap>
          <Reveal className="mb-10 max-w-2xl lg:mb-12">
            <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
              O que a gente <span className="text-jura-title">faz</span>
            </h2>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {d.faz.map((f, i) => (
              <Reveal key={f.titulo} delay={i * 0.05} className="rounded-md border border-line bg-surface px-5 pt-5 pb-6">
                <div className="mb-3.5 grid size-11 place-items-center rounded-md border border-line bg-[#171717]">
                  <Image src={f.icone} alt="" width={96} height={96} className="size-6" />
                </div>
                <h3 className="mb-1.5 font-ui text-[1.1rem] leading-tight font-bold">{f.titulo}</h3>
                <p className="text-[0.875rem] leading-relaxed text-soft">{f.texto}</p>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </section>

      {/* ============================================================
          4. COMO FUNCIONA + VÍDEO/FOTO DA OFICINA
          ============================================================ */}
      <section id="como-funciona" className="scroll-mt-20 border-y border-line py-14 lg:py-20">
        <Wrap>
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <Reveal>
              <div className="grid grid-cols-2 gap-3">
                {midias.map((m) => (
                  <figure key={m.src} className="overflow-hidden rounded-md border border-line">
                    {m.tipo === "video" ? (
                      <ServicoVideo src={m.src} poster={m.poster} alt={m.alt} className="aspect-[4/5] w-full bg-[#171717] object-cover" />
                    ) : (
                      <Foto
                        src={m.src}
                        alt={m.alt}
                        width={800}
                        height={1000}
                        sizes="(max-width: 1024px) 50vw, 23vw"
                        className="aspect-[4/5] w-full object-cover"
                      />
                    )}
                  </figure>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
                Do diagnóstico ao serviço, <span className="text-jura-title">sem surpresa</span>
              </h2>
              <ol className="mt-8 grid gap-6">
                {passosServico.map((p, i) => (
                  <li key={p.titulo} className="flex gap-4">
                    <span className="grid size-10 shrink-0 skew-jura place-items-center rounded-sm bg-jura">
                      <b className="unskew-jura font-ui text-[0.95rem] font-extrabold text-white">{i + 1}</b>
                    </span>
                    <div>
                      <h3 className="font-ui text-[1.05rem] font-bold">{p.titulo}</h3>
                      <p className="mt-1 text-[0.925rem] leading-relaxed text-muted">{p.texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <BtnWhats href={d.whatsHref} className="mt-9 max-sm:w-full" local="como-funciona">
                Pedir no WhatsApp
              </BtnWhats>
            </Reveal>
          </div>
        </Wrap>
      </section>

      {/* ============================================================
          5. AVALIAÇÕES
          Depoimentos reais do Google (os mesmos da home).
          ============================================================ */}
      <section id="avaliacoes" className="scroll-mt-20 py-14 lg:py-20">
        <Wrap>
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-[clamp(2rem,5vw,2.75rem)]">O que dizem no Google</h2>
              <p className="mt-4 leading-relaxed text-muted">
                Mais de trezentas pessoas de Araras e região já avaliaram o Jura. A nota é essa, e ela é pública.
              </p>
            </div>
            <div className="flex items-center gap-4 rounded-md border border-line bg-surface px-5 py-4">
              <span className="font-display text-5xl leading-[0.85] text-offer">{site.prova.nota}</span>
              <span className="text-[0.8125rem] text-soft">
                <Stars className="mb-1 size-4" />
                <br />
                mais de {site.prova.avaliacoes} avaliações
              </span>
            </div>
          </Reveal>

          <div className="grid gap-3.5 md:grid-cols-3">
            {depoimentos.map((a) => (
              <figure key={a.nome} className="flex flex-col gap-3.5 rounded-md border border-line bg-surface p-6">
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
          6. DÚVIDAS
          ============================================================ */}
      <section id="duvidas" className="scroll-mt-20 border-t border-line py-14 lg:py-20">
        <Wrap>
          <Reveal className="max-w-2xl">
            <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
              {d.duvidasTitulo[0]} <span className="text-jura-title">{d.duvidasTitulo[1]}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Faq itens={d.faq} />
          </Reveal>
        </Wrap>
      </section>

      {/* ============================================================
          7. CHAMADA FINAL + ONDE ESTAMOS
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
                {d.ctaFinal[0]}
                <br />
                <span className="text-jura-title">{d.ctaFinal[1]}</span>
              </h2>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <BtnWhats href={d.whatsHref} className="max-sm:w-full" local="cta-final">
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
                <Btn href={site.mapsUrl} variant="red" external evento="tracar_rota_click" local={d.rota.slice(1)}>
                  <PinIcon className="size-5" />
                  Traçar rota
                </Btn>
                <Btn href={cta.whatsFila} variant="quiet" external evento="fila_click" local={d.rota.slice(1)}>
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
