import { motion } from 'framer-motion'
import { Activity, Bell, TrendingUp, Clock, AlertTriangle, Check } from 'lucide-react'
import Badge from '../../components/ui/Badge'
import ProgressBar from '../../components/ui/ProgressBar'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const focusData = [
    { day: 'Mon', focus: 72 }, { day: 'Tue', focus: 85 }, { day: 'Wed', focus: 60 },
    { day: 'Thu', focus: 78 }, { day: 'Fri', focus: 55 }, { day: 'Sat', focus: 88 }, { day: 'Sun', focus: 70 },
]

const ALERTS = [
    { id: 1, msg: 'Focus dropped below 50% for 3+ sessions this week', severity: 'high', time: '2h ago' },
    { id: 2, msg: 'Quiz score was 35% — needs mentor intervention', severity: 'high', time: '1d ago' },
    { id: 3, msg: 'Learning streak at risk — no activity in 2 days', severity: 'medium', time: '2d ago' },
    { id: 4, msg: 'Completed 5 lessons this week — great progress!', severity: 'success', time: '3d ago' },
]

const ParentDashboard = () => {
    return (
        <div className="space-y-6">
            <div className="page-header">
                <h1 className="page-title">Parent Overview</h1>
                <p className="page-subtitle">Track your child's learning progress and attention patterns</p>
            </div>

            {/* Child profile */}
            <div className="ai-card p-5 flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-2xl font-bold">
                    A
                </div>
                <div>
                    <h3 className="font-poppins font-semibold text-gray-900 dark:text-white">Arjun Sharma</h3>
                    <p className="text-sm text-gray-400">3rd Year • Computer Science • VIT Vellore</p>
                    <div className="flex gap-2 mt-2">
                        <Badge variant="green">Level 12</Badge>
                        <Badge variant="blue">2,400 XP</Badge>
                        <Badge variant="yellow">🔥 5 day streak</Badge>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Avg Focus (Week)', value: '72%', icon: '🎯', color: 'text-primary-600' },
                    { label: 'Study Hours (Week)', value: '14h', icon: '⏱️', color: 'text-blue-600' },
                    { label: 'Quizzes Taken', value: '8', icon: '📝', color: 'text-yellow-600' },
                    { label: 'Distraction Events', value: '12', icon: '⚠️', color: 'text-red-500' },
                ].map(({ label, value, icon, color }) => (
                    <motion.div
                        key={label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="stat-card"
                    >
                        <div className="text-3xl">{icon}</div>
                        <p className={`stat-value mt-2 ${color}`}>{value}</p>
                        <p className="stat-label">{label}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* Focus chart */}
                <div className="card p-5">
                    <h3 className="section-title mb-4">Weekly Focus Trend</h3>
                    <ResponsiveContainer width="100%" height={180}>
                        <AreaChart data={focusData}>
                            <defs>
                                <linearGradient id="parentFocus" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                            <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                            <Tooltip />
                            <Area type="monotone" dataKey="focus" stroke="#16a34a" fill="url(#parentFocus)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Alerts */}
                <div className="card p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="section-title">Alerts & Notifications</h3>
                        <Bell className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="space-y-3">
                        {ALERTS.map(alert => (
                            <div
                                key={alert.id}
                                className={`flex items-start gap-3 p-3 rounded-xl border ${alert.severity === 'high' ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800' : alert.severity === 'medium' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200' : 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'}`}
                            >
                                {alert.severity === 'success' ? <Check className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" /> : <AlertTriangle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${alert.severity === 'high' ? 'text-red-500' : 'text-yellow-500'}`} />}
                                <div>
                                    <p className="text-xs text-gray-700 dark:text-gray-300 font-inter leading-relaxed">{alert.msg}</p>
                                    <p className="text-[10px] text-gray-400 mt-1">{alert.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ParentDashboard
