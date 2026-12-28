import { ExternalLink, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { NoorLogo } from './NoorLogo';

export function Footer() {
  return (
    <footer className="w-full bg-[#340E1F] pb-24 text-white/85 sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-white/15 pb-8 text-center sm:flex-row sm:text-start">
          <a
            href="#hero"
            dir="ltr"
            className="inline-flex items-center gap-3 font-display text-lg font-extrabold text-white"
          >
            <NoorLogo className="h-10 w-10 border-white/25" />
            <span>{CLINIC_INFO.brandName}</span>
          </a>

          <nav
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-sm"
            aria-label="روابط التذييل"
          >
            <a href="#offers" className="transition-colors hover:text-[#FFE082]">
              الأسعار والعروض
            </a>
            <a href="#reels" className="transition-colors hover:text-[#FFE082]">
              الفيديو
            </a>
            <a href="#technology" className="transition-colors hover:text-[#FFE082]">
              الجهاز
            </a>
            <a href="#booking" className="transition-colors hover:text-[#FFE082]">
              الموقع والحجز
            </a>
            <a
              href={CLINIC_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#FFE082]"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>الخريطة</span>
            </a>
            <a
              href={CLINIC_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE082]/55 bg-white/10 px-3.5 py-1.5 font-semibold text-[#FFF4D0] transition-colors hover:bg-[#B81D38] hover:text-white"
            >
              <span>Facebook</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-xs text-white/75 sm:flex-row sm:text-start">
          <p>{CLINIC_INFO.addressShort}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${CLINIC_INFO.phones[0].tel}`}
              dir="ltr"
              className="font-mono-tabular transition-colors hover:text-white"
            >
              {CLINIC_INFO.phones[0].display}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`tel:${CLINIC_INFO.phones[1].tel}`}
              dir="ltr"
              className="font-mono-tabular transition-colors hover:text-white"
            >
              {CLINIC_INFO.phones[1].display}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
