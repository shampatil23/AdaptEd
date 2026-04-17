import { motion } from 'framer-motion'
import { Users, Star, Calendar, MessageSquare, BookOpen, TrendingUp, ChevronRight } from 'lucide-react'
import { MOCK_MENTORS } from '../../constants'
import Badge from '../../components/ui/Badge'
import ProgressBar from '../../components/ui/ProgressBar'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const MOCK_STUDENTS = [
    { id: 1, name: 'Arjun Sharma', domain: 'Data Science', progress: 72, lastSeen: '2h ago', focus: 85, quizAvg: 78 },
    { id: 2, name: 'Priya Mehta', domain: 'Web Dev', progress: 45, lastSeen: '5m ago', focus: 62, quizAvg: 55 },
    { id: 3, name: 'Rahul Kumar', domain: 'CS', progress: 88, lastSeen: '1d ago', focus: 90, quizAvg: 92 },
    { id: 4, name: 'Sneha Singh', domain: 'AI/ML', progress: 30, lastSeen: '3h ago', focus: 40, quizAvg: 35 },
]

const weeklyData = [
    { day: 'Mon', sessions: 5, avgFocus: 75 },
    { day: 'Tue', sessions: 8, avgFocus: 82 },
    { day: 'Wed', sessions: 6, avgFocus: 68 },
    { day: 'Thu', sessions: 10, avgFocus: 88 },
    { day: 'Fri', sessions: 7, avgFocus: 71 },
    { day: 'Sat', sessions: 4, avgFocus: 60 },
    { day: 'Sun', sessions: 3, avgFocus: 55 },
]

const MentorDashboard = () => {
    return (
        <div className="space-y-6">
            <div className="page-header">
                <h1 className="page-title">Mentor Dashboard</h1>
                <p className="page-subtitle">Monitor your students, track insights, and schedule sessions</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Active Students', value: '4', icon: Users, color: 'text-primary-600 bg-primary-50 dark:bg-primary-900/30' },
                    { label: 'Sessions This Month', value: '24', icon: Calendar, color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/30' },
                    { label: 'Avg Student Focus', value: '69%', icon: TrendingUp, color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/30' },
                    { label: 'Messages', value: '8', icon: MessageSquare, color: 'text-purple-600 bg-purple-50 dark:bg-purple-900/30' },
                ].map(({ label, value, icon: Icon, color }) => (
                    <motion.div
                        key={label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="stat-card"
                    >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                            <Icon className="w-5 h-5" />
                        </div>
                        <p className="stat-value mt-3">{value}</p>
                        <p className="stat-label">{label}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Student list */}
                <div className="lg:col-span-2">
                    <div className="card p-5">
                        <h3 className="section-title mb-4">My Students</h3>
                        <div className="space-y-4">
                            {MOCK_STUDENTS.map(student => (
                                <div key={student.id} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-muted transition-colors">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                                        {student.name[0]}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">{student.name}</p>
                                            <Badge variant="blue" size="sm">{student.domain}</Badge>
                                        </div>
                                        <div className="flex items-center gap-4 mt-2">
                                            <div className="flex-1">
                                                <p className="text-xs text-gray-400 mb-1">Progress: {student.progress}%</p>
                                                <ProgressBar value={student.progress} size="xs" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400">Focus: <span className={`font-medium ${student.focus >= 70 ? 'text-primary-600' : student.focus >= 50 ? 'text-yellow-600' : 'text-red-500'}`}>{student.focus}%</span></p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <p className="text-xs text-gray-400">{student.lastSeen}</p>
                                        {student.focus < 50 && <Badge variant="red" size="sm">Needs Help</Badge>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Weekly chart */}
                <div className="card p-5">
                    <h3 className="section-title mb-4">Weekly Session Activity</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={weeklyData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                            <YAxis tick={{ fontSize: 10 }} />
                            <Tooltip />
                            <Bar dataKey="sessions" fill="#16a34a" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>

                    <div className="mt-4 space-y-3">
                        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Available Slots (Mock)</h4>
                        {['Mon 3PM', 'Wed 5PM', 'Fri 4PM'].map(slot => (
                            <div key={slot} className="flex items-center justify-between p-2 rounded-lg bg-primary-50 dark:bg-primary-900/20">
                                <span className="text-xs text-primary-700 dark:text-primary-400">{slot}</span>
                                <button className="text-xs bg-primary-600 text-white px-2 py-1 rounded-lg hover:bg-primary-700 transition-colors">
                                    Block
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MentorDashboard
