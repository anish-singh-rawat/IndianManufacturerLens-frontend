import React, { useState } from 'react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Icon } from '@iconify/react';
import logo from '../assets/logo.png';
import loginImage from '../assets/login-image.png';
import loginMascot from '../assets/login-mascot.gif';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { userCustomerLogin } from '../services/customerService';
import { setCredentials } from '../store/slices/authSlice';
import { PATHS } from '../routes/paths';

const CustomerLogin = () => {
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const validationSchema = Yup.object({
        loginId: Yup.string().required('Customer ID or Email is required'),
        password: Yup.string().required('Password is required'),
    });

    const formik = useFormik({
        initialValues: { loginId: '', password: '' },
        validationSchema,
        onSubmit: async (values) => {
            try {
                const response = await userCustomerLogin({ loginId: values.loginId, password: values.password });
                if (response.success) {
                    dispatch(setCredentials({ user: response.data.user, token: response.data.tokens.accessToken }));
                    toast.success('Login Successful');
                    navigate('/customer-portal', { replace: true });
                } else {
                    toast.error(response.message || 'Login failed');
                }
            } catch (err) {
                toast.error(err.message || 'An error occurred during login');
            }
        },
    });

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning!';
        if (hour < 17) return 'Good Afternoon!';
        return 'Good Evening!';
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--background)' }}>
            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div className="absolute top-1/4 right-1/3 h-[500px] w-[500px] rounded-full blur-[160px]"
                    style={{ background: 'color-mix(in oklab, var(--primary-glow) 12%, transparent)' }} />
                <div className="absolute bottom-1/4 left-1/4 h-[400px] w-[400px] rounded-full blur-[140px]"
                    style={{ background: 'color-mix(in oklab, var(--primary) 10%, transparent)' }} />
            </div>
            <div className="pointer-events-none fixed inset-0 grid-bg opacity-20 -z-10" />

            <div className="glass-strong rounded-3xl shadow-elegant overflow-hidden max-w-3xl w-full flex flex-col md:flex-row min-h-[520px] relative">
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-primary rounded-t-3xl" />

                {/* Left Side - Image */}
                <div className="w-full md:w-1/2 relative min-h-[220px]">
                    <div className="absolute top-[5%] left-[5%] z-20 hidden md:block">
                        <div className="glass rounded-[1.5rem] p-5 shadow-elegant min-w-[220px]">
                            <h2 className="text-lg font-display font-bold text-center" style={{ color: 'var(--foreground)' }}>{getGreeting()}</h2>
                            <p className="text-sm text-center mt-1" style={{ color: 'var(--muted-foreground)' }}>Hope you have a wonderful day!</p>
                        </div>
                    </div>
                    <img src={loginMascot} alt="" className="absolute bottom-0 h-64 right-0 z-10 object-contain" />
                    <img src={loginImage} alt="Visual Lens" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-transparent" style={{ background: 'linear-gradient(135deg, oklch(0.15 0.04 230 / 60%) 0%, transparent 100%)' }} />
                </div>

                {/* Right Side - Form */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center" style={{ background: 'oklch(0.18 0.038 240 / 80%)' }}>
                    <div className="flex justify-center mb-8">
                        <img src={logo} alt="Indian Lens Wholesale" className="h-10 object-contain brightness-0 invert opacity-90" />
                    </div>
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-display font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>Customer Portal</h1>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] mt-1" style={{ color: 'var(--muted-foreground)' }}>Sign in to your account</p>
                    </div>

                    <form onSubmit={formik.handleSubmit} className="space-y-5">
                        <Input
                            label="Customer ID or Email"
                            name="loginId"
                            placeholder="Enter Customer ID or Email"
                            value={formik.values.loginId}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.loginId && formik.errors.loginId ? { message: formik.errors.loginId } : null}
                        />
                        <Input
                            label="Password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Enter your Password"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.password && formik.errors.password ? { message: formik.errors.password } : null}
                            icon={
                                <Icon
                                    icon={showPassword ? 'mdi:eye-off-outline' : 'mdi:eye-outline'}
                                    className="w-5 h-5 cursor-pointer"
                                    style={{ color: 'var(--muted-foreground)' }}
                                    onClick={() => setShowPassword(!showPassword)}
                                />
                            }
                        />
                        <Button type="submit" className="w-full mt-2">Customer Login</Button>
                        <Link to={PATHS.CUSTOMER_FORGOT_PASSWORD} className="block text-sm transition-colors hover:opacity-70" style={{ color: 'var(--primary-glow)' }}>
                            Forgot Password?
                        </Link>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CustomerLogin;
