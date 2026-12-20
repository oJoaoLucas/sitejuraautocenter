import { PreferenciasCookies } from "./cookie-banner";
import { Foto } from "./foto";
import Link from "next/link";
import { cta, site, telefoneFixoLink } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { SpeedBars, Wrap } from "./ui";

// Área de toque de 44 px no celular (18/11/2026: os links tinham 20 px de altura); no computador volta ao texto simples.
const LINK = "inline-flex min-h-11 items-center transition-colors hover:text-jura-text md:min-h-0";
const LISTA = "grid gap-0 text-sm text-muted md:gap-2.5";

const TITULO = "mb-4 font-ui text-[0.78rem] font-bold uppercase tracking-[0.14em] text-soft";

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#0e0e0e] pt-12 pb-6 lg:pt-14">
      <Wrap>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            {/* Logo "fachada" do Brand Book v2: igual à fachada da loja, sempre sobre o vermelho do logo. */}
            <div className="mb-4 inline-block rounded-sm bg-[#d01911] px-4 py-3">
              <Foto
                src="/logo/jura-fachada.png"
                alt={site.nome}
                width={1200}
                height={521}
                sizes="120px"
                className="h-12 w-auto"
              />
            </div>
            <p className="font-ui text-[1.35rem] font-black italic text-cream">{site.assinatura}</p>
            <p className="mt-2 max-w-xs text-sm text-soft">
              Especialistas em suspensão, freios e pneus em Araras desde 2019.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href={cta.whatsPrincipal}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar no WhatsApp"
                className="grid size-11 place-items-center rounded-sm border border-line bg-surface text-muted transition-all duration-200 ease-jura hover:-translate-y-0.5 hover:border-[#4f4f4f] hover:bg-surface-2 hover:text-cream"
              >
                <WhatsAppIcon className="size-5" />
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram do ${site.nome}`}
                className="grid size-11 place-items-center rounded-sm border border-line bg-surface text-muted transition-all duration-200 ease-jura hover:-translate-y-0.5 hover:border-[#4f4f4f] hover:bg-surface-2 hover:text-cream"
              >
                <InstagramIcon className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <h2 className={TITULO}>Contato</h2>
            <ul className={LISTA}>
              <li>
                <a href={cta.whatsPrincipal} target="_blank" rel="noopener noreferrer" className={LINK}>
                  WhatsApp {site.whatsappExibicao}
                </a>
              </li>
              <li>
                <a href={telefoneFixoLink} className={LINK}>
                  Fixo {site.telefoneFixo}
                </a>
              </li>
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                  @{site.instagram}
                </a>
              </li>
              <li className="pt-2 md:pt-1">
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" data-evento="tracar_rota_click" className="block leading-relaxed transition-colors hover:text-jura-text">
                  <address className="not-italic">
                    {site.endereco.rua}
                    <br />
                    {site.endereco.bairro}, {site.endereco.cidade}/{site.endereco.uf}
                    <br />
                    CEP {site.endereco.cep}
                  </address>
                  <span className="mt-1 inline-block text-xs text-jura-text underline underline-offset-4">Traçar rota</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={TITULO}>Horário</h2>
            <ul className="grid gap-2.5 text-sm text-muted">
              {site.horario.map((h) => (
                <li key={h.dia} className="flex max-w-64 justify-between gap-4">
                  <span>{h.dia}</span>
                  <b className="font-semibold text-cream">{h.hora}</b>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-56 text-xs leading-relaxed text-soft">
              Atendimento por ordem de chegada. Não trabalhamos com hora marcada.
            </p>
          </div>

          <div>
            <h2 className={TITULO}>Navegar</h2>
            <ul className={`${LISTA} max-sm:grid-cols-2 max-sm:gap-x-4`}>
              <li><Link href="/pneus" className={LINK}>Pneus</Link></li>
              <li><Link href="/freios" className={LINK}>Freios</Link></li>
              <li><Link href="/suspensao" className={LINK}>Suspensão</Link></li>
              <li><Link href="/alinhamento-e-balanceamento" className={LINK}>Alinhamento e balanceamento</Link></li>
              <li><Link href="/troca-de-oleo" className={LINK}>Troca de óleo</Link></li>
              <li><Link href="/revisao" className={LINK}>Revisão</Link></li>
              <li><Link href="/historia" className={LINK}>Nossa história</Link></li>
              <li><Link href="/#duvidas" className={LINK}>Dúvidas frequentes</Link></li>
            </ul>
          </div>
        </div>

        <SpeedBars className="mt-10" />

        <div className="mt-5 flex flex-col gap-1 border-t border-line pt-5 text-[0.8125rem] text-soft sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6">
          <p>
            &copy; {new Date().getFullYear()} {site.nome}, {site.endereco.cidade}/{site.endereco.uf}
          </p>
          <p className="flex flex-wrap items-center gap-x-3">
            <Link href="/privacidade" className="inline-flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-jura-text md:min-h-0">
              Política de Privacidade
            </Link>
            <PreferenciasCookies className="hover:text-cream md:min-h-0" />
          </p>
          <p className="text-xs">
            Site feito pela{" "}
            <a href="https://j2ldigital.com.br/?utm_source=juraautocenter&utm_medium=rodape" target="_blank" rel="noopener" className="underline underline-offset-2 transition-colors hover:text-jura-text">
              J2L Digital
            </a>
          </p>
        </div>
      </Wrap>
    </footer>
  );
}
