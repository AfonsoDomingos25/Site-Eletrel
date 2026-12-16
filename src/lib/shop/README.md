# Loja online — preparação (fase 2)

A loja **não está ativa**. Esta pasta prepara a arquitetura para a acrescentar sem refazer o site.

## Como ativar
1. Escolher o fornecedor:
   - **WooCommerce** (aproveita o WordPress que já existe no alojamento; usar a REST API em modo "headless"),
   - **Shopify** (Storefront API; checkout e pagamentos tratados pela Shopify),
   - **Medusa** ou base de dados própria (mais controlo, exige servidor Node).
2. Criar `src/lib/shop/providers/<fornecedor>.ts` que implementa `ShopProvider` (`provider.ts`).
3. Criar as páginas reservadas abaixo em `src/pages/`.
4. Em `src/config/site.ts`, mudar `features.shopEnabled` para `true`
   (mostra o carrinho/conta no header) e acrescentar `{ label: 'Loja', href: '/loja/' }` ao `nav`.
5. Para carrinho e área de cliente dinâmicos: adicionar um adaptador Astro
   (`@astrojs/node`) e usar `export const prerender = false` nessas páginas.

## Rotas reservadas
| Rota | Página |
|---|---|
| `/loja/` | Catálogo |
| `/loja/[categoria]/` | Produtos por categoria |
| `/loja/produto/[slug]/` | Página individual de produto |
| `/carrinho/` | Carrinho |
| `/checkout/` | Checkout (pagamentos: MB WAY, Multibanco, cartão — via fornecedor) |
| `/conta/` | Área de cliente (encomendas, moradas, dados) |

## Componentes já preparados
- `src/components/shop/ProductCard.astro`
- `src/components/shop/CategoryList.astro`
- `src/components/shop/CartButton.astro` (montado no header só com `shopEnabled`)

## Tipos
`types.ts` define Produto, Categoria, Variante, Stock, Carrinho, Encomenda, Cliente e Morada.
Gestão de stock e encomendas fica do lado do fornecedor escolhido.
