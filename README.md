# Cátia Pontes — Design de sobrancelhas

Site institucional (one-page, mobile first) para profissional autônoma especializada em design de sobrancelhas,
com serviços complementares de limpeza de pele e micropigmentação. Conversão via WhatsApp.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · `next/font` (Bodoni Moda + Hanken Grotesk) · `next/image`.
Sem bibliotecas de animação: entradas e microinterações são CSS + `IntersectionObserver`, e respeitam `prefers-reduced-motion`.

## Rodando

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

## Onde editar o conteúdo

**Tudo fica em [`src/config/site.ts`](src/config/site.ts).** Os componentes só leem esse arquivo.

Antes de publicar, preencha:

- [ ] `contact.whatsapp` — DDI + DDD + número, só dígitos (ex.: `5521999999999`)
- [x] `contact.instagram` — preenchido com o usuário que aparece nas fotos (confirmar)
- [ ] `contact.location`, `contact.hours`, `contact.homeServiceAreas`, `contact.homeServiceNote` (opcionais)
- [ ] `about.intro` e `about.journey` — apresentação e trajetória reais; revisar `about.philosophy`
- [ ] `credentials[]` — instituição e ano de cada formação; imagens dos certificados
- [ ] `services[].details` — duração, valores e orientações reais (se quiser exibir)
- [ ] `testimonials[]` — somente depoimentos reais, com autorização
- [ ] Fotografias — ver [`public/images/LEIA-ME.md`](public/images/LEIA-ME.md)
- [ ] `brand.logo` — se houver logotipo em imagem (senão, usa o logotipo tipográfico)
- [ ] Por fim: `showPlaceholders: false` — campos vazios passam a ser omitidos com elegância

Mensagens pré-configuradas do WhatsApp (sobrancelhas, limpeza de pele, micropigmentação, domicílio)
ficam em `whatsappMessages`. Sem número configurado, os botões abrem o WhatsApp com o texto pronto para escolher o contato.

Cursos ministrados pela profissional: ative `teaching.enabled` somente quando confirmado.

## Estrutura

```
src/
  app/            layout (fontes, metadados, SEO), página, OG image, robots, sitemap, ícone
  components/     uma seção por arquivo + primitivas (Photo, Reveal, Cta, BrowLine, BeforeAfter…)
  config/         site.ts (conteúdo), types.ts (tipos), nav.ts (menu)
  lib/            whatsapp.ts (links), text.tsx (itálico em títulos, URL do site)
public/images/    fotografias reais
```

## Publicação na Vercel

1. Importe o repositório na Vercel (framework detectado automaticamente).
2. Em *Environment Variables*, defina `NEXT_PUBLIC_SITE_URL` com o domínio final (ver `.env.example`).
   Sem ela, a URL de produção da Vercel é usada para canonical/Open Graph.
