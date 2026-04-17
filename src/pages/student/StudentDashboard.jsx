import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
    BookOpen, Brain, Trophy, TrendingUp, Zap, Activity,
    ArrowRight, Star, Clock, Target, ChevronRight, Flame
} from 'lucide-react'
import useAuthStore from '../../store/useAuthStore'
import useLearningStore from '../../store/useLearningStore'
import ProgressBar from '../../components/ui/ProgressBar'
import Badge from '../../components/ui/Badge'
import { formatDate, formatNumber, xpForLevel, getRankByLevel } from '../../utils'
import { MOCK_COURSES, ACHIEVEMENT_DEFINITIONS } from '../../constants'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, LineChart, Line, Area, AreaChart, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

const fadeUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } }
const stagger = { animate: { transition: { staggerChildren: 0.07 } } }

const StatCard = ({ icon: Icon, label, value, subtext, color = 'green', trend }) => (
    <motion.div variants={fadeUp} className="stat-card">
        <div className="flex items-center justify-between">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color === 'green' ? 'bg-primary-100 dark:bg-primary-900/30' : color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' : color === 'yellow' ? 'bg-yellow-100 dark:bg-yellow-900/30' : 'bg-purple-100 dark:bg-purple-900/30'}`}>
                <Icon className={`w-5 h-5 ${color === 'green' ? 'text-primary-600' : color === 'blue' ? 'text-blue-600' : color === 'yellow' ? 'text-yellow-600' : 'text-purple-600'}`} />
            </div>
            {trend && (
                <Badge variant={trend > 0 ? 'green' : 'red'} size="sm">
                    {trend > 0 ? '+' : ''}{trend}%
                </Badge>
            )}
        </div>
        <div className="mt-3">
            <p className="stat-value">{value}</p>
            <p className="stat-label">{label}</p>
            {subtext && <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 font-inter">{subtext}</p>}
        </div>
    </motion.div>
)

const StudentDashboard = () => {
    const { profile } = useAuthStore()
    const { masteryMap, achievements, sessions, quizHistory } = useLearningStore()
    const [focusTrend] = useState(() =>
        Array.from({ length: 7 }, (_, i) => ({
            day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
            focus: Math.floor(55 + Math.random() * 40),
        }))
    )

    const xp = profile?.xp || 0
    const level = profile?.level || 1
    const rank = getRankByLevel(level)
    const xpNeeded = xpForLevel(level + 1)
    const avgMastery = Object.keys(masteryMap).length > 0
        ? Math.round(Object.values(masteryMap).reduce((a, b) => a + b, 0) / Object.keys(masteryMap).length)
        : 0
    const avgFocus = sessions.length > 0
        ? Math.round(sessions.reduce((a, s) => a + (s.focusScore || 0), 0) / sessions.length)
        : 78
    const recentQuiz = quizHistory[0]

    const radarData = [
        { subject: 'Mastery', A: avgMastery || 45, fullMark: 100 },
        { subject: 'Focus', A: avgFocus, fullMark: 100 },
        { subject: 'XP', A: Math.min(100, (xp / 2000) * 100), fullMark: 100 },
        { subject: 'Streak', A: Math.min(100, (profile?.streak || 3) * 10), fullMark: 100 },
        { subject: 'Quizzes', A: quizHistory.length > 0 ? recentQuiz?.score || 60 : 40, fullMark: 100 },
    ]

    const recentCourses = MOCK_COURSES.slice(0, 3)
    const unlockedAchievements = achievements.slice(0, 3)

    return (
        <div className="space-y-6">
            {/* Welcome Banner */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-2xl p-6 text-white"
                style={{ background: 'linear-gradient(135deg, #16a34a 0%, #14532d 50%, #1e3a5f 100%)' }}
            >
                <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
                    <div className="w-full h-full rounded-full bg-white transform translate-x-16 -translate-y-16" />
                </div>
                <div className="relative flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <p className="text-primary-200 text-sm font-inter mb-1">Welcome back,</p>
                        <h2 className="text-2xl font-poppins font-bold">{profile?.displayName || 'Student'} 👋</h2>
                        <p className="text-primary-200 text-sm font-inter mt-1">
                            {profile?.domain} • {profile?.college || 'Your College'}
                        </p>
                        <div className="flex items-center gap-3 mt-3">
                            <div className="flex items-center gap-1.5 bg-white/20 rounded-lg px-3 py-1.5 backdrop-blur-sm">
                                <Flame className="w-4 h-4 text-yellow-300" />
                                <span className="text-sm font-medium">{profile?.streak || 3} day streak</span>
                            </div>
                            <div className="flex items-center gap-1.5 bg-white/20 rounded-lg px-3 py-1.5 backdrop-blur-sm" style={{ color: rank.color }}>
                                <Star className="w-4 h-4" />
                                <span className="text-sm font-bold">{rank.rank} - {rank.title}</span>
                            </div>
                        </div>
                    </div>
                    <div className="text-center">
                        <div className="relative w-24 h-24 mx-auto">
                            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                                <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8" />
                                <circle
                                    cx="48" cy="48" r="40" fill="none" stroke="white" strokeWidth="8"
                                    strokeDasharray={`${(xp / xpNeeded) * 251.2} 251.2`}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-poppins font-bold">{level}</span>
                                <span className="text-xs text-primary-200">Level</span>
                            </div>
                        </div>
                        <p className="text-sm text-primary-200 mt-1">{formatNumber(xp)} / {formatNumber(xpNeeded)} XP</p>
                    </div>
                </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
                variants={stagger}
                initial="initial"
                animate="animate"
                className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
                <StatCard icon={Brain} label="Avg Mastery" value={`${avgMastery || 45}%`} subtext={`${Object.keys(masteryMap).length} topics`} color="green" trend={5} />
                <StatCard icon={Activity} label="Focus Score" value={`${avgFocus}%`} subtext="This week" color="blue" trend={-2} />
                <StatCard icon={Trophy} label="XP Earned" value={formatNumber(xp)} subtext={`Level ${level}`} color="yellow" />
                <StatCard icon={Target} label="Quiz Avg" value={recentQuiz ? `${recentQuiz.score}%` : 'N/A'} subtext={`${quizHistory.length} quizzes`} color="purple" />
            </motion.div>

            {/* Main content grid */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left: Charts */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Focus trend chart */}
                    <motion.div variants={fadeUp} initial="initial" animate="animate" className="card p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="section-title">Focus Trend (7 Days)</h3>
                            <Badge variant="blue" size="sm">Weekly</Badge>
                        </div>
                        <ResponsiveContainer width="100%" height={160}>
                            <AreaChart data={focusTrend}>
                                <defs>
                                    <linearGradient id="focusGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="day" tick={{ fontSize: 11, fontFamily: 'Inter' }} />
                                <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                                <Tooltip />
                                <Area type="monotone" dataKey="focus" stroke="#16a34a" fill="url(#focusGrad)" strokeWidth={2} dot={{ fill: '#16a34a', r: 3 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </motion.div>

                    {/* Recent Courses */}
                    <motion.div variants={fadeUp} initial="initial" animate="animate" className="card p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="section-title">Continue Learning</h3>
                            <Link to="/student/courses" className="text-sm text-primary-600 font-medium hover:underline flex items-center gap-1">
                                View all <ChevronRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {recentCourses.map((course, i) => {
                                const mockProgress = [65, 30, 10][i]
                                return (
                                    <Link key={course.id} to={`/student/courses/${course.id}`}>
                                        <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-muted transition-colors cursor-pointer">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 flex items-center justify-center text-2xl flex-shrink-0">
                                                {['💻', '🤖', '🌐'][i]}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-inter font-medium text-gray-900 dark:text-white truncate">{course.title}</p>
                                                <p className="text-xs text-gray-400 mb-2">{course.units} units • {course.estimatedHours}h</p>
                                                <ProgressBar value={mockProgress} size="xs" />
                                            </div>
                                            <div className="text-right flex-shrink-0">
                                                <p className="text-sm font-poppins font-bold text-gray-700 dark:text-gray-300">{mockProgress}%</p>
                                                <p className="text-xs text-gray-400">done</p>
                                            </div>
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </motion.div>
                </div>

                {/* Right: Radar + Achievements */}
                <div className="space-y-5">
                    {/* Skill Radar */}
                    <motion.div variants={fadeUp} initial="initial" animate="animate" className="card p-5">
                        <h3 className="section-title mb-4">Skill Profile</h3>
                        <ResponsiveContainer width="100%" height={200}>
                            <RadarChart data={radarData}>
                                <PolarGrid stroke="#e5e7eb" />
                                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fontFamily: 'Inter' }} />
                                <Radar name="You" dataKey="A" stroke="#16a34a" fill="#16a34a" fillOpacity={0.2} strokeWidth={2} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </motion.div>

                    {/* Recent Achievements */}
                    <motion.div variants={fadeUp} initial="initial" animate="animate" className="card p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="section-title">Achievements</h3>
                            <Trophy className="w-4 h-4 text-yellow-500" />
                        </div>
                        <div className="space-y-3">
                            {ACHIEVEMENT_DEFINITIONS.slice(0, 4).map((ach, i) => {
                                const isUnlocked = i < (achievements.length || 1)
                                return (
                                    <div
                                        key={ach.id}
                                        className={`flex items-center gap-3 p-3 rounded-xl transition-all ${isUnlocked ? 'bg-primary-50 dark:bg-primary-900/20' : 'opacity-40 grayscale'}`}
                                    >
                                        <div className="text-2xl">{ach.icon}</div>
                                        <div className="flex-1">
                                            <p className="text-sm font-inter font-medium text-gray-900 dark:text-white">{ach.title}</p>
                                            <p className="text-xs text-gray-400">{ach.description}</p>
                                        </div>
                                        {isUnlocked && (
                                            <Badge variant="green" size="sm">+{ach.xpReward}</Badge>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </motion.div>

                    {/* Quick actions */}
                    <motion.div variants={fadeUp} initial="initial" animate="animate" className="card p-5">
                        <h3 className="section-title mb-4">Quick Actions</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {[
                                { label: 'Take Quiz', icon: '⚡', path: '/student/courses', color: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' },
                                { label: 'Generate Notes', icon: '📝', path: '/student/notes', color: 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400' },
                                { label: 'LinkedIn Post', icon: '💼', path: '/student/linkedin', color: 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' },
                                { label: 'Community', icon: '👥', path: '/student/community', color: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400' },
                            ].map(({ label, icon, path, color }) => (
                                <Link key={label} to={path}>
                                    <div className={`${color} rounded-xl p-3 text-center hover:scale-105 transition-transform cursor-pointer`}>
                                        <div className="text-2xl mb-1">{icon}</div>
                                        <p className="text-xs font-inter font-medium">{label}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default StudentDashboard
