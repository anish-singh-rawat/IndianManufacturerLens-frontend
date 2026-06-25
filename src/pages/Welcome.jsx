import React, { useEffect, useState } from 'react';
import { CheckCircle, ChevronRight } from 'lucide-react';
import logo from '../assets/logo.png';
import { useNavigate, useLocation } from 'react-router-dom';
import { PATHS } from '../routes/paths';

const Welcome = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [message] = useState(() => {
        if (location.state?.from === 'register') return 'User Registered Successfully!';
        if (location.state?.from === 'customer-register') return 'Registration Complete!';
        if (location.state?.from === 'login') return 'Login Successful!';
        return 'Welcome Back!';
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            const redirectPath = location.state?.from === 'register'
                ? PATHS.STAFF.LIST
                : location.state?.from === 'customer-register'
                    ? PATHS.CUSTOMER.LIST
                    : PATHS.ROOT;
            navigate(redirectPath);
        }, 5000);
        return () => clearTimeout(timer);
    }, [navigate, location]);

    return (
        <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--background)' }}>
            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div className="absolute top-1/4 right-1/4 h-[400px] w-[400px] rounded-full blur-[150px]"
                    style={{ background: 'color-mix(in oklab, var(--primary-glow) 15%, transparent)' }} />
                <div className="absolute bottom-1/4 left-1/4 h-[300px] w-[300px] rounded-full blur-[120px]"
                    style={{ background: 'color-mix(in oklab, var(--primary) 10%, transparent)' }} />
            </div>
            <div className="pointer-events-none fixed inset-0 grid-bg opacity-30 -z-10" />

            <div className="glass-strong rounded-3xl shadow-elegant p-14 max-w-2xl w-full text-center flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-primary rounded-t-3xl" />

                <div className="flex items-center gap-3 justify-center mb-6">
                    <img src={logo} alt="Indian Lens Wholesale" className="h-10 object-contain brightness-0 invert opacity-90" />
                </div>

                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-glow"
                    style={{ background: 'color-mix(in oklab, var(--primary) 20%, transparent)', border: '1px solid color-mix(in oklab, var(--primary-glow) 40%, transparent)' }}>
                    <CheckCircle className="w-8 h-8" style={{ color: 'var(--primary-glow)' }} />
                </div>

                <h1 className="text-2xl md:text-3xl font-display font-bold mb-3" style={{ color: 'var(--foreground)' }}>{message}</h1>
                <h2 className="text-lg md:text-xl font-medium" style={{ color: 'var(--muted-foreground)' }}>
                    Wishing you a <span style={{ color: 'var(--primary-glow)', fontWeight: 600 }}>Productive</span> Day!
                </h2>

                {location.state?.from === 'customer-register' ? (
                    <div className="mt-10 flex flex-col sm:flex-row gap-3">
                        <button onClick={() => navigate(PATHS.CUSTOMER.LIST)}
                            className="px-7 py-3 rounded-xl font-semibold text-sm shadow-glow transition-all hover:opacity-90"
                            style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-glow) 100%)', color: 'var(--primary-foreground)' }}>
                            View Customer List
                        </button>
                        <button onClick={() => navigate(PATHS.ROOT)}
                            className="px-7 py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-80"
                            style={{ border: '1px solid color-mix(in oklab, var(--primary-glow) 40%, transparent)', color: 'var(--primary-glow)' }}>
                            Go to Home
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={() => navigate(location.state?.from === 'register' ? PATHS.STAFF.LIST : PATHS.ROOT)}
                        className="mt-10 inline-flex items-center gap-1 text-sm font-medium transition-colors hover:opacity-70"
                        style={{ color: 'var(--muted-foreground)' }}
                    >
                        Skip <ChevronRight className="w-4 h-4" />
                    </button>
                )}
            </div>
        </div>
    );
};

export default Welcome;
