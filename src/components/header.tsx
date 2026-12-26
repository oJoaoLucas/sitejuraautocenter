"use client";

import { Foto } from "./foto";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { celularLink, cta, site } from "@/lib/site";
import { ArrowIcon, ChevronIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { useNatal } from "./promo";

/* Serviços ficam agrupados no menu "Serviços"; Pneus tem destaque próprio. */
const servicos = [
  { href: "/freios", label: "Freios" },
  { href: "/suspensao", label: "Suspensão" },
  { href: "/alinhamento-e-balanceamento", label: "Alinhamento e balanceamento" },
  { href: "/troca-de-oleo", label: "Troca de óleo" },
  { href: "/revisao", label: "Revisão" },
];
const paginas = [
  { href: "/#onde-estamos", label: "Onde estamos" },
  /* largo: só em tela larga no computador (não cabe em notebook pequeno). */
  { href: "/#por-que", label: "Por que o Jura", largo: true },
  { href: "/historia", label: "Nossa história" },
];
/* Lista plana: só pro menu sem JavaScript. */
const links = [{ href: "/pneus", label: "Pneus" }, ...servicos, ...paginas];

const LINK_NAV = "group relative py-1 text-sm font-medium whitespace-nowrap text-muted transition-colors hover:text-cream aria-[current=page]:text-cream";
const SUBLINHADO = "absolute inset-x-0 bottom-0 h-0.5 origin-left skew-jura scale-x-0 bg-jura transition-transform duration-300 ease-jura group-hover:scale-x-100 group-aria-[current=page]:scale-x-100";

export function Header() {
  const natal = useNatal();
  const [preso, setPreso] = useState(false);
  const [aberto, setAberto] = useState(false);
  const sentinela = useRef<HTMLDivElement>(null);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [servicosAberto, setServicosAberto] = useState(false);
  const blocoServicos = useRef<HTMLDivElement>(null);
  const botaoServicos = useRef<HTMLButtonElement>(null);
  const pathname = usePathname().replace(/\/+$/, "") || "/";

  /* IntersectionObserver em vez de listener de scroll: sem trabalho por frame. */
  useEffect(() => {
    const alvo = sentinela.current;
    if (!alvo) return;
    const io = new IntersectionObserver(([e]) => setPreso(!e.isIntersecting), {
      rootMargin: "8px 0px 0px 0px",
    });
    io.observe(alvo);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.menuAberto = "true";
    const fundo = Array.from(document.querySelectorAll<HTMLElement>("main, footer"));
    const estados = fundo.map((el) => el.inert);
    fundo.forEach((el) => { el.inert = true; });
    return () => {
      document.body.style.overflow = overflowAnterior;
      delete document.documentElement.dataset.menuAberto;
      fundo.forEach((el, i) => { el.inert = estados[i]; });
    };
  }, [aberto]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const fecharNoDesktop = () => { if (desktop.matches) setAberto(false); };
    desktop.addEventListener("change", fecharNoDesktop);
    return () => desktop.removeEventListener("change", fecharNoDesktop);
  }, []);

  /* Menu "Serviços" (computador): Esc fecha e devolve o foco; clicar fora ou sair com Tab também fecha. */
  useEffect(() => {
    if (!servicosAberto) return;
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicosAberto(false);
        botaoServicos.current?.focus();
      }
    }
    function aoClicarFora(e: PointerEvent) {
      if (!blocoServicos.current?.contains(e.target as Node)) setServicosAberto(false);
    }
    document.addEventListener("keydown", aoTeclar);
    document.addEventListener("pointerdown", aoClicarFora);
    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.removeEventListener("pointerdown", aoClicarFora);
    };
  }, [servicosAberto]);

  /* Escape fecha o menu mobile e devolve o foco pro botão que abriu. */
  useEffect(() => {
    if (!aberto) return;
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setAberto(false);
        botaoMenu.current?.focus();
      }
      if (e.key === "Tab") {
        const linksMenu = Array.from(menu.current?.querySelectorAll<HTMLElement>("a[href]") ?? []);
        const controles = [botaoMenu.current, ...linksMenu].filter((el): el is HTMLElement => el !== null);
        const primeiro = controles[0];
        const ultimo = controles[controles.length - 1];
        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault(); ultimo?.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault(); primeiro?.focus();
        }
      }
    }
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    <>
      <div ref={sentinela} className="absolute top-0 h-px w-full" aria-hidden="true" />

      <header
        className={`fixed inset-x-0 top-(--faixa) z-60 flex items-center border-b transition-all duration-300 ease-jura ${
          preso || aberto
            ? "h-16 border-line bg-ink/95 shadow-[0_10px_30px_rgb(0_0_0/0.4)] backdrop-blur-md"
            : "h-[76px] border-transparent bg-linear-to-b from-black/60 to-transparent bg-no-repeat"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1280px] items-center gap-4 px-5 sm:px-8 lg:px-8 xl:gap-6 xl:px-12">
          <Link href="/" aria-label={`${site.nome}, ir para o início`} onClick={() => setAberto(false)} className="shrink-0">
            {/* Logo "uniforme" do Brand Book v2 (pneu branco, JURA vermelho):
                feito pra fundo escuro, vale sobre a foto e no header preso. */}
            <Foto
              src={natal ? "/logo/jura-uniforme-natal.png" : "/logo/jura-uniforme.png"}
              alt={site.nome}
              width={1200}
              height={521}
              sizes="101px"
              priority
              className={`w-auto transition-all duration-300 ease-jura ${
                preso ? "h-9" : "h-[38px]"
              }`}
            />
          </Link>

          <nav aria-label="Principal" className="ml-auto hidden items-center gap-5 lg:flex xl:gap-7">
            <Link
              href="/pneus"
              aria-current={pathname === "/pneus" ? "page" : undefined}
              className={LINK_NAV}
            >
              Pneus
              <span className={SUBLINHADO} />
            </Link>

            <div
              ref={blocoServicos}
              className="relative"
              onMouseEnter={() => setServicosAberto(true)}
              onMouseLeave={() => setServicosAberto(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicosAberto(false);
              }}
            >
              <button
                ref={botaoServicos}
                type="button"
                aria-expanded={servicosAberto}
                aria-controls="menu-servicos"
                onClick={() => setServicosAberto(true)}
                className={`${LINK_NAV} inline-flex items-center gap-1 ${servicos.some((l) => l.href === pathname) ? "text-cream" : ""}`}
              >
                Serviços
                <ChevronIcon className={`size-3.5 transition-transform duration-200 ${servicosAberto ? "rotate-180" : ""}`} />
              </button>
              {/* pt-3 liga o botão ao painel sem "buraco" pro mouse passar. */}
              <div id="menu-servicos" hidden={!servicosAberto} className="absolute top-full left-1/2 w-64 -translate-x-1/2 pt-3">
                <ul className="overflow-hidden rounded-md border border-line bg-ink shadow-[0_18px_40px_rgb(0_0_0/0.55)]">
                  {servicos.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        aria-current={pathname === l.href ? "page" : undefined}
                        onClick={() => setServicosAberto(false)}
                        className="block border-b border-line px-4 py-3 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-cream aria-[current=page]:text-cream"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/#servicos"
                      onClick={() => setServicosAberto(false)}
                      className="block bg-surface px-4 py-3 font-ui text-xs font-bold tracking-[0.08em] text-jura-text uppercase transition-colors hover:text-cream"
                    >
                      Ver todos os serviços
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {paginas.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className={`${"largo" in l ? "hidden min-[1280px]:inline-block " : ""}${LINK_NAV}`}
              >
                {l.label}
                <span className={SUBLINHADO} />
              </Link>
            ))}

            <Link
              href="/#orcamento"
              data-local="menu-pneu"
              className="inline-flex h-10 items-center rounded-sm bg-jura px-4 font-ui text-[0.8125rem] font-bold tracking-[0.05em] whitespace-nowrap text-white uppercase transition-colors hover:bg-jura-strong"
            >
              Pedir preço do pneu
            </Link>
          </nav>

          <button
            ref={botaoMenu}
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="js-only ml-auto grid size-11 place-items-center lg:hidden"
          >
            <span
              className={`relative block h-0.5 w-6 transition-colors duration-200 ${
                aberto ? "bg-transparent" : "bg-cream"
              } before:absolute before:left-0 before:h-0.5 before:w-6 before:bg-cream before:transition-transform before:duration-300 before:ease-jura after:absolute after:left-0 after:h-0.5 after:w-6 after:bg-cream after:transition-transform after:duration-300 after:ease-jura ${
                aberto
                  ? "before:top-0 before:rotate-45 after:top-0 after:-rotate-45"
                  : "before:-top-2 after:top-2"
              }`}
            />
          </button>
        </div>
      </header>

      <noscript>
        <nav aria-label="Navegação sem JavaScript" className="flex flex-wrap gap-x-5 gap-y-2 border-b border-line px-5 pt-24 pb-4 text-sm lg:hidden">
          {links.map((l) => <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center text-muted underline underline-offset-4">{l.label}</a>)}
        </nav>
      </noscript>

      {/* Menu de tela cheia no celular. Mantém a navegação fora da ordem de foco enquanto fechado. */}
      <motion.div
        ref={menu}
        id="menu-mobile"
        hidden={!aberto}
        initial={false}
        animate={{ opacity: aberto ? 1 : 0, y: aberto ? 0 : -12 }}
        transition={{ duration: reduce ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-55 flex flex-col overflow-y-auto overscroll-contain bg-ink px-5 pt-[calc(4rem+var(--faixa)+0.75rem)] pb-4 sm:px-8 lg:hidden"
      >
        <nav aria-label="Menu" className="flex flex-1 flex-col gap-4">
          <Link
            href="/#orcamento"
            onClick={() => setAberto(false)}
            data-local="menu-pneu"
            className="flex min-h-14 items-center justify-between rounded-sm bg-jura px-5 font-display text-[1.6rem] leading-none text-white"
          >
            Pedir preço do pneu
            <ArrowIcon className="size-6" />
          </Link>

          <div>
            <p className="mb-0.5 font-ui text-[0.68rem] font-bold tracking-[0.2em] text-soft uppercase">Serviços</p>
            <ul>
              {[{ href: "/pneus", label: "Pneus" }, ...servicos].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setAberto(false)}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className="flex min-h-11 items-center border-b border-line text-[0.95rem] font-medium text-cream aria-[current=page]:text-jura-text"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <ul className="flex flex-wrap justify-between gap-x-4 border-b border-line">
            {paginas.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setAberto(false)}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className="inline-flex min-h-11 items-center text-[0.8125rem] font-medium text-muted underline decoration-line underline-offset-4 aria-[current=page]:text-jura-text"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-5 flex gap-2">
          <a
            href={cta.whatsPrincipal}
            target="_blank"
            rel="noopener noreferrer"
            data-local="menu"
            onClick={() => setAberto(false)}
            className="flex h-[52px] min-w-0 flex-1 items-center justify-center gap-2.5 rounded-sm bg-whats font-ui text-[0.875rem] font-bold uppercase tracking-[0.05em] text-whats-ink"
          >
            <WhatsAppIcon className="size-5 shrink-0" />
            Chamar no WhatsApp
          </a>
          <a
            href={celularLink}
            data-evento="ligar_agora_click"
            data-local="menu"
            aria-label="Ligar para o Jura"
            className="grid size-[52px] shrink-0 place-items-center rounded-sm border-2 border-cream/40 text-cream"
          >
            <PhoneIcon className="size-5" />
          </a>
        </div>
      </motion.div>
    </>
  );
}
