import type { Metadata } from "next";
import Link from "next/link";
import { Btn, BtnWhats, Eyebrow, SpeedBars, Wrap } from "@/components/ui";
import { cta, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: false },
};

const atalhos = [
  { href: "/pneus", label: "Pneus" },
  { href: "/freios", label: "Freios" },
  { href: "/suspensao", label: "Suspensão" },
  { href: "/alinhamento-e-balanceamento", label: "Alinhamento" },
  { href: "/troca-de-oleo", label: "Troca de óleo" },
  { href: "/revisao", label: "Revisão" },
];

export default function NaoEncontrada() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-28 lg:py-32">
      <Wrap>
        <div className="max-w-2xl">
          <Eyebrow>Erro 404</Eyebrow>
          <p aria-hidden="true" className="font-display text-[clamp(7rem,28vw,13rem)] leading-[0.8] text-jura-title">
            404
          </p>
          <h1 className="mt-5 text-[clamp(2.2rem,7vw,3.6rem)]">Essa página não está aqui</h1>
          <p className="mt-4 max-w-lg leading-relaxed text-muted">
            O endereço pode ter mudado ou estar escrito errado. Volta pro início ou chama o Jura
            no WhatsApp que a gente resolve.
          </p>
          <SpeedBars className="mt-6" />

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Btn href="/" variant="red">Voltar pro início</Btn>
            <BtnWhats href={cta.whatsPrincipal} local="404">Chamar no WhatsApp</BtnWhats>
          </div>

          <nav aria-label="Páginas do site" className="mt-10 border-t border-line pt-6">
            <p className="mb-3 font-ui text-[0.7rem] font-bold tracking-[0.2em] text-soft uppercase">
              Ou vai direto
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
              {atalhos.map((a) => (
                <li key={a.href}>
                  <Link href={a.href} className="inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-cream hover:underline">
                    {a.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-4 text-xs text-soft">{site.assinatura}</p>
        </div>
      </Wrap>
    </section>
  );
}
