import React, { useState } from 'react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Eye, EyeOff } from 'lucide-react';
import logo from '../assets/logo.png';
import loginImage from '../assets/login-image.png';
import loginMascot from '../assets/login-mascot.gif';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { loginUser } from '../services/authService';
import { setCredentials } from '../store/slices/authSlice';
import { PATHS } from '../routes/paths';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const validationSchema = Yup.object({
        loginId: Yup.string().required('Email or Username is required'),
        password: Yup.string().required('Password is required'),
    });

    const formik = useFormik({
        initialValues: { loginId: '', password: '' },
        validationSchema,
        onSubmit: async (values) => {
            try {
                const response = await loginUser({ loginId: values.loginId, password: values.password });
                if (response.success) {
                    dispatch(setCredentials({
                        user: response.data.user,
                        token: response.data.tokens.accessToken,
                        refreshToken: response.data.tokens.refreshToken
                    }));
                    toast.success('Login Successful');
                    navigate(PATHS.WELCOME, { state: { from: 'login' } });
                } else {
                    toast.error(response.message || 'Login failed');
                }
            } catch (err) {
                toast.error(err.message || 'An error occurred during login');
            }
        },
    });

    const getGreeting = () => {
        const h = new Date().getHours();
        if (h < 12) return 'Good Morning!';
        if (h < 17) return 'Good Afternoon!';
        return 'Good Evening!';
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--background)' }}>
            {/* Backdrop orbs */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div className="absolute -top-40 right-[-10%] h-[500px] w-[500px] rounded-full blur-[160px]"
                    style={{ background: 'color-mix(in oklab, var(--primary-glow) 12%, transparent)' }} />
                <div className="absolute bottom-[-15%] left-[-5%] h-[400px] w-[400px] rounded-full blur-[140px]"
                    style={{ background: 'color-mix(in oklab, var(--primary) 10%, transparent)' }} />
            </div>
            <div className="pointer-events-none fixed inset-0 grid-bg opacity-30 -z-10" />

            <div className="glass-strong rounded-3xl shadow-elegant overflow-hidden max-w-4xl w-full flex flex-col md:flex-row min-h-[520px]">
                {/* Left visual */}
                <div className="w-full md:w-1/2 relative overflow-hidden">
                    {/* Speech bubble */}
                    <div className="absolute top-[5%] left-[5%] z-20 hidden md:block animate-bounce-slow">
                        <div className="relative rounded-[2rem] p-5 min-w-[240px] shadow-elegant"
                            style={{
                                background: 'color-mix(in oklab, var(--card) 80%, transparent)',
                                border: '1px solid var(--border)',
                                backdropFilter: 'blur(12px)',
                            }}>
                            <h2 className="text-lg font-display font-bold text-center" style={{ color: 'var(--foreground)' }}>
                                {getGreeting()}
                            </h2>
                            <p className="text-sm text-center mt-1" style={{ color: 'var(--muted-foreground)' }}>
                                Hope you have a wonderful day!
                            </p>
                            <div className="absolute -bottom-3 left-10 w-6 h-6 rotate-45 rounded-sm"
                                style={{ background: 'color-mix(in oklab, var(--card) 80%, transparent)', border: '1px solid var(--border)' }} />
                        </div>
                    </div>

                    <img src={loginMascot} alt="" className="absolute bottom-0 h-64 right-0 z-10" />
                    <img src={loginImage} alt="Visual Lens" className="absolute inset-0 w-full h-full object-cover opacity-60" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, var(--background) 0%, transparent 60%)' }} />
                </div>

                {/* Right form */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex justify-center mb-8">
                        <img src={logo} alt="Indian Lens Wholesale" className="h-10 object-contain brightness-0 invert opacity-90" />
                    </div>

                    <form onSubmit={formik.handleSubmit} className="space-y-5">
                        <Input
                            label="Email or Employee Name"
                            name="loginId"
                            placeholder="Enter Email or Employee Name"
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
                                showPassword
                                    ? <EyeOff className="w-5 h-5 cursor-pointer" style={{ color: 'var(--muted-foreground)' }} onClick={() => setShowPassword(false)} />
                                    : <Eye className="w-5 h-5 cursor-pointer" style={{ color: 'var(--muted-foreground)' }} onClick={() => setShowPassword(true)} />
                            }
                        />

                        <div className="pt-2">
                            <Button type="submit" disabled={formik.isSubmitting} className="w-full">
                                {formik.isSubmitting ? 'Signing in…' : 'Login'}
                            </Button>
                        </div>

                        <Link to="/forgot-password" className="block text-sm font-medium transition-colors hover:opacity-80"
                            style={{ color: 'var(--primary-glow)' }}>
                            Forgot Password?
                        </Link>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
