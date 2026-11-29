import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/catalog';

interface HeaderProps {
  quoteUnitCount: number;
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#corporativo', label: 'Corporativo' },
  { href: '#atelie', label: 'Ateliê' },
  { href: '#contato', label: 'Contato' },
];

export function Header({ quoteUnitCount, onOpenQuote }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F8F6]/95 backdrop-blur-sm border-b border-[#E2E2DC]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#inicio"
          className="font-display text-lg font-bold tracking-[0.14em] text-[#111315] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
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

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-[#1B3B36] hover:bg-[#142D29] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            {quoteUnitCount > 0 ? `Orçamento (${quoteUnitCount})` : 'Orçamento'}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#111315] border border-[#D8D8D2] rounded-sm cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navegação mobile"
          className="md:hidden border-t border-[#E2E2DC] bg-[#F8F8F6] px-5 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm font-medium text-[#111315] border-b border-[#EAEAE4] last:border-b-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
