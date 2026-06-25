import React from 'react';

const LensIcon = ({ size = 48 }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <radialGradient id="ilw-lens-fill" cx="35%" cy="30%" r="72%">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.18" />
                <stop offset="55%" stopColor="#22d3ee" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#0e7490" stopOpacity="0.03" />
            </radialGradient>

            <radialGradient id="ilw-center-dot" cx="32%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="45%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#0891b2" />
            </radialGradient>

            <linearGradient id="ilw-ring-grad" x1="10%" y1="0%" x2="90%" y2="100%">
                <stop offset="0%" stopColor="#67e8f9" />
                <stop offset="50%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#0891b2" />
            </linearGradient>

            <linearGradient id="ilw-outer-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#0891b2" stopOpacity="0.1" />
            </linearGradient>

            <filter id="ilw-glow-dot" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
                <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>

            <filter id="ilw-ring-glow" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" result="blur" />
                <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>

        {/* Outermost decorative dashed ring */}
        <circle
            cx="30" cy="30" r="28"
            stroke="url(#ilw-outer-grad)"
            strokeWidth="0.75"
            fill="none"
            strokeDasharray="2.5 4.5"
            opacity="0.6"
        />

        {/* Main lens ring */}
        <circle
            cx="30" cy="30" r="23"
            stroke="url(#ilw-ring-grad)"
            strokeWidth="1.5"
            fill="none"
            opacity="0.85"
            filter="url(#ilw-ring-glow)"
        />

        {/* Aperture tick marks — 6 positions at 60° intervals */}
        {/* 12 o'clock */}
        <line x1="30" y1="7" x2="30" y2="11.5" stroke="#22d3ee" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        {/* 2 o'clock */}
        <line x1="49.9" y1="18.5" x2="46.3" y2="20.6" stroke="#22d3ee" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        {/* 4 o'clock */}
        <line x1="49.9" y1="41.5" x2="46.3" y2="39.4" stroke="#22d3ee" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        {/* 6 o'clock */}
        <line x1="30" y1="53" x2="30" y2="48.5" stroke="#22d3ee" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        {/* 8 o'clock */}
        <line x1="10.1" y1="41.5" x2="13.7" y2="39.4" stroke="#22d3ee" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        {/* 10 o'clock */}
        <line x1="10.1" y1="18.5" x2="13.7" y2="20.6" stroke="#22d3ee" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />

        {/* Inner lens glass — fill + ring */}
        <circle cx="30" cy="30" r="14" fill="url(#ilw-lens-fill)" />
        <circle
            cx="30" cy="30" r="14"
            stroke="url(#ilw-ring-grad)"
            strokeWidth="1.5"
            fill="none"
            opacity="0.95"
        />

        {/* Lens reflection arc — primary highlight */}
        <path
            d="M 20.5 24.5 Q 23.5 17.5 29.5 19.5"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            opacity="0.32"
            strokeLinecap="round"
        />

        {/* Secondary reflection dot */}
        <circle cx="23" cy="23.5" r="1.8" fill="white" opacity="0.22" />

        {/* Center dot with glow */}
        <circle cx="30" cy="30" r="4" fill="url(#ilw-center-dot)" filter="url(#ilw-glow-dot)" />
        <circle cx="30" cy="30" r="4" stroke="#67e8f9" strokeWidth="0.75" fill="none" opacity="0.5" />

        {/* Center micro-highlight */}
        <circle cx="28.5" cy="28.5" r="1.2" fill="white" opacity="0.45" />
    </svg>
);

const Logo = ({
    iconSize = 48,
    showText = true,
    className = '',
    textClassName = '',
}) => {
    const nameFontSize = Math.round(iconSize * 0.42);
    const subFontSize = Math.round(iconSize * 0.172);
    const gap = Math.round(iconSize * 0.25);

    return (
        <div className={`flex items-center select-none ${className}`} style={{ gap }}>
            <LensIcon size={iconSize} />
            {showText && (
                <div className={`flex flex-col ${textClassName}`} style={{ lineHeight: 1.15 }}>
                    <span
                        className="font-display font-bold tracking-tight"
                        style={{
                            fontSize: nameFontSize,
                            color: '#f0f9ff',
                            letterSpacing: '-0.025em',
                        }}
                    >
                        Indian Lens
                    </span>
                    <span
                        className="font-body font-semibold uppercase"
                        style={{
                            fontSize: subFontSize,
                            color: '#22d3ee',
                            letterSpacing: '0.32em',
                            marginTop: 1,
                        }}
                    >
                        Wholesale
                    </span>
                </div>
            )}
        </div>
    );
};

export { LensIcon };
export default Logo;
