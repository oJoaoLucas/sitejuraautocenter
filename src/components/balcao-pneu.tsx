"use client";

import { useId, useState } from "react";
import { AROS, medidasPorAro, type Aro } from "@/lib/medidas-por-aro";
import { mascararMedidaPneu, normalizarMedidaPneu } from "@/lib/medida-pneu";
import { mensagemPneus, whats } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/**
 * Balcão do pneu (capa da home, 20/12/2026, versão B escolhida pelo dono):
 * toca no aro, escolhe a medida mais pedida daquele aro (ou digita outra),
 * escolhe quantos e abre o WhatsApp com a mensagem pronta.
 * O clique é medido pelo ouvinte global (data-evento="orcamento_pneus").
 */
export function BalcaoPneu({ local }: { local: string }) {
  const id = useId();
  const [aro, setAro] = useState<Aro | null>(null);
  const [medida, setMedida] = useState("");
  const [outra, setOutra] = useState(false);
  const [digitada, setDigitada] = useState("");
  const [qtd, setQtd] = useState(4);

  const final = outra ? normalizarMedidaPneu(digitada) ?? "" : medida;
  const incompleta = outra && digitada.trim() !== "" && !final;
  const href = whats(mensagemPneus({ quantidade: qtd, medida: final, digitada: incompleta ? digitada : undefined }));
  const rotulo = final
    ? `Pedir preço do ${final}`
    : incompleta ? "Pedir preço mesmo assim" : "Não sei a medida, mandar foto";

  function escolherAro(a: Aro) {
    setAro(a);
    setMedida("");
    setOutra(false);
  }

  return (
    <div>
      <div role="group" aria-label="Aro do pneu" className="grid grid-cols-6 gap-2">
        {AROS.map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={aro === a}
            onClick={() => escolherAro(a)}
            className={`h-14 rounded-[10px] border-2 border-ink font-display text-[1.9rem] leading-none transition-[background-color,color,transform,box-shadow] duration-200 ease-jura focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jura lg:h-16 lg:text-[2.2rem] ${
              aro === a ? "-translate-y-[3px] bg-ink text-white shadow-[0_6px_0_var(--color-jura)]" : "bg-white text-ink hover:bg-[#ececec]"
            }`}
          >
            {a}
          </button>
        ))}
      </div>

      {aro && (
        <div role="group" aria-label={`Medidas do aro ${aro}`} className="mt-4 flex flex-wrap gap-2">
          {medidasPorAro[aro].map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={!outra && medida === m}
              onClick={() => { setMedida(m); setOutra(false); }}
              className={`min-h-11 rounded-full border px-3.5 font-ui text-[0.9rem] font-bold transition-colors duration-200 ${
                !outra && medida === m ? "border-jura bg-jura text-white" : "border-[#d4d4d4] bg-white text-ink hover:border-ink"
              }`}
            >
              {m.replace(` R${aro}`, "")}
              <small className={`ml-1 text-[0.7rem] font-semibold ${!outra && medida === m ? "text-[#ffd5db]" : "text-[#7a7a7a]"}`}>R{aro}</small>
            </button>
          ))}
          <button
            type="button"
            aria-pressed={outra}
            onClick={() => { setOutra(true); setMedida(""); }}
            className={`min-h-11 rounded-full border px-3.5 text-[0.9rem] transition-colors duration-200 ${
              outra ? "border-ink bg-ink text-white" : "border-[#d4d4d4] bg-white text-[#555] hover:border-ink"
            }`}
          >
            Outra medida
          </button>
        </div>
      )}

      {outra && (
        <div className="mt-3">
          <label htmlFor={`${id}-medida`} className="text-[0.85rem] text-[#555]">Medida escrita na lateral</label>
          <input
            id={`${id}-medida`}
            inputMode="numeric"
            autoComplete="off"
            placeholder={`185/65 R${aro ?? 15}`}
            value={digitada}
            onChange={(e) => setDigitada(mascararMedidaPneu(e.target.value))}
            aria-describedby={incompleta ? `${id}-aviso` : undefined}
            className="mt-1 block h-12 w-full max-w-60 rounded-[10px] border-2 border-ink bg-white px-3 font-display text-[1.6rem] tracking-[0.04em] text-ink outline-none focus:border-jura"
          />
          <p id={`${id}-aviso`} aria-live="polite" className="mt-1.5 text-[0.85rem] text-jura">
            {incompleta ? "Confere a medida. Ex.: 185/65 R15" : ""}
          </p>
        </div>
      )}

      {(final || incompleta) && (
        <div role="group" aria-label="Quantos pneus" className="mt-4 flex items-center gap-2 text-[0.9rem] text-[#555]">
          <span className="mr-1">Quantos?</span>
          {[1, 2, 4].map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={qtd === n}
              onClick={() => setQtd(n)}
              className={`h-11 w-12 rounded-[10px] border font-ui text-[0.95rem] font-bold transition-colors duration-200 ${
                qtd === n ? "border-ink bg-ink text-white" : "border-[#d4d4d4] bg-white text-ink hover:border-ink"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      )}

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-evento="orcamento_pneus"
        data-local={local}
        className="mt-5 flex min-h-14 w-full items-center justify-center gap-2.5 rounded-sm bg-whats px-6 font-ui text-[1rem] font-bold text-whats-ink transition-[transform,background-color] duration-200 ease-jura hover:-translate-y-0.5 hover:bg-[#2ee878] lg:w-fit"
      >
        <WhatsAppIcon className="size-5 shrink-0" />
        {rotulo}
      </a>
    </div>
  );
}
