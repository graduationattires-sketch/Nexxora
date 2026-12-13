import React from 'react';

interface GarmentIllustrationProps {
  variant: string;
  className?: string;
}

/**
 * Architectural garment technical-flat plates displayed for categories or products
 * prior to uploading custom studio photography in the Admin Dashboard.
 */
export function GarmentIllustration({ variant, className = '' }: GarmentIllustrationProps) {
  const stroke = '#113128';
  const fillSoft = '#e2ddd1';
  const accentFill = '#2e6b56';

  return (
    <div
      className={`w-full h-full flex items-center justify-center bg-[var(--color-stone)] select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 240 180"
        className="w-4/5 h-4/5 max-w-[200px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle technical grid reference frame */}
        <rect x="20" y="14" width="200" height="152" rx="8" stroke="#cfc8b8" strokeWidth="1" strokeDasharray="3 3" />

        {variant === 'hoodie' && (
          <g stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M86 38 C86 24 154 24 154 38 L178 52 L194 106 L172 114 L162 76 L162 146 L78 146 L78 76 L68 114 L46 106 L62 52 Z" fill={fillSoft} />
            <path d="M96 36 C104 52 136 52 144 36" />
            <path d="M92 104 L148 104 L154 134 L86 134 Z" strokeDasharray="3 2" />
            <line x1="112" y1="48" x2="112" y2="70" />
            <line x1="128" y1="48" x2="128" y2="70" />
            <line x1="78" y1="138" x2="162" y2="138" />
          </g>
        )}

        {variant === 'jacket' && (
          <g stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M92 34 L148 34 L176 48 L192 108 L170 116 L160 76 L160 146 L80 146 L80 76 L70 116 L48 108 L64 48 Z" fill="#233730" />
            <path d="M92 34 L106 50 L120 42 L134 50 L148 34" fill="#182722" />
            <line x1="120" y1="42" x2="120" y2="146" stroke="#d9d3c5" strokeWidth="1.5" />
            <rect x="88" y="72" width="22" height="22" rx="2" stroke="#d9d3c5" strokeWidth="1.2" />
            <rect x="130" y="72" width="22" height="22" rx="2" stroke="#d9d3c5" strokeWidth="1.2" />
            <rect x="88" y="106" width="22" height="24" rx="2" stroke="#d9d3c5" strokeWidth="1.2" />
            <rect x="130" y="106" width="22" height="24" rx="2" stroke="#d9d3c5" strokeWidth="1.2" />
          </g>
        )}

        {variant === 'trousers' && (
          <g stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M84 30 L156 30 L166 150 L132 150 L120 78 L108 150 L74 150 Z" fill="#c7b292" />
            <line x1="83" y1="42" x2="157" y2="42" />
            <line x1="120" y1="42" x2="120" y2="74" />
            <line x1="94" y1="42" x2="86" y2="62" strokeDasharray="2 2" />
            <line x1="146" y1="42" x2="154" y2="62" strokeDasharray="2 2" />
            <line x1="100" y1="30" x2="100" y2="42" />
            <line x1="140" y1="30" x2="140" y2="42" />
          </g>
        )}

        {variant === 'activewear' && (
          <g stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M98 30 L142 30 L172 48 L192 108 L170 116 L158 76 L158 146 L82 146 L82 76 L70 116 L48 108 L68 48 Z" fill="#1e2422" />
            <path d="M98 30 L142 30 L138 42 L102 42 Z" fill={accentFill} />
            <line x1="120" y1="42" x2="120" y2="76" stroke="#cbd5d0" strokeWidth="1.8" />
            <path d="M86 58 L94 146" stroke="#455650" strokeDasharray="3 2" />
            <path d="M154 58 L146 146" stroke="#455650" strokeDasharray="3 2" />
          </g>
        )}

        {(variant === 'school-uniform' || variant === 'corporate-uniform') && (
          <g stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            <path
              d="M94 32 L146 32 L174 48 L190 106 L168 114 L158 74 L158 146 L82 146 L82 74 L72 114 L50 106 L66 48 Z"
              fill={variant === 'school-uniform' ? '#1f3044' : '#2f453d'}
            />
            <path d="M104 32 L120 74 L136 32" fill="#f7f5f0" />
            <path d="M116 40 L124 40 L122 68 L120 72 L118 68 Z" fill={accentFill} stroke="none" />
            <rect x="132" y="68" width="16" height="16" rx="2" stroke="#f7f5f0" strokeWidth="1.2" />
          </g>
        )}

        {variant === 'hospitality' && (
          <g stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M96 34 L144 34 L144 62 L160 76 L162 148 L78 148 L80 76 L96 62 Z" fill={accentFill} />
            <path d="M96 34 C96 52 144 52 144 34" fill="none" />
            <rect x="94" y="96" width="52" height="28" rx="2" fill="#1d4b3b" stroke="#f7f5f0" strokeWidth="1.3" />
            <line x1="120" y1="96" x2="120" y2="124" stroke="#f7f5f0" strokeWidth="1.2" />
          </g>
        )}

        {variant === 'institutional' && (
          <g stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M94 34 L146 34 L174 50 L188 86 L166 96 L156 74 L156 146 L84 146 L84 74 L74 96 L52 86 L66 50 Z" fill={accentFill} />
            <path d="M102 34 L120 46 L138 34" fill="#f7f5f0" />
            <circle cx="138" cy="70" r="8" fill="#f7f5f0" strokeWidth="1.4" />
            <line x1="120" y1="46" x2="120" y2="74" stroke="#f7f5f0" />
          </g>
        )}

        {(variant === 'polo' ||
          variant === 'shirt' ||
          variant === 'private-label' ||
          variant === 'custom-spec' ||
          ![
            'hoodie',
            'jacket',
            'trousers',
            'activewear',
            'school-uniform',
            'corporate-uniform',
            'hospitality',
            'institutional',
          ].includes(variant)) && (
          <g stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M94 34 L146 34 L174 50 L188 86 L164 96 L156 74 L156 146 L84 146 L84 74 L76 96 L52 86 L66 50 Z" fill={fillSoft} />
            <path d="M98 34 L112 52 L120 44 L128 52 L142 34" fill="#ffffff" />
            <line x1="120" y1="44" x2="120" y2="78" />
            <circle cx="120" cy="56" r="1.6" fill={stroke} />
            <circle cx="120" cy="68" r="1.6" fill={stroke} />
            <rect x="92" y="128" width="24" height="10" rx="1" strokeDasharray="2 2" strokeWidth="1.2" />
          </g>
        )}
      </svg>
    </div>
  );
}
