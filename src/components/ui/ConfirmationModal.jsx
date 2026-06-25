import React from 'react';
import { Icon } from '@iconify/react';
import Button from './Button';

const ConfirmationModal = ({ isOpen, onClose, onConfirm, title = "Are you sure?", message = "This action cannot be undone.", confirmText = "Delete", cancelText = "Cancel", type = "danger", loading = false, children }) => {
    if (!isOpen) return null;

    const themes = {
        danger: {
            icon: "mdi:alert-circle",
            iconColor: 'oklch(0.65 0.22 25)',
            bgColor: 'oklch(0.65 0.22 25 / 12%)',
            btnStyle: { background: 'oklch(0.65 0.22 25)', color: '#fff' },
            btnHover: 'hover:opacity-90',
        },
        warning: {
            icon: "mdi:alert-outline",
            iconColor: 'oklch(0.8 0.16 80)',
            bgColor: 'oklch(0.8 0.16 80 / 12%)',
            btnStyle: { background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-glow) 100%)', color: 'var(--primary-foreground)' },
            btnHover: 'hover:opacity-90',
        },
        info: {
            icon: "mdi:information-outline",
            iconColor: 'oklch(0.68 0.13 205)',
            bgColor: 'oklch(0.68 0.13 205 / 12%)',
            btnStyle: { background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-glow) 100%)', color: 'var(--primary-foreground)' },
            btnHover: 'hover:opacity-90',
        },
    };
    const theme = themes[type] || themes.danger;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm" style={{ background: 'oklch(0 0 0 / 60%)' }}>
            <div className="glass-strong rounded-3xl shadow-elegant w-full max-w-md overflow-hidden" onClick={(e) => e.stopPropagation()}>
                <div className="p-8 pb-6 flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6" style={{ background: theme.bgColor }}>
                        <Icon icon={theme.icon} className="text-4xl" style={{ color: theme.iconColor }} />
                    </div>
                    <h2 className="text-2xl font-display font-bold uppercase tracking-tight mb-2" style={{ color: 'var(--foreground)' }}>{title}</h2>
                    <p className="leading-relaxed px-4" style={{ color: 'var(--muted-foreground)' }}>{message}</p>
                    {children && <div className="w-full mt-6 px-4">{children}</div>}
                </div>
                <div className="flex gap-3 p-8 pt-2">
                    <Button variant="outlined" onClick={onClose} disabled={loading} className="flex-1">{cancelText}</Button>
                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className={`flex-1 py-2.5 px-6 font-semibold rounded-xl text-white transition-all focus:outline-none flex items-center justify-center gap-2 ${theme.btnHover} ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                        style={theme.btnStyle}
                    >
                        {loading && <Icon icon="mdi:loading" className="animate-spin text-xl" />}
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal;
