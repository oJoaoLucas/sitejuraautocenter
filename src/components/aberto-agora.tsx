"use client";

import { useEffect, useState } from "react";

/* Horário do Jura (site.horario) em minutos, por dia da semana (0 = domingo). */
const HORARIO: Record<number, [number, number] | undefined> = {
  1: [450, 1050], 2: [450, 1050], 3: [450, 1050], 4: [450, 1050], 5: [450, 1050], 6: [450, 720],
};
/* Dias que a loja não abre (horário de fim de ano 2026, decidido pelo dono em 13 e 21/12/2026). */
const FECHADO = new Set(["2026-12-25", "2026-12-26", "2026-12-31", "2027-01-01", "2027-01-02"]);
const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

function agoraEmAraras(d = new Date()) {
  const p = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit",
    weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(d);
  const v = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(v("weekday"));
  return { data: `${v("year")}-${v("month")}-${v("day")}`, dia, min: Number(v("hour")) * 60 + Number(v("minute")) };
}
const hora = (m: number) => (m % 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}` : `${m / 60}h`);
function horarioDe(data: string, dia: number) { return FECHADO.has(data) ? undefined : HORARIO[dia]; }
function somarDias(data: string, n: number) {
  const d = new Date(`${data}T12:00:00-03:00`); d.setDate(d.getDate() + n);
  return agoraEmAraras(d).data;
}

export function statusDoJura(agora = new Date()): { aberto: boolean; texto: string } {
  const { data, dia, min } = agoraEmAraras(agora);
  const hoje = horarioDe(data, dia);
  if (hoje && min >= hoje[0] && min < hoje[1]) return { aberto: true, texto: `Aberto agora, até as ${hora(hoje[1])}` };
  if (hoje && min < hoje[0]) return { aberto: false, texto: `Abre hoje às ${hora(hoje[0])}` };
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7, h = horarioDe(somarDias(data, i), d);
    if (h) return { aberto: false, texto: `Fechado agora. Abre ${i === 1 ? "amanhã" : DIAS[d]} às ${hora(h[0])}` };
  }
  return { aberto: false, texto: "Fechado agora" };
}

/** Selo com o horário de agora, calculado no horário de Araras. No HTML estático sai só o horário fixo. */
export function AbertoAgora({ className = "" }: { className?: string }) {
  const [s, setS] = useState<{ aberto: boolean; texto: string } | null>(null);
  useEffect(() => {
    const atualizar = () => setS(statusDoJura());
    atualizar();
    const t = setInterval(atualizar, 60_000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.8125rem] font-semibold ${className}`}>
      <i aria-hidden="true" className={`size-2 rounded-full ${s?.aberto ? "bg-whats shadow-[0_0_0_4px_rgb(37_211_102/0.25)]" : "bg-soft"}`} />
      {s ? s.texto : "Seg a sex 7h30 às 17h30, sáb até 12h"}
    </span>
  );
}
