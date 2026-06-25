import React from 'react';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../store/slices/authSlice';
import { Icon } from '@iconify/react';

const StatCard = ({ icon, label, value, iconBg }) => (
    <div className="glass rounded-2xl p-6 flex items-center gap-5 hover:shadow-elegant transition-all">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: iconBg }}>
            <Icon icon={icon} className="text-3xl" style={{ color: 'var(--primary-glow)' }} />
        </div>
        <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>{label}</p>
            <p className="text-2xl font-display font-bold mt-1" style={{ color: 'var(--foreground)' }}>{value}</p>
        </div>
    </div>
);

const CustomerDashboard = () => {
    const user = useSelector(selectCurrentUser);
    const iconBg = 'color-mix(in oklab, var(--primary-glow) 15%, transparent)';

    return (
        <div className="space-y-6">
            {/* Welcome banner */}
            <div className="rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-elegant"
                style={{ background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in oklab, var(--primary-glow) 50%, var(--primary)) 100%)' }}>
                <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl"
                    style={{ background: 'color-mix(in oklab, var(--primary-glow) 30%, transparent)' }} />
                <div className="relative z-10 max-w-3xl">
                    <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-3" style={{ color: 'var(--primary-foreground)' }}>
                        Welcome back, {user?.shopName || user?.ownerName || 'Valued Partner'}! 👋
                    </h1>
                    <p className="text-base leading-relaxed" style={{ color: 'oklch(0.95 0.008 210 / 70%)' }}>
                        Manage your orders, view account details, and track your recent activity.
                    </p>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <StatCard icon="mdi:package-variant-closed" label="Active Orders" value="0" iconBg={iconBg} />
                <StatCard icon="mdi:finance" label="Credit Limit" value={`₹${user?.creditLimit?.toLocaleString() || '0'}`} iconBg={iconBg} />
                <StatCard icon="mdi:account-cash" label="Credit Used" value={`₹${user?.creditUsed?.toLocaleString() || '0'}`} iconBg={iconBg} />
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="glass rounded-2xl p-7">
                    <h3 className="text-base font-display font-semibold mb-5 flex items-center gap-2" style={{ color: 'var(--foreground)' }}>
                        <Icon icon="mdi:card-account-details-outline" className="text-xl" style={{ color: 'var(--primary-glow)' }} />
                        Account Details
                    </h3>
                    <div className="space-y-3">
                        {[
                            { label: 'Customer Code', value: user?.customerCode || '---' },
                            { label: 'Business Email', value: user?.businessEmail || '---' },
                            { label: 'Contact Phone', value: user?.mobileNo1 || '---' },
                            { label: 'Zone / Region', value: user?.zone?.name || '---', highlight: true },
                        ].map(({ label, value, highlight }) => (
                            <div key={label} className="flex justify-between items-center py-2.5 border-b" style={{ borderColor: 'var(--border)' }}>
                                <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>{label}</span>
                                <span className="text-sm font-semibold px-2.5 py-1 rounded-lg"
                                    style={{
                                        color: highlight ? 'var(--primary-glow)' : 'var(--foreground)',
                                        background: highlight ? 'color-mix(in oklab, var(--primary-glow) 12%, transparent)' : 'oklch(1 0 0 / 5%)',
                                        border: '1px solid var(--border)',
                                    }}>
                                    {value}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass rounded-2xl p-7">
                    <h3 className="text-base font-display font-semibold mb-5 flex items-center gap-2" style={{ color: 'var(--foreground)' }}>
                        <Icon icon="mdi:map-marker-radius-outline" className="text-xl" style={{ color: 'var(--primary-glow)' }} />
                        Primary Billing Address
                    </h3>
                    {user?.billToAddress ? (
                        <div className="p-5 rounded-2xl" style={{ background: 'color-mix(in oklab, var(--primary) 10%, transparent)', border: '1px solid color-mix(in oklab, var(--primary-glow) 20%, transparent)' }}>
                            <p className="font-semibold text-sm mb-2" style={{ color: 'var(--foreground)' }}>{user.billToAddress.branchName || user.firmName}</p>
                            <p className="text-sm leading-relaxed mb-1" style={{ color: 'var(--muted-foreground)' }}>{user.billToAddress.address}</p>
                            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{user.billToAddress.city}, {user.billToAddress.state}</p>
                            <p className="text-xs font-semibold uppercase tracking-widest mt-2" style={{ color: 'var(--muted-foreground)' }}>{user.billToAddress.country} – {user.billToAddress.zipCode}</p>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center p-8 rounded-2xl" style={{ background: 'oklch(1 0 0 / 4%)', border: '1px dashed var(--border)' }}>
                            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>No address found</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CustomerDashboard;
