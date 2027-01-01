/**
 * Calendário de campanhas do site (dono, 28/11/2026): a faixa do topo, o logo (gorro no Natal, óculos de sol
 * em janeiro), o enfeite abaixo da faixa e o checklist de viagem trocam sozinhos pela data, como a Black November. Passou da última data, o site
 * volta ao normal sem publicar de novo. Sem preço; "parcela no cartão" pode, "sem juros" nunca.
 * Plano: cofre, "Jura — Site no Natal 2026 (plano de estilo)".
 */

/** Texto pronto do WhatsApp em dezembro. "Vim pelo site" mantém a origem; o Jurinha deve reconhecer "REVISÃO DE FIM DE ANO" (trilho de serviço). */
export const MENSAGEM_REVISAO = "Olá! Vim pelo site e quero fazer a REVISÃO DE FIM DE ANO do meu carro antes de viajar.";
export const MENSAGEM_VOLTA = "Olá! Vim pelo site. Voltei de viagem e quero conferir o alinhamento e os pneus do carro.";
/** "Vai viajar?" de janeiro: a mesma da página /revisao. Não escrever "revisar antes de viajar": o Jurinha responde com o texto de dezembro. */
export const MENSAGEM_ANTES_DA_VIAGEM = "Olá! Vim pelo site e queria fazer uma revisão no meu carro.";

export type IdCampanha = "black" | "viagem" | "ultima-semana" | "natal" | "festas" | "fechado" | "fechado-2027" | "volta" | "viajar";

export type Campanha = {
  id: IdCampanha;
  /** Primeiro instante em que vale (horário de Brasília). */
  inicio: string;
  /** Primeiro instante em que NÃO vale mais. */
  fim: string;
  /** Destaque da faixa (Bebas, caixa alta). */
  titulo: string;
  /** Frase da faixa no computador. */
  texto: string;
  /** Frase da faixa no celular (curta). */
  textoCurto: string;
  /** Texto do botão da faixa; sem botão, a faixa é só aviso. */
  botao: string | null;
  /** Mensagem pronta do WhatsApp do botão. */
  mensagem: string | null;
  /** Enfeites: Natal (floco, gorro, pisca-pisca), verão (sol, óculos, onda) ou nenhum. */
  clima: "natal" | "verao" | null;
  /** Frase com data marcada: só aparece depois que o aparelho confere o dia (o HTML do build sai sem ela). */
  datada?: boolean;
};

export const campanhas: readonly Campanha[] = [
  {
    id: "black",
    inicio: "2026-11-01T00:00:00-03:00",
    fim: "2026-12-01T00:00:00-03:00",
    titulo: "Black November",
    texto: "Pneu com preço de Black até 30/11",
    textoCurto: "em pneus",
    botao: "Pedir preço",
    mensagem: "Quero o preço do pneu da Black November",
    clima: null,
  },
  {
    id: "viagem",
    inicio: "2026-12-01T00:00:00-03:00",
    fim: "2026-12-18T00:00:00-03:00",
    titulo: "Vai viajar?",
    texto: "Revisão de fim de ano: pneu, freio e suspensão",
    textoCurto: "revisa antes",
    botao: "Pedir revisão",
    mensagem: MENSAGEM_REVISAO,
    clima: "natal",
  },
  {
    id: "ultima-semana",
    inicio: "2026-12-18T00:00:00-03:00",
    fim: "2026-12-25T00:00:00-03:00",
    titulo: "Última semana",
    texto: "Ainda dá tempo de revisar antes do Natal",
    textoCurto: "antes do Natal",
    botao: "Pedir revisão",
    mensagem: MENSAGEM_REVISAO,
    clima: "natal",
  },
  {
    id: "natal",
    inicio: "2026-12-25T00:00:00-03:00",
    fim: "2026-12-26T00:00:00-03:00",
    titulo: "Feliz Natal",
    texto: "do Jura pra você e sua família",
    textoCurto: "do Jura pra você",
    botao: null,
    mensagem: null,
    clima: "natal",
  },
  {
    /* Recesso de 31/12 a 02/01. Vale até a loja fechar na quarta, 30/12, às 17h30. */
    id: "festas",
    inicio: "2026-12-26T00:00:00-03:00",
    fim: "2026-12-30T17:30:00-03:00",
    titulo: "Fecha 31/12",
    texto: "e reabre 04/01. Revisa antes, até quarta, 30/12",
    textoCurto: "revisa até 30",
    botao: "Pedir revisão",
    mensagem: MENSAGEM_REVISAO,
    clima: "natal",
    datada: true,
  },
  {
    id: "fechado",
    inicio: "2026-12-30T17:30:00-03:00",
    fim: "2027-01-01T00:00:00-03:00",
    titulo: "Boas festas",
    texto: "Fechado de 31/12 a 02/01. Voltamos segunda, 04/01, às 7h30",
    textoCurto: "voltamos 04/01",
    botao: null,
    mensagem: null,
    clima: "natal",
    datada: true,
  },
  {
    id: "fechado-2027",
    inicio: "2027-01-01T00:00:00-03:00",
    fim: "2027-01-04T00:00:00-03:00",
    titulo: "Feliz 2027",
    texto: "Voltamos segunda, 04/01, às 7h30",
    textoCurto: "voltamos 04/01",
    botao: null,
    mensagem: null,
    clima: "verao",
    datada: true,
  },
  {
    id: "volta",
    inicio: "2027-01-04T00:00:00-03:00",
    fim: "2027-01-18T00:00:00-03:00",
    titulo: "Voltou de viagem?",
    texto: "Confere alinhamento e pneus depois da estrada",
    textoCurto: "confere o carro",
    botao: "Pedir revisão",
    mensagem: MENSAGEM_VOLTA,
    clima: "verao",
  },
  {
    id: "viajar",
    inicio: "2027-01-18T00:00:00-03:00",
    fim: "2027-02-01T00:00:00-03:00",
    titulo: "Vai viajar?",
    texto: "Confere pneu, freio e suspensão antes de sair",
    textoCurto: "revisa antes",
    botao: "Pedir revisão",
    mensagem: MENSAGEM_ANTES_DA_VIAGEM,
    clima: "verao",
  },
];

export function campanhaDoDia(agora: Date = new Date()): Campanha | null {
  const t = agora.getTime();
  return campanhas.find((c) => t >= new Date(c.inicio).getTime() && t < new Date(c.fim).getTime()) ?? null;
}

/** Dezembro de viagem: primeira tela, checklist e orçamento "pra viagem". */
export function ehViagem(id: IdCampanha | null): boolean {
  return id === "viagem" || id === "ultima-semana" || id === "festas";
}

function clima(id: IdCampanha | null): Campanha["clima"] {
  return campanhas.find((c) => c.id === id)?.clima ?? null;
}

/** Logo com gorro: de 01/12 até 31/12. */
export function ehNatal(id: IdCampanha | null): boolean {
  return clima(id) === "natal";
}

/** Logo com óculos de sol: de 01/01 até 31/01. */
export function ehVerao(id: IdCampanha | null): boolean {
  return clima(id) === "verao";
}

function hostLocal(host: string): boolean {
  return host === "localhost" || host === "127.0.0.1" || host === "[::1]" || host.endsWith(".localhost");
}

/**
 * A data que vale na página. Só na prévia local dá pra simular outro dia com `?data=2026-12-01`
 * (no site de verdade o parâmetro é ignorado).
 */
export function agoraDaPagina(): Date {
  if (typeof window !== "undefined" && hostLocal(window.location.hostname)) {
    const d = new URLSearchParams(window.location.search).get("data");
    if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) return new Date(`${d}T12:00:00-03:00`);
  }
  return new Date();
}
