import { useState } from 'react';
import { CLINIC_INFO } from '../data/clinicData';

interface NoorLogoProps {
  className?: string;
}

export function NoorLogo({ className = 'h-10 w-10' }: NoorLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-[#FDF6F4] font-display text-xs font-extrabold tracking-tight text-[#D85582] ${className}`}
      >
        NOOR
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#EDD7E0] bg-[#FAF3E8] ${className}`}
    >
      {/* Clean square crop of the clinic's official cream logo screenshot (720x1604 -> center 720x720) */}
      <img
        src={CLINIC_INFO.logoScreenshot}
        alt="NOOR Clinic logo"
        onError={() => setFailed(true)}
        referrerPolicy="no-referrer"
        className="h-full w-full scale-[1.06] object-cover object-center"
      />
    </span>
  );
}
