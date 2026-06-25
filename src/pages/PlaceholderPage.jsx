import React from 'react';
import { Clock } from 'lucide-react';

const PlaceholderPage = ({ title }) => {
    return (
        <div className="flex flex-col items-center justify-center h-[500px] gap-5">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-glow"
                style={{ background: 'color-mix(in oklab, var(--primary) 15%, transparent)', border: '1px solid color-mix(in oklab, var(--primary-glow) 25%, transparent)' }}>
                <Clock className="w-9 h-9" style={{ color: 'var(--primary-glow)' }} />
            </div>
            <h2 className="text-2xl font-display font-semibold" style={{ color: 'var(--foreground)' }}>{title}</h2>
            <p className="text-base" style={{ color: 'var(--muted-foreground)' }}>This module is coming soon.</p>
        </div>
    );
};

export default PlaceholderPage;
