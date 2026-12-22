import { MessageCircle } from 'lucide-react';
import company from '../config/company.json';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(company.whatsapp.defaultMessages.floating)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar com vendas da ${company.name} no WhatsApp`}
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 inline-flex items-center gap-2 min-h-12 px-4 py-3 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-sm shadow-lg transition-colors"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
