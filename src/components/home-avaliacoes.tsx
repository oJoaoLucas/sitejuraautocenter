"use client";

import { useRef, useState } from "react";
import { avaliacoesGoogle } from "@/lib/site";
import { ChevronIcon, Stars } from "./icons";

/**
 * Faixa de avaliações reais do Google. A rolagem é a nativa (com snap): o dedo arrasta de verdade e
 * os botões só levam pro mesmo lugar. Sem avanço automático.
 */
export function HomeAvaliacoes() {
  const trilha = useRef<HTMLUListElement>(null);
  const [i, setI] = useState(0);

  function ir(delta: number) {
    const t = trilha.current;
    if (!t) return;
    const card = t.firstElementChild as HTMLElement | null;
    const passo = (card?.offsetWidth ?? 300) + 14;
    t.scrollBy({ left: delta * passo, behavior: "smooth" });
  }

  return (
    <div>
      <ul
        ref={trilha}
        onScroll={(e) => {
          const t = e.currentTarget;
          const card = t.firstElementChild as HTMLElement | null;
          setI(Math.round(t.scrollLeft / ((card?.offsetWidth ?? 300) + 14)));
        }}
        aria-label="Avaliações de clientes no Google"
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
      >
        {avaliacoesGoogle.map((a) => (
          <li
            key={a.nome}
            className="flex w-[82%] shrink-0 snap-start flex-col gap-3 rounded-[14px] bg-white p-5 shadow-[0_6px_22px_rgb(0_0_0/0.07)] sm:w-[360px] lg:w-[380px]"
          >
            <Stars className="size-4" />
            <p className="line-clamp-[9] text-[0.93rem] leading-relaxed text-[#333]">{a.texto}</p>
            <b className="mt-auto border-t border-[#e6e6e6] pt-3 font-ui text-[0.9rem] text-ink">{a.nome}</b>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center justify-between">
        <span className="font-ui text-[0.8rem] font-bold text-[#666]">
          {Math.min(i + 1, avaliacoesGoogle.length)} de {avaliacoesGoogle.length}
        </span>
        <span className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => ir(-1)} aria-label="Avaliação anterior" className="grid size-11 place-items-center rounded-full border border-ink/20 bg-white text-ink transition-colors hover:bg-ink hover:text-white">
            <ChevronIcon className="size-5 rotate-90" />
          </button>
          <button type="button" onClick={() => ir(1)} aria-label="Próxima avaliação" className="grid size-11 place-items-center rounded-full border border-ink/20 bg-white text-ink transition-colors hover:bg-ink hover:text-white">
            <ChevronIcon className="size-5 -rotate-90" />
          </button>
        </span>
      </div>
    </div>
  );
}
