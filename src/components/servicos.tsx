import Image from "next/image";
import Link from "next/link";
import { servicos } from "@/lib/site";
import { ArrowIcon } from "./icons";
import { Foto } from "./foto";

/* Página de cada serviço. Alinhamento e balanceamento dividem a mesma; suspensão e amortecedores também. */
const PAGINA: Record<string, string> = {
  pneus: "/#orcamento",
  alinhamento: "/alinhamento-e-balanceamento",
  balanceamento: "/alinhamento-e-balanceamento",
  freios: "/freios",
  suspensao: "/suspensao",
  amortecedores: "/suspensao",
  "troca-de-oleo": "/troca-de-oleo",
  revisao: "/revisao",
};

/* Uma linha de resumo por serviço, tirada dos textos que já estão em lib/site. */
const RESUMO: Record<string, string> = {
  pneus: "Nacional, importado e remold. Orçamento fechado antes da montagem.",
  alinhamento: "O pneu gasta por igual e o carro anda reto.",
  balanceamento: "Acaba com a trepidação no volante.",
  freios: "Pastilha, disco, tambor e fluido.",
  suspensao: "Diagnóstico antes de trocar qualquer peça.",
  amortecedores: "Troca conforme a recomendação técnica.",
  "troca-de-oleo": "Óleo e filtro, com a data da próxima troca.",
  revisao: "Item por item, com o estado real de cada peça.",
};

/**
 * Serviços da home: o pneu é a porta de entrada e vira um bloco com foto que leva pro balcão da capa;
 * os outros são uma lista de linhas, cada uma levando pra página do serviço.
 */
export function Servicos() {
  const [pneus, ...demais] = servicos;
  return (
    <div>
      <Link
        href={PAGINA[pneus.slug]}
        className="group relative isolate flex min-h-[190px] items-end overflow-hidden rounded-[14px] bg-surface p-5 sm:min-h-[200px] sm:p-7"
      >
        <Foto
          src="/img/pneus-prateleira.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="-z-10 object-cover object-[60%_50%] transition-transform duration-500 ease-jura group-hover:scale-[1.04]"
        />
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(20_20_20/0.95)_0%,rgb(20_20_20/0.8)_55%,rgb(20_20_20/0.35)_100%)]" />
        <span className="flex w-full flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
          <span>
            <span className="block font-display text-[2.4rem] leading-[0.9] text-cream sm:text-[3rem]">Pneus</span>
            <span className="mt-1.5 block max-w-[34ch] text-[0.92rem] leading-snug text-[#e4e4e4]">{RESUMO[pneus.slug]}</span>
          </span>
          <span className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm bg-jura px-4 font-ui text-[0.8rem] font-bold tracking-[0.05em] text-white uppercase transition-colors group-hover:bg-jura-strong">
            Pedir preço
            <ArrowIcon className="size-4" />
          </span>
        </span>
      </Link>

      <ul className="mt-2">
        {demais.map((s) => (
          <li key={s.slug} className="border-b border-line">
            <Link
              href={PAGINA[s.slug]}
              className="group flex min-h-[68px] items-center gap-4 py-3 transition-colors hover:bg-white/[0.03] sm:gap-5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-md bg-[#1b1b1b] transition-colors group-hover:bg-jura/20">
                <Image src={s.icone} alt="" width={96} height={96} className="size-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-ui text-[1.05rem] leading-tight font-bold text-cream">{s.titulo}</span>
                <span className="mt-0.5 block text-[0.86rem] leading-snug text-soft">{RESUMO[s.slug]}</span>
              </span>
              <ArrowIcon className="size-5 shrink-0 text-jura-title transition-transform duration-300 ease-jura group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
