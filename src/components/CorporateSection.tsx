import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CORPORATE_SERVICES, EDITORIAL_MEDIA } from '../data/catalog';
import type { CorporateInquiryInput, CorporateInquiryRecord } from '../types/catalog';
import {
  buildCorporateWhatsAppUrl,
  generateProtocolNumber,
  validateCorporateInquiry,
} from '../utils/catalogLogic';
import { ProductImage } from './ProductImage';

interface CorporateSectionProps {
  recentInquiries: CorporateInquiryRecord[];
  onSubmitInquiry: (record: CorporateInquiryRecord) => void;
}

const INITIAL_FORM: CorporateInquiryInput = {
  contactName: '',
  companyName: '',
  email: '',
  phone: '',
  estimatedQuantity: '30',
  projectType: 'Brindes Executivos e Kits',
  notes: '',
};

const PROJECT_TYPES = [
  'Brindes Executivos e Kits',
  'Arquitetura e Apartamento Decorado',
  'Entrega de Chaves (Imobiliária / Construtora)',
  'Lote Sazonal para Varejo',
  'Peça Personalizada sob Demanda',
];

export function CorporateSection({ recentInquiries, onSubmitInquiry }: CorporateSectionProps) {
  const [form, setForm] = useState<CorporateInquiryInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<CorporateInquiryRecord | null>(null);

  function handleChange(field: keyof CorporateInquiryInput, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = validateCorporateInquiry(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const protocol = generateProtocolNumber('B2B');
    const record: CorporateInquiryRecord = {
      ...form,
      protocol,
      submittedAt: new Date().toLocaleString('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short',
      }),
      whatsappUrl: buildCorporateWhatsAppUrl(protocol, form),
    };

    onSubmitInquiry(record);
    setSubmittedRecord(record);
    setForm(INITIAL_FORM);
    setErrors({});
  }

  return (
    <section
      id="corporativo"
      className="scroll-mt-14 md:scroll-mt-16 py-12 sm:py-16 lg:py-24 bg-[#14171A] text-[#F4F4F0]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* Top split: Proposition & Editorial Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-8 sm:gap-10">
            <div>
              <p className="text-[11px] sm:text-xs font-medium tracking-[0.06em] text-[#A2AAB2] mb-2.5 sm:mb-3">
                Atendimento B2B &amp; Especificação Técnica
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-white">
                Soluções em manufatura aditiva para empresas, arquitetos e eventos
              </h2>
              <p className="mt-3.5 sm:mt-4 text-sm sm:text-base leading-[1.65] text-[#C4CBD1] tracking-[0.01em] max-w-[54ch]">
                Estruturamos lotes corporativos com padronização rigorosa de tonalidade, gravação
                nominal ou institucional e cronograma garantido de entrega para todo o território
                nacional.
              </p>
            </div>

            <div className="space-y-5 sm:space-y-6">
              {CORPORATE_SERVICES.map((service) => (
                <div
                  key={service.index}
                  className="pt-4 sm:pt-5 border-t border-[#282D33] grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-2"
                >
                  <div className="hidden sm:block sm:col-span-2 font-mono text-sm text-[#8F98A0] tabular-nums">
                    {service.index}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-base font-semibold text-white flex items-baseline gap-2.5">
                      <span className="sm:hidden font-mono text-xs font-normal text-[#8F98A0] tabular-nums shrink-0">
                        {service.index}
                      </span>
                      <span>{service.title}</span>
                    </h3>
                    <p className="mt-1.5 text-sm text-[#B7BFC6] leading-relaxed">
                      {service.description}
                    </p>
                    <p className="mt-2 font-mono text-xs text-[#9AC0B8] tabular-nums">
                      {service.metric}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Structured Commercial Volume Tiers: clean rate rows on mobile, 3-col table on sm+ */}
            <div className="pt-5 sm:pt-6 border-t border-[#282D33]">
              <p className="text-[11px] sm:text-xs font-medium tracking-[0.06em] text-[#98A1A9] mb-3.5 sm:mb-4">
                Tabela de Condições Comerciais por Volume
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#282D33] rounded-sm divide-y sm:divide-y-0 sm:divide-x divide-[#282D33] bg-[#191D21]">
                <div className="p-3.5 sm:p-4 flex sm:block items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-xs text-[#98A1A9] tabular-nums">1 – 9 un.</div>
                    <div className="mt-0.5 sm:hidden text-xs text-[#B3BBC2]">Pronta produção</div>
                  </div>
                  <div className="text-right sm:text-left">
                    <div className="sm:mt-1 font-display text-sm sm:text-base font-semibold text-white">
                      Tabela Padrão
                    </div>
                    <div className="hidden sm:block mt-1 text-xs text-[#B3BBC2]">Pronta produção</div>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 flex sm:block items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-xs text-[#9AC0B8] tabular-nums">10 – 29 un.</div>
                    <div className="mt-0.5 sm:hidden text-xs text-[#B3BBC2]">Atacado &amp; estúdios</div>
                  </div>
                  <div className="text-right sm:text-left">
                    <div className="sm:mt-1 font-display text-sm sm:text-base font-semibold text-white tabular-nums">
                      5% de desconto
                    </div>
                    <div className="hidden sm:block mt-1 text-xs text-[#B3BBC2]">
                      Atacado &amp; estúdios
                    </div>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 flex sm:block items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-xs text-[#9AC0B8] tabular-nums">30+ un.</div>
                    <div className="mt-0.5 sm:hidden text-xs text-[#B3BBC2]">Lote corporativo</div>
                  </div>
                  <div className="text-right sm:text-left">
                    <div className="sm:mt-1 font-display text-sm sm:text-base font-semibold text-white tabular-nums">
                      12% de desconto
                    </div>
                    <div className="hidden sm:block mt-1 text-xs text-[#B3BBC2]">Lote corporativo</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6">
            <div className="aspect-[16/10] sm:aspect-[4/3] border border-[#2A3036] rounded-sm overflow-hidden bg-[#1D2126]">
              <ProductImage
                src={EDITORIAL_MEDIA.corporateB2B}
                alt="Apresentação corporativa Trioforma com bandejas minerais Japandi e embalagens executivas"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Corporate briefing form */}
            <div className="p-5 sm:p-8 bg-[#1B1F24] border border-[#2B3138] rounded-sm">
              <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                Solicitar Proposta Corporativa
              </h3>
              <p className="mt-1.5 text-sm text-[#B3BBC2]">
                Preencha o briefing técnico abaixo para emissão de protocolo comercial e retorno em
                até 1 dia útil.
              </p>

              {submittedRecord ? (
                <div
                  data-testid="b2b-confirmation"
                  className="mt-5 sm:mt-6 p-4 sm:p-5 bg-[#132925] border border-[#27514A] rounded-sm space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#88C9BC] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-base font-semibold text-white">
                        Solicitação registrada — Protocolo {submittedRecord.protocol}
                      </p>
                      <p className="mt-1 text-sm text-[#C7DBD7]">
                        Briefing para{' '}
                        <strong className="text-white">{submittedRecord.companyName}</strong> (
                        {submittedRecord.estimatedQuantity} unidades · {submittedRecord.projectType}
                        ) registrado às {submittedRecord.submittedAt}.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-2">
                    <a
                      href={submittedRecord.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[46px] sm:min-h-[42px] bg-white text-[#111315] hover:bg-[#E6E6E0] text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Encaminhar Briefing via WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="px-4 py-2.5 min-h-[46px] sm:min-h-[42px] border border-[#3E635C] text-[#D7E8E4] hover:text-white text-sm font-medium rounded-sm transition-colors cursor-pointer"
                    >
                      Nova solicitação
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-5 sm:mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="b2b-name" className="block text-xs font-medium text-[#CDD4DA] mb-1.5">
                        Nome completo
                      </label>
                      <input
                        id="b2b-name"
                        type="text"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.contactName)}
                        value={form.contactName}
                        onChange={(e) => handleChange('contactName', e.target.value)}
                        placeholder="Ex.: Mariana Duarte"
                        className="w-full px-3.5 py-2.5 min-h-[44px] sm:min-h-[42px] bg-[#14171A] border border-[#343B43] focus:border-[#78B4A8] rounded-sm text-[16px] sm:text-sm text-white placeholder:text-[#6E7780]"
                      />
                      {errors.contactName && (
                        <p className="mt-1 text-xs text-[#F2A399]">{errors.contactName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="b2b-company" className="block text-xs font-medium text-[#CDD4DA] mb-1.5">
                        Empresa ou escritório
                      </label>
                      <input
                        id="b2b-company"
                        type="text"
                        autoComplete="organization"
                        aria-invalid={Boolean(errors.companyName)}
                        value={form.companyName}
                        onChange={(e) => handleChange('companyName', e.target.value)}
                        placeholder="Ex.: Duarte Arquitetura"
                        className="w-full px-3.5 py-2.5 min-h-[44px] sm:min-h-[42px] bg-[#14171A] border border-[#343B43] focus:border-[#78B4A8] rounded-sm text-[16px] sm:text-sm text-white placeholder:text-[#6E7780]"
                      />
                      {errors.companyName && (
                        <p className="mt-1 text-xs text-[#F2A399]">{errors.companyName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="b2b-email" className="block text-xs font-medium text-[#CDD4DA] mb-1.5">
                        E-mail corporativo
                      </label>
                      <input
                        id="b2b-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="contato@empresa.com.br"
                        className="w-full px-3.5 py-2.5 min-h-[44px] sm:min-h-[42px] bg-[#14171A] border border-[#343B43] focus:border-[#78B4A8] rounded-sm text-[16px] sm:text-sm text-white placeholder:text-[#6E7780]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#F2A399]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="b2b-phone" className="block text-xs font-medium text-[#CDD4DA] mb-1.5">
                        Telefone / WhatsApp
                      </label>
                      <input
                        id="b2b-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        aria-invalid={Boolean(errors.phone)}
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="(53) 99999-9999"
                        className="w-full px-3.5 py-2.5 min-h-[44px] sm:min-h-[42px] bg-[#14171A] border border-[#343B43] focus:border-[#78B4A8] rounded-sm text-[16px] sm:text-sm text-white placeholder:text-[#6E7780]"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#F2A399]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="b2b-type" className="block text-xs font-medium text-[#CDD4DA] mb-1.5">
                        Tipo de projeto
                      </label>
                      <select
                        id="b2b-type"
                        aria-invalid={Boolean(errors.projectType)}
                        value={form.projectType}
                        onChange={(e) => handleChange('projectType', e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] sm:min-h-[42px] bg-[#14171A] border border-[#343B43] focus:border-[#78B4A8] rounded-sm text-[16px] sm:text-sm text-white"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p className="mt-1 text-xs text-[#F2A399]">{errors.projectType}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="b2b-qty" className="block text-xs font-medium text-[#CDD4DA] mb-1.5">
                        Volume estimado (un.)
                      </label>
                      <input
                        id="b2b-qty"
                        type="number"
                        inputMode="numeric"
                        min={5}
                        aria-invalid={Boolean(errors.estimatedQuantity)}
                        value={form.estimatedQuantity}
                        onChange={(e) => handleChange('estimatedQuantity', e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] sm:min-h-[42px] bg-[#14171A] border border-[#343B43] focus:border-[#78B4A8] rounded-sm text-[16px] sm:text-sm font-mono tabular-nums text-white"
                      />
                      {errors.estimatedQuantity && (
                        <p className="mt-1 text-xs text-[#F2A399]">{errors.estimatedQuantity}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="b2b-notes" className="block text-xs font-medium text-[#CDD4DA] mb-1.5">
                      Especificações ou prazo desejado (opcional)
                    </label>
                    <textarea
                      id="b2b-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => handleChange('notes', e.target.value)}
                      placeholder="Ex.: Paleta neutra areia travertino, gravação do logotipo da construtora, entrega até 15/12."
                      className="w-full px-3.5 py-2.5 bg-[#14171A] border border-[#343B43] focus:border-[#78B4A8] rounded-sm text-[16px] sm:text-sm text-white placeholder:text-[#6E7780]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-5 py-3 min-h-[48px] sm:min-h-[44px] bg-white hover:bg-[#E7E7E2] active:scale-[0.99] text-[#111315] text-sm font-semibold rounded-sm transition-all duration-150 cursor-pointer"
                  >
                    Emitir Protocolo Corporativo
                  </button>
                </form>
              )}

              {recentInquiries.length > 0 && (
                <div className="mt-6 pt-5 border-t border-[#2B3138]">
                  <p className="text-xs font-medium text-[#98A1A9] mb-2">
                    Protocolos emitidos nesta sessão ({recentInquiries.length})
                  </p>
                  <ul className="space-y-2">
                    {recentInquiries.slice(0, 3).map((inq) => (
                      <li
                        key={inq.protocol}
                        className="flex items-center justify-between gap-3 text-xs text-[#CDD4DA]"
                      >
                        <span className="truncate">
                          <span className="font-mono text-[#9AC0B8]">{inq.protocol}</span> ·{' '}
                          {inq.companyName} ({inq.estimatedQuantity} un.)
                        </span>
                        <span className="font-mono text-[#8A939B] shrink-0">{inq.submittedAt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
