import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Minus, Plus, X } from 'lucide-react';
import type { Product } from '../types/catalog';
import { buildSingleProductWhatsAppUrl, formatBRL } from '../utils/catalogLogic';
import { ProductImage } from './ProductImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToQuote: (product: Product, finish: string, customText: string, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToQuote,
}: ProductDetailModalProps) {
  const [finish, setFinish] = useState('');
  const [customText, setCustomText] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    setFinish(product.finishOptions[0] ?? 'Padrão de Catálogo');
    setCustomText('');
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const directWhatsAppUrl = buildSingleProductWhatsAppUrl(product, finish, customText, quantity);
  const lineTotal = formatBRL(product.price * quantity);

  function handleAdd() {
    if (!product) return;
    onAddToQuote(product, finish, customText, quantity);
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6 bg-[#111315]/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        data-testid="pdp-sheet"
        className="w-full max-w-4xl h-[92dvh] md:h-auto md:max-h-[90vh] flex flex-col bg-white border-t md:border border-[#D8D8D2] rounded-t-2xl md:rounded-sm shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="md:hidden pt-2.5 pb-1 bg-white flex justify-center shrink-0">
          <span aria-hidden="true" className="w-10 h-1 bg-[#D2D2CA] rounded-full" />
        </div>

        {/* Sticky top bar */}
        <div className="shrink-0 flex items-center justify-between px-4 sm:px-6 py-3 md:py-4 bg-white border-b border-[#EAEAE4]">
          <div className="flex items-center gap-2 text-xs text-[#5E656C] min-w-0">
            <span className="truncate">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-[#111315] shrink-0">{product.sku}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar ficha técnica"
            className="p-2 min-w-[44px] min-h-[44px] md:min-w-[40px] md:min-h-[40px] inline-flex items-center justify-center text-[#454B52] hover:text-[#111315] active:bg-[#F3F3EE] border border-[#E2E2DC] rounded-sm cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body: Two-column contiguous PDP on desktop, stacked sheet on mobile */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 relative aspect-[4/3] md:aspect-auto md:min-h-[460px] bg-[#F2F2ED] border-b md:border-b-0 md:border-r border-[#EAEAE4] overflow-hidden">
              <ProductImage
                src={product.image}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-6 p-5 sm:p-8 flex flex-col justify-between gap-6 bg-white">
              <div className="space-y-5">
                <div>
                  <h2
                    id="pdp-modal-title"
                    className="font-display text-xl sm:text-2xl font-semibold text-[#111315] leading-tight"
                  >
                    {product.name}
                  </h2>
                  <div className="mt-2 flex items-baseline gap-3">
                    <span className="font-mono text-2xl font-medium text-[#111315] tabular-nums">
                      {formatBRL(product.price)}
                    </span>
                    <span className="text-xs text-[#5E656C]">valor unitário de catálogo</span>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#454B52]">{product.description}</p>

                {/* Spec summary */}
                <dl className="py-4 border-y border-[#ECECE6] space-y-2.5 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#646B72] shrink-0">Material</dt>
                    <dd className="text-[#111315] font-medium text-right">{product.material}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#646B72] shrink-0">Prazo de produção</dt>
                    <dd className="text-[#111315] font-medium text-right">{product.leadTimeDays}</dd>
                  </div>
                  {product.specNote && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#646B72] shrink-0">Diferencial</dt>
                      <dd className="text-[#1B3B36] font-medium text-right">{product.specNote}</dd>
                    </div>
                  )}
                </dl>

                {/* Finish selector */}
                <div>
                  <label
                    htmlFor="pdp-finish"
                    className="block text-xs font-medium text-[#30363C] mb-1.5"
                  >
                    Acabamento / Paleta
                  </label>
                  <div className="relative">
                    <select
                      id="pdp-finish"
                      value={finish}
                      onChange={(e) => setFinish(e.target.value)}
                      className="w-full appearance-none pl-3.5 pr-9 py-2.5 min-h-[44px] sm:min-h-[42px] bg-white border border-[#D4D4CD] focus:border-[#1B3B36] rounded-sm text-[16px] sm:text-sm text-[#111315] cursor-pointer"
                    >
                      {product.finishOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-[#5E656C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Optional customization input */}
                {product.customizable && (
                  <div>
                    <label
                      htmlFor="pdp-custom-text"
                      className="block text-xs font-medium text-[#30363C] mb-1.5"
                    >
                      Texto ou nomes para gravação (opcional)
                    </label>
                    <input
                      id="pdp-custom-text"
                      type="text"
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      placeholder="Ex.: Ana, Pedro, Sofia ou Nome da Empresa"
                      className="w-full px-3.5 py-2.5 min-h-[44px] sm:min-h-[42px] bg-white border border-[#D4D4CD] focus:border-[#1B3B36] rounded-sm text-[16px] sm:text-sm text-[#111315] placeholder:text-[#7A8189]"
                    />
                  </div>
                )}

                {/* Quantity stepper */}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#30363C]">Quantidade</span>
                  <div className="inline-flex items-center border border-[#D4D4CD] rounded-sm">
                    <button
                      type="button"
                      aria-label="Diminuir quantidade"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="p-2.5 min-w-[44px] min-h-[44px] md:min-w-[40px] md:min-h-[40px] inline-flex items-center justify-center text-[#30363C] hover:bg-[#F3F3EE] active:bg-[#EAEAE4] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span
                      data-testid="pdp-quantity"
                      className="w-12 text-center font-mono text-sm font-medium text-[#111315] tabular-nums"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Aumentar quantidade"
                      onClick={() => setQuantity((q) => Math.min(500, q + 1))}
                      className="p-2.5 min-w-[44px] min-h-[44px] md:min-w-[40px] md:min-h-[40px] inline-flex items-center justify-center text-[#30363C] hover:bg-[#F3F3EE] active:bg-[#EAEAE4] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Desktop contiguous purchase CTAs */}
              <div className="hidden md:block pt-4 border-t border-[#ECECE6] space-y-2.5">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="w-full px-5 py-3 min-h-[44px] bg-[#1B3B36] hover:bg-[#142D29] text-white text-sm font-medium rounded-sm transition-colors duration-150 cursor-pointer tabular-nums"
                >
                  Adicionar ao Orçamento · {lineTotal}
                </button>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] border border-[#D4D4CD] hover:border-[#111315] text-[#111315] text-sm font-medium rounded-sm transition-colors duration-150"
                >
                  <span>Consultar item via WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile pinned thumb-zone purchase bar (always visible without scrolling) */}
        <div
          data-testid="pdp-mobile-sticky-cta"
          className="md:hidden shrink-0 border-t border-[#E2E2DC] bg-white px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] shadow-[0_-4px_16px_rgba(17,19,21,0.06)] flex items-center gap-2.5"
        >
          <button
            type="button"
            onClick={handleAdd}
            className="flex-1 px-4 py-3 min-h-[48px] bg-[#1B3B36] active:bg-[#142D29] active:scale-[0.99] text-white text-sm font-medium rounded-sm transition-all duration-150 cursor-pointer tabular-nums whitespace-nowrap"
          >
            Adicionar ao Orçamento · {lineTotal}
          </button>

          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Consultar item via WhatsApp"
            className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center border border-[#D4D4CD] active:bg-[#F3F3EE] text-[#111315] rounded-sm transition-colors shrink-0"
          >
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
