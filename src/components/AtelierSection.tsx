import { CLIENT_TESTIMONIALS, EDITORIAL_MEDIA, TECHNICAL_SPECS } from '../data/catalog';
import { ProductImage } from './ProductImage';

export function AtelierSection() {
  return (
    <section
      id="atelie"
      className="scroll-mt-14 md:scroll-mt-16 py-12 sm:py-16 lg:py-24 bg-[#F8F8F6] border-b border-[#E2E2DC]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* Manufacturing process & technical table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] sm:aspect-auto sm:h-full sm:min-h-[280px] border border-[#E2E2DC] rounded-sm overflow-hidden bg-[#EAEAE4]">
              <ProductImage
                src={EDITORIAL_MEDIA.studioProcess}
                alt="Bancada técnica do ateliê Trioforma com paquímetro, amostras de cor e protótipos em manufatura aditiva"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-[11px] sm:text-xs font-medium tracking-[0.06em] text-[#565D63] mb-2">
                Ateliê &amp; Engenharia de Produto
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#111315]">
                Rigor dimensional e acabamento tátil em cada lote produzido
              </h2>
              <p className="mt-3.5 sm:mt-4 text-sm sm:text-base leading-[1.65] text-[#4A5056]">
                Combinamos manufatura aditiva calibrada com curadoria manual de acabamento.
                Trabalhamos exclusivamente com bio-polímeros de acabamento fosco mineral para criar
                objetos leves, estruturais e duráveis.
              </p>
            </div>

            <div className="mt-6 sm:mt-8 border-t border-[#DCDCD5]">
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">Especificações técnicas de fabricação Trioforma</caption>
                <tbody className="block sm:table-row-group">
                  {TECHNICAL_SPECS.map((spec) => (
                    <tr
                      key={spec.parameter}
                      className="py-3.5 sm:py-0 border-b border-[#E4E4DE] flex flex-col gap-1 sm:table-row"
                    >
                      <th
                        scope="row"
                        className="sm:py-3.5 sm:pr-4 text-[11px] sm:text-sm font-medium text-[#565D63] align-top sm:w-1/3"
                      >
                        {spec.parameter}
                      </th>
                      <td className="sm:py-3.5 text-sm text-[#111315] align-top">
                        <div className="font-mono text-xs sm:text-sm font-medium text-[#111315] tabular-nums">
                          {spec.value}
                        </div>
                        <div className="mt-0.5 text-xs text-[#5E656C] leading-relaxed">
                          {spec.note}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Attributable client proof adjacent to craftsmanship claim */}
        <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-[#E2E2DC]">
          <p className="text-[11px] sm:text-xs font-medium tracking-[0.06em] text-[#565D63] mb-5 sm:mb-6">
            Avaliações de Parceiros e Clientes Comerciais
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
            {CLIENT_TESTIMONIALS.map((item) => (
              <figure
                key={item.author}
                className="p-5 sm:p-8 bg-white border border-[#E2E2DC] rounded-sm flex flex-col justify-between gap-5 sm:gap-6"
              >
                <blockquote className="text-sm sm:text-base leading-[1.7] text-[#262B30]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="pt-4 border-t border-[#EFEFEA]">
                  <div className="font-display text-sm font-semibold text-[#111315]">
                    {item.author}
                  </div>
                  <div className="text-xs text-[#5E656C] mt-0.5">
                    {item.role} · {item.company}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
