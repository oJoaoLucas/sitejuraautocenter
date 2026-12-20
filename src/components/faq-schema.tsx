/**
 * FAQPage em JSON-LD. Fica na página que mostra as perguntas (e não no layout),
 * porque o Google exige que o marcado bata com o que está visível ali.
 */
export function FaqSchema({ itens }: { itens: readonly { q: string; a: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: itens.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  );
}

/**
 * Service em JSON-LD, ligado à oficina do layout pelo @id. Diz pro Google e pras
 * IAs que esta página é o serviço X, feito pelo Jura, em Araras.
 */
export function ServicoSchema({ nome, descricao, rota }: { nome: string; descricao: string; rota: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: nome,
    description: descricao,
    url: `https://juraautocenter.com.br${rota}`,
    areaServed: { "@type": "City", name: "Araras" },
    provider: { "@id": "https://juraautocenter.com.br" },
  };
  /* Trilha (Início > serviço): o Google mostra no lugar do endereço cru no resultado. */
  const trilha = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://juraautocenter.com.br" },
      { "@type": "ListItem", position: 2, name: nome, item: `https://juraautocenter.com.br${rota}` },
    ],
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, trilha]) }} />
  );
}
