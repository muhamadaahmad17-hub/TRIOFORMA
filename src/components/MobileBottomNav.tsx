import { Building2, ClipboardList, Compass, LayoutGrid } from 'lucide-react';
import type { MobileSectionId } from '../types/catalog';
import { formatBRL } from '../utils/catalogLogic';

interface MobileBottomNavProps {
  activeSection: MobileSectionId;
  quoteUnitCount: number;
  quoteTotal: number;
  onNavigateSection: (sectionId: MobileSectionId) => void;
  onOpenQuote: () => void;
}

export function MobileBottomNav({
  activeSection,
  quoteUnitCount,
  quoteTotal,
  onNavigateSection,
  onOpenQuote,
}: MobileBottomNavProps) {
  const navItems: {
    id: MobileSectionId;
    label: string;
    icon: typeof Compass;
  }[] = [
    { id: 'inicio', label: 'Início', icon: Compass },
    { id: 'catalogo', label: 'Catálogo', icon: LayoutGrid },
    { id: 'corporativo', label: 'Empresas', icon: Building2 },
  ];

  return (
    <nav
      aria-label="Navegação rápida mobile"
      data-testid="mobile-bottom-nav"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F8F8F6]/95 backdrop-blur-md border-t border-[#DCDCD5] pb-safe shadow-[0_-4px_20px_rgba(17,19,21,0.05)]"
    >
      <div className="grid grid-cols-4 h-[58px] max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateSection(item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors duration-150 cursor-pointer ${
                isActive ? 'text-[#1B3B36]' : 'text-[#5C636A] active:text-[#111315]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[#1B3B36]"
                />
              )}
              <Icon className="w-[19px] h-[19px]" strokeWidth={isActive ? 2.1 : 1.75} aria-hidden="true" />
              <span
                className={`text-[10px] leading-none tracking-[0.01em] whitespace-nowrap ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenQuote}
          aria-label={
            quoteUnitCount > 0
              ? `Abrir orçamento com ${quoteUnitCount} itens, total ${formatBRL(quoteTotal)}`
              : 'Abrir lista de orçamento'
          }
          className="relative flex flex-col items-center justify-center gap-1 min-h-[44px] text-[#111315] active:bg-[#ECECE7] transition-colors duration-150 cursor-pointer"
        >
          <span className="relative inline-flex items-center justify-center">
            <ClipboardList
              className={`w-[19px] h-[19px] ${quoteUnitCount > 0 ? 'text-[#1B3B36]' : 'text-[#5C636A]'}`}
              strokeWidth={quoteUnitCount > 0 ? 2.1 : 1.75}
              aria-hidden="true"
            />
            {quoteUnitCount > 0 && (
              <span
                data-testid="mobile-nav-quote-badge"
                className="absolute -top-1.5 -right-3 min-w-[18px] h-[16px] px-1 bg-[#1B3B36] text-white font-mono text-[10px] font-medium leading-none rounded-sm inline-flex items-center justify-center tabular-nums"
              >
                {quoteUnitCount > 99 ? '99+' : quoteUnitCount}
              </span>
            )}
          </span>
          <span
            className={`text-[10px] leading-none tracking-[0.01em] whitespace-nowrap tabular-nums ${
              quoteUnitCount > 0 ? 'font-semibold text-[#1B3B36]' : 'font-medium text-[#5C636A]'
            }`}
          >
            {quoteUnitCount > 0 ? formatBRL(quoteTotal).replace(',00', '') : 'Orçamento'}
          </span>
        </button>
      </div>
    </nav>
  );
}
