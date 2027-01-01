/**
 * Enfeite de janeiro (no lugar do pisca-pisca do Natal): a barra de baixo da faixa vira onda, com um fio
 * amarelo de sol acompanhando. Anda devagar e para com movimento reduzido (globals.css). Não recebe clique.
 */
export function OndaVerao() {
  return (
    <div aria-hidden="true" className="onda-verao pointer-events-none fixed inset-x-0 top-(--faixa) z-61 h-[14px] overflow-hidden">
      <svg width="calc(100% + 56px)" height="14">
        <defs>
          <pattern id="onda-verao" width="56" height="14" patternUnits="userSpaceOnUse">
            <path d="M0 0H56V3C42 3 42 8 28 8S14 3 0 3Z" fill="var(--color-jura)" />
            <path d="M0 6C14 6 14 11 28 11S42 6 56 6" fill="none" stroke="var(--color-offer)" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="100%" height="14" fill="url(#onda-verao)" />
      </svg>
    </div>
  );
}
