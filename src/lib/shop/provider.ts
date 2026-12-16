/**
 * LOJA FUTURA — contrato que qualquer fornecedor de loja deve cumprir.
 * Implementar um adaptador (ex.: providers/shopify.ts, providers/woocommerce.ts)
 * e exportá-lo em `getShopProvider()` quando a loja for ativada.
 * NÃO existe implementação ativa: não há carrinho nem pagamentos nesta fase.
 */
import type { Cart, Customer, Order, Product, ProductCategory } from './types';

export interface ShopProvider {
  // Catálogo
  listCategories(): Promise<ProductCategory[]>;
  listProducts(options?: { categorySlug?: string; search?: string; page?: number }): Promise<Product[]>;
  getProduct(slug: string): Promise<Product | null>;
  // Carrinho
  getCart(cartId: string): Promise<Cart | null>;
  addToCart(cartId: string | null, productId: string, quantity: number, variantId?: string): Promise<Cart>;
  updateCartLine(cartId: string, lineId: string, quantity: number): Promise<Cart>;
  removeCartLine(cartId: string, lineId: string): Promise<Cart>;
  // Checkout / encomendas
  createCheckout(cartId: string): Promise<{ checkoutUrl: string }>;
  listOrders(customerId: string): Promise<Order[]>;
  // Área de cliente
  getCustomer(token: string): Promise<Customer | null>;
}

export function getShopProvider(): ShopProvider {
  throw new Error('Loja online ainda não configurada. Ver src/lib/shop/README.md');
}
