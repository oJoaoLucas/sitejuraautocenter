"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Vídeo de fundo do "Como chegar" no celular (dono, 20/12/2026: o vídeo ocupava muito espaço).
 * Fica preso na tela (sticky) enquanto o texto rola por cima. Só baixa e toca quando a seção aparece;
 * quem pede menos movimento vê o pôster parado. Botão de pausa porque repete sem parar.
 */
export function HomeVideoFundo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [pausado, setPausado] = useState(false);
  const montado = useSyncExternalStore(() => () => {}, () => true, () => false);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce !== false) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !pausado) void v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.1 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce, pausado]);

  return (
    <div className="pointer-events-none absolute inset-0 lg:hidden">
      <div className="sticky top-0 h-[100svh] max-h-full overflow-hidden">
        <video aria-hidden="true" ref={ref} src={src} poster={poster} muted loop playsInline preload="none" className="size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(16_16_16/0.72)_0%,rgb(16_16_16/0.86)_55%,rgb(16_16_16/0.95)_100%)]" />
        {montado && reduce === false && (
          <button
            type="button"
            onClick={() => {
              const v = ref.current;
              if (!v) return;
              if (pausado) { void v.play().catch(() => {}); setPausado(false); } else { v.pause(); setPausado(true); }
            }}
            aria-label={pausado ? "Reproduzir vídeo de fundo" : "Pausar vídeo de fundo"}
            className="pointer-events-auto absolute top-[calc(var(--faixa)+76px)] right-3 grid size-10 place-items-center rounded-full bg-ink/70 text-cream backdrop-blur-sm"
          >
            {pausado ? (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current"><path d="M8 5v14l11-7z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
