import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import company from '../config/company.json';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="duvidas" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4 flex flex-col gap-4">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight text-balance">
            Dúvidas frequentes
          </h2>
          <p className="text-base text-ink-muted leading-relaxed text-pretty">
            Respostas diretas para você esclarecer os pontos principais antes de falar com nosso time técnico.
          </p>
          <div className="pt-2">
            <a
              href={buildWhatsAppUrl(company.whatsapp.defaultMessages.header)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-whatsapp hover:text-whatsapp-hover transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Tirar outra dúvida no WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-8 divide-y divide-rule border-y border-rule">
          {company.faq.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div key={item.question} className="py-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-ink group-hover:text-petrol-900 transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-ink-muted shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-petrol-900' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-5 pr-6"
                >
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed text-pretty">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
