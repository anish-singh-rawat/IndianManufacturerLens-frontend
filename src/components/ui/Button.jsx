import React from 'react';

const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '', disabled, ...props }) => {
    const base = "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "shadow-glow hover:opacity-90 active:scale-95",
        outlined: "hover:opacity-80 active:scale-95",
        ghost: "hover:opacity-70 active:scale-95",
    };

    const inlineStyles = {
        primary: {
            background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in oklab, var(--primary-glow) 60%, var(--primary)) 100%)',
            color: 'var(--primary-foreground)',
        },
        outlined: {
            background: 'transparent',
            border: '1px solid color-mix(in oklab, var(--primary-glow) 40%, transparent)',
            color: 'var(--primary-glow)',
        },
        ghost: {
            background: 'color-mix(in oklab, var(--primary) 15%, transparent)',
            color: 'var(--primary-glow)',
        },
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${base} ${variants[variant] || variants.primary} ${className}`}
            style={inlineStyles[variant] || inlineStyles.primary}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
