import { useMemo, useState } from 'react';
import { Building2, Check, Copy, Home, Landmark, Send, Tractor } from 'lucide-react';
import company from '../config/company.json';
import { buildSimulationMessage, buildSimulationWhatsAppUrl } from '../lib/whatsapp';

const PROPERTY_TYPES = [
  { id: 'Residencial', label: 'Residencial', icon: Home },
  { id: 'Comercial', label: 'Comercial', icon: Building2 },
  { id: 'Rural / Usina', label: 'Rural / Usina', icon: Tractor },
  { id: 'Condomínio', label: 'Condomínio', icon: Landmark },
] as const;

const BILL_RANGES = [
  { value: 'Até R$ 350', label: 'Até R$ 350' },
  { value: 'R$ 350 a R$ 700', label: 'R$ 350–700' },
  { value: 'R$ 700 a R$ 1.500', label: 'R$ 700–1.500' },
  { value: 'Acima de R$ 1.500', label: '+ R$ 1.500' },
] as const;

export function PreSimulation() {
  const [propertyType, setPropertyType] = useState<string>('Residencial');
  const [selectedBillRange, setSelectedBillRange] = useState<string>('R$ 350 a R$ 700');
  const [customBill, setCustomBill] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const activeBill = customBill.trim() ? customBill.trim() : selectedBillRange;

  const message = useMemo(
    () =>
      buildSimulationMessage({
        propertyType,
        billRange: activeBill,
        location,
      }),
    [propertyType, activeBill, location]
  );

  const whatsappUrl = useMemo(
    () =>
      buildSimulationWhatsAppUrl({
        propertyType,
        billRange: activeBill,
        location,
      }),
    [propertyType, activeBill, location]
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = message;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  }

  return (
    <section id="simulacao" className="max-w-6xl mx-auto px-5 sm:px-8 -mt-6 relative z-20 pb-14 md:pb-20">
      <div className="bg-surface rounded-lg border border-rule shadow-[0_12px_32px_-12px_rgba(11,34,57,0.14)] p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-6 border-b border-rule">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight text-balance">
              Pré-simulação rápida para receber sua estimativa no WhatsApp
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-1.5 text-pretty">
              Selecione seu perfil abaixo. A mensagem é montada automaticamente para agilizar o atendimento técnico.
            </p>
          </div>
          <span className="font-mono text-xs text-ink-subtle shrink-0">
            Atendimento: {company.whatsapp.display}
          </span>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
        >
          {/* 1. Tipo de imóvel */}
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <span className="text-sm font-semibold text-ink">
              1. Tipo de imóvel
            </span>
            <div className="grid grid-cols-2 gap-2.5" role="group" aria-label="Tipo de imóvel">
              {PROPERTY_TYPES.map(({ id, label, icon: Icon }) => {
                const active = propertyType === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPropertyType(id)}
                    className={`inline-flex items-center justify-center gap-2 min-h-11 px-3 py-2.5 rounded-md border text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-petrol-900 text-white border-petrol-900'
                        : 'bg-limestone text-ink border-rule hover:border-rule-strong hover:bg-limestone-alt'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Valor médio da conta */}
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <label htmlFor="sim-bill-input" className="text-sm font-semibold text-ink">
              2. Média mensal da conta de luz
            </label>
            <div className="grid grid-cols-2 gap-2">
              {BILL_RANGES.map((range) => {
                const active = !customBill.trim() && selectedBillRange === range.value;
                return (
                  <button
                    key={range.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedBillRange(range.value);
                      setCustomBill('');
                    }}
                    className={`min-h-10 px-3 py-1.5 rounded-md border text-xs sm:text-sm font-medium tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'bg-petrol-900 text-white border-petrol-900'
                        : 'bg-limestone text-ink border-rule hover:border-rule-strong hover:bg-limestone-alt'
                    }`}
                  >
                    {range.label}
                  </button>
                );
              })}
            </div>
            <input
              id="sim-bill-input"
              type="text"
              inputMode="numeric"
              value={customBill}
              onChange={(e) => setCustomBill(e.target.value)}
              placeholder="Ou digite o valor (ex.: R$ 580)"
              className="w-full min-h-11 px-3.5 rounded-md border border-rule bg-surface text-ink text-sm tabular-nums placeholder:text-ink-subtle focus:border-petrol-900 focus:outline-none"
            />
          </div>

          {/* 3. Bairro ou Cidade + Ações */}
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <label htmlFor="sim-location-input" className="text-sm font-semibold text-ink">
              3. Bairro ou Cidade
            </label>
            <input
              id="sim-location-input"
              type="text"
              list="natal-neighborhoods"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder={`Ex.: Capim Macio, ${company.city} - ${company.state}`}
              className="w-full min-h-11 px-3.5 rounded-md border border-rule bg-surface text-ink text-sm placeholder:text-ink-subtle focus:border-petrol-900 focus:outline-none"
            />
            <datalist id="natal-neighborhoods">
              {company.neighborhoods.map((neighborhood) => (
                <option
                  key={neighborhood}
                  value={`${neighborhood}, ${company.city} - ${company.state}`}
                />
              ))}
            </datalist>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full min-h-12 px-5 py-3 rounded-md bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-base transition-colors shadow-sm"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Receber proposta no WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 w-full min-h-10 px-4 py-2 rounded-md border border-rule bg-limestone hover:bg-limestone-alt text-ink text-sm font-medium transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-whatsapp shrink-0" aria-hidden="true" />
                  <span>Mensagem copiada!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                  <span>Copiar mensagem pronta</span>
                </>
              )}
            </button>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="font-mono text-ink-subtle shrink-0">Prévia da mensagem:</span>
          <p className="font-mono text-xs text-ink bg-limestone px-3 py-2 rounded border border-rule/80 flex-1 break-words" aria-live="polite">
            {message}
          </p>
        </div>
      </div>
    </section>
  );
}
