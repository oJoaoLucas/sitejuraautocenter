"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Vídeo curto da fachada, sem som. Só toca quando aparece na tela e nunca pra quem pediu menos
 * movimento (fica o pôster). Tem botão de pausa porque repete sem parar.
 */
export function HomeVideo({ src, poster, rotulo, className = "" }: { src: string; poster: string; rotulo: string; className?: string }) {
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
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce, pausado]);

  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={rotulo}
        className="size-full object-cover"
      />
      {montado && reduce === false && (
        <button
          type="button"
          onClick={() => {
            const v = ref.current;
            if (!v) return;
            if (pausado) { void v.play().catch(() => {}); setPausado(false); } else { v.pause(); setPausado(true); }
          }}
          aria-label={pausado ? "Reproduzir vídeo" : "Pausar vídeo"}
          className="absolute right-2 bottom-2 grid size-11 place-items-center rounded-full bg-ink/70 text-cream backdrop-blur-sm transition-colors hover:bg-ink"
        >
          {pausado ? (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current"><path d="M8 5v14l11-7z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
          )}
        </button>
      )}
    </div>
  );
}
