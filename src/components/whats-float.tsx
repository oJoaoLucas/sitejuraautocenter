"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { paginasServico } from "@/lib/servicos-paginas";
import { celularLink, cta } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

/**
 * Convite fixo em todas as telas: o objetivo único do site (brand book p.11).
 * No celular é uma barra embaixo (WhatsApp largo + Ligar), que não cobre o texto
 * porque o rodapé a esconde; de tablet pra cima é o botão redondo no canto.
 * Com texto, porque "pedir preço do pneu" explica a ação melhor que só o ícone.
 * Nas páginas de pneu (e na home, onde o anúncio pode cair) fala de pneu; nas
 * demais, continua genérico.
 */
export function WhatsFloat() {
  // O export pode ser aberto com barra final; mantém a mesma rota na hidratação.
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const deIPneu = pathname === "/" || pathname === "/pneus";
  // Nas páginas de freios e suspensão a conversa já abre falando do serviço.
  const paginaServico = paginasServico.find((p) => p.rota === pathname);
  // Guarda de qual página é a última leitura: ao trocar de página o valor
  // antigo deixa de valer sozinho, sem precisar zerar o estado no efeito.
  // Em /pneus o formulário já está na primeira tela: começa escondido pra o
  // botão não piscar por um instante antes do observador confirmar.
  const [leitura, setLeitura] = useState({ caminho: pathname, sobre: false });
  const sobreFormulario = leitura.caminho === pathname && leitura.sobre;
  const [leituraRodape, setLeituraRodape] = useState({ caminho: pathname, sobre: false });
  // A capa da home e das páginas de serviço já tem WhatsApp e Ligar: o botão
  // começa escondido e só aparece quando eles saem da tela (não duplica nem
  // cobre a capa). /pneus já se esconde pelo formulário.
  // 20/12/2026: home e /pneus têm o balcão do pneu na capa; /historia tem o cartão com WhatsApp.
  const comCapa = pathname === "/" || pathname === "/pneus" || pathname === "/historia" || paginaServico !== undefined;
  const [leituraCapa, setLeituraCapa] = useState({ caminho: pathname, sobre: comCapa });
  const sobreCapa = comCapa && (leituraCapa.caminho === pathname ? leituraCapa.sobre : true);
  const escondido = sobreFormulario || sobreCapa || (leituraRodape.caminho === pathname && leituraRodape.sobre);

  useEffect(() => {
    if (!comCapa) return;
    const capa = document.querySelector('#orcamento [data-evento="orcamento_pneus"], [data-local="hero"], [data-local="historia-capa"]');
    // Sem capa encontrada a barra não pode ficar escondida pra sempre.
    if (!capa) {
      const q = requestAnimationFrame(() => setLeituraCapa({ caminho: pathname, sobre: false }));
      return () => cancelAnimationFrame(q);
    }
    const io = new IntersectionObserver(([e]) => setLeituraCapa({ caminho: pathname, sobre: e.isIntersecting }));
    io.observe(capa);
    return () => io.disconnect();
  }, [pathname, comCapa]);

  // No rodapé já há contatos; o flutuante cobriria a política e as preferências.
  useEffect(() => {
    const rodape = document.querySelector("footer");
    if (!rodape) return;
    const io = new IntersectionObserver(([e]) => setLeituraRodape({ caminho: pathname, sobre: e.isIntersecting }));
    io.observe(rodape);
    return () => io.disconnect();
  }, [pathname]);

  /* Enquanto o formulário de orçamento está na tela, o botão só atrapalha:
     cobriria justamente o campo e o botão de envio. Some e volta depois. */
  useEffect(() => {
    const form = document.querySelector("#orcamento form");
    if (!form) return;
    const io = new IntersectionObserver(
      ([e]) => setLeitura({ caminho: pathname, sobre: e.isIntersecting }),
      { threshold: 0, rootMargin: "0px 0px 80px 0px" },
    );
    io.observe(form);
    return () => io.disconnect();
  }, [pathname]);

  const href = paginaServico ? paginaServico.whatsHref : deIPneu ? cta.whatsPneus : cta.whatsPrincipal;
  const rotulo = deIPneu ? "Pedir preço do pneu" : "Chamar no WhatsApp";
  const some = escondido ? "pointer-events-none translate-y-4 opacity-0" : "";

  return (
    <>
      {/* Celular: barra fixa embaixo. Fica acima do aviso de cookies (--cookie-h). */}
      <div
        data-local="barra"
        aria-hidden={escondido ? true : undefined}
        className={`js-only whats-float fixed inset-x-0 bottom-(--cookie-h,0px) z-70 flex gap-2 border-t border-line bg-ink/95 px-2.5 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(0_0_0/0.35)] backdrop-blur-md transition-[transform,opacity] duration-200 ease-jura md:hidden ${some}`}
      >
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-local="flutuante"
          tabIndex={escondido ? -1 : undefined}
          className="flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-sm bg-whats px-3 font-ui text-[0.78rem] font-extrabold tracking-[0.03em] text-whats-ink uppercase active:scale-[0.985]"
        >
          <WhatsAppIcon className="size-5 shrink-0" />
          <span className="truncate">{rotulo}</span>
        </a>
        <a
          href={celularLink}
          data-evento="ligar_agora_click"
          data-local="barra-ligar"
          aria-label="Ligar para o Jura"
          tabIndex={escondido ? -1 : undefined}
          className="grid size-11 shrink-0 place-items-center rounded-sm border-2 border-cream/50 text-cream transition-colors active:bg-cream/10"
        >
          <PhoneIcon className="size-[1.1rem]" />
        </a>
      </div>

      {/* Tablet e computador: botão redondo no canto. */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-local="flutuante"
        tabIndex={escondido ? -1 : undefined}
        aria-hidden={escondido ? true : undefined}
        className={`js-only whats-float group fixed right-6 bottom-[calc(1.5rem+var(--cookie-h,0px))] z-70 hidden h-[54px] items-center gap-2.5 rounded-full bg-whats pr-5 pl-4 font-ui text-[0.8125rem] font-extrabold tracking-[0.04em] text-whats-ink uppercase shadow-[0_10px_30px_rgb(0_0_0/0.45)] transition-[transform,opacity] duration-200 ease-jura hover:scale-105 md:flex ${some}`}
      >
        <WhatsAppIcon className="size-[26px] shrink-0" />
        {rotulo}
      </a>
    </>
  );
}
