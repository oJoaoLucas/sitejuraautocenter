"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Foto } from "./foto";
import { HistoriaVideo } from "./historia-video";
import { Reveal } from "./reveal";

/**
 * Linha do tempo com a linha vermelha se desenhando conforme a leitura.
 * Motivo: o traço avançando é a própria metáfora da passagem do tempo.
 * Usa useScroll do Motion, não listener de scroll: sem trabalho por frame.
 */

type Marco = {
  ano: string;
  data: string;
  titulo: string;
  texto: string;
  foto?: { src: string; alt: string; posicao?: string };
  video?: { src: string; poster: string; rotulo: string };
};

const marcos: Marco[] = [
  {
    ano: "2019",
    data: "15 de junho de 2019",
    titulo: "O começo de um sonho",
    texto:
      "No dia do próprio aniversário do Jura, nascia também o Jura Auto Center. A primeira loja abriu na Avenida Loreto, 829, com estrutura simples e o objetivo de conquistar a confiança de Araras, um carro de cada vez.",
    foto: {
      src: "/img/loja-antiga-2019.webp",
      alt: "A primeira loja do Jura Auto Center",
      posicao: "object-[50%_40%]",
    },
  },
  {
    ano: "2020",
    data: "2020",
    titulo: "Superação durante a pandemia",
    texto:
      "Ainda nos primeiros passos, veio um dos períodos mais difíceis dos últimos tempos. Com responsabilidade e os cuidados necessários, o Jura manteve as portas abertas pra atender quem dependia do carro pra trabalhar e cuidar da família.",
  },
  {
    ano: "2021",
    data: "2021 a 2023",
    titulo: "Crescimento e especialização",
    texto:
      "A confiança dos clientes aumentou e a equipe cresceu junto, com gente nova se especializando em alinhamento e balanceamento, suspensão, freios, pneus nacionais e importados, troca de óleo e manutenção geral.",
  },
  {
    ano: "2024",
    data: "14 de fevereiro de 2024",
    titulo: "Uma nova loja",
    texto:
      "O crescimento pediu uma estrutura maior. O Jura ficou na mesma avenida, mudando só do número 829 para o 889: mais espaço, mais elevador, mais organização, pra atender com o mesmo cuidado de sempre.",
    video: {
      src: "/video/historia-barracao.mp4",
      poster: "/video/historia-barracao.webp",
      rotulo: "Vista de drone do barracão do Jura Auto Center, na Avenida Loreto, 889",
    },
  },
  {
    ano: "Hoje",
    data: "Hoje",
    titulo: "Mais de dez mil carros atendidos",
    texto:
      "Com uma equipe maior e mais preparada, o Jura Auto Center segue atendendo com qualidade, honestidade e segurança, sem abandonar os valores que deram início a essa história.",
    foto: {
      src: "/img/fachada.webp",
      alt: "Fachada da loja nova do Jura Auto Center, na Avenida Loreto, 889",
      posicao: "object-[50%_45%]",
    },
  },
];

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 72%", "end 65%"],
  });
  const altura = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });

  return (
    <ol ref={ref} className="relative pl-9 lg:pl-14">
      {/* Trilho apagado */}
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-0.5 bg-[#d2d2d0] lg:left-[11px]" />
      {/* Trilho vermelho que se desenha */}
      <motion.span
        aria-hidden="true"
        style={{ scaleY: reduce ? 1 : altura }}
        className="absolute top-2 bottom-2 left-[7px] w-0.5 origin-top bg-[linear-gradient(180deg,var(--color-jura),var(--color-jura-strong))] lg:left-[11px]"
      />

      {marcos.map((m) => (
        <li key={m.data} className="relative pb-11 last:pb-0 lg:pb-16">
          <motion.span
            aria-hidden="true"
            initial={reduce ? false : { backgroundColor: "#f3f3f2", borderColor: "#c4c4c2" }}
            whileInView={{ backgroundColor: "#c8102e", borderColor: "#c8102e" }}
            viewport={{ once: true, amount: 1, margin: "0px 0px -25% 0px" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-2 -left-9 size-[16px] rounded-full border-2 lg:-left-14 lg:size-[24px]"
          />

          <Reveal y={18}>
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-10">
              <div className={m.foto || m.video ? "" : "lg:max-w-2xl"}>
                <span className="block font-display text-[clamp(3.25rem,15vw,4.5rem)] leading-[0.85] text-jura lg:text-[5.5rem]">
                  {m.ano}
                </span>
                {m.data !== m.ano && (
                  <span className="mt-2 block font-ui text-[0.78rem] font-extrabold tracking-[0.12em] text-[#666] uppercase">
                    {m.data}
                  </span>
                )}
                <h3 className="mt-3 font-display text-[1.9rem] leading-none tracking-[0.02em] text-ink uppercase lg:text-[2.2rem]">
                  {m.titulo}
                </h3>
                <p className="mt-3 max-w-[58ch] text-[1rem] leading-[1.7] text-[#444]">{m.texto}</p>
              </div>

              {m.foto && (
                <figure className="overflow-hidden rounded-[14px] shadow-[0_14px_34px_rgb(0_0_0/0.18)]">
                  <Foto
                    src={m.foto.src}
                    alt={m.foto.alt}
                    width={1000}
                    height={625}
                    sizes="(max-width: 1024px) 100vw, 40rem"
                    className={`aspect-[16/10] w-full object-cover ${m.foto.posicao ?? ""}`}
                  />
                </figure>
              )}
              {m.video && (
                <figure className="mx-auto w-full max-w-[17rem] overflow-hidden rounded-[14px] bg-ink shadow-[0_14px_34px_rgb(0_0_0/0.28)] lg:mx-0 lg:justify-self-center">
                  <HistoriaVideo
                    src={m.video.src}
                    poster={m.video.poster}
                    rotulo={m.video.rotulo}
                    className="aspect-[9/16] w-full object-cover"
                  />
                </figure>
              )}
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
