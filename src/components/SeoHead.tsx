import { useEffect } from 'react';
import company from '../config/company.json';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Keeps document title, Open Graph metadata, and LocalBusiness JSON-LD
 * synchronized with src/config/company.json.
 */
export function SeoHead() {
  useEffect(() => {
    document.title = company.seo.title;
    upsertMeta('name', 'description', company.seo.description);
    upsertMeta('property', 'og:title', company.seo.title);
    upsertMeta('property', 'og:description', company.seo.description);
    upsertMeta('property', 'og:image', company.seo.ogImage);
    upsertMeta('property', 'og:url', company.seo.siteUrl);

    const scriptId = 'pv-solar-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'HomeAndConstructionBusiness',
      name: company.fullName,
      description: company.seo.description,
      url: company.seo.siteUrl,
      telephone: `+${company.whatsapp.number}`,
      areaServed: {
        '@type': 'City',
        name: `${company.city}, ${company.state}`,
      },
      sameAs: [company.instagram.url],
      image: `${company.seo.siteUrl}${company.seo.ogImage}`,
    };

    scriptEl.textContent = JSON.stringify(structuredData);
  }, []);

  return null;
}
