import { ArrowRight } from 'lucide-react';
import { EDITORIAL_MEDIA } from '../data/catalog';
import type { CategoryFilter } from '../types/catalog';
import { ProductImage } from './ProductImage';

interface EditorialShowcaseProps {
  onSelectCollection: (category: CategoryFilter) => void;
}

export function EditorialShowcase({ onSelectCollection }: EditorialShowcaseProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-white border-b border-[#E2E2DC]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] sm:aspect-auto sm:h-full sm:min-h-[360px] border border-[#E2E2DC] rounded-sm overflow-hidden bg-[#F1F1EC]">
              <ProductImage
                src={EDITORIAL_MEDIA.seasonalEditorial}
                alt="Mesa posta minimalista com árvores caneladas, casinhas iluminadas por LED e porta-guardanapos Trioforma"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between py-1 sm:py-2">
            <div>
              <p className="text-[11px] sm:text-xs font-medium tracking-[0.06em] text-[#565D63] mb-2.5 sm:mb-3">
                Curadoria Sazonal &amp; Mesa Posta · 45 Referências
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111315]">
                Coleção Natal com estética arquitetônica e iluminação suave
              </h2>
              <p className="mt-3.5 sm:mt-4 text-sm sm:text-base leading-[1.65] text-[#4A5056]">
                Da linha Amigurumi de textura tátil às vilas iluminadas com vela de LED e árvores
                personalizadas com nomes, cada peça é fabricada em pequenos lotes para garantir
                fidelidade geométrica e acabamento uniforme.
              </p>

              <dl className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-[#E6E6E0] grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-xs text-[#646B72]">Faixa de investimento</dt>
                  <dd className="mt-1 font-mono text-sm font-medium text-[#111315] tabular-nums">
                    R$ 12,00 – R$ 119,00
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#646B72]">Personalização</dt>
                  <dd className="mt-1 text-sm font-medium text-[#111315]">
                    Gravação nominal sob pedido
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onSelectCollection('Natal')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] sm:min-h-[44px] bg-[#111315] hover:bg-[#1B3B36] active:scale-[0.99] text-white text-sm font-medium rounded-sm transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Ver Coleção Natal</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectCollection('Decoração')}
                className="inline-flex items-center justify-center px-5 py-3 min-h-[48px] sm:min-h-[44px] border border-[#D4D4CD] hover:border-[#111315] active:bg-[#F3F3EE] text-[#111315] text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Linha Japandi &amp; Decoração
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
