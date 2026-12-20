import { Reveal } from "./reveal";
import { Wrap } from "./ui";

/* Sem preço, sem marca, sem prazo: só o que cada tipo é e pra quem costuma servir.
   Se o dono quiser citar marcas ou garantia de fábrica, ele passa o dado. // a confirmar com o dono */
const tipos = [
  {
    nome: "Nacional",
    texto: "Fabricado no Brasil. É o que a maioria dos carros de Araras usa no dia a dia.",
  },
  {
    nome: "Importado",
    texto: "Fabricado fora do país, com mais opções de desenho e de marca pra escolher.",
  },
  {
    nome: "Remold",
    texto: "A carcaça é reaproveitada e leva borracha nova na banda. Costuma custar menos.",
  },
] as const;

export function PneusTipos() {
  return (
    <section className="py-14 lg:py-20">
      <Wrap>
        <Reveal className="max-w-2xl">
          <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
            Nacional, importado ou <span className="text-jura-title">remold</span>
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            A gente explica a diferença real pro seu tipo de uso e você escolhe com a informação na mão.
          </p>
        </Reveal>
        <ul className="mt-8 grid gap-3.5 md:grid-cols-3">
          {tipos.map((t) => (
            <li key={t.nome} className="rounded-md border border-line bg-surface p-6">
              <i className="mb-4 block h-2 w-8 skew-jura rounded-[2px] bg-jura" aria-hidden="true" />
              <h3 className="font-display text-[1.9rem] leading-none">{t.nome}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{t.texto}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
