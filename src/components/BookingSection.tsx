import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  CLINIC_INFO,
  FEATURED_OFFERS,
  PULSE_OFFERS,
  SINGLE_SESSION_OFFERS,
  TWO_PLUS_TWO_OFFERS,
} from '../data/clinicData';

interface BookingSectionProps {
  selectedOffer: string;
  onSelectOfferChange: (offer: string) => void;
}

const OFFER_OPTIONS = [
  ...SINGLE_SESSION_OFFERS.map((o) => `${o.service} (${o.price})`),
  ...FEATURED_OFFERS.map((o) => `${o.title} (${o.price} ج)`),
  ...TWO_PLUS_TWO_OFFERS.map((o) => `${o.service} ${o.bonus} (${o.price})`),
  ...PULSE_OFFERS.map((o) => `${o.service} ${o.bonus} (${o.price})`),
];

interface FormValues {
  name: string;
  phone: string;
  offer: string;
  preferredTime: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
}

export function BookingSection({
  selectedOffer,
  onSelectOfferChange,
}: BookingSectionProps) {
  const [form, setForm] = useState<FormValues>({
    name: '',
    phone: '',
    offer: selectedOffer || OFFER_OPTIONS[0],
    preferredTime: 'فترة مسائية',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedOffer) {
      setForm((prev) => ({ ...prev, offer: selectedOffer }));
      setSubmitted(null);
    }
  }, [selectedOffer]);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (data.name.trim().length < 2) {
      next.name = 'يرجى كتابة الاسم.';
    }
    const cleanPhone = data.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{9,15}$/.test(cleanPhone)) {
      next.phone = 'يرجى إدخال رقم موبايل / واتساب صحيح.';
    }
    return next;
  };

  const buildMessage = (data: FormValues) =>
    [
      `مرحباً ${CLINIC_INFO.brandName}، أرغب في حجز جلسة ليزر:`,
      `الاسم: ${data.name}`,
      `رقم التواصل: ${data.phone}`,
      `العرض المختار: ${data.offer}`,
      `الوقت المفضل: ${data.preferredTime}`,
      data.notes.trim() ? `ملاحظات: ${data.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSubmitted({ ...form });
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildMessage(submitted));
    } catch {
      // Clipboard may be restricted in preview iframe
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const whatsappHref = submitted
    ? `https://wa.me/${CLINIC_INFO.whatsappDefault}?text=${encodeURIComponent(
        buildMessage(submitted)
      )}`
    : `https://wa.me/${CLINIC_INFO.whatsappDefault}?text=${encodeURIComponent(
        `مرحباً ${CLINIC_INFO.brandName}، أرغب في الاستفسار عن عروض الليزر وحجز موعد.`
      )}`;

  return (
    <section
      id="booking"
      className="w-full border-t border-[#E8CFD9] bg-[#F9EBF0] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Clinic Direct Contact Info with separated Phone + WhatsApp cards */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#B81D38] sm:text-sm">
              احجزي مكانكِ الآن
            </p>
            <h2 className="text-balance mt-2 font-display text-[clamp(1.65rem,3.1vw,2.45rem)] font-bold leading-[1.25] tracking-tight text-[#340E1F]">
              تواصلي مع{' '}
              <span dir="ltr" className="text-[#7D1642]">
                {CLINIC_INFO.brandName}
              </span>
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-[#6E4A59] sm:text-base">
              الرقمان متاحان للاتصال الهاتفي ورسائل الواتساب — اختاري الطريقة الأنسب لكِ.
            </p>

            <div className="mt-6 space-y-3.5">
              {/* Two clearly separated phone + WhatsApp contact cards */}
              {CLINIC_INFO.phones.map((contact) => (
                <div
                  key={contact.id}
                  className="rounded-2xl border border-[#E8CFD9] bg-white p-4 shadow-xs"
                >
                  <p className="text-xs font-semibold text-[#6E4A59]">
                    {contact.label}
                  </p>
                  <div className="mt-2.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <span
                      dir="ltr"
                      className="font-mono-tabular text-xl font-extrabold tracking-wide text-[#340E1F]"
                    >
                      {contact.display}
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                          `مرحباً ${CLINIC_INFO.brandName}، أرغب في حجز جلسة ليزر.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#1B8A4E] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#157140] sm:flex-none"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>واتساب</span>
                      </a>
                      <a
                        href={`tel:${contact.tel}`}
                        className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#DFC0CD] bg-[#FDF6F4] px-3.5 py-2 text-xs font-bold text-[#7D1642] transition-colors hover:border-[#7D1642] hover:bg-[#7D1642] hover:text-white sm:flex-none"
                      >
                        <Phone className="h-4 w-4 shrink-0" />
                        <span>اتصال</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}

              {/* Address Card */}
              <div className="flex items-start gap-3 rounded-2xl border border-[#E8CFD9] bg-white p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B81D38]" />
                <div>
                  <p className="text-xs font-semibold text-[#6E4A59]">العنوان بالتفصيل</p>
                  <p className="mt-1 text-sm font-semibold leading-[1.75] text-[#340E1F]">
                    {CLINIC_INFO.addressFull}
                  </p>
                </div>
              </div>

              {/* Direct Facebook button */}
              <a
                href={CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-[#DFC0CD] bg-white px-4 py-2.5 text-sm font-bold text-[#7D1642] transition-colors hover:border-[#7D1642] hover:bg-[#FDF6F4]"
              >
                <span>صفحة Facebook الرسمية — Noor.clinic.eg</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Interactive Booking Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E8CFD9] bg-white p-5 sm:p-8">
              {submitted ? (
                <div className="py-3 text-center sm:text-start">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCECF1] text-[#B81D38] sm:mx-0">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#340E1F] sm:text-2xl">
                    تم تجهيز حجزكِ بنجاح يا {submitted.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6E4A59]">
                    اضغطي على زر الإرسال عبر الواتساب لإتمام تأكيد الموعد مباشرة، أو انسخي التفاصيل.
                  </p>

                  <dl className="mt-5 space-y-2.5 rounded-2xl border border-[#EDD7E0] bg-[#FDF6F4] p-4 text-start text-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#6E4A59]">العرض المختار</dt>
                      <dd className="font-bold text-[#7D1642]">{submitted.offer}</dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#6E4A59]">رقم التواصل</dt>
                      <dd dir="ltr" className="font-mono-tabular font-semibold text-[#340E1F]">
                        {submitted.phone}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#6E4A59]">الوقت المفضل</dt>
                      <dd className="font-semibold text-[#340E1F]">{submitted.preferredTime}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1B8A4E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#157140]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>إرسال الحجز على واتساب</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#DFC0CD] bg-white px-5 py-2.5 text-sm font-semibold text-[#7D1642] transition-colors hover:bg-[#FDF6F4]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 shrink-0" />
                          <span>تم النسخ</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 shrink-0" />
                          <span>نسخ التفاصيل</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="mt-4 cursor-pointer text-xs font-semibold text-[#6E4A59] underline-offset-4 hover:text-[#7D1642] hover:underline"
                  >
                    تعديل البيانات أو اختيار عرض آخر
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#340E1F]">
                      الاسم
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="اكتبي اسمكِ"
                        className={`h-12 rounded-xl border bg-[#FDF6F4] px-4 text-sm font-normal text-[#340E1F] outline-none transition-colors focus:bg-white ${
                          errors.name
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-[#EDD7E0] focus:border-[#B81D38]'
                        }`}
                      />
                      {errors.name && (
                        <span className="text-xs font-normal text-red-600">{errors.name}</span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#340E1F]">
                      رقم الموبايل / واتساب
                      <input
                        type="tel"
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="010xxxxxxxx"
                        className={`h-12 rounded-xl border bg-[#FDF6F4] px-4 text-left font-mono-tabular text-sm font-normal text-[#340E1F] outline-none transition-colors focus:bg-white ${
                          errors.phone
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-[#EDD7E0] focus:border-[#B81D38]'
                        }`}
                      />
                      {errors.phone && (
                        <span className="text-xs font-normal text-red-600">{errors.phone}</span>
                      )}
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#340E1F]">
                    الجلسة أو العرض المطلوب
                    <select
                      value={form.offer}
                      onChange={(e) => {
                        const value = e.target.value;
                        setForm((prev) => ({ ...prev, offer: value }));
                        onSelectOfferChange(value);
                      }}
                      className="h-12 rounded-xl border border-[#EDD7E0] bg-[#FDF6F4] px-4 text-sm font-normal text-[#340E1F] outline-none transition-colors focus:border-[#B81D38] focus:bg-white"
                    >
                      {OFFER_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#340E1F]">
                      الوقت المفضل للحجز
                      <select
                        value={form.preferredTime}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, preferredTime: e.target.value }))
                        }
                        className="h-12 rounded-xl border border-[#EDD7E0] bg-[#FDF6F4] px-4 text-sm font-normal text-[#340E1F] outline-none transition-colors focus:border-[#B81D38] focus:bg-white"
                      >
                        <option value="فترة صباحية">فترة صباحية</option>
                        <option value="فترة مسائية">فترة مسائية</option>
                        <option value="أي وقت متاح">أي وقت متاح</option>
                      </select>
                    </label>

                    <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#340E1F]">
                      ملاحظة إضافية (اختياري)
                      <input
                        type="text"
                        value={form.notes}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        placeholder="أول جلسة لي / استفسار معين"
                        className="h-12 rounded-xl border border-[#EDD7E0] bg-[#FDF6F4] px-4 text-sm font-normal text-[#340E1F] outline-none transition-colors focus:border-[#B81D38] focus:bg-white"
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B81D38] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#8E152B] sm:text-base"
                  >
                    <Send className="h-4 w-4 shrink-0" />
                    <span>تجهيز طلب الحجز</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Lightweight Location & Directions Card linking directly to Google Maps */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#E8CFD9] bg-white p-6 shadow-sm sm:mt-12 sm:p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FCECF1] text-[#B81D38]">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#340E1F] sm:text-lg">
                  عنوان NOOR Clinic بالتفصيل
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#6E4A59]">
                  {CLINIC_INFO.addressFull}
                </p>
              </div>
            </div>
            <a
              href={CLINIC_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#7D1642] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#570E2E]"
            >
              <MapPin className="h-4 w-4 shrink-0" />
              <span>افتح الموقع على خرائط جوجل</span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
