import { ChevronDown, Plus, Search, X } from 'lucide-react';
import { CATEGORY_SUMMARIES } from '../data/catalog';
import type { CategoryFilter, Product, SortOption } from '../types/catalog';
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
  const isFiltered = selectedCategory !== 'Todas' || searchQuery.trim().length > 0;
  const visibleProducts =
    showAll || isFiltered ? products : products.slice(0, INITIAL_VISIBLE_COUNT);
  const hiddenCount = Math.max(0, products.length - visibleProducts.length);

  return (
    <section
      id="catalogo"
      className="scroll-mt-16 py-16 lg:py-24 bg-[#F8F8F6] border-b border-[#E2E2DC]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E2DC]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] text-[#565D63] mb-2">
              Catálogo Comercial · Edição Atual
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111315]">
              Linha completa de produtos
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A5056] leading-relaxed">
              Consulte valores unitários, fichas técnicas e disponibilidade. Selecione múltiplas
              peças para montar um orçamento consolidado com condição progressiva por volume.
            </p>
          </div>

          <div className="text-sm text-[#565D63] font-mono tabular-nums whitespace-nowrap shrink-0">
            Exibindo {visibleProducts.length} de {products.length}
            {products.length !== totalCatalogCount ? ` (total ${totalCatalogCount})` : ' peças'}
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Segmented category buttons */}
          <div
            role="tablist"
            aria-label="Filtrar por coleção"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECECE7] rounded-sm border border-[#E0E0D9]"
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
                  className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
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

          {/* Search + Sort controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative min-w-[240px] sm:w-[280px]">
              <label htmlFor="catalog-search" className="sr-only">
                Buscar peça por nome, SKU ou especificação
              </label>
              <Search
                className="w-4 h-4 text-[#6B727A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar peça, SKU ou LED..."
                className="w-full pl-9 pr-9 py-2 min-h-[42px] bg-white border border-[#D8D8D2] focus:border-[#1B3B36] rounded-sm text-sm text-[#111315] placeholder:text-[#7A8189]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Limpar busca"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#5E656C] hover:text-[#111315] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="relative flex items-center">
              <label htmlFor="catalog-sort" className="sr-only">
                Ordenar catálogo
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="w-full sm:w-auto appearance-none pl-3.5 pr-9 py-2 min-h-[42px] bg-white border border-[#D8D8D2] focus:border-[#1B3B36] rounded-sm text-sm text-[#111315] cursor-pointer"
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
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {visibleProducts.length === 0 ? (
          <div className="my-8 p-12 bg-white border border-[#E2E2DC] rounded-sm text-center">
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
              className="mt-5 px-5 py-2.5 min-h-[42px] bg-[#1B3B36] hover:bg-[#142D29] text-white text-sm font-medium rounded-sm transition-colors duration-150 cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <>
            <div
              data-testid="catalog-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleProducts.map((product) => {
                const isJustAdded = justAddedId === product.id;
                return (
                  <article
                    key={product.id}
                    className="group bg-white border border-[#E2E2DC] hover:border-[#BFBFB6] rounded-sm flex flex-col transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`Ver ficha técnica de ${product.name}`}
                      className="block w-full aspect-[4/3] bg-[#F1F1EC] overflow-hidden border-b border-[#ECECE6] text-left cursor-pointer"
                    >
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        {/* Quiet unboxed metadata line */}
                        <div className="flex items-center gap-2 text-xs text-[#646B72]">
                          <span>{product.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{product.sku}</span>
                          {product.customizable && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#1B3B36] font-medium">Personalizável</span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-2 font-display text-base font-semibold text-[#111315] leading-snug">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="text-left hover:text-[#1B3B36] transition-colors cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h3>

                        <p className="mt-1 text-xs text-[#5E656C] line-clamp-1">
                          {product.specNote ?? product.material}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#F0F0EA] flex items-center justify-between gap-3">
                        <div className="font-mono text-base font-medium text-[#111315] tabular-nums whitespace-nowrap">
                          {formatBRL(product.price)}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            aria-label={`Detalhes de ${product.name}`}
                            className="px-3 py-2 min-h-[38px] text-xs font-medium text-[#30363C] border border-[#D8D8D2] hover:border-[#111315] hover:text-[#111315] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Detalhes
                          </button>
                          <button
                            type="button"
                            onClick={() => onQuickAdd(product)}
                            aria-label={`Adicionar ${product.name} ao orçamento`}
                            className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                              isJustAdded
                                ? 'bg-[#142D29] text-white'
                                : 'bg-[#1B3B36] hover:bg-[#142D29] text-white'
                            }`}
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{isJustAdded ? 'Adicionado' : 'Orçar'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {!isFiltered && hiddenCount > 0 && (
              <div className="mt-10 pt-8 border-t border-[#E2E2DC] flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-[#565D63]">
                  Exibindo os destaques iniciais. Há mais{' '}
                  <span className="font-mono tabular-nums text-[#111315]">{hiddenCount}</span>{' '}
                  referências disponíveis no catálogo completo.
                </p>
                <button
                  type="button"
                  onClick={onToggleShowAll}
                  className="px-6 py-3 min-h-[44px] bg-white hover:bg-[#111315] text-[#111315] hover:text-white border border-[#111315] text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Exibir todas as {products.length} peças
                </button>
              </div>
            )}

            {!isFiltered && showAll && products.length > INITIAL_VISIBLE_COUNT && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={onToggleShowAll}
                  className="px-5 py-2.5 min-h-[42px] text-sm font-medium text-[#454B52] hover:text-[#111315] border border-[#D8D8D2] hover:border-[#111315] rounded-sm transition-colors duration-150 cursor-pointer"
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
