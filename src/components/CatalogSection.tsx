import { useState } from 'react';
import { Check, ChevronDown, LayoutGrid, Plus, Rows3, Search, X } from 'lucide-react';
import { CATEGORY_SUMMARIES } from '../data/catalog';
import type { CatalogViewMode, CategoryFilter, Product, SortOption } from '../types/catalog';
import { formatBRL } from '../utils/catalogLogic';
import { ProductImage } from './ProductImage';

interface CatalogSectionProps {
  products: Product[];
  totalCatalogCount: number;
  selectedCategory: CategoryFilter;
  searchQuery: string;
  sortBy: SortOption;
  showAll: boolean;
  onSelectCategory: (category: CategoryFilter) => void;
  onSearchChange: (query: string) => void;
  onSortChange: (sort: SortOption) => void;
  onToggleShowAll: () => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  justAddedId: number | null;
}

const INITIAL_VISIBLE_COUNT = 12;

export function CatalogSection({
  products,
  totalCatalogCount,
  selectedCategory,
  searchQuery,
  sortBy,
  showAll,
  onSelectCategory,
  onSearchChange,
  onSortChange,
  onToggleShowAll,
  onResetFilters,
  onSelectProduct,
  onQuickAdd,
  justAddedId,
}: CatalogSectionProps) {
  const [mobileViewMode, setMobileViewMode] = useState<CatalogViewMode>('grid');

  const isFiltered = selectedCategory !== 'Todas' || searchQuery.trim().length > 0;
  const visibleProducts =
    showAll || isFiltered ? products : products.slice(0, INITIAL_VISIBLE_COUNT);
  const hiddenCount = Math.max(0, products.length - visibleProducts.length);

  return (
    <section
      id="catalogo"
      className="scroll-mt-14 md:scroll-mt-16 py-12 sm:py-16 lg:py-24 bg-[#F8F8F6] border-b border-[#E2E2DC]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-8 border-b border-[#E2E2DC]">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.06em] text-[#565D63] mb-2">
              Catálogo Comercial · Edição Atual
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#111315]">
              Linha completa de produtos
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#4A5056] leading-relaxed">
              Consulte valores unitários, fichas técnicas e disponibilidade. Selecione múltiplas
              peças para montar um orçamento consolidado com condição progressiva por volume.
            </p>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-3 text-xs sm:text-sm text-[#565D63] font-mono tabular-nums whitespace-nowrap shrink-0">
            <span>
              Exibindo {visibleProducts.length} de {products.length}
              {products.length !== totalCatalogCount ? ` (total ${totalCatalogCount})` : ' peças'}
            </span>
            {isFiltered && (
              <button
                type="button"
                onClick={onResetFilters}
                className="sm:hidden font-sans text-xs font-medium text-[#1B3B36] underline underline-offset-4 py-1 cursor-pointer"
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="py-4 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
          {/* Horizontal snap category rail on mobile, inline segmented bar on desktop */}
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
            <div
              role="tablist"
              aria-label="Filtrar por coleção"
              className="inline-flex items-center gap-1 p-1 bg-[#ECECE7] rounded-sm border border-[#E0E0D9] min-w-max"
            >
              {CATEGORY_SUMMARIES.map((item) => {
                const active = selectedCategory === item.category;
                return (
                  <button
                    key={item.category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectCategory(item.category)}
                    className={`px-3.5 py-2 min-h-[40px] sm:min-h-[38px] text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                      active
                        ? 'bg-white text-[#111315] shadow-xs'
                        : 'text-[#4F565D] hover:text-[#111315]'
                    }`}
                  >
                    {item.label} ({item.count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search + Sort + Mobile View Switcher */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
            <div className="relative min-w-0 sm:min-w-[240px] sm:w-[280px]">
              <label htmlFor="catalog-search" className="sr-only">
                Buscar peça por nome, SKU ou especificação
              </label>
              <Search
                className="w-4 h-4 text-[#6B727A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar peça, SKU ou LED..."
                className="w-full pl-10 pr-10 py-2 min-h-[44px] sm:min-h-[42px] bg-white border border-[#D8D8D2] focus:border-[#1B3B36] rounded-sm text-[16px] sm:text-sm text-[#111315] placeholder:text-[#7A8189]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Limpar busca"
                  onClick={() => onSearchChange('')}
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[38px] min-h-[38px] inline-flex items-center justify-center text-[#5E656C] hover:text-[#111315] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:flex-initial flex items-center">
                <label htmlFor="catalog-sort" className="sr-only">
                  Ordenar catálogo
                </label>
                <select
                  id="catalog-sort"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as SortOption)}
                  className="w-full sm:w-auto appearance-none pl-3.5 pr-9 py-2 min-h-[44px] sm:min-h-[42px] bg-white border border-[#D8D8D2] focus:border-[#1B3B36] rounded-sm text-[16px] sm:text-sm text-[#111315] cursor-pointer"
                >
                  <option value="default">Curadoria Trioforma</option>
                  <option value="price-asc">Menor valor</option>
                  <option value="price-desc">Maior valor</option>
                  <option value="name-asc">Ordem alfabética (A–Z)</option>
                </select>
                <ChevronDown
                  className="w-4 h-4 text-[#5E656C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Mobile-only density switcher: 2-col editorial grid vs compact detail list */}
              <div
                role="group"
                aria-label="Modo de exibição mobile"
                className="sm:hidden inline-flex items-center p-0.5 bg-[#ECECE7] border border-[#DFDFD8] rounded-sm shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setMobileViewMode('grid')}
                  aria-label="Visualização em grade de 2 colunas"
                  aria-pressed={mobileViewMode === 'grid'}
                  className={`min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-sm transition-colors cursor-pointer ${
                    mobileViewMode === 'grid'
                      ? 'bg-white text-[#111315] shadow-xs'
                      : 'text-[#5E656C]'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setMobileViewMode('list')}
                  aria-label="Visualização em lista detalhada"
                  aria-pressed={mobileViewMode === 'list'}
                  className={`min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-sm transition-colors cursor-pointer ${
                    mobileViewMode === 'list'
                      ? 'bg-white text-[#111315] shadow-xs'
                      : 'text-[#5E656C]'
                  }`}
                >
                  <Rows3 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {visibleProducts.length === 0 ? (
          <div className="my-6 sm:my-8 p-8 sm:p-12 bg-white border border-[#E2E2DC] rounded-sm text-center">
            <h3 className="font-display text-lg font-semibold text-[#111315]">
              Nenhuma peça encontrada para esta seleção
            </h3>
            <p className="mt-2 text-sm text-[#565D63] max-w-md mx-auto">
              Ajuste o termo de busca ou retorne à visão completa para explorar todas as{' '}
              {totalCatalogCount} referências disponíveis.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 px-5 py-2.5 min-h-[44px] bg-[#1B3B36] hover:bg-[#142D29] text-white text-sm font-medium rounded-sm transition-colors duration-150 cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <>
            <div
              data-testid="catalog-grid"
              data-mobile-view={mobileViewMode}
              className={
                mobileViewMode === 'grid'
                  ? 'grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6'
                  : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6'
              }
            >
              {visibleProducts.map((product) => {
                const isJustAdded = justAddedId === product.id;
                const isMobileList = mobileViewMode === 'list';

                return (
                  <article
                    key={product.id}
                    className={`group bg-white border border-[#E2E2DC] hover:border-[#BFBFB6] rounded-sm transition-all duration-150 sm:hover:-translate-y-0.5 sm:hover:shadow-sm ${
                      isMobileList ? 'flex flex-row sm:flex-col' : 'flex flex-col'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`Ver ficha técnica de ${product.name}`}
                      className={`block bg-[#F1F1EC] overflow-hidden text-left cursor-pointer shrink-0 ${
                        isMobileList
                          ? 'w-[116px] sm:w-full aspect-square sm:aspect-[4/3] border-r sm:border-r-0 sm:border-b border-[#ECECE6]'
                          : 'w-full aspect-square sm:aspect-[4/3] border-b border-[#ECECE6]'
                      }`}
                    >
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div
                      className={`flex-1 min-w-0 flex flex-col justify-between ${
                        isMobileList ? 'p-3.5 sm:p-5 gap-3 sm:gap-4' : 'p-3 sm:p-5 gap-3 sm:gap-4'
                      }`}
                    >
                      <div>
                        {/* Quiet unboxed metadata line */}
                        <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#646B72] truncate">
                          <span className="truncate">{product.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums shrink-0">{product.sku}</span>
                          {product.customizable && (
                            <span className="hidden sm:inline-flex items-center gap-2 shrink-0">
                              <span aria-hidden="true">·</span>
                              <span className="text-[#1B3B36] font-medium">Personalizável</span>
                            </span>
                          )}
                        </div>

                        <h3
                          className={`mt-1.5 sm:mt-2 font-display font-semibold text-[#111315] leading-snug ${
                            isMobileList
                              ? 'text-sm sm:text-base line-clamp-2'
                              : 'text-[13px] sm:text-base line-clamp-2 min-h-[2.6em] sm:min-h-0'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="text-left hover:text-[#1B3B36] transition-colors cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h3>

                        <p
                          className={`mt-1 text-xs text-[#5E656C] line-clamp-1 ${
                            isMobileList ? 'block' : 'hidden sm:block'
                          }`}
                        >
                          {product.specNote ?? product.material}
                        </p>
                      </div>

                      <div className="pt-2.5 sm:pt-4 border-t border-[#F0F0EA] flex items-center justify-between gap-2 sm:gap-3">
                        <div className="font-mono text-sm sm:text-base font-medium text-[#111315] tabular-nums whitespace-nowrap">
                          {formatBRL(product.price)}
                        </div>

                        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            aria-label={`Detalhes de ${product.name}`}
                            className={`${
                              isMobileList ? 'inline-flex' : 'hidden sm:inline-flex'
                            } items-center justify-center px-2.5 sm:px-3 py-2 min-h-[38px] text-xs font-medium text-[#30363C] border border-[#D8D8D2] hover:border-[#111315] hover:text-[#111315] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer`}
                          >
                            Detalhes
                          </button>
                          <button
                            type="button"
                            onClick={() => onQuickAdd(product)}
                            aria-label={`Adicionar ${product.name} ao orçamento`}
                            className={`inline-flex items-center justify-center gap-1.5 rounded-sm transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.96] ${
                              isMobileList
                                ? 'px-2.5 sm:px-3 py-2 min-h-[38px] text-xs font-medium'
                                : 'min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-[38px] sm:px-3 sm:py-2 text-xs font-medium'
                            } ${
                              isJustAdded
                                ? 'bg-[#142D29] text-white'
                                : 'bg-[#1B3B36] hover:bg-[#142D29] text-white'
                            }`}
                          >
                            {isJustAdded ? (
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            <span className={isMobileList ? 'inline' : 'hidden sm:inline'}>
                              {isJustAdded ? 'Adicionado' : 'Orçar'}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {!isFiltered && hiddenCount > 0 && (
              <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#E2E2DC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#565D63]">
                  Exibindo os destaques iniciais. Há mais{' '}
                  <span className="font-mono tabular-nums text-[#111315]">{hiddenCount}</span>{' '}
                  referências disponíveis no catálogo completo.
                </p>
                <button
                  type="button"
                  onClick={onToggleShowAll}
                  className="px-6 py-3 min-h-[48px] sm:min-h-[44px] bg-white hover:bg-[#111315] text-[#111315] hover:text-white border border-[#111315] text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Exibir todas as {products.length} peças
                </button>
              </div>
            )}

            {!isFiltered && showAll && products.length > INITIAL_VISIBLE_COUNT && (
              <div className="mt-8 sm:mt-10 text-center">
                <button
                  type="button"
                  onClick={onToggleShowAll}
                  className="w-full sm:w-auto px-5 py-2.5 min-h-[44px] text-sm font-medium text-[#454B52] hover:text-[#111315] border border-[#D8D8D2] hover:border-[#111315] rounded-sm transition-colors duration-150 cursor-pointer"
                >
                  Recolher para visão resumida
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
