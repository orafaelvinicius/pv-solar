const STEPS = [
  {
    step: '01',
    title: 'Envie sua conta de luz',
    description:
      'Mande a média mensal ou uma foto da fatura pelo nosso WhatsApp de vendas.',
  },
  {
    step: '02',
    title: 'Receba o estudo sob medida',
    description:
      'Apresentamos a estimativa de economia e opções de pagamento ou financiamento.',
  },
  {
    step: '03',
    title: 'Instalação e homologação',
    description:
      'Equipe técnica agenda a montagem e realiza toda a aprovação na concessionária.',
  },
  {
    step: '04',
    title: 'Energia gerando economia',
    description:
      'Acompanhe a geração do sistema em tempo real diretamente pelo aplicativo.',
  },
];

export function ProcessSteps() {
  return (
    <section id="como-funciona" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 md:py-24">
      <div className="max-w-2xl mb-10 md:mb-12">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight text-balance">
          Como funciona na prática
        </h2>
        <p className="text-base text-ink-muted mt-2.5 leading-relaxed text-pretty">
          Quatro etapas objetivas para você começar a gerar sua própria energia sem complicação.
        </p>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
        {STEPS.map((item) => (
          <li
            key={item.step}
            className="flex flex-col gap-3 pt-5 border-t-2 border-petrol-900 relative"
          >
            <span className="font-mono text-sm font-medium text-amber-deep tabular-nums">
              Passo {item.step}
            </span>
            <h3 className="font-display font-bold text-lg text-ink">
              {item.title}
            </h3>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed text-pretty">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
