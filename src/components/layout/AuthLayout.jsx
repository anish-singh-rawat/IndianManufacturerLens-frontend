import React from 'react';
import { Outlet } from 'react-router-dom';
import logo from '../../assets/logo.png';
import futuristicBg from '../../assets/futuristic-bg.png';

const AuthLayout = () => {
    return (
        <div className="min-h-screen flex flex-col overflow-hidden" style={{ background: 'var(--background)' }}>
            {/* Grid backdrop */}
            <div className="pointer-events-none fixed inset-0 grid-bg opacity-40 -z-10" />
            {/* Glow orbs */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div className="absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full blur-[140px] animate-pulse-glow"
                    style={{ background: 'color-mix(in oklab, var(--primary-glow) 18%, transparent)' }} />
                <div className="absolute bottom-[-20%] left-[-10%] h-[360px] w-[360px] rounded-full blur-[140px] animate-float-slow"
                    style={{ background: 'color-mix(in oklab, var(--primary) 15%, transparent)' }} />
            </div>

            {/* Header */}
            <header className="relative z-20 w-full px-6 py-4 flex items-center justify-between border-b"
                style={{ borderColor: 'var(--border)', backdropFilter: 'blur(12px)' }}>
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl flex items-center justify-center shadow-glow"
                        style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-glow) 100%)' }}>
                        <img src={logo} alt="Logo" className="h-6 brightness-0 invert" />
                    </div>
                    <span className="font-display font-bold text-xl tracking-tight" style={{ color: 'var(--foreground)' }}>
                        Digi<span style={{ color: 'var(--primary-glow)' }}>Optics</span>
                    </span>
                </div>
                <div className="hidden md:flex items-center gap-4">
                    <div className="h-px w-16 rounded-full" style={{ background: 'linear-gradient(to right, var(--primary-glow), transparent)' }} />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.4em]" style={{ color: 'var(--muted-foreground)' }}>
                        Enterprise v4.0
                    </span>
                </div>
            </header>

            {/* Main split */}
            <main className="flex-1 flex flex-col md:flex-row relative">
                {/* Left visual panel */}
                <div className="hidden md:flex w-1/2 relative items-center justify-center p-12 overflow-hidden">
                    <div className="relative z-10 w-full h-full max-w-2xl">
                        <img
                            src={futuristicBg}
                            alt="Indian Lens Wholesale"
                            className="w-full h-full object-cover rounded-3xl shadow-elegant skew-x-1 -rotate-2"
                            style={{ border: '1px solid var(--border)' }}
                        />
                        <div className="absolute bottom-10 left-10 p-8 glass-strong rounded-3xl max-w-sm"
                            style={{ borderLeft: '4px solid var(--primary-glow)' }}>
                            <h2 className="font-display font-bold text-2xl mb-2" style={{ color: 'var(--foreground)' }}>
                                Precision Optics Manufacturing
                            </h2>
                            <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                                Experience the future of lens processing with our AI-driven ERP ecosystem.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right form panel */}
                <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-12 relative">
                    <div className="w-full max-w-md">
                        <div className="absolute inset-0 blur-[80px] -z-10 rounded-full"
                            style={{ background: 'color-mix(in oklab, var(--primary) 5%, transparent)' }} />
                        <div className="glass-strong rounded-3xl p-10 md:p-12 shadow-elegant relative overflow-hidden">
                            <div className="absolute -top-12 -right-12 w-24 h-24 rotate-45 opacity-10 rounded-sm"
                                style={{ background: 'var(--primary-glow)' }} />
                            <Outlet />
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="relative z-20 w-full py-5 px-12 flex justify-between items-center border-t"
                style={{ borderColor: 'var(--border)', backdropFilter: 'blur(12px)', color: 'var(--muted-foreground)' }}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em]">© 2026 Indian Lens Wholesale. All Rights Reserved.</p>
                <div className="hidden md:flex gap-8 text-[10px] font-semibold uppercase tracking-[0.2em]">
                    <a href="#" className="transition-colors hover:text-[var(--primary-glow)]">Privacy Policy</a>
                    <a href="#" className="transition-colors hover:text-[var(--primary-glow)]">System Status</a>
                </div>
            </footer>
        </div>
    );
};

export default AuthLayout;
