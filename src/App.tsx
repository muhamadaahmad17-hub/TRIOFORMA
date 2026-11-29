import { useEffect, useMemo, useState } from 'react';
import { AtelierSection } from './components/AtelierSection';
import { CatalogSection } from './components/CatalogSection';
import { CorporateSection } from './components/CorporateSection';
import { EditorialShowcase } from './components/EditorialShowcase';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QuoteDrawer } from './components/QuoteDrawer';
import { PRODUCTS } from './data/catalog';
import type {
  CategoryFilter,
  CorporateInquiryRecord,
  Product,
  QuoteItem,
  SortOption,
} from './types/catalog';
import {
  addOrUpdateQuoteItem,
  calculateQuoteTotals,
  filterAndSortProducts,
  updateQuoteItemQuantity,
} from './utils/catalogLogic';

const QUOTE_STORAGE_KEY = 'trioforma_quote_v1';
const INQUIRIES_STORAGE_KEY = 'trioforma_b2b_inquiries_v1';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [showAllCatalog, setShowAllCatalog] = useState(false);

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<number | null>(null);

  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>(() =>
    loadStoredJson<QuoteItem[]>(QUOTE_STORAGE_KEY, [])
  );

  const [corporateInquiries, setCorporateInquiries] = useState<CorporateInquiryRecord[]>(() =>
    loadStoredJson<CorporateInquiryRecord[]>(INQUIRIES_STORAGE_KEY, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(quoteItems));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [quoteItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(corporateInquiries));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [corporateInquiries]);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, selectedCategory, searchQuery, sortBy),
    [selectedCategory, searchQuery, sortBy]
  );

  const quoteTotals = useMemo(() => calculateQuoteTotals(quoteItems), [quoteItems]);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleSelectCollectionFromPage(category: CategoryFilter) {
    setSelectedCategory(category);
    setSearchQuery('');
    scrollToSection('catalogo');
  }

  function handleQuickAdd(product: Product) {
    const defaultFinish = product.finishOptions[0] ?? 'Padrão de Catálogo';
    setQuoteItems((prev) => addOrUpdateQuoteItem(prev, product, defaultFinish, '', 1));
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((current) => (current === product.id ? null : current));
    }, 1200);
  }

  function handleAddFromModal(
    product: Product,
    finish: string,
    customText: string,
    quantity: number
  ) {
    setQuoteItems((prev) => addOrUpdateQuoteItem(prev, product, finish, customText, quantity));
  }

  function handleUpdateQuoteQuantity(key: string, delta: number) {
    setQuoteItems((prev) => updateQuoteItemQuantity(prev, key, delta, 'delta'));
  }

  function handleRemoveQuoteItem(key: string) {
    setQuoteItems((prev) => prev.filter((item) => item.key !== key));
  }

  function handleClearQuote() {
    setQuoteItems([]);
  }

  function handleResetFilters() {
    setSelectedCategory('Todas');
    setSearchQuery('');
    setSortBy('default');
  }

  function handleSubmitCorporateInquiry(record: CorporateInquiryRecord) {
    setCorporateInquiries((prev) => [record, ...prev]);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#111315]">
      <Header
        quoteUnitCount={quoteTotals.totalUnits}
        onOpenQuote={() => setQuoteDrawerOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onJumpToCatalog={() => scrollToSection('catalogo')}
          onJumpToCorporate={() => scrollToSection('corporativo')}
        />

        <CatalogSection
          products={filteredProducts}
          totalCatalogCount={PRODUCTS.length}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          showAll={showAllCatalog}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
          }}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onToggleShowAll={() => setShowAllCatalog((prev) => !prev)}
          onResetFilters={handleResetFilters}
          onSelectProduct={setActiveProduct}
          onQuickAdd={handleQuickAdd}
          justAddedId={justAddedId}
        />

        <EditorialShowcase onSelectCollection={handleSelectCollectionFromPage} />

        <CorporateSection
          recentInquiries={corporateInquiries}
          onSubmitInquiry={handleSubmitCorporateInquiry}
        />

        <AtelierSection />
      </main>

      <Footer onSelectCollection={handleSelectCollectionFromPage} />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToQuote={handleAddFromModal}
      />

      <QuoteDrawer
        open={quoteDrawerOpen}
        items={quoteItems}
        onClose={() => setQuoteDrawerOpen(false)}
        onUpdateQuantity={handleUpdateQuoteQuantity}
        onRemoveItem={handleRemoveQuoteItem}
        onClearItems={handleClearQuote}
      />
    </div>
  );
}
