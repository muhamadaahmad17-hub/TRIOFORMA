import { ArrowRight } from 'lucide-react';
import { BRAND, EDITORIAL_MEDIA, PRODUCTS } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface HeroSectionProps {
  onJumpToCatalog: () => void;
  onJumpToCorporate: () => void;
}

const METRICS = [
  {
    value: `${PRODUCTS.length}`,
    label: 'Referências em catálogo ativo',
    detail: 'Linha contínua e coleção sazonal',
  },
  {
    value: '0,12 mm',
    label: 'Precisão de manufatura aditiva',
    detail: 'Acabamento fosco mineral em PLA vegetal',
  },
  {
    value: 'Até 12%',
    label: 'Condição escalonada para lotes',
    detail: 'Desconto progressivo a partir de 10 peças',
  },
  {
    value: 'Brasil',
    label: 'Expedição técnica sob demanda',
    detail: 'Varejo, arquitetura e projetos corporativos',
  },
];

export function HeroSection({ onJumpToCatalog, onJumpToCorporate }: HeroSectionProps) {
  return (
    <section id="inicio" className="scroll-mt-16 border-b border-[#E2E2DC] bg-[#F8F8F6]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left editorial proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#565D63] mb-5">
                Estúdio de Objetos &amp; Manufatura Aditiva · {BRAND.region}
              </p>

              <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#111315] max-w-[18ch]">
                Objetos autorais em manufatura de precisão para espaços e marcas.
              </h1>

              <p className="mt-6 text-base leading-[1.65] text-[#454B52] max-w-[54ch]">
                A Trioforma desenvolve peças decorativas, acessórios personalizáveis e coleções
                sazonais com acabamento fosco arquitetônico. Atendemos pedidos unitários,
                especificações de interiores e lotes corporativos com produção sob demanda.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2E2DC] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onJumpToCatalog}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[44px] bg-[#1B3B36] hover:bg-[#142D29] text-white text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explorar Catálogo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onJumpToCorporate}
                className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] border border-[#C9C9C1] hover:border-[#111315] text-[#111315] text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Projetos Corporativos
              </button>
            </div>
          </div>

          {/* Right showroom architectural photograph */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] border border-[#E2E2DC] bg-[#EAEAE4] rounded-sm overflow-hidden">
              <ProductImage
                src={EDITORIAL_MEDIA.heroAtelier}
                alt="Showroom Trioforma com bandejas Japandi e objetos decorativos em manufatura aditiva sobre plintos de travertino"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column institutional proof strip */}
        <div className="mt-10 lg:mt-14 pt-8 border-t border-[#E2E2DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-mono text-2xl font-medium text-[#111315] tabular-nums tracking-tight">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-[#1F2428]">{metric.label}</div>
              <div className="text-xs text-[#5E656C]">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
