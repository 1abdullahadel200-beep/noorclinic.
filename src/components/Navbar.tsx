import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { NoorLogo } from './NoorLogo';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#offers', label: 'الأسعار والعروض' },
  { href: '#reels', label: 'الفيديو' },
  { href: '#technology', label: 'الجهاز' },
  { href: '#booking', label: 'الموقع والحجز' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#EBCAD8] bg-[#FDF6F4]/95 backdrop-blur-md'
          : 'border-b border-[#EDD7E0]/70 bg-[#FDF6F4]/92 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line English brand wordmark — strictly NOOR Clinic */}
        <a
          href="#hero"
          dir="ltr"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-base font-extrabold tracking-tight text-[#7D1642] sm:text-lg"
        >
          <NoorLogo className="h-9 w-9 sm:h-10 sm:w-10" />
          <span>{CLINIC_INFO.brandName}</span>
        </a>

        {/* Zone 2: 4 concise single-line links */}
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="التنقل الرئيسي"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 text-sm font-medium text-[#6E4A59] transition-colors hover:border-[#B81D38] hover:text-[#7D1642]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-[#B81D38] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#8E152B] sm:inline-flex"
          >
            احجزي جلستكِ
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#EDD7E0] bg-white text-[#7D1642] transition-colors hover:bg-[#F9EBF0] md:hidden"
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[#EDD7E0] bg-[#FDF6F4] px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="قائمة الجوال">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[#340E1F] transition-colors hover:bg-[#F9EBF0] hover:text-[#7D1642]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onBookClick();
              }}
              className="mt-2 min-h-[46px] w-full cursor-pointer rounded-full bg-[#B81D38] px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              احجزي جلستكِ الآن
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
