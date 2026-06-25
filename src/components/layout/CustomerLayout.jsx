import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logOut, selectCurrentUser, setCredentials } from '../../store/slices/authSlice';
import { Icon } from '@iconify/react';
import { LogOut } from 'lucide-react';
import logo from '../../assets/logo.png';
import { acceptTermsConditions } from '../../services/customerService';
import { toast } from 'react-toastify';
import GoBackButton from '../navigation/GoBackButton';

const CustomerLayout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const user = useSelector(selectCurrentUser);
    const token = useSelector((state) => state.auth.token);
    const [showTermsModal, setShowTermsModal] = useState(false);
    const [termsAccepting, setTermsAccepting] = useState(false);

    useEffect(() => {
        if (user && !user?.termsAndConditionsAccepted) setShowTermsModal(true);
    }, [user]);

    const handleLogout = () => { dispatch(logOut()); navigate('/customer-login', { replace: true }); };

    const handleAcceptTerms = async () => {
        setTermsAccepting(true);
        try {
            const res = await acceptTermsConditions();
            if (res?.success) {
                toast.success('Terms & Conditions accepted');
                dispatch(setCredentials({ user: { ...user, termsAndConditionsAccepted: true }, token }));
                setShowTermsModal(false);
            } else { toast.error(res?.message || 'Failed to accept terms'); }
        } catch (err) { toast.error(err?.message || 'Something went wrong'); }
        finally { setTermsAccepting(false); }
    };

    const handleDeclineTerms = () => { toast.info('You must accept the Terms & Conditions to continue.'); handleLogout(); };

    return (
        <div className="flex min-h-screen flex-col custom-scrollbar" style={{ background: 'var(--background)', color: 'var(--foreground)' }}>
            {/* Navbar */}
            <header className="sticky top-0 z-20" style={{ background: 'oklch(0.18 0.038 240 / 90%)', borderBottom: '1px solid var(--border)', backdropFilter: 'blur(16px)' }}>
                <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-4 py-3 md:px-6">
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="rounded-xl p-2" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-glow) 100%)' }}>
                            <img src={logo} alt="Indian Lens Wholesale" className="h-5 object-contain brightness-0 invert" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-[10px] font-semibold uppercase tracking-[0.24em]" style={{ color: 'var(--primary-glow)' }}>Customer Portal</div>
                            <div className="truncate text-sm font-semibold md:text-base" style={{ color: 'var(--foreground)' }}>
                                {user?.shopName || user?.ownerName || 'Customer Portal'}
                            </div>
                            <div className="mt-1 flex items-center gap-2">
                                <span className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em]"
                                    style={{ background: 'color-mix(in oklab, var(--primary-glow) 15%, transparent)', color: 'var(--primary-glow)', border: '1px solid color-mix(in oklab, var(--primary-glow) 25%, transparent)' }}>
                                    {user?.customerCode || 'Customer'}
                                </span>
                            </div>
                        </div>
                    </div>
                    <button onClick={handleLogout}
                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-all hover:opacity-80"
                        style={{ background: 'oklch(0.65 0.22 25 / 12%)', border: '1px solid oklch(0.65 0.22 25 / 30%)', color: 'oklch(0.65 0.22 25)' }}>
                        <LogOut className="w-4 h-4" />
                        <span className="hidden md:inline">Logout</span>
                    </button>
                </div>
            </header>

            {/* Main content */}
            <main className="flex-1 overflow-y-auto px-4 pb-8 pt-4 md:px-6 custom-scrollbar">
                <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-4">
                    <div className="glass rounded-2xl px-4 py-2.5">
                        <GoBackButton />
                    </div>
                    <div className="glass-strong rounded-2xl p-4 shadow-elegant md:p-6">
                        <Outlet />
                    </div>
                </div>
            </main>

            {/* T&C Modal */}
            {showTermsModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm" style={{ background: 'oklch(0 0 0 / 70%)' }}>
                    <div className="glass-strong rounded-3xl shadow-elegant max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
                        {/* Header */}
                        <div className="px-8 py-6 rounded-t-3xl" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-glow) 100%)' }}>
                            <div className="flex items-center justify-center gap-3">
                                <Icon icon="mdi:file-document-check-outline" className="text-3xl" style={{ color: 'var(--primary-foreground)' }} />
                                <div>
                                    <h2 className="text-xl font-display font-bold" style={{ color: 'var(--primary-foreground)' }}>Terms & Conditions</h2>
                                    <p className="text-sm opacity-70" style={{ color: 'var(--primary-foreground)' }}>Please review and accept to continue</p>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto px-8 py-6 text-sm leading-relaxed space-y-4 custom-scrollbar" style={{ color: 'var(--muted-foreground)' }}>
                            <h3 className="text-base font-semibold" style={{ color: 'var(--foreground)' }}>Indian Lens Wholesale Customer Agreement</h3>
                            <p>By accessing and using the Indian Lens Wholesale Customer Portal, you agree to be bound by the following terms and conditions.</p>
                            {[
                                ['1. Account Responsibility', 'You are responsible for maintaining the confidentiality of your account credentials. Any activity performed under your account will be deemed as authorized by you.'],
                                ['2. Order & Payment Terms', 'All orders placed through the portal are subject to acceptance and availability. Payment must be made within the agreed credit period.'],
                                ['3. Pricing & Discount', 'Prices are subject to change without prior notice. Discounts are applied as per the approved customer profile.'],
                                ['4. Returns & Warranty', 'Products may be returned only in accordance with our return policy. Damaged goods during transit must be reported within 48 hours of delivery.'],
                                ['5. Intellectual Property', 'All content and trademarks on the Indian Lens Wholesale portal are the property of Indian Lens Wholesale and its licensors.'],
                                ['6. Data Privacy', 'We collect and process your data in accordance with applicable data protection laws. Your business information is kept confidential.'],
                                ['7. Limitation of Liability', 'Indian Lens Wholesale shall not be liable for indirect, incidental, or consequential damages arising from the use of this portal.'],
                                ['8. Amendments', 'Indian Lens Wholesale reserves the right to modify these terms at any time. Continued use of the portal after changes constitutes acceptance.'],
                            ].map(([title, body]) => (
                                <div key={title}>
                                    <h4 className="font-semibold pt-2" style={{ color: 'var(--foreground)' }}>{title}</h4>
                                    <p>{body}</p>
                                </div>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="px-8 py-5 flex items-center justify-end gap-3 border-t" style={{ borderColor: 'var(--border)' }}>
                            <button onClick={handleDeclineTerms}
                                className="px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all hover:opacity-80"
                                style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)' }}>
                                Decline & Logout
                            </button>
                            <button onClick={handleAcceptTerms} disabled={termsAccepting}
                                className="px-7 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all hover:opacity-90 shadow-glow disabled:opacity-50"
                                style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-glow) 100%)', color: 'var(--primary-foreground)' }}>
                                {termsAccepting ? 'Accepting…' : 'I Accept'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomerLayout;
