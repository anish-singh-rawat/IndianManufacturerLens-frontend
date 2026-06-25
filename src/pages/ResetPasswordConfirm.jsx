import React, { useState, useEffect } from 'react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import logo from '../assets/logo.png';
import loginImage from '../assets/login-image.png';
import { Icon } from '@iconify/react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { employeeResetPassword, customerResetPassword } from '../services/authService';
import { PATHS } from '../routes/paths';
import { CheckCircle, AlertCircle, Clock } from 'lucide-react';

const ResetPasswordConfirm = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const uidb36 = searchParams.get('uidb36');
    const token = searchParams.get('token');
    const type = searchParams.get('type');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [pageState, setPageState] = useState('form');
    const isCustomer = type === 'customer';
    const forgotPasswordPath = isCustomer ? PATHS.CUSTOMER_FORGOT_PASSWORD : PATHS.FORGOT_PASSWORD;
    const loginPath = isCustomer ? PATHS.CUSTOMER_LOGIN : PATHS.LOGIN;

    useEffect(() => {
        if (!uidb36 || !token || !type) navigate(PATHS.FORGOT_PASSWORD, { replace: true });
    }, [uidb36, token, type, navigate]);

    const formik = useFormik({
        initialValues: { password: '', confirmPassword: '' },
        validationSchema: Yup.object({
            password: Yup.string().min(8, 'Password must be at least 8 characters').required('New password is required'),
            confirmPassword: Yup.string().oneOf([Yup.ref('password')], 'Passwords do not match').required('Please confirm your password'),
        }),
        onSubmit: async (values, { setSubmitting }) => {
            try {
                const fn = isCustomer ? customerResetPassword : employeeResetPassword;
                const res = await fn({ uidb36, token, password: values.password, confirmPassword: values.confirmPassword });
                if (res.success) { setPageState('success'); setTimeout(() => navigate(loginPath), 2500); }
                else handleErrorCode(res.error?.code, res.error?.message);
            } catch (err) {
                handleErrorCode(err?.error?.code, err?.error?.message || err?.message || 'Something went wrong.');
            } finally { setSubmitting(false); }
        },
    });

    const handleErrorCode = (code, message) => {
        if (code === 'TOKEN_EXPIRED') setPageState('expired');
        else if (code === 'INVALID_TOKEN') setPageState('invalid');
        else toast.error(message || 'Something went wrong. Please try again.');
    };

    const renderContent = () => {
        const stateIcon = (icon, color) => (
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow"
                style={{ background: `color-mix(in oklab, ${color} 15%, transparent)`, border: `1px solid color-mix(in oklab, ${color} 30%, transparent)` }}>
                {React.createElement(icon, { className: 'w-8 h-8', style: { color } })}
            </div>
        );

        if (pageState === 'success') return (
            <div className="text-center space-y-3">
                {stateIcon(CheckCircle, 'oklch(0.7 0.18 155)')}
                <p className="font-semibold" style={{ color: 'var(--foreground)' }}>Password reset successfully.</p>
                <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Redirecting you to login...</p>
                <Link to={loginPath} className="inline-block text-sm hover:opacity-70" style={{ color: 'var(--primary-glow)' }}>Go to Login now</Link>
            </div>
        );

        if (pageState === 'expired') return (
            <div className="text-center space-y-3">
                {stateIcon(Clock, 'oklch(0.8 0.16 80)')}
                <p className="font-semibold" style={{ color: 'var(--foreground)' }}>This link has expired.</p>
                <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Reset links are valid for 30 minutes only.</p>
                <Button onClick={() => navigate(forgotPasswordPath)} className="mx-auto">Request New Link</Button>
            </div>
        );

        if (pageState === 'invalid') return (
            <div className="text-center space-y-3">
                {stateIcon(AlertCircle, 'oklch(0.65 0.22 25)')}
                <p className="font-semibold" style={{ color: 'var(--foreground)' }}>This link is invalid or has already been used.</p>
                <Button onClick={() => navigate(forgotPasswordPath)} className="mx-auto">Request New Link</Button>
            </div>
        );

        return (
            <form onSubmit={formik.handleSubmit} className="space-y-5">
                <Input label="New Password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Enter new password"
                    value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur}
                    error={formik.touched.password && formik.errors.password ? { message: formik.errors.password } : null}
                    icon={<Icon icon={showPassword ? 'mdi:eye-off-outline' : 'mdi:eye-outline'} className="w-5 h-5 cursor-pointer" style={{ color: 'var(--muted-foreground)' }} onClick={() => setShowPassword(!showPassword)} />}
                />
                <Input label="Confirm New Password" name="confirmPassword" type={showConfirm ? 'text' : 'password'} placeholder="Confirm new password"
                    value={formik.values.confirmPassword} onChange={formik.handleChange} onBlur={formik.handleBlur}
                    error={formik.touched.confirmPassword && formik.errors.confirmPassword ? { message: formik.errors.confirmPassword } : null}
                    icon={<Icon icon={showConfirm ? 'mdi:eye-off-outline' : 'mdi:eye-outline'} className="w-5 h-5 cursor-pointer" style={{ color: 'var(--muted-foreground)' }} onClick={() => setShowConfirm(!showConfirm)} />}
                />
                <Button type="submit" disabled={formik.isSubmitting} className="w-full flex items-center justify-center gap-2">
                    {formik.isSubmitting ? (<><svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>Resetting...</>) : 'Reset Password'}
                </Button>
                <div className="text-center">
                    <Link to={loginPath} className="text-sm hover:opacity-70" style={{ color: 'var(--primary-glow)' }}>Back to Login</Link>
                </div>
            </form>
        );
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--background)' }}>
            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div className="absolute top-1/3 left-1/3 h-[450px] w-[450px] rounded-full blur-[150px]"
                    style={{ background: 'color-mix(in oklab, var(--primary-glow) 12%, transparent)' }} />
            </div>
            <div className="pointer-events-none fixed inset-0 grid-bg opacity-20 -z-10" />

            <div className="glass-strong rounded-3xl shadow-elegant overflow-hidden max-w-4xl w-full flex flex-col md:flex-row min-h-[500px] relative">
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-primary rounded-t-3xl" />
                <div className="w-full md:w-1/2 relative min-h-[220px]">
                    <img src={loginImage} alt="Visual Lens" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, oklch(0.15 0.04 230 / 70%) 0%, transparent 100%)' }} />
                </div>
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center" style={{ background: 'oklch(0.18 0.038 240 / 80%)' }}>
                    <div className="flex justify-center mb-8">
                        <img src={logo} alt="Indian Lens Wholesale" className="h-12 object-contain brightness-0 invert opacity-90" />
                    </div>
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-display font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>Reset Password</h1>
                        <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>Enter your new password below.</p>
                    </div>
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordConfirm;
