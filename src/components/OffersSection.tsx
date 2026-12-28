import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import {
  CLINIC_INFO,
  FEATURED_OFFERS,
  PULSE_OFFERS,
  SINGLE_SESSION_OFFERS,
  TWO_PLUS_TWO_OFFERS,
  type OfferCategory,
  type PriceRow,
} from '../data/clinicData';

interface OffersSectionProps {
  onPickOffer: (label: string) => void;
}

const TABS: { id: OfferCategory; label: string }[] = [
  { id: 'sessions', label: 'أسعار الجلسات' },
  { id: 'featured', label: 'الباقات المميزة' },
  { id: 'two_plus_two', label: 'جلستين + جلستين هدية' },
  { id: 'pulses', label: 'عروض النبضات' },
];

function PriceTableBlock({
  title,
  subtitle,
  rows,
  buttonLabel,
  onPickOffer,
}: {
  title: string;
  subtitle: string;
  rows: PriceRow[];
  buttonLabel: string;
  onPickOffer: (label: string) => void;
}) {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-[#EDD7E0] bg-[#FDF6F4] sm:mt-10">
      <div className="border-b border-[#EDD7E0] bg-[#F9EBF0] px-5 py-4 sm:px-6">
        <p className="font-display text-sm font-bold text-[#7D1642] sm:text-base">
          {title}
        </p>
        <p className="mt-0.5 text-xs text-[#6E4A59]">{subtitle}</p>
      </div>
      <div className="divide-y divide-[#EDD7E0]">
        {rows.map((row) => (
          <div
            key={row.id}
            className="flex flex-col justify-between gap-3 bg-white px-5 py-4 transition-colors hover:bg-[#FCF5F7] sm:flex-row sm:items-center sm:px-6"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-display text-sm font-bold text-[#340E1F] sm:text-base">
                {row.service}
              </span>
              <span aria-hidden="true" className="text-[#D85582]">
                ·
              </span>
              <span className="text-xs font-semibold text-[#7D1642] sm:text-sm">
                {row.bonus}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <span className="font-mono-tabular text-lg font-extrabold text-[#B81D38]">
                {row.price}
              </span>
              <button
                type="button"
                onClick={() =>
                  onPickOffer(`${row.service} (${row.price})`)
                }
                className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border border-[#DFC0CD] bg-[#FDF6F4] px-4 py-1.5 text-xs font-semibold text-[#7D1642] transition-colors hover:border-[#B81D38] hover:bg-[#B81D38] hover:text-white"
              >
                {buttonLabel}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OffersSection({ onPickOffer }: OffersSectionProps) {
  const [activeTab, setActiveTab] = useState<OfferCategory>('sessions');

  return (
    <section
      id="offers"
      className="w-full border-t border-[#EDD7E0] bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#B81D38] sm:text-sm">
              عروض لفترة محدودة — 2025 Candela GentleLase
            </p>
            <h2 className="text-balance mt-2 font-display text-[clamp(1.65rem,3.1vw,2.45rem)] font-bold leading-[1.25] tracking-tight text-[#340E1F]">
              أسعار وعروض{' '}
              <span dir="ltr" className="text-[#7D1642]">
                {CLINIC_INFO.brandName}
              </span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6E4A59] sm:text-base">
              اختاري أي جلسة أو باقة ليتم تجهيز تفاصيلها فوراً في نموذج الحجز.
            </p>
          </div>

          <div
            className="flex w-full items-center gap-1 overflow-x-auto rounded-2xl border border-[#EDD7E0] bg-[#FDF6F4] p-1 no-scrollbar lg:w-auto"
            role="tablist"
            aria-label="تصنيف عروض NOOR Clinic"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-150 sm:px-4 sm:text-sm ${
                    active
                      ? 'bg-[#B81D38] text-white'
                      : 'text-[#6E4A59] hover:bg-white hover:text-[#340E1F]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Complete 18-item real session price list */}
        {activeTab === 'sessions' && (
          <PriceTableBlock
            title="عروض الجلسات لفترة محدودة — جهاز كانديلا جنتيل ليز الأمريكي 2025"
            subtitle="جميع الجلسات مزوّدة بخاصية التبريد الكامل 2025 وتعقيم وأدوات فردية 100%"
            rows={SINGLE_SESSION_OFFERS}
            buttonLabel="احجزي الآن"
            onPickOffer={onPickOffer}
          />
        )}

        {/* Tab 2: Featured Packages */}
        {activeTab === 'featured' && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:gap-5">
            {FEATURED_OFFERS.map((offer) => (
              <article
                key={offer.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors duration-200 sm:p-7 ${
                  offer.featured
                    ? 'border-[#B81D38] bg-[#FCF2F5]'
                    : 'border-[#EDD7E0] bg-[#FDF6F4] hover:border-[#D85582]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#7D1642]">
                        {offer.subtitle}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#340E1F] sm:text-xl">
                        {offer.title}
                      </h3>
                    </div>

                    <div className="shrink-0 text-left">
                      <p className="font-mono-tabular text-2xl font-extrabold leading-none text-[#B81D38] sm:text-3xl">
                        {offer.price}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-[#6E4A59]">
                        {offer.priceNote}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-[#EAD4DE] pt-4">
                    {offer.details.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4E2A39]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D85582]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onPickOffer(`${offer.title} (${offer.price} ج)`)}
                  className={`mt-6 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    offer.featured
                      ? 'bg-[#B81D38] text-white hover:bg-[#8E152B]'
                      : 'border border-[#7D1642] bg-white text-[#7D1642] hover:bg-[#7D1642] hover:text-white'
                  }`}
                >
                  <span>احجزي هذا العرض</span>
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                </button>
              </article>
            ))}
          </div>
        )}

        {/* Tab 3: 2+2 Gift Offers */}
        {activeTab === 'two_plus_two' && (
          <PriceTableBlock
            title="باقات الجلسات المضاعفة — جلستين وعليهم جلستين هدية"
            subtitle="متاحة لجميع مناطق الجسم مع تحديد الإعدادات المناسبة لبشرتكِ"
            rows={TWO_PLUS_TWO_OFFERS}
            buttonLabel="اختاري العرض"
            onPickOffer={onPickOffer}
          />
        )}

        {/* Tab 4: Pulses */}
        {activeTab === 'pulses' && (
          <PriceTableBlock
            title="باقات النبضات — سعر النبضة أقل من نصف جنيه"
            subtitle="اختاري عدد النبضات المناسب لمساحة المنطقة المطلوبة مع نبضات هدية إضافية"
            rows={PULSE_OFFERS}
            buttonLabel="اختاري الباقة"
            onPickOffer={onPickOffer}
          />
        )}
      </div>
    </section>
  );
}
