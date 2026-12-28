import { useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import {
  FestiveBellCluster,
  FestiveGarland,
  FestiveSnow,
  SantaHatIcon,
} from './FestiveArt';

interface NewYearHeroProps {
  onSelectFeaturedOffer: () => void;
}

interface CountdownState {
  targetYear: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getNextNewYearCountdown(): CountdownState {
  const now = new Date();
  const targetYear = Math.max(2027, now.getFullYear() + 1);
  const target = new Date(targetYear, 0, 1, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { targetYear, days, hours, minutes, seconds };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function NewYearHero({ onSelectFeaturedOffer }: NewYearHeroProps) {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getNextNewYearCountdown()
  );
  const [posterError, setPosterError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getNextNewYearCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'أيام', value: padTwo(countdown.days) },
    { label: 'ساعات', value: padTwo(countdown.hours) },
    { label: 'دقائق', value: padTwo(countdown.minutes) },
    { label: 'ثوانٍ', value: padTwo(countdown.seconds) },
  ];

  return (
    <section
      id="hero"
      className="relative w-full overflow-x-clip bg-gradient-to-b from-[#FAE4EC] via-[#FDF6F4] to-[#FDF6F4] pb-12 pt-20 sm:pb-16 sm:pt-28"
    >
      <FestiveSnow />

      <div
        className="pointer-events-none absolute -top-20 left-1/2 h-[440px] w-full max-w-5xl -translate-x-1/2 rounded-full opacity-75 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(184, 29, 56, 0.22) 0%, rgba(255, 224, 130, 0.16) 45%, rgba(253, 246, 244, 0) 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Copy + High-Contrast Split-Flap Luxury New Year 2027 Countdown */}
          <div className="animate-fade-up flex flex-col lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#9E1B43] sm:text-sm">
              <span dir="ltr">{CLINIC_INFO.brandName}</span>
              <span aria-hidden="true">·</span>
              <span dir="ltr" className="font-medium text-[#6E4A59]">
                {CLINIC_INFO.brandSub}
              </span>
            </div>

            <h1 className="text-balance mt-2.5 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.2] tracking-tight text-[#340E1F]">
              جمالكِ يستاهل اهتمامنا
              <span className="mt-1 block text-[#B81D38]">
                في احتفالية سنة {countdown.targetYear}
              </span>
            </h1>

            <p className="mt-3.5 max-w-xl text-sm leading-[1.8] text-[#5C3A48] sm:text-base">
              {CLINIC_INFO.deviceArabic} — عروض جلسات لفترة محدودة مع تعقيم كامل وأدوات استخدام مرة واحدة تُفتح أمامكِ.
            </p>

            {/* Showstopping Split-Flap Luxury New Year 2027 Countdown */}
            <div
              className="relative mt-9 overflow-visible rounded-[28px] border-2 border-[#F5CF6B]/75 shadow-[0_18px_48px_rgba(125,22,66,0.28)] sm:mt-10"
              style={{
                background:
                  'linear-gradient(145deg, #2B0412 0%, #5B0D27 46%, #9E1437 100%)',
              }}
              aria-label={`العد التنازلي لبداية سنة ${countdown.targetYear}`}
            >
              {/* Santa hat perched neatly on top-right corner */}
              <div className="pointer-events-none absolute -right-3 -top-10 z-20 sm:-right-4 sm:-top-12">
                <SantaHatIcon className="santa-hat-float h-14 w-16 drop-shadow-lg sm:h-[72px] sm:w-[82px]" />
              </div>

              {/* Golden glowing fairy lights garland draped across top */}
              <div className="overflow-hidden rounded-t-[26px] pt-1">
                <FestiveGarland />
              </div>

              <div className="px-4 pb-5 pt-1 sm:px-6 sm:pb-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 pr-8 sm:pr-12">
                  <div className="flex items-center gap-2">
                    <FestiveBellCluster className="h-6 w-7 shrink-0" />
                    <span className="font-display text-sm font-extrabold tracking-tight text-[#FFF8EA] sm:text-base">
                      العد التنازلي لسنة {countdown.targetYear}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#FFE082]">
                    عروض الجلسات لفترة محدودة
                  </span>
                </div>

                {/* High-contrast luminous ivory flip-clock tiles with golden colon separators */}
                <div
                  dir="ltr"
                  className="flex items-center justify-between gap-1.5 sm:gap-2.5"
                >
                  {units.map((unit, idx) => (
                    <div key={unit.label} className="flex flex-1 items-center gap-1.5 sm:gap-2.5">
                      <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#F5CF6B]/80 bg-gradient-to-b from-[#FFFDF9] via-[#FDF5F7] to-[#F3DCE4] py-3.5 shadow-[inset_0_2px_0_rgba(255,255,255,0.9),0_8px_20px_rgba(0,0,0,0.28)] sm:py-5">
                        {/* Classic split-flap horizontal crease line */}
                        <div
                          className="pointer-events-none absolute inset-x-0 top-[48%] h-px bg-[#7D1642]/12"
                          aria-hidden="true"
                        />
                        <span className="font-mono-tabular relative z-10 text-3xl font-extrabold leading-none tracking-tight text-[#8A1030] sm:text-[3.1rem]">
                          {unit.value}
                        </span>
                        <span className="relative z-10 mt-2 text-[11px] font-bold text-[#6E344B] sm:text-xs">
                          {unit.label}
                        </span>
                      </div>
                      {idx < units.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="shrink-0 font-mono-tabular text-xl font-extrabold text-[#FFE082] sm:text-3xl"
                        >
                          :
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Primary CTA + Facebook & Maps links */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onSelectFeaturedOffer}
                className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B81D38] px-7 py-3 text-sm font-bold text-white shadow-md transition-colors duration-150 hover:bg-[#8E152B] sm:w-auto sm:text-base"
              >
                <span>احجزي عرض الـ 180 ج أو باقة 660 ج</span>
                <ArrowLeft className="h-4 w-4 shrink-0" />
              </button>

              <div className="flex items-center gap-2.5">
                <a
                  href={CLINIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#E0B8C9] bg-white px-5 py-2.5 text-sm font-semibold text-[#7D1642] transition-colors hover:border-[#7D1642] hover:bg-[#F9EBF0] sm:flex-none"
                >
                  <span>Facebook</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#E0B8C9] bg-white px-5 py-2.5 text-sm font-semibold text-[#7D1642] transition-colors hover:border-[#7D1642] hover:bg-[#F9EBF0] sm:flex-none"
                >
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>الموقع</span>
                </a>
              </div>
            </div>
          </div>

          {/* Crisp, uncropped Clinic Offer Poster */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="w-full max-w-[290px] overflow-hidden rounded-3xl border-2 border-[#EBCAD8] bg-white p-2 shadow-lg sm:max-w-[330px] lg:max-w-[360px]">
              <div className="overflow-hidden rounded-2xl bg-[#FCEEF2]">
                {!posterError ? (
                  <img
                    src={CLINIC_INFO.heroPoster}
                    alt="عرض 12 جلسة ليزر بـ 660 جنيه في NOOR Clinic"
                    onError={() => setPosterError(true)}
                    referrerPolicy="no-referrer"
                    className="block aspect-[719/889] w-full object-contain"
                  />
                ) : (
                  <div className="flex aspect-[4/5] flex-col items-center justify-center p-6 text-center">
                    <p className="font-display text-2xl font-extrabold text-[#7D1642]">
                      12 جلسة ليزر
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#340E1F]">
                      بكيني + بكيني لاين + أندر آرم
                    </p>
                    <p className="mt-4 font-mono-tabular text-4xl font-bold text-[#B81D38]">
                      660 ج
                    </p>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between px-2.5 pb-1 pt-2.5 text-xs">
                <span className="font-display font-bold text-[#7D1642]">
                  بكيني ولاين وأندر آرم
                </span>
                <span className="font-mono-tabular font-extrabold text-[#B81D38]">
                  180 ج / 660 ج
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column clinic facts row */}
        <div className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#EDD7E0] bg-[#EDD7E0] sm:mt-11 lg:grid-cols-4">
          <div className="bg-white p-4 sm:p-5">
            <p className="font-mono-tabular text-xl font-extrabold text-[#B81D38] sm:text-2xl">
              180 ج
            </p>
            <p className="mt-1 text-xs font-medium text-[#6E4A59] sm:text-sm">
              بكيني + لاين + أندر آرم (4 بـ 660 ج)
            </p>
          </div>
          <div className="bg-white p-4 sm:p-5">
            <p dir="ltr" className="text-right font-display text-sm font-bold text-[#340E1F] sm:text-base">
              Candela 2025
            </p>
            <p className="mt-1 text-xs font-medium text-[#6E4A59] sm:text-sm">
              جنتيل ليز الأمريكي بالتبريد الكامل
            </p>
          </div>
          <div className="bg-white p-4 sm:p-5">
            <p className="font-mono-tabular text-xl font-extrabold text-[#B81D38] sm:text-2xl">
              30 ج
            </p>
            <p className="mt-1 text-xs font-medium text-[#6E4A59] sm:text-sm">
              جلسة موستاج لفترة محدودة
            </p>
          </div>
          <div className="bg-white p-4 sm:p-5">
            <p className="font-display text-sm font-bold text-[#340E1F] sm:text-base">
              اللبيني هرم – الدور 2
            </p>
            <p className="mt-1 text-xs font-medium text-[#6E4A59] sm:text-sm">
              فوق عيادة داوي ومعمل بريق
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
