import React from 'react';
import { Bell } from 'lucide-react';
import { useSelector } from 'react-redux';

const Topbar = () => {
    const user = useSelector((state) => state.auth.user);

    return (
        <div className="w-full rounded-2xl shadow-elegant overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in oklab, var(--primary-glow) 50%, var(--primary)) 100%)',
                border: '1px solid color-mix(in oklab, var(--primary-glow) 30%, transparent)',
            }}>
            <div className="flex items-center justify-between gap-3 px-5 py-3">
                <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] opacity-60"
                        style={{ color: 'var(--primary-foreground)' }}>
                        Workspace
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                        <h1 className="truncate text-sm font-semibold md:text-base font-display"
                            style={{ color: 'var(--primary-foreground)' }}>
                            {user?.employeeName || 'Team Member'}
                        </h1>
                        <span className="rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em]"
                            style={{
                                background: 'color-mix(in oklab, var(--primary-foreground) 15%, transparent)',
                                color: 'var(--primary-foreground)',
                            }}>
                            {user?.Department?.name || 'Department'}
                        </span>
                    </div>
                </div>

                <button
                    type="button"
                    className="relative flex h-9 w-9 items-center justify-center rounded-xl transition-colors focus:outline-none"
                    style={{
                        background: 'color-mix(in oklab, var(--primary-foreground) 10%, transparent)',
                        border: '1px solid color-mix(in oklab, var(--primary-foreground) 20%, transparent)',
                        color: 'var(--primary-foreground)',
                    }}
                    aria-label="Notifications"
                >
                    <Bell className="h-4 w-4" />
                    <span className="absolute right-2 top-2 block h-1.5 w-1.5 rounded-full"
                        style={{ background: 'var(--primary-glow)' }} />
                </button>
            </div>
        </div>
    );
};

export default Topbar;
