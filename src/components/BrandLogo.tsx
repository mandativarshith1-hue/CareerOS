import React from 'react';

export const BrandLogo: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} relative rounded-xl bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-400 p-[1.5px] shadow-lg shadow-cyan-500/20`}
      >
        <div className="w-full h-full rounded-[10px] bg-[#060913] flex items-center justify-center">
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <circle cx="16" cy="16" r="10" stroke="url(#cosGrad)" strokeWidth="2" strokeDasharray="4 2" />
            <circle cx="16" cy="16" r="4.5" fill="url(#cosGrad)" />
            <circle cx="24" cy="9" r="2.2" fill="#22d3ee" />
            <defs>
              <linearGradient id="cosGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop stopColor="#a78bfa" />
                <stop offset="0.5" stopColor="#60a5fa" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-bold tracking-tight text-white ${textSize}`}>
          Career<span className="bg-gradient-to-r from-violet-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent">OS</span>
        </span>
        {size !== 'sm' && (
          <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 mt-0.5">
            AI Career Companion
          </span>
        )}
      </div>
    </div>
  );
};
