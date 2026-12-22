import { ClipboardCheck, Compass, Headset, ShieldCheck } from 'lucide-react';
import company from '../config/company.json';

const DIFFERENTIALS = [
  {
    icon: Compass,
    title: 'Estudo técnico transparente',
    description:
      'Sem promessas irreais: dimensionamento calculado conforme seu histórico de consumo em kWh, sombreamento e regras atuais de compensação.',
  },
  {
    icon: ShieldCheck,
    title: 'Qualidade e garantias claras',
    description:
      'Módulos e inversores selecionados com garantias de fábrica e de instalação especificadas de forma objetiva em proposta.',
  },
  {
    icon: ClipboardCheck,
    title: 'Processo completo na concessionária',
    description:
      'Cuidamos da vistoria técnica, projeto elétrico, instalação e homologação junto à concessionária local até a troca do medidor.',
  },
  {
    icon: Headset,
    title: `Suporte próximo em ${company.city} e RN`,
    description:
      'Atendimento direto na Grande Natal para orientar dúvidas, acompanhar o desempenho do sistema e apoiar o pós-venda.',
  },
];

export function EngineeringTrust() {
  return (
    <section className="bg-petrol-900 text-white py-16 md:py-24 border-y border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight text-balance">
            Por que escolher a {company.name} em {company.city}
          </h2>
          <p className="text-base text-petrol-200 mt-3 leading-relaxed text-pretty">
            Compromisso com engenharia transparente, equipamentos confiáveis e atendimento próximo do primeiro estudo ao pós-venda.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-white/15 border-y border-white/15">
          {DIFFERENTIALS.map(({ icon: Icon, title, description }) => (
            <article key={title} className="py-6 first:pt-5 last:pb-5 flex items-start gap-4">
              <Icon className="w-5 h-5 text-amber-solar shrink-0 mt-1" aria-hidden="true" />
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                  {title}
                </h3>
                <p className="text-sm sm:text-base text-petrol-200 leading-relaxed text-pretty">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
