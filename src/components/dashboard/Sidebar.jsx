import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
    LayoutDashboard, BookOpen, Map, FileText, Linkedin, Users,
    Trophy, ChevronLeft, ChevronRight, LogOut, Settings,
    GraduationCap, Calendar, Activity, Bell, Terminal, Zap,
    User
} from 'lucide-react'
import useAuthStore from '../../store/useAuthStore'
import ThemeToggle from '../ui/ThemeToggle'
import { getInitials, getRankByLevel } from '../../utils'
import { STUDENT_NAV, MENTOR_NAV, PARENT_NAV, ADMIN_NAV, getRankByLevel as getRank } from '../../constants'
import ProgressBar from '../ui/ProgressBar'
import { xpForLevel } from '../../utils'

const ICON_MAP = {
    LayoutDashboard, BookOpen, Map, FileText, Linkedin, Users,
    Trophy, GraduationCap, Calendar, Activity, Bell, Terminal, Zap
}

const NAV_BY_ROLE = {
    student: STUDENT_NAV,
    mentor: MENTOR_NAV,
    parent: PARENT_NAV,
    admin: ADMIN_NAV,
}

const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false)
    const { profile, logout } = useAuthStore()
    const navigate = useNavigate()

    const role = profile?.role || 'student'
    const navItems = NAV_BY_ROLE[role] || STUDENT_NAV
    const xp = profile?.xp || 0
    const level = profile?.level || 1
    const rank = getRankByLevel(level)
    const xpNeeded = xpForLevel(level + 1)
    const xpProgress = Math.min(100, Math.round((xp / xpNeeded) * 100))

    const handleLogout = async () => {
        await logout()
        navigate('/login')
    }

    return (
        <motion.aside
            animate={{ width: collapsed ? 72 : 260 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="flex flex-col h-full bg-white dark:bg-dark-card border-r border-gray-100 dark:border-dark-border overflow-hidden relative z-20"
        >
            {/* Logo */}
            <div className={`flex items-center gap-3 p-4 ${collapsed ? 'justify-center' : ''}`}>
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center flex-shrink-0 shadow-green">
                    <Zap className="w-5 h-5 text-white" />
                </div>
                <AnimatePresence>
                    {!collapsed && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            className="overflow-hidden"
                        >
                            <span className="font-poppins font-bold text-gray-900 dark:text-white text-lg">AdaptEd</span>
                            <span className="text-[10px] text-primary-600 font-inter font-medium block -mt-0.5">AI Learning Platform</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="divider mx-3 my-1" />

            {/* Profile compact */}
            <div className={`flex items-center gap-3 px-3 py-2 mx-2 rounded-2xl bg-gray-50 dark:bg-dark-muted mb-3 ${collapsed ? 'justify-center' : ''}`}>
                <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${rank.color}, ${rank.color}99)` }}
                >
                    {getInitials(profile?.displayName)}
                </div>
                <AnimatePresence>
                    {!collapsed && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex-1 overflow-hidden"
                        >
                            <p className="text-sm font-inter font-medium text-gray-900 dark:text-white truncate">
                                {profile?.displayName || 'Student'}
                            </p>
                            <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold" style={{ color: rank.color }}>
                                    {rank.rank}
                                </span>
                                <span className="text-xs text-gray-400 truncate">{rank.title} · Lv.{level}</span>
                            </div>
                            <ProgressBar value={xp} max={xpNeeded} size="xs" variant="green" className="mt-1" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-2 space-y-1 overflow-y-auto scrollbar-hide">
                {navItems.map((item) => {
                    const Icon = ICON_MAP[item.icon] || LayoutDashboard
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `nav-link ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-2' : ''}`
                            }
                            title={collapsed ? item.label : undefined}
                        >
                            <Icon className="w-5 h-5 flex-shrink-0" />
                            <AnimatePresence>
                                {!collapsed && (
                                    <motion.span
                                        initial={{ opacity: 0, x: -5 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -5 }}
                                        className="text-sm"
                                    >
                                        {item.label}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </NavLink>
                    )
                })}
            </nav>

            <div className="divider mx-3 my-2" />

            {/* Bottom actions */}
            <div className={`px-2 pb-4 flex ${collapsed ? 'flex-col items-center' : 'flex-row items-center justify-between'} gap-2`}>
                <ThemeToggle />
                <button
                    onClick={() => navigate(`/${role}/settings`)}
                    className="btn-ghost p-2 rounded-xl"
                    title="Settings"
                >
                    <Settings className="w-4 h-4" />
                </button>
                <button
                    onClick={handleLogout}
                    className="btn-ghost p-2 rounded-xl text-accent-red hover:bg-red-50 dark:hover:bg-red-900/20"
                    title="Logout"
                >
                    <LogOut className="w-4 h-4" />
                </button>
            </div>

            {/* Collapse toggle */}
            <button
                onClick={() => setCollapsed(c => !c)}
                className="absolute -right-3 top-20 w-6 h-6 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-full flex items-center justify-center shadow-soft hover:shadow-hover transition-all z-30"
                aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
                {collapsed ? <ChevronRight className="w-3 h-3 text-gray-500" /> : <ChevronLeft className="w-3 h-3 text-gray-500" />}
            </button>
        </motion.aside>
    )
}

export default Sidebar
