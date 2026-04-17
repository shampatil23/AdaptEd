import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { Toaster } from 'react-hot-toast'

const PAGE_TITLES = {
    '/student/dashboard': 'Dashboard',
    '/student/courses': 'My Courses',
    '/student/learning-path': 'Learning Path',
    '/student/notes': 'Notes Library',
    '/student/linkedin': 'LinkedIn Agent',
    '/student/community': 'Community',
    '/student/leaderboard': 'Leaderboard',
    '/mentor/dashboard': 'Mentor Dashboard',
    '/mentor/students': 'My Students',
    '/mentor/sessions': 'Sessions',
    '/parent/dashboard': 'Overview',
    '/parent/focus': 'Focus Analytics',
    '/admin/dashboard': 'Admin Panel',
    '/admin/users': 'User Management',
}

const DashboardLayout = () => {
    const location = useLocation()
    const title = PAGE_TITLES[location.pathname] || 'AdaptEd'

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-dark-bg overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Topbar title={title} />
                <main className="flex-1 overflow-y-auto p-6">
                    <Outlet />
                </main>
            </div>
            <Toaster
                position="top-right"
                toastOptions={{
                    className: 'font-inter text-sm',
                    style: {
                        borderRadius: '12px',
                        background: 'var(--toast-bg, #fff)',
                        color: 'var(--toast-color, #111827)',
                    },
                    success: { iconTheme: { primary: '#16a34a', secondary: '#fff' } },
                    error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
                }}
            />
        </div>
    )
}

export default DashboardLayout
