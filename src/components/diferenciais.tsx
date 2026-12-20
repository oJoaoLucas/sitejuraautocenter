import Link from "next/link";
import { diferenciais, site } from "@/lib/site";
import { ArrowIcon } from "./icons";

/** Os motivos que ficam na home. Estacionamento já aparece em "Como chegar" e o tempo de casa vira número. */
const NA_HOME = ["preco-justo", "atendimento", "quem-e-o-jura"];

/**
 * "Por que o povo volta": três motivos soltos (sem abrir nem fechar) e três números da casa.
 * Roda sobre faixa vermelha, então tudo é branco.
 */
export function Diferenciais() {
  const itens = diferenciais.filter((d) => NA_HOME.includes(d.slug));
  const numeros = [
    { n: `${site.prova.anos}`, t: "anos em Araras" },
    { n: `+${site.prova.carros}`, t: "carros atendidos" },
    { n: site.prova.nota, t: "no Google" },
  ];
  return (
    <div className="mt-9 grid gap-10 lg:mt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <dl className="grid grid-cols-3 gap-3 self-start border-y border-white/25 py-5 lg:grid-cols-1 lg:gap-0 lg:border-y-0 lg:py-0">
        {numeros.map((x) => (
          <div key={x.t} className="lg:flex lg:items-baseline lg:gap-4 lg:border-b lg:border-white/25 lg:py-5 lg:first:pt-0">
            <dt className="font-display text-[clamp(2.4rem,9vw,3.4rem)] leading-[0.9] text-white lg:text-[4.6rem]">{x.n}</dt>
            <dd className="mt-1 text-[0.78rem] leading-tight text-white/85 lg:text-base">{x.t}</dd>
          </div>
        ))}
      </dl>

      <ul className="grid gap-7">
        {itens.map((d) => (
          <li key={d.slug}>
            <h3 className="font-ui text-[1.3rem] leading-tight font-bold text-white lg:text-[1.5rem]">{d.titulo}</h3>
            <p className="mt-2 max-w-[56ch] text-[0.98rem] leading-relaxed text-white/90">{d.texto}</p>
            {d.ctaHref && d.ctaLabel && (
              <Link
                href={d.ctaHref}
                className="mt-2 inline-flex min-h-11 items-center gap-2 font-ui text-[0.9rem] font-bold text-white underline underline-offset-4"
              >
                {d.ctaLabel}
                <ArrowIcon className="size-4" />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
