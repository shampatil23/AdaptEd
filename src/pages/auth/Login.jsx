import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, Zap, ArrowRight } from 'lucide-react'
import useAuthStore from '../../store/useAuthStore'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { isValidEmail } from '../../utils'

const Login = () => {
    const [mode, setMode] = useState('password') // 'password' | 'otp'
    const [form, setForm] = useState({ email: '', password: '', otp: '' })
    const [showPassword, setShowPassword] = useState(false)
    const [errors, setErrors] = useState({})
    const [otpSent, setOtpSent] = useState(false)

    const { login, sendOTP, verifyOTP, isLoading, profile } = useAuthStore()
    const navigate = useNavigate()

    const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

    const validate = () => {
        const errs = {}
        if (!form.email) errs.email = 'Email is required'
        else if (!isValidEmail(form.email)) errs.email = 'Invalid email address'
        if (mode === 'password' && !form.password) errs.password = 'Password is required'
        setErrors(errs)
        return Object.keys(errs).length === 0
    }

    const handlePasswordLogin = async (e) => {
        e.preventDefault()
        if (!validate()) return
        const result = await login(form.email, form.password)
        if (result.success) {
            const p = result.profile
            if (!p?.onboardingCompleted) return navigate('/onboarding')
            const routes = { student: '/student/dashboard', mentor: '/mentor/dashboard', parent: '/parent/dashboard', admin: '/admin/dashboard' }
            navigate(routes[p?.role] || '/student/dashboard')
        }
    }

    const handleSendOTP = async () => {
        if (!form.email || !isValidEmail(form.email)) {
            setErrors({ email: 'Please enter a valid email first' })
            return
        }
        const result = await sendOTP(form.email)
        if (result.success) setOtpSent(true)
    }

    const handleOTPLogin = async (e) => {
        e.preventDefault()
        if (!form.otp) return setErrors({ otp: 'Please enter the OTP' })
        const result = await verifyOTP(form.otp)
        if (result.success) {
            // After OTP verified, attempt login with stored session
            navigate('/student/dashboard')
        } else {
            setErrors({ otp: result.error })
        }
    }

    return (
        <div className="min-h-screen flex bg-gray-50 dark:bg-dark-bg">
            {/* Left panel */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 relative overflow-hidden items-center justify-center p-12">
                <div className="absolute inset-0 opacity-10">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute rounded-full bg-white"
                            style={{
                                width: Math.random() * 200 + 50,
                                height: Math.random() * 200 + 50,
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                transform: 'translate(-50%, -50%)',
                                opacity: Math.random() * 0.5,
                            }}
                        />
                    ))}
                </div>
                <div className="relative text-white text-center max-w-md">
                    <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm"
                    >
                        <Zap className="w-10 h-10 text-white" />
                    </motion.div>
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl font-poppins font-bold mb-4"
                    >
                        Welcome back to AdaptEd
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-primary-200 text-lg font-inter leading-relaxed"
                    >
                        Your AI-powered learning companion adapts to your style, pace, and goals — every session.
                    </motion.p>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="mt-10 grid grid-cols-3 gap-4"
                    >
                        {[
                            { stat: '10K+', label: 'Students' },
                            { stat: '95%', label: 'Satisfaction' },
                            { stat: '4.9★', label: 'Rating' },
                        ].map(({ stat, label }) => (
                            <div key={label} className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                                <p className="text-2xl font-poppins font-bold">{stat}</p>
                                <p className="text-primary-200 text-sm font-inter">{label}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Right panel */}
            <div className="flex-1 flex items-center justify-center p-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md"
                >
                    {/* Logo mobile */}
                    <div className="flex items-center gap-2 mb-8 lg:hidden">
                        <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-poppins font-bold text-xl text-gray-900 dark:text-white">AdaptEd</span>
                    </div>

                    <div className="mb-8">
                        <h2 className="text-3xl font-poppins font-bold text-gray-900 dark:text-white mb-2">Sign In</h2>
                        <p className="text-gray-500 dark:text-gray-400 font-inter">Continue your learning journey</p>
                    </div>

                    {/* Mode toggle */}
                    <div className="tab-nav mb-6">
                        <button
                            className={`tab-btn ${mode === 'password' ? 'active' : ''}`}
                            onClick={() => { setMode('password'); setOtpSent(false); setErrors({}) }}
                        >
                            Password
                        </button>
                        <button
                            className={`tab-btn ${mode === 'otp' ? 'active' : ''}`}
                            onClick={() => { setMode('otp'); setErrors({}) }}
                        >
                            OTP Login
                        </button>
                    </div>

                    <form onSubmit={mode === 'password' ? handlePasswordLogin : handleOTPLogin}
                        className="space-y-4"
                    >
                        <Input
                            id="login-email"
                            label="Email Address"
                            type="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={set('email')}
                            error={errors.email}
                            icon={Mail}
                            required
                            autoComplete="email"
                        />

                        {mode === 'password' && (
                            <div className="relative">
                                <Input
                                    id="login-password"
                                    label="Password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    value={form.password}
                                    onChange={set('password')}
                                    error={errors.password}
                                    icon={Lock}
                                    required
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(s => !s)}
                                    className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        )}

                        {mode === 'otp' && !otpSent && (
                            <Button
                                type="button"
                                onClick={handleSendOTP}
                                isLoading={isLoading}
                                className="w-full"
                                variant="secondary"
                            >
                                Send OTP
                            </Button>
                        )}

                        {mode === 'otp' && otpSent && (
                            <>
                                <div className="ai-highlight p-4 text-sm text-gray-600 dark:text-gray-300">
                                    <p>✅ OTP sent! Check the browser console in dev mode for the code.</p>
                                </div>
                                <Input
                                    id="login-otp"
                                    label="Enter OTP"
                                    type="text"
                                    placeholder="6-digit OTP"
                                    value={form.otp}
                                    onChange={set('otp')}
                                    error={errors.otp}
                                    maxLength={6}
                                />
                            </>
                        )}

                        {(mode === 'password' || (mode === 'otp' && otpSent)) && (
                            <Button
                                type="submit"
                                isLoading={isLoading}
                                className="w-full mt-2"
                                icon={ArrowRight}
                                iconPosition="right"
                            >
                                {mode === 'password' ? 'Sign In' : 'Verify & Login'}
                            </Button>
                        )}
                    </form>

                    <div className="mt-6 text-center space-y-4">
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-inter">
                            Don't have an account?{' '}
                            <Link to="/register" className="text-primary-600 font-medium hover:underline">
                                Create Account
                            </Link>
                        </p>
                    </div>

                    {/* Demo credentials */}
                    <div className="mt-6 p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800">
                        <p className="text-xs font-poppins font-semibold text-primary-700 dark:text-primary-400 mb-2">Demo Accounts</p>
                        <div className="space-y-1 text-xs text-primary-600 dark:text-primary-300 font-inter">
                            <p>Student: student@adapted.ai / Demo@123</p>
                            <p>Mentor: mentor@adapted.ai / Demo@123</p>
                            <p>Admin: admin@adapted.ai / Demo@123</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default Login
