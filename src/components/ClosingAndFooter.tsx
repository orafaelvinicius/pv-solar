import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import company from '../config/company.json';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { InstagramIcon } from './InstagramIcon';

export function ClosingAndFooter() {
  return (
    <>
      <section className="bg-petrol-900 text-white py-16 md:py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight text-balance">
              Pronto para saber quanto sua casa ou empresa pode economizar?
            </h2>
            <p className="text-base sm:text-lg text-petrol-200 max-w-[54ch] leading-relaxed text-pretty">
              Fale agora com a equipe da {company.name} em {company.city} e receba seu estudo de viabilidade sem compromisso.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(company.whatsapp.defaultMessages.closing)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-12 px-6 py-3.5 rounded-md bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-base transition-colors shadow-md"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Chamar vendas no WhatsApp agora</span>
              </a>

              <a
                href={company.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3.5 rounded-md border border-white/25 text-white hover:bg-white/10 font-medium text-base transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-amber-solar shrink-0" />
                <span>Seguir {company.instagram.handle}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-petrol-950 border border-white/15 rounded-lg p-6 sm:p-7 flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-amber-solar">
              Canais Oficiais
            </h3>
            <ul className="flex flex-col gap-3.5 text-sm sm:text-base text-petrol-100">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber-solar shrink-0 mt-1" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp: {company.whatsapp.display}</span>
              </li>
              <li className="flex items-start gap-3">
                <InstagramIcon className="w-4 h-4 text-amber-solar shrink-0 mt-1" />
                <span>Instagram: {company.instagram.handle}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-solar shrink-0 mt-1" aria-hidden="true" />
                <span>Atendimento: {company.serviceArea}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-amber-solar shrink-0 mt-1" aria-hidden="true" />
                <span className="text-petrol-200">{company.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="bg-petrol-950 text-petrol-200 border-t border-white/10 py-10 pb-24 md:pb-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-2.5">
            <span className="font-display font-bold text-base text-white">
              {company.fullName}
            </span>
            <p className="text-sm text-petrol-200/80 leading-relaxed max-w-xs">
              Projetos, instalação e homologação de sistemas fotovoltaicos em {company.city} e Rio Grande do Norte.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <h4 className="font-display font-semibold text-white mb-1">Navegação</h4>
            <a href="#solucoes" className="hover:text-white transition-colors">Soluções</a>
            <a href="#como-funciona" className="hover:text-white transition-colors">Como Funciona</a>
            <a href="#projetos" className="hover:text-white transition-colors">Projetos</a>
            <a href="#duvidas" className="hover:text-white transition-colors">Dúvidas</a>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <h4 className="font-display font-semibold text-white mb-1">Contato</h4>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors tabular-nums"
            >
              WhatsApp: {company.whatsapp.display}
            </a>
            <a
              href={company.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram: {company.instagram.handle}
            </a>
            <span className="font-mono text-xs text-petrol-200/60 mt-1">
              {company.legal.addressOrCnpj}
            </span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-8 pt-6 border-t border-white/10 text-xs text-petrol-200/60">
          © {company.legal.copyrightYear} {company.fullName}. Todos os direitos reservados.
        </div>
      </footer>
    </>
  );
}
