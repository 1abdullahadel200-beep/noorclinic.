export function SantaHatIcon({ className = 'h-14 w-16' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="santaRed" x1="12" y1="14" x2="72" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E62646" />
          <stop offset="60%" stopColor="#C11532" />
          <stop offset="100%" stopColor="#8E0E24" />
        </linearGradient>
      </defs>
      {/* Classic plush red Santa hat body */}
      <path
        d="M14 54C16 26 33 8 53 11C67 13 74 25 77 42L62 46C59 34 52 27 45 28C37 29 33 40 32 54H14Z"
        fill="url(#santaRed)"
      />
      <path
        d="M24 51C25 32 37 16 53 16C56 16 59 17 61 19C50 19 38 28 34 51H24Z"
        fill="#F04560"
        fillOpacity="0.6"
      />
      {/* Delicate gold trim highlight */}
      <path
        d="M52 13C61 15 68 22 72 36"
        stroke="#FFE082"
        strokeOpacity="0.7"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Fluffy white hat brim */}
      <rect x="6" y="49" width="58" height="16" rx="8" fill="#FFFDFB" />
      <rect x="6" y="49" width="58" height="16" rx="8" stroke="#F0D7DF" strokeWidth="1.5" />
      {/* Pom-pom */}
      <circle cx="71" cy="46" r="9.5" fill="#FFFDFB" stroke="#F0D7DF" strokeWidth="1.5" />
    </svg>
  );
}

export function FestiveGarland() {
  const bulbs = [
    { x: 40, y: 12, color: '#FFE082' },
    { x: 105, y: 18, color: '#FF708D' },
    { x: 170, y: 13, color: '#FFE082' },
    { x: 235, y: 18, color: '#FFFFFF' },
    { x: 300, y: 13, color: '#FFE082' },
    { x: 365, y: 18, color: '#FF708D' },
    { x: 430, y: 12, color: '#FFE082' },
    { x: 495, y: 18, color: '#FFFFFF' },
    { x: 560, y: 13, color: '#FFE082' },
  ];

  return (
    <svg
      viewBox="0 0 600 28"
      preserveAspectRatio="none"
      className="pointer-events-none block h-6 w-full"
      aria-hidden="true"
    >
      <path
        d="M0 6 Q 55 20 105 14 T 235 14 T 365 14 T 495 14 T 600 6"
        stroke="#FFE082"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        fill="none"
      />
      {bulbs.map((b, i) => (
        <g key={i}>
          <circle cx={b.x} cy={b.y} r="6.5" fill={b.color} fillOpacity="0.24" />
          <circle cx={b.x} cy={b.y} r="3" fill={b.color} />
        </g>
      ))}
    </svg>
  );
}

export function FestiveBellCluster({ className = 'h-6 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 10C12 6 7 8 4 13C9 14 14 13 18 10Z" fill="#32935E" />
      <path d="M18 10C24 6 29 8 32 13C27 14 22 13 18 10Z" fill="#32935E" />
      <circle cx="18" cy="11" r="3.4" fill="#FFE082" />
      <circle cx="14.5" cy="9.5" r="2" fill="#E62646" />
      <circle cx="21.5" cy="9.5" r="2" fill="#E62646" />
      <path d="M11 23L15.5 14H19L15.5 24.5L11 23Z" fill="#FFE082" />
      <path d="M25 23L20.5 14H17L20.5 24.5L25 23Z" fill="#E5B64A" />
      <circle cx="12.8" cy="24.6" r="1.7" fill="#FFF7D6" />
      <circle cx="23.2" cy="24.6" r="1.7" fill="#FFF7D6" />
    </svg>
  );
}

const FLAKES = [
  { left: '6%', size: 6, dur: '9.5s', delay: '0s' },
  { left: '14%', size: 4, dur: '12s', delay: '-4s' },
  { left: '24%', size: 7, dur: '10.5s', delay: '-2s' },
  { left: '36%', size: 5, dur: '13s', delay: '-6s' },
  { left: '48%', size: 4, dur: '11s', delay: '-3s' },
  { left: '59%', size: 6, dur: '9.8s', delay: '-5s' },
  { left: '70%', size: 5, dur: '12.5s', delay: '-1s' },
  { left: '81%', size: 7, dur: '10.2s', delay: '-7s' },
  { left: '91%', size: 4, dur: '11.8s', delay: '-2.5s' },
];

export function FestiveSnow() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {FLAKES.map((flake, index) => (
        <span
          key={index}
          className="snow-flake absolute top-0 rounded-full"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            backgroundColor: index % 3 === 0 ? '#FFE082' : '#FFFFFF',
            boxShadow:
              index % 3 === 0
                ? '0 0 8px rgba(255, 224, 130, 0.65)'
                : '0 0 6px rgba(255, 255, 255, 0.8)',
            animationDuration: flake.dur,
            animationDelay: flake.delay,
          }}
        />
      ))}
    </div>
  );
}
