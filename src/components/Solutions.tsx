import { ArrowUpRight, Building2, Home, SunMedium } from 'lucide-react';
import company from '../config/company.json';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export function Solutions() {
  return (
    <section id="solucoes" className="max-w-6xl mx-auto px-5 sm:px-8 pb-16 md:pb-24">
      <div className="max-w-2xl mb-8 md:mb-12">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight text-balance">
          Soluções sob medida para cada perfil de consumo
        </h2>
        <p className="text-base text-ink-muted mt-2.5 leading-relaxed text-pretty">
          Projetamos sistemas fotovoltaicos considerando sua demanda real, área disponível no telhado ou solo e metas de economia.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Perfil principal: Residencial (destaque editorial) */}
        <article className="lg:col-span-6 bg-surface border border-rule rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-rule">
              <div className="flex items-center gap-3">
                <Home className="w-5 h-5 text-amber-deep shrink-0" aria-hidden="true" />
                <h3 className="font-display font-bold text-xl sm:text-2xl text-ink">
                  Energia Solar Residencial
                </h3>
              </div>
              <span className="font-mono text-xs text-ink-subtle">Casas &amp; Sobrados</span>
            </div>

            <p className="text-base text-ink-muted leading-relaxed text-pretty">
              Redução expressiva na conta mensal, valorização do imóvel, instalação limpa em telhado cerâmico ou fibrocimento e acompanhamento prático da geração pelo aplicativo.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-ink">
              <li className="border-l-2 border-amber-solar pl-3">
                Dimensionamento pelo histórico em kWh
              </li>
              <li className="border-l-2 border-amber-solar pl-3">
                Monitoramento via aplicativo
              </li>
            </ul>
          </div>

          <div className="pt-2">
            <a
              href={buildWhatsAppUrl(company.whatsapp.defaultMessages.residential)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-md bg-petrol-900 hover:bg-petrol-800 text-white font-semibold text-sm transition-colors"
            >
              <span>Quero orçamento residencial</span>
              <ArrowUpRight className="w-4 h-4 text-amber-solar" aria-hidden="true" />
            </a>
          </div>
        </article>

        {/* Coluna direita: Comercial + Rural/Condomínios */}
        <div className="lg:col-span-6 grid grid-cols-1 gap-5">
          <article className="bg-surface border border-rule rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-5 h-5 text-petrol-900 shrink-0" aria-hidden="true" />
                  <h3 className="font-display font-bold text-xl text-ink">
                    Comercial e Empresarial
                  </h3>
                </div>
                <span className="font-mono text-xs text-ink-subtle">Lojas, Clínicas &amp; Galpões</span>
              </div>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed text-pretty">
                Alívio nos custos fixos operacionais, maior previsibilidade financeira para o negócio e projeto elétrico dimensionado conforme a demanda contratada.
              </p>
            </div>
            <div>
              <a
                href={buildWhatsAppUrl(company.whatsapp.defaultMessages.commercial)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-petrol-900 hover:text-amber-deep transition-colors py-1"
              >
                <span>Quero orçamento comercial</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="bg-limestone-alt border border-rule rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <SunMedium className="w-5 h-5 text-petrol-900 shrink-0" aria-hidden="true" />
                  <h3 className="font-display font-bold text-xl text-ink">
                    Rural, Condomínios e Especiais
                  </h3>
                </div>
                <span className="font-mono text-xs text-ink-subtle">Solo &amp; Áreas Comuns</span>
              </div>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed text-pretty">
                Estruturas de solo galvanizadas ou de cobertura e estudo técnico personalizado para propriedades rurais, pequenas usinas e rateio em condomínios.
              </p>
            </div>
            <div>
              <a
                href={buildWhatsAppUrl(company.whatsapp.defaultMessages.rural)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-petrol-900 hover:text-amber-deep transition-colors py-1"
              >
                <span>Quero projeto personalizado</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
