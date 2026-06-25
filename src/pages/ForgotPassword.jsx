import React, { useState } from 'react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import logo from '../assets/logo.png';
import loginImage from '../assets/login-image.png';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { employeeForgotPassword, customerForgotPassword } from '../services/authService';
import { PATHS } from '../routes/paths';
import { Mail, CheckCircle } from 'lucide-react';

const ForgotPassword = ({ type = 'employee' }) => {
    const [submitted, setSubmitted] = useState(false);
    const isCustomer = type === 'customer';

    const formik = useFormik({
        initialValues: { email: '' },
        validationSchema: Yup.object({ email: Yup.string().email('Enter a valid email').required('Email is required') }),
        onSubmit: async (values, { setSubmitting }) => {
            try {
                const fn = isCustomer ? customerForgotPassword : employeeForgotPassword;
                const res = await fn(values.email);
                if (res?.success === false) {
                    const code = res?.error?.code;
                    if (code === 'USER_NOT_FOUND') toast.error('No account found with that email address.');
                    else toast.error(res?.error?.message || 'Something went wrong.');
                    return;
                }
                setSubmitted(true);
            } catch (err) {
                const code = err?.error?.code;
                if (code === 'USER_NOT_FOUND') toast.error('No account found with that email address.');
                else toast.error(err?.error?.message || err?.message || 'Something went wrong.');
            } finally { setSubmitting(false); }
        },
    });

    return (
        <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--background)' }}>
            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div className="absolute top-1/3 right-1/3 h-[450px] w-[450px] rounded-full blur-[150px]"
                    style={{ background: 'color-mix(in oklab, var(--primary-glow) 12%, transparent)' }} />
            </div>
            <div className="pointer-events-none fixed inset-0 grid-bg opacity-20 -z-10" />

            <div className="glass-strong rounded-3xl shadow-elegant overflow-hidden max-w-4xl w-full flex flex-col md:flex-row min-h-[500px] relative">
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-primary rounded-t-3xl" />

                {/* Left Side */}
                <div className="w-full md:w-1/2 relative min-h-[220px]">
                    <img src={loginImage} alt="Visual Lens" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, oklch(0.15 0.04 230 / 70%) 0%, transparent 100%)' }} />
                    {isCustomer && (
                        <div className="absolute bottom-8 left-8 z-10">
                            <h2 className="text-2xl font-display font-bold mb-1" style={{ color: 'var(--foreground)' }}>Customer Portal</h2>
                            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Reset your customer account password.</p>
                        </div>
                    )}
                </div>

                {/* Right Side */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center" style={{ background: 'oklch(0.18 0.038 240 / 80%)' }}>
                    <div className="flex justify-center mb-8">
                        <img src={logo} alt="Indian Lens Wholesale" className="h-12 object-contain brightness-0 invert opacity-90" />
                    </div>
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-display font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>Forgot Password</h1>
                        <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                            {isCustomer ? 'Enter your business email to receive a reset link.' : 'Enter your email to receive a reset link.'}
                        </p>
                    </div>

                    {submitted ? (
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-glow"
                                style={{ background: 'color-mix(in oklab, var(--primary-glow) 20%, transparent)', border: '1px solid color-mix(in oklab, var(--primary-glow) 40%, transparent)' }}>
                                <CheckCircle className="w-8 h-8" style={{ color: 'var(--primary-glow)' }} />
                            </div>
                            <p className="font-semibold" style={{ color: 'var(--foreground)' }}>Check your inbox.</p>
                            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>A reset link has been sent. The link is valid for 30 minutes.</p>
                            <Link to={isCustomer ? PATHS.CUSTOMER_LOGIN : PATHS.LOGIN} className="inline-block text-sm transition-colors hover:opacity-70" style={{ color: 'var(--primary-glow)' }}>
                                Back to Login
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={formik.handleSubmit} className="space-y-5">
                            <Input
                                label={isCustomer ? 'Business Email' : 'Email Address'}
                                name="email"
                                type="email"
                                placeholder={isCustomer ? 'Enter your business email' : 'Enter your email address'}
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.email && formik.errors.email ? { message: formik.errors.email } : null}
                                icon={<Mail className="w-5 h-5" style={{ color: 'var(--muted-foreground)' }} />}
                            />
                            <Button type="submit" disabled={formik.isSubmitting} className="w-full flex items-center justify-center gap-2">
                                {formik.isSubmitting ? (
                                    <><svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>Sending...</>
                                ) : 'Send Reset Link'}
                            </Button>
                            <div className="text-center">
                                <Link to={isCustomer ? PATHS.CUSTOMER_LOGIN : PATHS.LOGIN} className="text-sm transition-colors hover:opacity-70" style={{ color: 'var(--primary-glow)' }}>
                                    Back to Login
                                </Link>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
