import { CLINIC_INFO } from '../data/clinicData';

export function FloatingWhatsApp() {
  const href = `https://wa.me/${CLINIC_INFO.whatsappDefault}?text=${encodeURIComponent(
    `مرحباً ${CLINIC_INFO.brandName}، أرغب في حجز موعد أو الاستفسار عن عروض السنة الجديدة 2027.`
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="احجزي عبر واتساب"
      title="تواصلي عبر واتساب"
      className="fixed bottom-5 left-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-white shadow-[0_8px_26px_rgba(18,140,126,0.45)] transition-transform duration-150 hover:scale-110 active:scale-95"
      style={{
        background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
      }}
    >
      {/* Crisp official-style WhatsApp speech-bubble + phone glyph */}
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 fill-white"
        aria-hidden="true"
      >
        <path d="M16.01 3C9.38 3 4 8.37 4 15c0 2.34.68 4.61 1.96 6.56L4.2 28.1a.9.9 0 0 0 1.1 1.1l6.43-1.74A11.95 11.95 0 0 0 16.01 27C22.63 27 28 21.63 28 15S22.63 3 16.01 3Zm0 21.85a9.8 9.8 0 0 1-5-1.36l-.36-.21-3.82 1.03 1.02-3.72-.23-.38A9.85 9.85 0 1 1 16.01 24.85Zm5.41-7.37c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.16c-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.48 1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34Z" />
      </svg>
    </a>
  );
}
