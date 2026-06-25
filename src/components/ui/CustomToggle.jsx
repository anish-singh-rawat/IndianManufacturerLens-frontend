import React from 'react';

const CustomToggle = ({ options = [], value, onChange, label, containerClassName = '' }) => {
    return (
        <div className={`flex items-center gap-2 ${containerClassName}`}>
            {label && (
                <label className="block text-xs whitespace-nowrap font-semibold uppercase tracking-widest px-1" style={{ color: 'var(--primary-glow)' }}>
                    {label}
                </label>
            )}
            <div className="flex p-1 w-full rounded-2xl" style={{ background: 'oklch(1 0 0 / 6%)', border: '1px solid var(--border)' }}>
                {options.map((option) => {
                    const isActive = value === option.value;
                    return (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => onChange(option.value)}
                            className="flex-1 py-2.5 px-4 rounded-xl whitespace-nowrap text-xs font-semibold uppercase tracking-wider transition-all duration-200"
                            style={{
                                background: isActive
                                    ? 'linear-gradient(135deg, var(--primary) 0%, color-mix(in oklab, var(--primary-glow) 60%, var(--primary)) 100%)'
                                    : 'transparent',
                                color: isActive ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                                boxShadow: isActive ? '0 4px 12px -4px color-mix(in oklab, var(--primary) 50%, transparent)' : 'none',
                                transform: isActive ? 'scale(1.02)' : 'scale(1)',
                            }}
                        >
                            {option.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default CustomToggle;
