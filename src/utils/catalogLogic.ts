import type {
  CategoryFilter,
  CorporateInquiryInput,
  OrderCustomerDetails,
  Product,
  QuoteItem,
  QuoteTotals,
  SortOption,
  ValidationResult,
} from '../types/catalog';

export const WHATSAPP_NUMBER = '5553984052451';

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterAndSortProducts(
  products: Product[],
  category: CategoryFilter,
  searchQuery: string,
  sortBy: SortOption
): Product[] {
  const normalizedQuery = normalizeSearchText(searchQuery);

  const filtered = products.filter((product) => {
    if (category !== 'Todas' && product.category !== category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = normalizeSearchText(
      [
        product.name,
        product.sku,
        product.category,
        product.specNote ?? '',
        product.description,
        product.customizable ? 'personalizado nome' : '',
      ].join(' ')
    );

    return haystack.includes(normalizedQuery);
  });

  if (sortBy === 'default') {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price || a.id - b.id;
    if (sortBy === 'price-desc') return b.price - a.price || a.id - b.id;
    return a.name.localeCompare(b.name, 'pt-BR');
  });
}

export function makeQuoteItemKey(productId: number, finish: string, customText: string): string {
  return `${productId}::${finish.trim().toLowerCase()}::${customText.trim().toLowerCase()}`;
}

export function addOrUpdateQuoteItem(
  items: QuoteItem[],
  product: Product,
  finish: string,
  customText: string,
  quantity: number
): QuoteItem[] {
  const safeQuantity = Math.max(1, Math.min(500, Math.floor(quantity)));
  const cleanCustomText = customText.trim();
  const key = makeQuoteItemKey(product.id, finish, cleanCustomText);
  const existingIndex = items.findIndex((item) => item.key === key);

  if (existingIndex >= 0) {
    return items.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: Math.min(500, item.quantity + safeQuantity) }
        : item
    );
  }

  return [
    ...items,
    {
      key,
      productId: product.id,
      sku: product.sku,
      name: product.name,
      category: product.category,
      unitPrice: product.price,
      image: product.image,
      finish,
      customText: cleanCustomText,
      quantity: safeQuantity,
    },
  ];
}

export function updateQuoteItemQuantity(
  items: QuoteItem[],
  key: string,
  deltaOrValue: number,
  mode: 'delta' | 'set' = 'delta'
): QuoteItem[] {
  return items
    .map((item) => {
      if (item.key !== key) return item;
      const nextQuantity = mode === 'delta' ? item.quantity + deltaOrValue : deltaOrValue;
      return { ...item, quantity: Math.min(500, Math.floor(nextQuantity)) };
    })
    .filter((item) => item.quantity > 0);
}

export function calculateQuoteTotals(items: QuoteItem[]): QuoteTotals {
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Number(
    items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0).toFixed(2)
  );

  let discountRate = 0;
  let discountLabel: string | null = null;
  let nextTierUnitsNeeded: number | null = null;
  let nextTierDiscountRate: number | null = null;

  if (totalUnits >= 30) {
    discountRate = 0.12;
    discountLabel = 'Condição Corporativa (30+ unidades · 12%)';
  } else if (totalUnits >= 10) {
    discountRate = 0.05;
    discountLabel = 'Condição Atacado (10+ unidades · 5%)';
    nextTierUnitsNeeded = 30 - totalUnits;
    nextTierDiscountRate = 0.12;
  } else if (totalUnits > 0) {
    nextTierUnitsNeeded = 10 - totalUnits;
    nextTierDiscountRate = 0.05;
  }

  const discountAmount = Number((subtotal * discountRate).toFixed(2));
  const total = Number((subtotal - discountAmount).toFixed(2));

  return {
    totalUnits,
    subtotal,
    discountRate,
    discountLabel,
    discountAmount,
    total,
    nextTierUnitsNeeded,
    nextTierDiscountRate,
  };
}

export function calculateVolumeProgress(totalUnits: number): {
  currentTierName: string;
  currentDiscountPercent: number;
  nextTierTarget: number | null;
  nextDiscountPercent: number | null;
  unitsRemaining: number;
  progressPercent: number;
} {
  const safeUnits = Math.max(0, Math.floor(totalUnits));

  if (safeUnits >= 30) {
    return {
      currentTierName: 'Lote Corporativo',
      currentDiscountPercent: 12,
      nextTierTarget: null,
      nextDiscountPercent: null,
      unitsRemaining: 0,
      progressPercent: 100,
    };
  }

  if (safeUnits >= 10) {
    const progressInBand = ((safeUnits - 10) / 20) * 100;
    return {
      currentTierName: 'Condição Atacado',
      currentDiscountPercent: 5,
      nextTierTarget: 30,
      nextDiscountPercent: 12,
      unitsRemaining: 30 - safeUnits,
      progressPercent: Math.min(100, Math.round(progressInBand)),
    };
  }

  const progressInBand = (safeUnits / 10) * 100;
  return {
    currentTierName: 'Tabela Padrão',
    currentDiscountPercent: 0,
    nextTierTarget: 10,
    nextDiscountPercent: 5,
    unitsRemaining: 10 - safeUnits,
    progressPercent: Math.min(100, Math.round(progressInBand)),
  };
}

export function buildSingleProductWhatsAppUrl(
  product: Product,
  finish?: string,
  customText?: string,
  quantity = 1
): string {
  const details: string[] = [
    `Olá, equipe Trioforma. Gostaria de consultar disponibilidade e prazo para:`,
    `- Produto: ${product.name} (${product.sku})`,
    `- Quantidade: ${quantity} un.`,
  ];

  if (finish) {
    details.push(`- Acabamento sugerido: ${finish}`);
  }
  if (customText && customText.trim()) {
    details.push(`- Personalização: ${customText.trim()}`);
  }
  details.push(`- Valor unitário de catálogo: ${formatBRL(product.price)}`);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(details.join('\n'))}`;
}

export function buildQuoteSummaryText(
  protocol: string,
  customer: OrderCustomerDetails,
  items: QuoteItem[],
  totals: QuoteTotals
): string {
  const lines: string[] = [
    `SOLICITAÇÃO DE ORÇAMENTO TRIOFORMA — ${protocol}`,
    `Cliente: ${customer.fullName.trim()}`,
    `Modalidade: ${customer.orderType}`,
  ];

  if (customer.companyName.trim()) {
    lines.push(`Empresa / Escritório: ${customer.companyName.trim()}`);
  }
  lines.push(`Cidade/UF: ${customer.cityState.trim()}`);
  lines.push('');
  lines.push('Itens selecionados:');

  for (const item of items) {
    const lineTotal = formatBRL(item.unitPrice * item.quantity);
    const customSuffix = item.customText ? ` | Personalização: "${item.customText}"` : '';
    lines.push(
      `• ${item.quantity}x ${item.name} (${item.sku}) — Acabamento: ${item.finish}${customSuffix} — ${lineTotal}`
    );
  }

  lines.push('');
  lines.push(`Subtotal (${totals.totalUnits} un.): ${formatBRL(totals.subtotal)}`);
  if (totals.discountAmount > 0 && totals.discountLabel) {
    lines.push(`${totals.discountLabel}: -${formatBRL(totals.discountAmount)}`);
  }
  lines.push(`Total estimado: ${formatBRL(totals.total)}`);

  return lines.join('\n');
}

export function buildQuoteWhatsAppUrl(summaryText: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;
}

export function generateProtocolNumber(prefix: 'TF' | 'B2B', seed?: number): string {
  const now = seed ?? Date.now();
  const suffix = String(now % 10000).padStart(4, '0');
  return `${prefix}-2026-${suffix}`;
}

export function validateOrderCustomer(customer: OrderCustomerDetails): ValidationResult {
  const errors: Record<string, string> = {};

  if (customer.fullName.trim().length < 2) {
    errors.fullName = 'Informe seu nome completo para emissão do protocolo.';
  }
  if (customer.cityState.trim().length < 2) {
    errors.cityState = 'Informe sua cidade e estado (ex.: Pelotas/RS).';
  }
  if (customer.orderType === 'Corporativo' && customer.companyName.trim().length < 2) {
    errors.companyName = 'Informe a razão social ou nome da empresa.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCorporateInquiry(input: CorporateInquiryInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.contactName.trim().length < 2) {
    errors.contactName = 'Informe o nome do responsável.';
  }
  if (input.companyName.trim().length < 2) {
    errors.companyName = 'Informe o nome da empresa ou escritório.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Informe um e-mail corporativo válido.';
  }
  const phoneDigits = input.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    errors.phone = 'Informe um telefone ou WhatsApp com DDD.';
  }
  const qty = Number(input.estimatedQuantity);
  if (!Number.isFinite(qty) || qty < 5) {
    errors.estimatedQuantity = 'Lote mínimo corporativo de 5 unidades.';
  }
  if (!input.projectType.trim()) {
    errors.projectType = 'Selecione o tipo de projeto.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildCorporateWhatsAppUrl(
  protocol: string,
  input: CorporateInquiryInput
): string {
  const lines = [
    `BRIEFING CORPORATIVO TRIOFORMA — ${protocol}`,
    `Responsável: ${input.contactName.trim()}`,
    `Empresa: ${input.companyName.trim()}`,
    `E-mail: ${input.email.trim()}`,
    `Telefone: ${input.phone.trim()}`,
    `Tipo de projeto: ${input.projectType}`,
    `Volume estimado: ${input.estimatedQuantity} unidades`,
  ];

  if (input.notes.trim()) {
    lines.push(`Especificações: ${input.notes.trim()}`);
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
