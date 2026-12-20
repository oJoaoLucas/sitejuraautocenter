/**
 * Medidas mais pedidas no WhatsApp do Jura, por aro (conversas do Jurinha dos
 * últimos 120 dias, levantadas em 20/12/2026). Servem de atalho no balcão da
 * capa: quem não acha a sua medida toca em "Outra medida" e digita.
 * Revisar de tempos em tempos com o banco (bot.atendimentos.medida).
 */
export const AROS = [13, 14, 15, 16, 17, 18] as const;
export type Aro = (typeof AROS)[number];

export const medidasPorAro: Record<Aro, readonly string[]> = {
  13: ["175/70 R13", "175/75 R13", "165/70 R13"],
  14: ["175/65 R14", "175/70 R14", "185/70 R14", "185/65 R14", "185/60 R14"],
  15: ["185/60 R15", "185/65 R15", "195/60 R15", "195/55 R15", "195/65 R15"],
  16: ["205/55 R16", "195/55 R16", "205/60 R16", "185/55 R16", "215/65 R16"],
  17: ["225/45 R17", "215/50 R17", "205/55 R17", "215/55 R17", "215/60 R17"],
  18: ["225/55 R18", "225/60 R18", "235/60 R18"],
};
