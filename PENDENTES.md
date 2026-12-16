# Elementos a fornecer / validar pela Eletrel

O site está completo e funcional, mas alguns conteúdos não foram fornecidos.
Não foram inventados dados: onde faltava informação há **texto proposto** (marcado no site com
a etiqueta amarela "Conteúdo provisório") ou campos **"a preencher"**.

Quando tudo estiver validado, desligar as etiquetas em `src/config/site.ts` →
`features.showDraftLabels: false`.

## 1. Identidade visual
| Item | Onde trocar | Notas |
|---|---|---|
| Confirmar cores da marca (HEX) | `src/styles/tokens.css` | Medidas no PNG oficial: amarelo `#FADD06`, cinzento `#777B7A`. Confirmar com quem desenhou o logótipo. |
| (Opcional) Logótipo em SVG original | `src/assets/brand/` | O logótipo foi vetorizado a partir do PNG; se existir o SVG/AI original, pode substituir `logo-paths.ts`. |
| Imagem de partilha nas redes | `scripts/generate-images.mjs` → `public/og-default.png` | Gerada automaticamente; pode ser substituída por uma fotografia real (1200×630). |

## 2. Fotografias (em falta — o site mostra ilustrações técnicas no lugar)
Formato recomendado: JPG/WEBP, horizontal, mínimo 1600 px de largura. Colocar em `src/assets/`.
- [ ] Fachada / oficina da Eletrel (Início e Sobre Nós) — 4:3 ou 5:4
- [ ] Oficina de bobinagem (Sobre Nós, galeria)
- [ ] Motor em rebobinagem (galeria)
- [ ] Zona de venda de equipamentos (galeria)
- [ ] Fotografias da Eletrel a fazer cada serviço → `src/content/servicos/<serviço>/fotos/` (a 1.ª também aparece ao lado da descrição)
- [ ] Logótipos das marcas associadas a cada serviço → `src/content/servicos/<serviço>/marcas/` (PNG transparente ou SVG; o nome do ficheiro é o nome da marca)
- [ ] Retrato de **Alexandra Domingos** — 4:3 ou vertical, fundo neutro
- [ ] Retrato de **Horácio Domingos**

Como ligar uma fotografia: ver comentários em `src/components/ui/PhotoFrame.astro` (propriedade `image`) e `src/content/team.ts` (propriedade `photo`).

## 3. Textos a validar ou escrever
Todos em `src/content/`:
- [ ] **Slogan** (`src/config/site.ts` → `tagline`) — proposta: "Bobinagem e eletromecânica ao serviço da indústria"
- [ ] **História e origem** (`about.ts` → `story`) — proposta redigida a partir dos dados fornecidos
- [ ] **Marcos da empresa** (`about.ts` → `timeline`) — só 2018 é conhecido; 2 marcos "a preencher"
- [ ] **Missão, visão e valores** (`about.ts`) — propostas
- [ ] **Posicionamento** (`about.ts` → `positioning`)
- [ ] **Descrição, características e benefícios de cada serviço** (`src/content/servicos/<serviço>/servico.md`) — propostas genéricas, sem certificações nem números
- [ ] **Processo de trabalho** (`services.ts` → `processSteps`) — confirmar se corresponde à prática da oficina
- [ ] **Fundadores** (`team.ts`): cargo (ex.: Gerente), biografia, percurso profissional, especialização e anos de experiência
- [ ] **Restante equipa** (opcional, `team.ts` → `team`) — secção aparece automaticamente quando houver pessoas
- [ ] Experiência no mercado (ex.: anos de experiência dos fundadores antes de 2018), principais clientes/setores, marcas com que trabalham — se quiserem destacar

## 4. Dados de contacto e legais
- [ ] **Morada**: confirmar a grafia — recebido "Rua do Casal de Baix Nº15B"; usado "Rua do Casal de Baixo, Nº 15B" (`src/config/site.ts`)
- [ ] **Código postal** (`site.ts` → `address.postalCode`)
- [ ] **NIPC/NIF** da empresa (`site.ts` → `legal.nif`) — aparece na Política de Privacidade
- [ ] Política de Privacidade: prazo de conservação dos dados, fornecedor do formulário, entidade de resolução alternativa de litígios
- [ ] Rever as Políticas de Privacidade e Cookies (são modelos; idealmente validados juridicamente)

## 5. Funcionalidades a ativar
- [ ] **Envio do formulário** — hoje o formulário valida tudo mas **não envia**: diz ao visitante que o envio online ainda não está ativo e oferece email/telefone. Para ativar, ver `DEPLOY.md` → "Ativar o formulário".
- [ ] **Google Analytics** (opcional) — `site.ts` → `features.analyticsId`
- [ ] **Google Search Console** — `site.ts` → `features.searchConsoleVerification`
- [ ] **Perfil Google Empresa** — confirmar que a morada/horário coincidem com o site
- [ ] **Loja online** (fase 2) — ver `src/lib/shop/README.md`
