"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Vídeo curto da loja nova (drone). Parado e só com o pôster pra quem pede
 * menos movimento; pros outros, toca em loop quando aparece na tela e pausa
 * quando sai. Sem áudio, preload "none".
 */
export function HistoriaVideo({
  src,
  poster,
  rotulo,
  className = "",
}: {
  src: string;
  poster: string;
  rotulo: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [parado, setParado] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (menosMovimento.matches) return;
    setParado(false);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload={parado ? "none" : "metadata"}
      poster={poster}
      aria-label={rotulo}
      className={className}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
