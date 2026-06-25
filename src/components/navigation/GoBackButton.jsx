import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { selectIsAuthenticated } from '../../store/slices/authSlice';
import { PATHS } from '../../routes/paths';

const GoBackButton = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const isAuthenticated = useSelector(selectIsAuthenticated);

    if (!isAuthenticated) return null;

    const fallbackPath = location.pathname.startsWith(PATHS.CUSTOMER_PORTAL) ? PATHS.CUSTOMER_PORTAL : PATHS.WELCOME;

    const handleGoBack = () => {
        if ((window.history.state?.idx ?? 0) > 0) { navigate(-1); return; }
        navigate(fallbackPath, { replace: true });
    };

    return (
        <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all hover:opacity-80 focus:outline-none"
            style={{
                background: 'oklch(1 0 0 / 6%)',
                border: '1px solid var(--border)',
                color: 'var(--muted-foreground)',
            }}
            aria-label="Go back"
        >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Go back</span>
        </button>
    );
};

export default GoBackButton;
