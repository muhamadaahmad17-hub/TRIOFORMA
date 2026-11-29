import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/catalog';
import type { CategoryFilter } from '../types/catalog';

interface FooterProps {
  onSelectCollection: (category: CategoryFilter) => void;
}

export function Footer({ onSelectCollection }: FooterProps) {
  const directWhatsApp = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    'Olá, equipe Trioforma. Gostaria de falar com o atendimento comercial.'
  )}`;

  return (
    <footer id="contato" className="scroll-mt-16 bg-[#111315] text-[#D8DCE0]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#24292E]">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-3">
            <div className="font-display text-lg font-bold tracking-[0.14em] text-white">
              {BRAND.name}
            </div>
            <p className="text-sm text-[#9CA4AC] leading-relaxed max-w-sm">
              Peças criativas para presentear e decorar. Estúdio especializado em objetos autorais,
              coleções sazonais e manufatura aditiva sob demanda para varejo e empresas.
            </p>
            <p className="text-xs text-[#7E8790]">{BRAND.region}</p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold text-white tracking-[0.04em]">Institucional</h3>
            <ul className="space-y-2 text-sm text-[#9CA4AC]">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-white transition-colors">
                  Catálogo Completo
                </a>
              </li>
              <li>
                <a href="#corporativo" className="hover:text-white transition-colors">
                  Projetos Corporativos
                </a>
              </li>
              <li>
                <a href="#atelie" className="hover:text-white transition-colors">
                  Ateliê &amp; Processo
                </a>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-white tracking-[0.04em]">Coleções</h3>
            <ul className="space-y-2 text-sm text-[#9CA4AC]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection('Decoração')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Decoração &amp; Linha Japandi (11)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection('Acessórios')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Acessórios &amp; Personalizados (3)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection('Natal')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Coleção Natal &amp; Mesa Posta (45)
                </button>
              </li>
            </ul>
          </div>

          {/* Commercial Channels */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-white tracking-[0.04em]">
              Atendimento Comercial
            </h3>
            <div className="space-y-2 text-sm text-[#9CA4AC]">
              <div>
                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#9AC0B8] transition-colors font-mono text-xs sm:text-sm"
                >
                  <span>WhatsApp {BRAND.whatsappDisplay}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <div>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Instagram {BRAND.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <p className="text-xs text-[#7E8790] pt-1">{BRAND.hours}</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#7E8790]">
          <span>© 2026 {BRAND.legalName} Todos os direitos reservados.</span>
          <span>Valores sujeitos à confirmação de lote e disponibilidade de acabamento.</span>
        </div>
      </div>
    </footer>
  );
}
