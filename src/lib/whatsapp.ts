import company from '../config/company.json';

export type SimulationInput = {
  propertyType: string;
  billRange: string;
  location: string;
};

/**
 * Builds a clean WhatsApp deep link using the company phone number from company.json.
 */
export function buildWhatsAppUrl(message?: string): string {
  const digits = company.whatsapp.number.replace(/\D/g, '');
  if (!message) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats the pre-simulation message for PV SOLAR sales on WhatsApp.
 */
export function buildSimulationMessage(input: SimulationInput): string {
  const property = input.propertyType.trim() || 'Residencial';
  const bill = input.billRange.trim() || 'R$ 350 a R$ 700';
  const location = input.location.trim() || `${company.city} - ${company.state}`;

  return `Olá, ${company.name}! Gostaria de uma simulação. Imóvel: ${property}. Média da conta: ${bill}. Local: ${location}.`;
}

/**
 * Builds the WhatsApp URL directly from simulation form state.
 */
export function buildSimulationWhatsAppUrl(input: SimulationInput): string {
  return buildWhatsAppUrl(buildSimulationMessage(input));
}
