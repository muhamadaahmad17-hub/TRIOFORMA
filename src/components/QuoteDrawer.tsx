import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Minus, Plus, Trash2, X } from 'lucide-react';
import type { OrderCustomerDetails, OrderProtocol, QuoteItem } from '../types/catalog';
import {
  buildQuoteSummaryText,
  buildQuoteWhatsAppUrl,
  calculateQuoteTotals,
  calculateVolumeProgress,
  formatBRL,
  generateProtocolNumber,
  validateOrderCustomer,
} from '../utils/catalogLogic';
import { ProductImage } from './ProductImage';

interface QuoteDrawerProps {
  open: boolean;
  items: QuoteItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearItems: () => void;
}

const INITIAL_CUSTOMER: OrderCustomerDetails = {
  fullName: '',
  cityState: '',
  companyName: '',
  orderType: 'Varejo',
};

export function QuoteDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearItems,
}: QuoteDrawerProps) {
  const [customer, setCustomer] = useState<OrderCustomerDetails>(INITIAL_CUSTOMER);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderProtocol | null>(null);
  const [copied, setCopied] = useState(false);

  const totals = calculateQuoteTotals(items);
  const volumeProgress = calculateVolumeProgress(totals.totalUnits);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  function handleCustomerChange<K extends keyof OrderCustomerDetails>(
    field: K,
    value: OrderCustomerDetails[K]
  ) {
    setCustomer((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleConfirmOrder(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;

    const validation = validateOrderCustomer(customer);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const protocol = generateProtocolNumber('TF');
    const summaryText = buildQuoteSummaryText(protocol, customer, items, totals);
    const whatsappUrl = buildQuoteWhatsAppUrl(summaryText);

    setConfirmedOrder({
      protocol,
      createdAt: new Date().toLocaleString('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short',
      }),
      customer: { ...customer },
      items: [...items],
      totals,
      whatsappUrl,
      summaryText,
    });
    onClearItems();
    setErrors({});
  }

  async function handleCopySummary() {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(confirmedOrder.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#111315]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white h-[100dvh] flex flex-col border-l border-[#D8D8D2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#E6E6E0] flex items-center justify-between gap-4">
          <div>
            <h2 id="quote-drawer-title" className="font-display text-base sm:text-lg font-semibold text-[#111315]">
              Lista de Orçamento
            </h2>
            <p className="text-xs text-[#5E656C] font-mono tabular-nums">
              {totals.totalUnits === 0
                ? 'Nenhum item selecionado'
                : `${totals.totalUnits} ${totals.totalUnits === 1 ? 'unidade' : 'unidades'} · ${formatBRL(totals.total)}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar lista de orçamento"
            className="p-2 min-w-[44px] min-h-[44px] sm:min-w-[40px] sm:min-h-[40px] inline-flex items-center justify-center text-[#454B52] hover:text-[#111315] active:bg-[#F3F3EE] border border-[#E2E2DC] rounded-sm cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-5 pb-[calc(2rem+env(safe-area-inset-bottom,0px))]">
          {confirmedOrder ? (
            <div data-testid="order-confirmation" className="space-y-6">
              <div className="p-4 sm:p-5 bg-[#F3F7F6] border border-[#C6DCD7] rounded-sm">
                <p className="font-mono text-xs font-medium text-[#1B3B36] tabular-nums">
                  Protocolo {confirmedOrder.protocol} · {confirmedOrder.createdAt}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-[#111315]">
                  Resumo de pedido gerado com sucesso
                </h3>
                <p className="mt-1.5 text-sm text-[#454B52]">
                  Seu orçamento consolidado está pronto. Envie diretamente para nosso atendimento
                  comercial no WhatsApp ou copie o protocolo abaixo.
                </p>
              </div>

              <div className="border border-[#E4E4DE] rounded-sm p-4 space-y-3">
                <div className="text-xs text-[#5E656C]">
                  {confirmedOrder.customer.fullName} · {confirmedOrder.customer.cityState} ·{' '}
                  {confirmedOrder.customer.orderType}
                </div>
                <ul className="divide-y divide-[#EFEFEA] text-sm">
                  {confirmedOrder.items.map((item) => (
                    <li key={item.key} className="py-2 flex items-center justify-between gap-3">
                      <span className="text-[#111315]">
                        <span className="font-mono tabular-nums">{item.quantity}x</span> {item.name}
                      </span>
                      <span className="font-mono tabular-nums text-[#30363C] shrink-0">
                        {formatBRL(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-[#E4E4DE] flex items-center justify-between font-medium">
                  <span className="text-sm text-[#111315]">Total estimado</span>
                  <span className="font-mono text-base text-[#1B3B36] tabular-nums">
                    {formatBRL(confirmedOrder.totals.total)}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={confirmedOrder.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] sm:min-h-[44px] bg-[#1B3B36] hover:bg-[#142D29] text-white text-sm font-medium rounded-sm transition-colors"
                >
                  <span>Enviar Pedido pelo WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] sm:min-h-[44px] border border-[#D4D4CD] hover:border-[#111315] text-[#111315] text-sm font-medium rounded-sm transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#1B3B36]" aria-hidden="true" />
                      <span>Resumo copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copiar resumo do protocolo</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrder(null);
                    setCustomer(INITIAL_CUSTOMER);
                  }}
                  className="w-full py-2.5 min-h-[44px] text-xs font-medium text-[#5E656C] hover:text-[#111315] cursor-pointer"
                >
                  Iniciar nova lista de orçamento
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-base font-semibold text-[#111315]">
                Sua lista de orçamento está vazia
              </p>
              <p className="mt-2 text-sm text-[#5E656C] max-w-xs mx-auto">
                Adicione peças diretamente pelo catálogo para calcular condições de volume e gerar
                um pedido consolidado.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-3 min-h-[48px] sm:min-h-[42px] bg-[#1B3B36] hover:bg-[#142D29] text-white text-sm font-medium rounded-sm transition-colors cursor-pointer"
              >
                Voltar ao catálogo
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Volume discount progress panel */}
              <div className="p-3.5 bg-[#F6F6F2] border border-[#E4E4DE] rounded-sm text-xs text-[#3D4349] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-[#111315]">{volumeProgress.currentTierName}</span>
                  <span className="font-mono text-[#1B3B36] font-medium tabular-nums">
                    {volumeProgress.currentDiscountPercent > 0
                      ? `${volumeProgress.currentDiscountPercent}% OFF ativo`
                      : `${totals.totalUnits}/10 un.`}
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-valuenow={volumeProgress.progressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Progresso para próxima faixa de desconto por volume"
                  className="h-1.5 w-full bg-[#E2E2DC] rounded-xs overflow-hidden"
                >
                  <div
                    className="h-full bg-[#1B3B36] transition-all duration-300"
                    style={{ width: `${volumeProgress.progressPercent}%` }}
                  />
                </div>

                {volumeProgress.nextTierTarget !== null && volumeProgress.nextDiscountPercent !== null ? (
                  <p className="text-[11px] sm:text-xs text-[#565D63]">
                    Adicione mais{' '}
                    <span className="font-mono font-medium text-[#111315] tabular-nums">
                      {volumeProgress.unitsRemaining}
                    </span>{' '}
                    {volumeProgress.unitsRemaining === 1 ? 'unidade' : 'unidades'} para liberar{' '}
                    <span className="font-mono font-medium text-[#1B3B36] tabular-nums">
                      {volumeProgress.nextDiscountPercent}%
                    </span>{' '}
                    de desconto.
                  </p>
                ) : (
                  <p className="text-[11px] sm:text-xs text-[#1B3B36] font-medium">
                    Condição máxima corporativa (12%) aplicada ao pedido.
                  </p>
                )}
              </div>

              {/* Line items */}
              <ul className="divide-y divide-[#ECECE6]">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex gap-3.5 sm:gap-4">
                    <div className="w-16 h-16 bg-[#F2F2ED] border border-[#E6E6E0] rounded-sm overflow-hidden shrink-0">
                      <ProductImage src={item.image} alt={item.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#111315] leading-snug">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          aria-label={`Remover ${item.name}`}
                          onClick={() => onRemoveItem(item.key)}
                          className="-mr-2 -mt-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#70777F] hover:text-[#9E2A2B] active:bg-[#F6F6F2] rounded-sm cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-xs text-[#646B72] mt-0.5 truncate">
                        <span className="font-mono">{item.sku}</span> · {item.finish}
                      </p>
                      {item.customText && (
                        <p className="text-xs text-[#1B3B36] mt-0.5">
                          Gravação: “{item.customText}”
                        </p>
                      )}

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center border border-[#D8D8D2] rounded-sm">
                          <button
                            type="button"
                            aria-label={`Diminuir quantidade de ${item.name}`}
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            className="p-1.5 min-w-[40px] min-h-[40px] sm:min-w-[34px] sm:min-h-[34px] inline-flex items-center justify-center text-[#30363C] hover:bg-[#F3F3EE] active:bg-[#EAEAE4] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5 sm:w-3 sm:h-3" aria-hidden="true" />
                          </button>
                          <span className="w-9 text-center font-mono text-xs font-medium text-[#111315] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Aumentar quantidade de ${item.name}`}
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            className="p-1.5 min-w-[40px] min-h-[40px] sm:min-w-[34px] sm:min-h-[34px] inline-flex items-center justify-center text-[#30363C] hover:bg-[#F3F3EE] active:bg-[#EAEAE4] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5 sm:w-3 sm:h-3" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="font-mono text-sm font-medium text-[#111315] tabular-nums">
                          {formatBRL(item.unitPrice * item.quantity)}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Totals block */}
              <div className="pt-4 border-t border-[#E2E2DC] space-y-2 text-sm">
                <div className="flex justify-between text-[#565D63]">
                  <span>Subtotal ({totals.totalUnits} un.)</span>
                  <span className="font-mono tabular-nums">{formatBRL(totals.subtotal)}</span>
                </div>
                {totals.discountAmount > 0 && (
                  <div className="flex justify-between text-[#1B3B36] font-medium">
                    <span>Desconto por volume ({Math.round(totals.discountRate * 100)}%)</span>
                    <span className="font-mono tabular-nums">
                      -{formatBRL(totals.discountAmount)}
                    </span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#ECECE6] flex justify-between text-base font-semibold text-[#111315]">
                  <span>Total estimado</span>
                  <span data-testid="quote-total" className="font-mono tabular-nums">
                    {formatBRL(totals.total)}
                  </span>
                </div>
              </div>

              {/* Customer identification form */}
              <form
                onSubmit={handleConfirmOrder}
                noValidate
                className="pt-4 border-t border-[#E2E2DC] space-y-3.5"
              >
                <div className="text-xs font-medium text-[#30363C]">
                  Identificação para emissão do protocolo
                </div>

                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F0F0EB] rounded-sm">
                  {(['Varejo', 'Corporativo'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleCustomerChange('orderType', type)}
                      className={`py-2.5 sm:py-2 min-h-[40px] sm:min-h-0 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                        customer.orderType === type
                          ? 'bg-white text-[#111315] shadow-xs'
                          : 'text-[#565D63] hover:text-[#111315]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div>
                  <label htmlFor="quote-fullname" className="block text-xs text-[#4A5056] mb-1">
                    Seu nome
                  </label>
                  <input
                    id="quote-fullname"
                    type="text"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    value={customer.fullName}
                    onChange={(e) => handleCustomerChange('fullName', e.target.value)}
                    placeholder="Ex.: Rafael Oliveira"
                    className="w-full px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] bg-white border border-[#D4D4CD] focus:border-[#1B3B36] rounded-sm text-[16px] sm:text-sm text-[#111315]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.fullName}</p>
                  )}
                </div>

                {customer.orderType === 'Corporativo' && (
                  <div>
                    <label htmlFor="quote-company" className="block text-xs text-[#4A5056] mb-1">
                      Empresa ou escritório
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      autoComplete="organization"
                      aria-invalid={Boolean(errors.companyName)}
                      value={customer.companyName}
                      onChange={(e) => handleCustomerChange('companyName', e.target.value)}
                      placeholder="Ex.: Studio Sul Arquitetura"
                      className="w-full px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] bg-white border border-[#D4D4CD] focus:border-[#1B3B36] rounded-sm text-[16px] sm:text-sm text-[#111315]"
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-xs text-[#9E2A2B]">{errors.companyName}</p>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="quote-city" className="block text-xs text-[#4A5056] mb-1">
                    Cidade / UF
                  </label>
                  <input
                    id="quote-city"
                    type="text"
                    aria-invalid={Boolean(errors.cityState)}
                    value={customer.cityState}
                    onChange={(e) => handleCustomerChange('cityState', e.target.value)}
                    placeholder="Ex.: Pelotas/RS"
                    className="w-full px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] bg-white border border-[#D4D4CD] focus:border-[#1B3B36] rounded-sm text-[16px] sm:text-sm text-[#111315]"
                  />
                  {errors.cityState && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.cityState}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full px-5 py-3 min-h-[48px] sm:min-h-[44px] bg-[#1B3B36] hover:bg-[#142D29] active:scale-[0.99] text-white text-sm font-medium rounded-sm transition-all cursor-pointer"
                >
                  Gerar Protocolo de Pedido
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
