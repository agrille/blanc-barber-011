import React from 'react';

interface OrnamentProps {
  className?: string;
}

/**
 * Symmetrical fine-line blackwork ornamental wing/dagger divider
 * inspired by delicate neck & forearm tattoo geometry.
 */
export const SigilDivider: React.FC<OrnamentProps & { light?: boolean }> = ({
  className = '',
  light = false,
}) => {
  const stroke = light ? 'rgba(243,241,236,0.55)' : 'rgba(10,10,10,0.45)';
  const accent = light ? '#F3F1EC' : '#0A0A0A';
  return (
    <div className={`w-full flex items-center justify-center ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 640 36"
        className="w-full max-w-3xl h-8 overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Hairline wings */}
        <line x1="0" y1="18" x2="256" y2="18" stroke={stroke} strokeWidth="0.9" />
        <line x1="384" y1="18" x2="640" y2="18" stroke={stroke} strokeWidth="0.9" />

        {/* Left delicate leaf/blade filigree */}
        <path
          d="M256 18 C272 18 282 10 296 10 C288 18 288 18 296 26 C282 26 272 18 256 18 Z"
          stroke={accent}
          strokeWidth="0.95"
        />
        <path
          d="M232 18 L244 13 L249 18 L244 23 Z"
          stroke={stroke}
          strokeWidth="0.85"
        />

        {/* Right delicate leaf/blade filigree */}
        <path
          d="M384 18 C368 18 358 10 344 10 C352 18 352 18 344 26 C358 26 368 18 384 18 Z"
          stroke={accent}
          strokeWidth="0.95"
        />
        <path
          d="M408 18 L396 13 L391 18 L396 23 Z"
          stroke={stroke}
          strokeWidth="0.85"
        />

        {/* Center ornamental fine-line star/blade */}
        <path
          d="M320 2 L324 14 L336 18 L324 22 L320 34 L316 22 L304 18 L316 14 Z"
          stroke={accent}
          strokeWidth="1.05"
        />
        <circle cx="320" cy="18" r="2.2" fill="#C81E1E" />
      </svg>
    </div>
  );
};

/**
 * Minimal 4-point fine-line star / razor spark glyph.
 */
export const RazorStar: React.FC<OrnamentProps & { filled?: boolean }> = ({
  className = 'w-4 h-4',
  filled = false,
}) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth={1.1}
    aria-hidden="true"
  >
    <path d="M12 1 L14.2 9.8 L23 12 L14.2 14.2 L12 23 L9.8 14.2 L1 12 L9.8 9.8 Z" />
  </svg>
);

/**
 * Rotating circular tattoo/editorial stamp badge.
 */
export const InkStamp: React.FC<{ text: string; className?: string; light?: boolean }> = ({
  text,
  className = 'w-28 h-28',
  light = false,
}) => {
  const color = light ? '#F3F1EC' : '#0A0A0A';
  const id = React.useId().replace(/:/g, '');
  return (
    <div className={`relative select-none pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
        <defs>
          <path
            id={`circle-${id}`}
            d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <circle cx="60" cy="60" r="54" stroke={color} strokeWidth="0.7" fill="none" strokeDasharray="2 3" opacity="0.55" />
        <text
          fill={color}
          fontSize="8.8"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2.4"
        >
          <textPath href={`#circle-${id}`}>{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none">
          <path
            d="M18 3 L20.8 15.2 L33 18 L20.8 20.8 L18 33 L15.2 20.8 L3 18 L15.2 15.2 Z"
            stroke={color}
            strokeWidth="1"
          />
          <circle cx="18" cy="18" r="2.2" fill="#C81E1E" />
        </svg>
      </div>
    </div>
  );
};

/**
 * Architectural / photo-proof corner registration marks.
 */
export const CornerMarks: React.FC<{ light?: boolean; size?: string }> = ({
  light = false,
  size = 'w-3.5 h-3.5',
}) => {
  const borderClass = light ? 'border-[#F3F1EC]/70' : 'border-[#0A0A0A]/60';
  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 left-2.5 ${size} border-t border-l ${borderClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 right-2.5 ${size} border-t border-r ${borderClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 left-2.5 ${size} border-b border-l ${borderClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 right-2.5 ${size} border-b border-r ${borderClass}`}
      />
    </>
  );
};
