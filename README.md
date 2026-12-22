# PV SOLAR | Energia Solar em Natal

Landing page de alta conversão para **PV SOLAR | Energia Solar em Natal**, construída com Vite, React, TypeScript, Tailwind CSS e `lucide-react`, pronta para hospedagem gratuita na Vercel via GitHub.

## Como editar dados da empresa (`company.json`)

Todos os textos mutáveis de negócio (nome, WhatsApp, Instagram, bairros, horários, projetos e perguntas frequentes) estão isolados em:

- [`src/config/company.json`](src/config/company.json)

Você pode editar esse arquivo **diretamente pelo navegador no GitHub**:

1. Abra o repositório no GitHub e acesse `src/config/company.json`.
2. Clique no ícone de lápis (**Edit this file**).
3. Atualize os campos desejados (por exemplo, `whatsapp.number`, `hours`, `legal.addressOrCnpj` ou `projects`).
4. Faça o commit na branch `main`.
5. A Vercel detecta o commit automaticamente e publica a nova versão em cerca de 30–60 segundos.

### Substituindo fotos de projetos

As imagens ficam em `public/images/`:
- `hero-natal.png`
- `projeto-residencial.png`
- `projeto-comercial.png`
- `projeto-rural.png`
- `logo-pv-solar.png`

Para trocar uma foto, substitua o arquivo em `public/images/` mantendo o mesmo nome ou atualize o caminho em `src/config/company.json`.

## Rodar localmente

```bash
npm install
npm run dev
```

Para validar tipagem e build de produção:

```bash
npx tsc --noEmit
npm run build
```

## Publicar na Vercel

1. Suba esta pasta (`pv-solar/`) para um repositório no GitHub.
2. Acesse [vercel.com](https://vercel.com), clique em **Add New Project** e importe o repositório.
3. O framework **Vite** é detectado automaticamente (`npm run build` / diretório `dist`).
4. Clique em **Deploy**. O arquivo `vercel.json` já configura rewrites SPA e headers de cache para `/assets/*` e `/images/*`.
