import { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import { CLINIC_GALLERY, CLINIC_INFO, CLINIC_REELS, type GalleryPoster } from '../data/clinicData';
import { NoorLogo } from './NoorLogo';

export function ReelsGallery() {
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<GalleryPoster | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const handlePlay = (targetId: string) => {
    Object.entries(videoRefs.current).forEach(([id, el]) => {
      if (id !== targetId && el && !el.paused) {
        el.pause();
      }
    });
    const current = videoRefs.current[targetId];
    if (current) {
      void current.play();
      setPlayingId(targetId);
    }
  };

  return (
    <section
      id="reels"
      className="w-full border-t border-[#EDD7E0] bg-[#F9EBF0] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Razor-sharp native vector luxury NOOR Clinic banner (replaces blurry upscaled screenshot) */}
        <div
          className="relative mb-10 overflow-hidden rounded-3xl border border-[#EBCAD8] px-6 py-8 shadow-sm sm:mb-12 sm:px-10 sm:py-10"
          style={{
            background:
              'linear-gradient(115deg, #FFF9F3 0%, #FCEEF3 52%, #FFF9F3 100%)',
          }}
        >
          {/* Subtle decorative blush curves matching clinic brand artwork */}
          <svg
            viewBox="0 0 800 180"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            aria-hidden="true"
          >
            <circle cx="95" cy="195" r="140" fill="#B81D38" fillOpacity="0.08" />
            <circle cx="710" cy="-20" r="120" fill="#D85582" fillOpacity="0.1" />
            <path
              d="M540 180 C 600 90, 710 60, 800 85"
              stroke="#7D1642"
              strokeOpacity="0.14"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>

          <div className="relative z-10 flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-start">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
              <NoorLogo className="h-20 w-20 rounded-2xl border-[#E5C4D2] shadow-sm sm:h-24 sm:w-24" />
              <div>
                <p
                  dir="ltr"
                  className="font-display text-2xl font-extrabold tracking-tight text-[#7D1642] sm:text-4xl"
                >
                  {CLINIC_INFO.brandName}
                </p>
                <p
                  dir="ltr"
                  className="mt-1 text-xs font-semibold tracking-wide text-[#D85582] sm:text-sm"
                >
                  {CLINIC_INFO.brandSub} · Candela GentleLase 2025
                </p>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-[#5C3A48] sm:text-sm">
                  {CLINIC_INFO.addressShort}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-center gap-1.5 sm:items-end">
              <span dir="ltr" className="font-mono-tabular text-lg font-extrabold text-[#7D1642] sm:text-xl">
                010 2428 0500
              </span>
              <span dir="ltr" className="font-mono-tabular text-lg font-extrabold text-[#7D1642] sm:text-xl">
                011 4960 0652
              </span>
              <span className="mt-0.5 text-xs font-medium text-[#6E4A59]">
                اتصال وواتساب — فرع الهرم
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#B81D38] sm:text-sm">
              فيديوهات حقيقية من داخل العيادة
            </p>
            <h2 className="text-balance mt-2 font-display text-[clamp(1.65rem,3.1vw,2.45rem)] font-bold leading-[1.25] tracking-tight text-[#340E1F]">
              شاهدي التجربة والتعقيم بنفسكِ
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#6E4A59]">
            مقاطع مصوّرة مباشرة من{' '}
            <span dir="ltr" className="font-semibold">
              {CLINIC_INFO.brandName}
            </span>{' '}
            توضّح جهاز Candela GentleLase 2025، خطوات التعقيم، وأهم العروض.
          </p>
        </div>

        {/* 3 Real Clinic 9:16 Videos */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {CLINIC_REELS.map((reel) => {
            const isPlaying = playingId === reel.id;
            return (
              <article
                key={reel.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#E8CFD9] bg-white shadow-sm"
              >
                <div className="relative aspect-[9/16] w-full bg-[#2E0919]">
                  <video
                    ref={(el) => {
                      videoRefs.current[reel.id] = el;
                    }}
                    src={`${reel.src}#t=0.5`}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => {
                      Object.entries(videoRefs.current).forEach(([id, el]) => {
                        if (id !== reel.id && el && !el.paused) {
                          el.pause();
                        }
                      });
                      setPlayingId(reel.id);
                    }}
                    onPause={() => {
                      if (playingId === reel.id) setPlayingId(null);
                    }}
                    onEnded={() => {
                      if (playingId === reel.id) setPlayingId(null);
                    }}
                    className="h-full w-full object-cover"
                  />

                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={() => handlePlay(reel.id)}
                      className="absolute inset-0 flex cursor-pointer items-center justify-center bg-[#2E0919]/20 transition-colors hover:bg-[#2E0919]/10"
                      aria-label={`تشغيل فيديو: ${reel.title}`}
                    >
                      <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFE082]/90 bg-[#B81D38]/92 text-white shadow-lg transition-transform duration-150 hover:scale-105">
                        <Play className="mr-[-2px] h-7 w-7 fill-current" />
                      </span>
                    </button>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6E4A59]">
                    <span dir="ltr" className="font-semibold text-[#7D1642]">
                      {CLINIC_INFO.brandName}
                    </span>
                    <span className="font-mono-tabular">{reel.duration}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#340E1F]">
                    {reel.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-[1.7] text-[#6E4A59] sm:text-sm">
                    {reel.subtitle}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Official Posters Quick Gallery */}
        <div className="mt-12 sm:mt-14">
          <h3 className="font-display text-lg font-bold text-[#340E1F] sm:text-xl">
            بوسترات العروض الرسمية
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {CLINIC_GALLERY.map((poster) => (
              <button
                key={poster.id}
                type="button"
                onClick={() => setLightbox(poster)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E8CFD9] bg-white text-start transition-colors hover:border-[#B81D38]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#FCEEF2]">
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <p className="font-display text-sm font-bold text-[#340E1F]">
                    {poster.title}
                  </p>
                  <p className="mt-1 text-xs text-[#6E4A59]">{poster.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible image lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E0919]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-lg overflow-hidden rounded-2xl bg-white p-2 sm:p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute left-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#340E1F]/85 text-white transition-colors hover:bg-[#340E1F]"
              aria-label="إغلاق الصورة"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              referrerPolicy="no-referrer"
              className="max-h-[76vh] w-full rounded-xl object-contain"
            />
            <div className="px-2 pb-1 pt-3 text-center">
              <p className="font-display text-sm font-bold text-[#340E1F]">
                {lightbox.title}
              </p>
              <p className="mt-0.5 text-xs text-[#6E4A59]">{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
