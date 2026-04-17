import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, User, Eye, EyeOff, Zap, ArrowRight, GraduationCap } from 'lucide-react'
import useAuthStore from '../../store/useAuthStore'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { isValidEmail, checkPasswordStrength } from '../../utils'
import { ROLES } from '../../constants'

const ROLE_OPTIONS = [
    { value: ROLES.STUDENT, label: 'Student', icon: '🎓', desc: 'I want to learn' },
    { value: ROLES.MENTOR, label: 'Mentor', icon: '🧑‍🏫', desc: 'I teach and guide' },
    { value: ROLES.PARENT, label: 'Parent', icon: '👨‍👩‍👦', desc: 'I monitor progress' },
    { value: ROLES.ADMIN, label: 'Admin', icon: '⚙️', desc: 'Platform management' },
]

const Register = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '', role: ROLES.STUDENT })
    const [showPassword, setShowPassword] = useState(false)
    const [errors, setErrors] = useState({})
    const { register, isLoading } = useAuthStore()
    const navigate = useNavigate()

    const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))
    const setField = (field, val) => setForm(f => ({ ...f, [field]: val }))

    const passwordStrength = checkPasswordStrength(form.password)

    const validate = () => {
        const errs = {}
        if (!form.name.trim()) errs.name = 'Full name is required'
        if (!form.email) errs.email = 'Email is required'
        else if (!isValidEmail(form.email)) errs.email = 'Invalid email address'
        if (!form.password) errs.password = 'Password is required'
        else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters'
        setErrors(errs)
        return Object.keys(errs).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validate()) return
        const result = await register(form.email, form.password, form.role, form.name)
        if (result.success) {
            navigate('/onboarding')
        }
    }

    return (
        <div className="min-h-screen flex bg-gray-50 dark:bg-dark-bg">
            {/* Left panel */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-900 via-primary-800 to-accent-blue relative overflow-hidden items-center justify-center p-12">
                <div className="relative text-white text-center max-w-md">
                    <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="text-8xl mb-8"
                    >
                        🚀
                    </motion.div>
                    <h1 className="text-4xl font-poppins font-bold mb-4">
                        Start Your Learning Journey
                    </h1>
                    <p className="text-primary-200 text-lg font-inter leading-relaxed mb-10">
                        Powered by AI that understands YOUR learning style — designed to make you unstoppable.
                    </p>
                    <div className="space-y-3 text-left">
                        {[
                            '🧠 AI-powered Learning DNA analysis',
                            '⚡ Adaptive lessons that evolve with you',
                            '👁️ Real-time attention & focus tracking',
                            '🏆 Gamified XP & achievement system',
                        ].map(f => (
                            <div key={f} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 backdrop-blur-sm">
                                <span className="text-sm font-inter text-white">{f}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right panel */}
            <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md py-8"
                >
                    <div className="flex items-center gap-2 mb-8 lg:hidden">
                        <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-poppins font-bold text-xl text-gray-900 dark:text-white">AdaptEd</span>
                    </div>

                    <div className="mb-6">
                        <h2 className="text-3xl font-poppins font-bold text-gray-900 dark:text-white mb-2">Create Account</h2>
                        <p className="text-gray-500 dark:text-gray-400 font-inter">Join 10,000+ learners today</p>
                    </div>

                    {/* Role selector */}
                    <div className="mb-6">
                        <label className="input-label mb-3 block">I am a...</label>
                        <div className="grid grid-cols-2 gap-2">
                            {ROLE_OPTIONS.map(r => (
                                <button
                                    key={r.value}
                                    type="button"
                                    onClick={() => setField('role', r.value)}
                                    className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-200 text-left
                    ${form.role === r.value
                                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30'
                                            : 'border-gray-200 dark:border-dark-border hover:border-gray-300 dark:hover:border-dark-muted'
                                        }`}
                                >
                                    <span className="text-2xl">{r.icon}</span>
                                    <div>
                                        <p className={`text-sm font-medium ${form.role === r.value ? 'text-primary-700 dark:text-primary-400' : 'text-gray-700 dark:text-gray-300'}`}>{r.label}</p>
                                        <p className="text-xs text-gray-400 font-inter">{r.desc}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            id="reg-name"
                            label="Full Name"
                            type="text"
                            placeholder="Your full name"
                            value={form.name}
                            onChange={set('name')}
                            error={errors.name}
                            icon={User}
                            required
                        />
                        <Input
                            id="reg-email"
                            label="Email Address"
                            type="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={set('email')}
                            error={errors.email}
                            icon={Mail}
                            required
                        />
                        <div className="relative">
                            <Input
                                id="reg-password"
                                label="Password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Min 6 characters"
                                value={form.password}
                                onChange={set('password')}
                                error={errors.password}
                                icon={Lock}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(s => !s)}
                                className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>

                        {/* Password strength */}
                        {form.password && (
                            <div>
                                <div className="progress-bar h-1.5">
                                    <div
                                        className="h-full rounded-full transition-all duration-500"
                                        style={{
                                            width: `${(passwordStrength.strength / 5) * 100}%`,
                                            backgroundColor: passwordStrength.strength <= 1 ? '#ef4444' : passwordStrength.strength <= 2 ? '#f59e0b' : passwordStrength.strength <= 3 ? '#eab308' : '#16a34a',
                                        }}
                                    />
                                </div>
                                <p className="text-xs mt-1 font-inter" style={{ color: passwordStrength.strength > 3 ? '#16a34a' : '#f59e0b' }}>
                                    Password strength: {passwordStrength.label}
                                </p>
                            </div>
                        )}

                        <Button
                            type="submit"
                            isLoading={isLoading}
                            className="w-full mt-2"
                            icon={ArrowRight}
                            iconPosition="right"
                        >
                            Create Account
                        </Button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400 font-inter">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary-600 font-medium hover:underline">
                            Sign In
                        </Link>
                    </p>

                    <p className="mt-4 text-center text-xs text-gray-400 font-inter">
                        By creating an account, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </motion.div>
            </div>
        </div>
    )
}

export default Register
