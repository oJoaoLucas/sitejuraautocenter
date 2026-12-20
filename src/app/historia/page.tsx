import type { Metadata } from "next";
import { Foto } from "@/components/foto";
import { Timeline } from "@/components/timeline";
import { Reveal } from "@/components/reveal";
import { Btn, BtnWhats, Eyebrow, SpeedBars, Wrap } from "@/components/ui";
import { cta, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nossa história",
  description:
    "Da loja pequena no 829 da Avenida Loreto, em 2019, ao auto center no 889 hoje: a trajetória do Jura Auto Center em Araras, contada em datas reais.",
  alternates: { canonical: "/historia" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Jura Auto Center",
    title: "Nossa história | Jura Auto Center",
    description: "Da loja pequena no 829 da Avenida Loreto, em 2019, ao auto center no 889 hoje: a trajetória do Jura Auto Center em Araras, contada em datas reais.",
    url: "/historia",
    images: [{ url: "/img/og.jpg", width: 1200, height: 630, alt: "Fachada do Jura Auto Center" }],
  },
};

const galeria = [
  { src: "/img/oficina-galpao-alto.webp", alt: "Vista ampla do Jura Auto Center", grande: true },
  { src: "/img/oficina-elevadores.webp", alt: "Box com elevadores do Jura Auto Center" },
  { src: "/img/pneus-prateleira.webp", alt: "Prateleira com o estoque de pneus" },
  { src: "/img/oficina-interior.webp", alt: "Vista interna do auto center com elevadores e pneus" },
  { src: "/img/oficina-galpao-amplo.webp", alt: "Estoque de pneus do Jura Auto Center" },
];

export default function Historia() {
  return (
    <>
      {/* ============================================================
          CAPA. Mesmo desenho da capa da home: no celular, foto em faixa
          e fundo claro; no computador, escuro com foto grande e um cartão
          claro por cima. A foto é a loja antiga, de onde a história vem.
          ============================================================ */}
      <section className="relative overflow-hidden bg-[#f3f3f2] text-ink lg:flex lg:min-h-[88svh] lg:items-center lg:bg-ink lg:pt-[120px] lg:pb-14 lg:text-cream">
        <div className="relative h-[210px] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[36%] lg:h-auto">
          <Foto
            src="/img/loja-antiga-2019.webp"
            alt="A primeira sede do Jura Auto Center, na Avenida Loreto, 829, em Araras"
            fill
            priority
            sizes="(min-width: 1024px) 64vw, 100vw"
            className="object-cover object-[50%_45%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(20_20_20/0.7)_0%,rgb(20_20_20/0.05)_45%)] lg:bg-[linear-gradient(90deg,var(--color-ink)_0%,rgb(20_20_20/0)_34%),linear-gradient(180deg,rgb(20_20_20/0.9)_0%,rgb(20_20_20/0)_30%)]" />
        </div>

        <Wrap className="relative pt-9 pb-10 lg:pt-0 lg:pb-0">
          <span aria-hidden="true" className="absolute top-0 right-0 h-2.5 w-[46%] origin-top-right -skew-x-[24deg] bg-jura lg:hidden" />
          <h1 className="text-[clamp(2.9rem,12vw,3.4rem)] leading-[0.92] text-ink lg:max-w-[620px] lg:text-[clamp(3.8rem,5.6vw,5.4rem)] lg:text-cream lg:[text-shadow:0_2px_24px_rgb(0_0_0/0.6)]">
            <span className="block">Duas lojas,</span>
            <span className="mt-2 inline-block bg-jura px-3 pt-1 text-white">uma história só.</span>
          </h1>

          <div className="mt-5 lg:mt-8 lg:w-[540px] lg:rounded-[18px] lg:bg-[#f4f4f3] lg:p-6 lg:text-ink lg:shadow-[0_20px_50px_rgb(0_0_0/0.45)]">
            <ol className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <li>
                <span className="block font-display text-[2.4rem] leading-none text-ink">2019</span>
                <span className="mt-1 block text-[0.82rem] leading-snug text-[#555] lg:text-[0.9rem]">
                  15 de junho, Avenida Loreto, <b className="font-ui text-ink">829</b>
                </span>
              </li>
              <li aria-hidden="true" className="font-display text-[1.8rem] leading-none text-jura">
                &rarr;
              </li>
              <li>
                <span className="block font-display text-[2.4rem] leading-none text-ink">2024</span>
                <span className="mt-1 block text-[0.82rem] leading-snug text-[#555] lg:text-[0.9rem]">
                  14 de fevereiro, mesma avenida, <b className="font-ui text-ink">889</b>
                </span>
              </li>
            </ol>
            <BtnWhats href={cta.whatsPrincipal} className="mt-4 w-full" local="historia-capa">
              Fale pelo WhatsApp
            </BtnWhats>
          </div>
        </Wrap>
      </section>

      {/* ============================================================
          LINHA DO TEMPO. Fundo claro, ano grande em Bebas.
          ============================================================ */}
      <section className="bg-[#f3f3f2] pt-4 pb-14 text-ink lg:py-20">
        <Wrap>
          <Reveal className="mb-9 max-w-2xl border-l-[3px] border-jura py-1 pl-5 lg:mb-14">
            <p className="font-display text-[clamp(1.6rem,4vw,2.4rem)] leading-[1.05] tracking-[0.01em] uppercase">
              Cuidou do carro, cuidou de quem você leva nele.
            </p>
          </Reveal>

          <h2 className="sr-only">Linha do tempo do Jura</h2>
          <Timeline />
        </Wrap>
      </section>

      {/* ============================================================
          QUEM É O JURA
          A pessoa antes da placa. O brand book manda mostrar gente de
          verdade, e é o que dá alma ao resto da página.
          ============================================================ */}
      <section className="py-14 lg:py-20">
        <Wrap>
          <div className="grid items-center gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <figure className="relative mx-auto max-w-sm overflow-hidden rounded-[14px] shadow-[0_20px_50px_rgb(0_0_0/0.45)] lg:max-w-none">
                <Foto
                  src="/img/jura-mecanico.webp"
                  alt="Jura, mecânico e dono do Jura Auto Center"
                  width={1200}
                  height={1500}
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="aspect-4/5 w-full object-cover"
                />
              </figure>
            </Reveal>

            <Reveal delay={0.08}>
              <Eyebrow>Quem é o Jura</Eyebrow>
              <h2 className="mb-5 text-[clamp(2.25rem,6vw,3.25rem)] leading-[0.95]">
                Antes da placa na fachada,
                <br />
                <span className="text-jura-title">tem uma pessoa</span>
              </h2>
              <div className="grid max-w-[60ch] gap-4 text-[1rem] leading-[1.75] text-muted">
                <p>
                  Nascido em Minas Gerais, em <strong className="text-cream">15 de junho de 1977</strong>, Jura é
                  mecânico por profissão e por vocação. Antes de colocar o nome dele num auto center,
                  passou mais de vinte anos trabalhando com mecânica: embaixo do carro dos outros,
                  ouvindo cliente e aprendendo a identificar problema que começa só com um barulho
                  diferente.
                </p>
                <p>
                  Em <strong className="text-cream">15 de junho de 2019</strong>, exatamente no dia em que completou 42
                  anos, abriu o Jura Auto Center. A data não foi sorteada: se era pra começar uma
                  história nova, que começasse no dia dele.
                </p>
                <p>
                  Jura é mineiro, pai, marido e mecânico. Mesmo com o crescimento da equipe e a
                  mudança pra uma loja maior, ele nunca saiu da oficina. Quem chega ainda encontra o
                  próprio Jura de boné, no meio dos elevadores, ouvindo o carro, conversando com o
                  cliente e acompanhando o diagnóstico de perto.
                </p>
                <p>
                  O nome na fachada não representa só o dono. Representa mais de duas décadas de
                  experiência, trabalho sério e compromisso com quem confia o carro à equipe. Antes
                  da placa, existe uma pessoa. E por trás do Jura Auto Center, existe o Jura.
                </p>
              </div>
            </Reveal>
          </div>
        </Wrap>
      </section>

      {/* ============================================================
          A OFICINA HOJE + números
          ============================================================ */}
      <section className="border-y border-line bg-ink-deep py-14 lg:py-20">
        <Wrap>
          <Reveal className="mb-8 max-w-2xl">
            <h2 className="text-[clamp(2.25rem,6vw,3.25rem)] leading-[0.95]">A oficina hoje</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Quatro elevadores, alinhamento e o paredão de pneus que virou cenário
              de quase toda foto do Instagram.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:grid-rows-2 lg:gap-4">
            {galeria.map((img, i) => (
              <Reveal
                key={img.src}
                delay={i * 0.04}
                className={img.grande ? "col-span-2 lg:row-span-2" : ""}
              >
                <figure className="group h-full overflow-hidden rounded-[12px] border border-line">
                  <Foto
                    src={img.src}
                    alt={img.alt}
                    width={900}
                    height={900}
                    sizes={img.grande ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                    className={`w-full object-cover transition-transform duration-600 ease-jura group-hover:scale-105 ${
                      img.grande ? "aspect-[16/10] lg:aspect-auto lg:h-full" : "aspect-square lg:h-full"
                    }`}
                  />
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-10 lg:mt-16 lg:grid-cols-4">
            {[
              { valor: `${site.prova.carros}+`, label: "carros atendidos" },
              { valor: "2019", label: "chegada em Araras" },
              { valor: "2", label: "estruturas nessa história" },
              { valor: `${site.prova.nota}`, label: "de nota no Google" },
            ].map((n, i) => (
              <Reveal key={n.label} delay={i * 0.04}>
                <span className="block font-display text-[clamp(2.6rem,9vw,3.75rem)] leading-[0.9] text-jura-title">
                  {n.valor}
                </span>
                <span className="mt-1.5 block text-[0.9rem] text-muted">{n.label}</span>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </section>

      {/* CTA final */}
      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#1a0d11_0%,var(--color-ink)_55%)] py-14 lg:py-20">
        <Wrap>
          <Reveal className="max-w-2xl">
            <SpeedBars className="mb-6" />
            <h2 className="text-[clamp(2.25rem,6vw,3.5rem)] leading-[0.95]">
              Faça parte da nossa história.
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Todo carro que entra aqui vira um pedaço dessa história. O seu pode ser o próximo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <BtnWhats href={cta.whatsPrincipal} className="max-sm:w-full" local="historia-final">
                Fale pelo WhatsApp
              </BtnWhats>
              <Btn href="/#servicos" variant="ghost" className="max-sm:w-full">
                Conheça nossos serviços
              </Btn>
            </div>
            <p className="mt-6 text-[0.875rem] text-soft">
              {site.endereco.rua}, {site.endereco.bairro}, {site.endereco.cidade}/{site.endereco.uf}
            </p>
          </Reveal>
        </Wrap>
      </section>
    </>
  );
}
