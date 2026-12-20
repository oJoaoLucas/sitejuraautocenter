import type { Metadata } from "next";
import { Wrap } from "@/components/ui";
import { PreferenciasCookies } from "@/components/cookie-banner";
import { site, whats } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como o Jura Auto Center utiliza dados, cookies opcionais e informações de contato, e como mudar suas preferências.",
  alternates: { canonical: "/privacidade" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Jura Auto Center",
    title: "Política de Privacidade | Jura Auto Center",
    description: "Como o Jura Auto Center utiliza dados, cookies opcionais e informações de contato, e como mudar suas preferências.",
    url: "/privacidade",
    images: [{ url: "/img/og.jpg", width: 1200, height: 630, alt: "Fachada do Jura Auto Center" }],
  },
  robots: { index: true, follow: true },
};
const secao = "mb-3 font-display text-[1.6rem] leading-none tracking-[0.02em] uppercase text-cream";
const paragrafo = "text-[1rem] leading-[1.75] text-muted";
const link = "text-cream underline underline-offset-4 decoration-jura-title";
const bloco = "scroll-mt-24 border-t border-line pt-7";
const indice = [
  ["responsavel-e-contato", "Responsável e contato"],
  ["orcamento-e-atendimento", "Orçamento e atendimento"],
  ["sua-escolha-de-cookies", "Sua escolha de cookies"],
  ["mapa-do-google", "Mapa do Google"],
  ["medicao-de-anuncios", "Medição de anúncios"],
  ["hospedagem-e-links-externos", "Hospedagem e links externos"],
  ["avaliacoes-no-site", "Avaliações no site"],
  ["pedidos-sobre-seus-dados", "Pedidos sobre seus dados"],
] as const;

export default function Privacidade() {
  return <section className="pt-[calc(76px+2rem)] pb-14 lg:pt-[calc(76px+3rem)] lg:pb-20"><Wrap><div className="max-w-[44rem]">
    <h1 className="mb-4 text-[clamp(2rem,5vw,2.75rem)]">Política de Privacidade</h1>
    <p className={paragrafo}>Esta página explica o uso de informações no site do {site.nome}, as escolhas de cookies e como falar com a oficina sobre seus dados.</p>
    <nav aria-label="Nesta página" className="mt-8 rounded-[14px] border border-line bg-surface p-5">
      <p className="mb-3 font-ui text-[0.7rem] font-bold tracking-[0.22em] text-jura-text uppercase">Nesta página</p>
      <ol className="grid gap-x-6 sm:grid-cols-2">
        {indice.map(([id, titulo], i) => (
          <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center gap-3 border-b border-line text-[0.95rem] text-cream last:border-0 hover:text-jura-text sm:[&:nth-last-child(2)]:border-0"><span className="font-display text-[1.1rem] text-jura-title">{String(i + 1).padStart(2, "0")}</span>{titulo}</a></li>
        ))}
      </ol>
    </nav>
    <div className="mt-10 grid gap-8">
      <section id="responsavel-e-contato" className={bloco}><h2 className={secao}>Responsável e contato</h2><p className={paragrafo}>{site.nome}, em {site.endereco.completo}. Para dúvidas ou pedidos relacionados a dados pessoais, fale pelo WhatsApp {site.whatsappExibicao} ou telefone {site.telefoneFixo}.</p></section>
      <section id="orcamento-e-atendimento" className={bloco}><h2 className={secao}>Orçamento e atendimento</h2>
        <p className={paragrafo}>O formulário prepara uma mensagem no seu navegador com a medida e a quantidade de pneus. O site não grava esses campos em um banco de dados. Ao abrir o WhatsApp, o texto preparado faz parte do link enviado à plataforma; a equipe recebe a mensagem quando você toca em Enviar.</p>
        <p className={`mt-3 ${paragrafo}`}>No atendimento, a oficina recebe as informações que você compartilha, como telefone, mensagem e fotos, para responder, preparar orçamento e prestar o serviço. O tratamento da conversa pela plataforma segue a <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className={link}>política do WhatsApp</a>. Para consultar o uso e o prazo de conservação de informações do seu atendimento pela oficina, utilize o canal de contato acima.</p>
      </section>
      <section id="sua-escolha-de-cookies" className={bloco}><h2 className={secao}>Sua escolha de cookies</h2>
        <p className={paragrafo}>A medição de anúncios funciona desde a primeira visita; o mapa começa desativado. Aceitar libera o mapa e mantém a medição; recusar desativa os dois. Pedir orçamento não depende da sua escolha.</p>
        <p className={`mt-3 ${paragrafo}`}>Guardamos no armazenamento local do navegador a escolha para esses recursos, a versão do aviso e a data da decisão por até 180 dias. Depois desse prazo, pedimos uma nova escolha. O antigo botão “Entendi” não conta como autorização para as opções atuais. Se o navegador bloquear o armazenamento, a escolha vale apenas nesta visita.</p>
        <p className={`mt-3 ${paragrafo}`}>Você pode mudar sua escolha abaixo ou pelo rodapé. Ao recusar com a medição já carregada, a página pode recarregar para interromper seu uso. Isso não desfaz informações já enviadas; cookies pertencentes ao domínio do Google devem ser gerenciados no navegador ou nos controles do Google.</p>
        <PreferenciasCookies className={`mt-3 ${link}`} />
      </section>
      <section id="mapa-do-google" className={bloco}><h2 className={secao}>Mapa do Google</h2><p className={paragrafo}>O mapa incorporado só é solicitado após aceitar os cookies opcionais. Ao carregar, o Google recebe informações da conexão, como endereço IP e dados do navegador, e pode utilizar cookies próprios. Sem autorização, mostramos o endereço e um botão para abrir a rota fora do site. Ao seguir esse link, você passa a utilizar o serviço do Google.</p></section>
      <section id="medicao-de-anuncios" className={bloco}><h2 className={secao}>Medição de anúncios</h2>
        <p className={paragrafo}>As tags do Google Ads e do Google Analytics, ativas desde a primeira visita até você recusar, contam as visitas e as páginas vistas e medem as ações de preparar orçamento e clicar em WhatsApp, telefone, rota ou consulta da fila. Enviamos o tipo de ação, a página e a posição do botão; não enviamos o texto digitado no formulário. O Google pode utilizar identificadores, dados da conexão, cookies e informações do clique no anúncio para atribuir resultados.</p>
        <p className={`mt-3 ${paragrafo}`}>A personalização de anúncios permanece desativada nas duas tags. O site não instala Meta Pixel. Se você recusar, as tags do Google não são carregadas e as ações feitas depois disso não são medidas nem guardadas para envio posterior. Um clique ou pedido preparado não comprova mensagem recebida ou venda.</p>
        <p className={`mt-3 ${paragrafo}`}>O tratamento de dados pelo mapa e pelas tags segue também a <a href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noopener noreferrer" className={link}>política de privacidade do Google</a>, incluindo seus controles e regras de conservação.</p>
      </section>
      <section id="hospedagem-e-links-externos" className={bloco}><h2 className={secao}>Hospedagem e links externos</h2><p className={paragrafo}>A infraestrutura da Cloudflare entrega os arquivos e protege a conexão. Ela pode processar dados técnicos, como IP, requisições e informações do navegador, conforme a <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className={link}>política da Cloudflare</a>. O site não exige cadastro nem login. Ao abrir links de WhatsApp, Instagram ou Google, passam a valer também as políticas desses serviços.</p></section>
      <section id="avaliacoes-no-site" className={bloco}><h2 className={secao}>Avaliações no site</h2><p className={paragrafo}>Os depoimentos são reproduções de avaliações públicas do perfil da oficina no Google. Se a sua avaliação aparece aqui e você deseja solicitar sua retirada, entre em contato.</p></section>
      <section id="pedidos-sobre-seus-dados" className={bloco}><h2 className={secao}>Pedidos sobre seus dados</h2><p className={paragrafo}>Você pode solicitar informações sobre o tratamento dos seus dados e exercer os direitos aplicáveis, como acesso, correção ou exclusão, pelo <a href={whats("Olá! Tenho um pedido sobre meus dados pessoais e a Política de Privacidade do site.")} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp da oficina</a>. A resposta considera o tipo de dado, a identificação necessária para proteger suas informações e eventuais obrigações de conservação.</p></section>
      <p className="text-sm text-soft">Última atualização: 5 de outubro de 2026.</p>
    </div>
  </div></Wrap></section>;
}
