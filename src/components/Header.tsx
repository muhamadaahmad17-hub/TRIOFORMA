import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronRight, Menu, X } from 'lucide-react';
import { BRAND, CATEGORY_SUMMARIES } from '../data/catalog';
import type { CategoryFilter } from '../types/catalog';

interface HeaderProps {
  quoteUnitCount: number;
  onOpenQuote: () => void;
  onSelectCollection: (category: CategoryFilter) => void;
}

const NAV_LINKS = [
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#corporativo', label: 'Corporativo' },
  { href: '#atelie', label: 'Ateliê' },
  { href: '#contato', label: 'Contato' },
];

export function Header({ quoteUnitCount, onOpenQuote, onSelectCollection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const directWhatsApp = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    'Olá, equipe Trioforma. Gostaria de falar com o atendimento comercial.'
  )}`;

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  function handleCollectionJump(category: CategoryFilter) {
    setMobileMenuOpen(false);
    onSelectCollection(category);
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F8F8F6]/95 backdrop-blur-md border-b border-[#E2E2DC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single clean wordmark */}
          <a
            href="#inicio"
            className="font-display text-base sm:text-lg font-bold tracking-[0.14em] text-[#111315] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {BRAND.name}
          </a>

          {/* Zone 2: Concise single-line navigation */}
          <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#4A5056] hover:text-[#111315] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#111315]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (+ mobile menu trigger) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenQuote}
              className="px-3.5 sm:px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium text-white bg-[#1B3B36] hover:bg-[#142D29] active:scale-[0.98] transition-all duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              {quoteUnitCount > 0 ? `Orçamento (${quoteUnitCount})` : 'Orçamento'}
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#111315] border border-[#D8D8D2] bg-white active:bg-[#ECECE7] rounded-sm transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Enterprise Mobile Slide-Over Navigation Sheet */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação Trioforma"
          className="md:hidden fixed inset-0 z-50 flex justify-end bg-[#111315]/55 backdrop-blur-[2px]"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-[86vw] max-w-sm h-[100dvh] bg-[#F8F8F6] border-l border-[#D8D8D2] shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="px-5 h-14 border-b border-[#E2E2DC] flex items-center justify-between bg-white">
              <span className="font-display text-sm font-bold tracking-[0.14em] text-[#111315]">
                {BRAND.name}
              </span>
              <button
                type="button"
                aria-label="Fechar menu de navegação"
                onClick={() => setMobileMenuOpen(false)}
                className="min-w-[44px] min-h-[44px] -mr-2 inline-flex items-center justify-center text-[#30363C] active:bg-[#ECECE7] rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Navigation Content */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 space-y-8">
              <div>
                <p className="text-[11px] font-medium tracking-[0.06em] text-[#646B72] mb-2">
                  Navegação
                </p>
                <nav aria-label="Navegação mobile" className="divide-y divide-[#E4E4DE] border-y border-[#E4E4DE]">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[52px] flex items-center justify-between text-[15px] font-medium text-[#111315] active:bg-[#ECECE7] px-1 transition-colors"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-[#70777F]" aria-hidden="true" />
                    </a>
                  ))}
                </nav>
              </div>

              <div>
                <p className="text-[11px] font-medium tracking-[0.06em] text-[#646B72] mb-2">
                  Coleções do Catálogo
                </p>
                <div className="divide-y divide-[#E4E4DE] border-y border-[#E4E4DE]">
                  {CATEGORY_SUMMARIES.filter((item) => item.category !== 'Todas').map((item) => (
                    <button
                      key={item.category}
                      type="button"
                      onClick={() => handleCollectionJump(item.category)}
                      className="w-full min-h-[48px] flex items-center justify-between text-left text-sm text-[#262B30] active:bg-[#ECECE7] px-1 transition-colors cursor-pointer"
                    >
                      <span className="font-medium">{item.label}</span>
                      <span className="font-mono text-xs text-[#5E656C] tabular-nums">
                        {item.count} peças
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Anchored Commercial Desk Footer */}
            <div className="p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] border-t border-[#E2E2DC] bg-white space-y-3">
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] px-4 inline-flex items-center justify-between bg-[#1B3B36] active:bg-[#142D29] text-white text-sm font-medium rounded-sm transition-colors"
              >
                <span>Atendimento WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <p className="text-[11px] text-[#5E656C] leading-relaxed">
                {BRAND.region} · {BRAND.hours}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
