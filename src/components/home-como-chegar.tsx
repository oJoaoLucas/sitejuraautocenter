import { PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";
import { AbertoAgora } from "./aberto-agora";
import { HomeVideo } from "./home-video";
import { HomeVideoFundo } from "./home-video-fundo";
import { Reveal } from "./reveal";
import { Btn, Wrap } from "./ui";
import { cta, site, telefoneFixoLink } from "@/lib/site";

/**
 * Como chegar (id `onde-estamos`, o menu aponta pra cá). Não usa mapa: o iframe do Google só carrega
 * com aceite de cookie e sem ele sobrava um quadro vazio. No lugar vai o vídeo da fachada (portão
 * aberto, número 889 na parede) e o botão que abre a rota no Google Maps.
 */
export function HomeComoChegar() {
  return (
    <section id="onde-estamos" className="relative overflow-clip scroll-mt-20 border-t border-line bg-ink-deep py-14 lg:py-20">
      {/* Celular: o vídeo vira fundo e o texto rola por cima. Computador: o vídeo fica ao lado. */}
      <HomeVideoFundo src="/video/fachada-portao.mp4" poster="/video/fachada-portao.webp" />
      <Wrap className="relative">
        <div className="grid gap-9 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-16">
          <Reveal>
            <span className="mb-3.5 block font-ui text-[0.7rem] font-bold tracking-[0.22em] text-jura-text uppercase">Como chegar</span>
            <h2 className="text-[clamp(2.2rem,7vw,3.4rem)] leading-[0.95]">
              {site.endereco.rua.replace("Avenida", "Av.")}
              <span className="block text-jura-title">{site.endereco.bairro}, {site.endereco.cidade}</span>
            </h2>
            <p className="mt-4 max-w-[44ch] leading-relaxed text-muted">
              A fachada é vermelha, com o número 889 na parede. Tem estacionamento próprio ao lado da loja.
            </p>

            <AbertoAgora className="mt-6 bg-white/10 text-cream" />

            <ul className="mt-5 grid max-w-[22rem] gap-2 text-[0.95rem]">
              {site.horario.map((h) => (
                <li key={h.dia} className="flex justify-between gap-4 border-b border-line pb-2 text-muted">
                  <span>{h.dia}</span>
                  <b className="font-semibold text-cream">{h.hora}</b>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[0.85rem] text-soft">Por ordem de chegada. Em dia cheio, quanto mais cedo melhor.</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Btn href={site.mapsUrl} variant="red" external evento="tracar_rota_click" local="como-chegar" className="max-sm:w-full">
                <PinIcon className="size-5" />
                Abrir no Google Maps
              </Btn>
              <Btn href={cta.whatsFila} variant="quiet" external evento="fila_click" local="como-chegar" className="max-sm:w-full">
                Ver como está a fila
              </Btn>
            </div>

            <p className="mt-6 flex flex-wrap gap-x-6 text-[0.92rem] text-muted">
              <a href={cta.whatsPrincipal} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-jura-text">
                <WhatsAppIcon className="size-4 text-whats" />
                {site.whatsappExibicao}
              </a>
              <a href={telefoneFixoLink} className="inline-flex min-h-11 items-center gap-2 hover:text-jura-text">
                <PhoneIcon className="size-4 text-jura-title" />
                {site.telefoneFixo}
              </a>
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mx-auto hidden w-full max-w-[420px] lg:block lg:max-w-none">
            <HomeVideo
              src="/video/fachada-portao.mp4"
              poster="/video/fachada-portao.webp"
              rotulo="Fachada vermelha do Jura Auto Center com o portão aberto"
              className="aspect-[4/5] rounded-[14px] shadow-[0_20px_50px_rgb(0_0_0/0.4)] lg:aspect-[3/4] lg:max-h-[600px] lg:mx-auto"
            />
          </Reveal>
        </div>
      </Wrap>
    </section>
  );
}
