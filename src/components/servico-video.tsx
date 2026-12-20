"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Vídeo curto e mudo do serviço (public/video). Só carrega quando chega na
 * tela (preload="none" + pôster) e fica parado pra quem pede menos movimento.
 */
export function ServicoVideo({
  src,
  poster,
  alt,
  className = "",
}: {
  src: string;
  poster: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [parado, setParado] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      queueMicrotask(() => setParado(true));
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-label={alt}
      controls={parado}
      className={className}
    >
      <source src={`${src}.mp4`} type="video/mp4" />
    </video>
  );
}
