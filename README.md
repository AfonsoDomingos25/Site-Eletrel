# Website Eletrel, Lda

Website institucional da Eletrel — bobinagem de motores e travões elétricos industriais, eletromecânica,
reparação e venda de equipamentos e manutenção industrial em Turquel, Alcobaça.

Feito com [Astro](https://astro.build) (site estático), CSS próprio e sem dependências de UI.

## Comandos
| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Servidor de desenvolvimento em http://localhost:4321 |
| `npm run build` | Gera o site final em `dist/` |
| `npm run preview` | Pré-visualiza o `dist/` |
| `npm run check:links` | Verifica links internos e âncoras em `dist/` |
| `node scripts/generate-images.mjs` | Regenera a imagem de partilha e o ícone Apple |

## Onde editar
| O quê | Ficheiro |
|---|---|
| Contactos, morada, horário, redes, slogan, funcionalidades | `src/config/site.ts` |
| Serviços (uma pasta por serviço: textos, marcas, fotos) | `src/content/servicos/` — ver `LEIA-ME.md` lá dentro |
| História, missão, visão, valores, diferenciais | `src/content/about.ts` |
| Fundadores e equipa | `src/content/team.ts` |
| Cores, tipografia, espaçamentos | `src/styles/tokens.css` |
| Logótipo | `src/components/ui/Logo.astro` (formas em `src/assets/brand/logo-paths.ts`; ícones: `node scripts/generate-images.mjs`) |
| Animação de entrada | `src/components/layout/Intro.astro` (ligar/desligar: `features.intro` em `src/config/site.ts`) |

Serviço novo: `npm run novo-servico -- "Nome do serviço"` (ou copiar `src/content/servicos/_modelo`). A pasta gera
automaticamente a página `/servicos/<pasta>/`, o cartão na página Serviços, a entrada no rodapé, no formulário e no sitemap.

## Estrutura
```
src/
  config/site.ts         dados da empresa + flags (shopEnabled, formEndpoint, analyticsId…)
  content/               conteúdos editáveis
  components/
    layout/              Header, Footer, Breadcrumbs, CookieBanner
    ui/                  Button, Icon, Logo, PhotoFrame, TechArt, SectionHeading, Draft
    sections/            Hero, ServiceCard, Differentiators, FounderCard, ContactCTA, MapEmbed
    forms/               ContactForm
    seo/                 SEO (meta, Open Graph, JSON-LD), Analytics
    shop/                componentes da futura loja (não usados)
  layouts/               BaseLayout, PageLayout, LegalLayout
  lib/shop/              tipos e contrato da futura loja online
  pages/                 rotas (URLs em português)
  scripts/contact-form.ts
public/                  favicon, robots.txt, .htaccess, og-default.png
server/                  exemplo de endpoint PHP para o formulário
```

## Documentação
- `PENDENTES.md` — conteúdos e dados que faltam fornecer/validar
- `DEPLOY.md` — como publicar no alojamento atual e ativar o formulário
- `src/lib/shop/README.md` — como acrescentar a loja online
