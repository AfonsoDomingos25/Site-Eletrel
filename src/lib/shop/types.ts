/**
 * LOJA FUTURA — modelos de dados.
 * Independentes do fornecedor (Shopify, WooCommerce, Medusa, base de dados própria).
 * Nenhum produto está definido: estes tipos só existem para preparar a arquitetura.
 */

export interface Money {
  /** Valor em cêntimos para evitar erros de arredondamento. */
  amount: number;
  currency: 'EUR';
}

export interface ProductImage {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  description?: string;
  parentId?: string | null;
  image?: ProductImage;
}

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock' | 'on_order';

export interface StockInfo {
  status: StockStatus;
  quantity?: number;
  /** Prazo de entrega quando o produto é encomendado ao fornecedor. */
  leadTimeDays?: number;
}

export interface ProductVariant {
  id: string;
  sku: string;
  name: string;
  price: Money;
  stock: StockInfo;
  attributes: Record<string, string>; // ex.: { Potência: '2 kW', Tensão: '230 V' }
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand?: string;
  shortDescription: string;
  description: string;
  categoryIds: string[];
  images: ProductImage[];
  price: Money;
  compareAtPrice?: Money;
  /** Taxa de IVA aplicável (ex.: 23). */
  vatRate: number;
  stock: StockInfo;
  variants: ProductVariant[];
  specs: { label: string; value: string }[];
  seo?: { title?: string; description?: string };
}

export interface CartLine {
  id: string;
  productId: string;
  variantId?: string;
  quantity: number;
  unitPrice: Money;
}

export interface Cart {
  id: string;
  lines: CartLine[];
  subtotal: Money;
  shipping?: Money;
  tax: Money;
  total: Money;
}

export interface Address {
  name: string;
  company?: string;
  nif?: string;
  line1: string;
  line2?: string;
  postalCode: string;
  city: string;
  country: string;
  phone?: string;
}

export interface Customer {
  id: string;
  email: string;
  name: string;
  phone?: string;
  nif?: string;
  type: 'particular' | 'empresa';
  addresses: Address[];
}

export type OrderStatus = 'pending' | 'paid' | 'processing' | 'ready_for_pickup' | 'shipped' | 'completed' | 'cancelled' | 'refunded';
export type PaymentMethod = 'mbway' | 'multibanco' | 'card' | 'bank_transfer' | 'pay_on_pickup';
export type FulfilmentMethod = 'pickup' | 'shipping';

export interface Order {
  id: string;
  number: string;
  customerId: string;
  lines: CartLine[];
  total: Money;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  fulfilment: FulfilmentMethod;
  billingAddress: Address;
  shippingAddress?: Address;
  createdAt: string;
}
