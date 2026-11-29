export type ProductCategory = 'Natal' | 'Decoração' | 'Acessórios';

export type CategoryFilter = 'Todas' | ProductCategory;

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc';

export type CatalogViewMode = 'grid' | 'list';

export type MobileSectionId = 'inicio' | 'catalogo' | 'corporativo' | 'atelie';

export interface VolumeTierProgress {
  currentTierName: string;
  currentDiscountPercent: number;
  nextTierTarget: number | null;
  nextDiscountPercent: number | null;
  unitsRemaining: number;
  progressPercent: number;
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  specNote?: string;
  customizable?: boolean;
  material: string;
  finishOptions: string[];
  leadTimeDays: string;
  description: string;
  featured?: boolean;
}

export interface QuoteItem {
  key: string;
  productId: number;
  sku: string;
  name: string;
  category: ProductCategory;
  unitPrice: number;
  image: string;
  finish: string;
  customText: string;
  quantity: number;
}

export interface QuoteTotals {
  totalUnits: number;
  subtotal: number;
  discountRate: number;
  discountLabel: string | null;
  discountAmount: number;
  total: number;
  nextTierUnitsNeeded: number | null;
  nextTierDiscountRate: number | null;
}

export interface OrderCustomerDetails {
  fullName: string;
  cityState: string;
  companyName: string;
  orderType: 'Varejo' | 'Corporativo';
}

export interface OrderProtocol {
  protocol: string;
  createdAt: string;
  customer: OrderCustomerDetails;
  items: QuoteItem[];
  totals: QuoteTotals;
  whatsappUrl: string;
  summaryText: string;
}

export interface CorporateInquiryInput {
  contactName: string;
  companyName: string;
  email: string;
  phone: string;
  estimatedQuantity: string;
  projectType: string;
  notes: string;
}

export interface CorporateInquiryRecord extends CorporateInquiryInput {
  protocol: string;
  submittedAt: string;
  whatsappUrl: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}
