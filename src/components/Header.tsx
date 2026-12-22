import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import company from '../config/company.json';
import { buildWhatsAppUrl } from '../lib/whatsapp';

const NAV_LINKS = [
  { href: '#solucoes', label: 'Soluções' },
  { href: '#como-funciona', label: 'Como Funciona' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-petrol-900/95 backdrop-blur-sm text-white border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#topo" className="flex items-center gap-2.5 min-w-0 group">
          <svg
            viewBox="0 0 24 24"
            className="w-7 h-7 shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="16" cy="7" r="3.5" fill="#F59E0B" />
            <path
              d="M2 19L7 11.5H17L22 19H2Z"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M9.5 11.5L7.5 19M14.5 11.5L16.5 19M4.5 15.2H19.5" stroke="#C3D5E8" strokeWidth="1.2" />
          </svg>
          <div className="flex flex-col min-w-0">
            <span className="font-display font-bold text-base leading-tight tracking-tight text-white whitespace-nowrap">
              {company.name}
            </span>
            <span className="hidden sm:block text-xs text-petrol-200 whitespace-nowrap">
              {company.tagline}
            </span>
          </div>
        </a>

        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-petrol-200 hover:text-white transition-colors py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={buildWhatsAppUrl(company.whatsapp.defaultMessages.header)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-10 px-4 py-2 rounded-md bg-whatsapp hover:bg-whatsapp-hover text-white text-sm font-semibold transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Falar com Vendas</span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-petrol-800 border border-white/15 text-white hover:bg-petrol-700 transition-colors"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Menu móvel"
          className="md:hidden bg-petrol-950 border-t border-white/10 px-5 py-4"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base font-medium text-white hover:text-amber-solar transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
