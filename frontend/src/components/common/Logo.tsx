import React from 'react';

interface LogoProps {
  compact?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ compact = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#7357FF] shadow-md shadow-[#7357FF]/25">
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M6.5 21.5V6.5h4.1l6.8 9.2V6.5h4.1v15h-4.1l-6.8-9.2v9.2H6.5z"
            fill="#FFFDF8"
          />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-[#FFD84D] ring-2 ring-surface" />
      </span>
      {!compact && (
        <span className="font-display text-xl font-extrabold tracking-tight text-ink">
          NEX<span className="text-[#7357FF]">ORA</span>
        </span>
      )}
    </span>
  );
};
