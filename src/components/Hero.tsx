import { ArrowDownRight, MessageCircle } from 'lucide-react';
import company from '../config/company.json';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { SiteImage } from './SiteImage';

export function Hero() {
  return (
    <section className="bg-petrol-900 text-white border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-14 md:pt-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h1 className="font-display font-extrabold text-[2.15rem] sm:text-5xl lg:text-[3.35rem] leading-[1.08] tracking-[-0.03em] text-white text-balance">
              Transforme o sol de Natal em economia na sua conta de energia
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-petrol-200 max-w-[58ch] text-pretty">
              Soluções completas em energia solar fotovoltaica: estudo de viabilidade, projeto de engenharia, instalação e homologação junto à concessionária para casas e empresas.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(company.whatsapp.defaultMessages.hero)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-12 px-5 sm:px-6 py-3.5 rounded-md bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-sm sm:text-base transition-colors shadow-md"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Simular economia no WhatsApp</span>
              </a>

              <a
                href="#simulacao"
                className="inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3.5 rounded-md border border-white/25 text-white hover:bg-white/10 font-medium text-base transition-colors"
              >
                <span>Fazer pré-simulação</span>
                <ArrowDownRight className="w-4 h-4 text-amber-solar" aria-hidden="true" />
              </a>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 mt-2 border-t border-white/15">
              <div>
                <dt className="text-xs font-mono uppercase tracking-wider text-amber-solar">
                  Projeto
                </dt>
                <dd className="text-sm font-medium text-white mt-0.5">
                  Dimensionamento sob medida
                </dd>
              </div>
              <div>
                <dt className="text-xs font-mono uppercase tracking-wider text-amber-solar">
                  Concessionária
                </dt>
                <dd className="text-sm font-medium text-white mt-0.5">
                  Homologação e suporte local
                </dd>
              </div>
              <div>
                <dt className="text-xs font-mono uppercase tracking-wider text-amber-solar">
                  Atuação
                </dt>
                <dd className="text-sm font-medium text-white mt-0.5">
                  {company.city} e Grande {company.city}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <figure className="rounded-lg overflow-hidden border border-white/15 bg-petrol-950 shadow-2xl">
              <div className="aspect-[16/10] lg:aspect-[4/3] w-full overflow-hidden">
                <SiteImage
                  src="/images/hero-natal.png"
                  alt="Painéis solares fotovoltaicos instalados em telhado cerâmico residencial em Natal, RN, com vista para o litoral"
                  className="w-full h-full object-cover"
                  fallbackLabel="Instalação Solar • Natal/RN"
                />
              </div>
              <figcaption className="px-4 py-3 bg-petrol-950 border-t border-white/10 flex items-center justify-between gap-3 text-xs text-petrol-200">
                <span className="font-mono">Natal / RN</span>
                <span>Acompanhamento técnico do projeto à ativação</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
