import { Bell, Search, User } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useAuthStore from '../../store/useAuthStore'
import { getInitials } from '../../utils'
import Badge from '../ui/Badge'

const Topbar = ({ title = '' }) => {
    const { profile } = useAuthStore()
    const [search, setSearch] = useState('')
    const [showNotifications, setShowNotifications] = useState(false)

    const mockNotifications = [
        { id: 1, msg: 'Your attention score dropped below 50%', type: 'warning', time: '2m ago' },
        { id: 2, msg: 'Quiz results available for "React Hooks"', type: 'info', time: '15m ago' },
        { id: 3, msg: 'New mentor session booked!', type: 'success', time: '1h ago' },
    ]

    return (
        <header className="h-16 bg-white dark:bg-dark-card border-b border-gray-100 dark:border-dark-border flex items-center px-6 gap-4 sticky top-0 z-10">
            {/* Page title */}
            <div className="flex-1">
                <h1 className="text-lg font-poppins font-semibold text-gray-900 dark:text-white">{title}</h1>
            </div>

            {/* Search */}
            <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search courses, notes..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-muted text-sm font-inter text-gray-700 dark:text-gray-300 w-56 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:w-72 transition-all duration-300"
                />
            </div>

            {/* Notifications */}
            <div className="relative">
                <button
                    onClick={() => setShowNotifications(s => !s)}
                    className="btn-ghost p-2.5 rounded-xl relative"
                    aria-label="Notifications"
                >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-red rounded-full" />
                </button>

                <AnimatePresence>
                    {showNotifications && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute right-0 top-12 w-72 card shadow-hover z-50"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="p-4 border-b border-gray-100 dark:border-dark-border">
                                <h3 className="text-sm font-poppins font-semibold text-gray-900 dark:text-white">Notifications</h3>
                            </div>
                            <div className="divide-y divide-gray-50 dark:divide-dark-border max-h-64 overflow-y-auto">
                                {mockNotifications.map(n => (
                                    <div key={n.id} className="p-3 hover:bg-gray-50 dark:hover:bg-dark-muted transition-colors">
                                        <p className="text-xs text-gray-700 dark:text-gray-300 font-inter">{n.msg}</p>
                                        <p className="text-[10px] text-gray-400 mt-1">{n.time}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="p-3 text-center">
                                <button className="text-xs text-primary-600 font-medium hover:underline">View all</button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Avatar */}
            <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-sm font-bold text-white shadow-green cursor-pointer">
                    {getInitials(profile?.displayName)}
                </div>
                <div className="hidden sm:block">
                    <p className="text-sm font-inter font-medium text-gray-900 dark:text-white leading-tight">{profile?.displayName}</p>
                    <p className="text-[10px] text-gray-400 capitalize">{profile?.role}</p>
                </div>
            </div>
        </header>
    )
}

export default Topbar
