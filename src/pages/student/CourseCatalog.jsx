import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Filter, BookOpen, Clock, Star, Users, ChevronRight } from 'lucide-react'
import { MOCK_COURSES, DOMAINS } from '../../constants'
import Badge from '../../components/ui/Badge'
import ProgressBar from '../../components/ui/ProgressBar'
import useAuthStore from '../../store/useAuthStore'

const DIFFICULTY_BADGE = {
    beginner: 'green',
    intermediate: 'yellow',
    advanced: 'red',
}

const CourseCatalog = () => {
    const [search, setSearch] = useState('')
    const [selectedDomain, setSelectedDomain] = useState('All')
    const [selectedDifficulty, setSelectedDifficulty] = useState('All')
    const { profile } = useAuthStore()

    const mockProgress = { cs101: 65, ml201: 32, web301: 0, ds101: 80, sec401: 10 }

    const filtered = MOCK_COURSES.filter(c => {
        const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase())
        const matchDomain = selectedDomain === 'All' || c.domain === selectedDomain
        const matchDiff = selectedDifficulty === 'All' || c.difficulty === selectedDifficulty
        return matchSearch && matchDomain && matchDiff
    })

    const domains = ['All', ...new Set(MOCK_COURSES.map(c => c.domain))]

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="page-header">
                <h1 className="page-title">Course Catalog</h1>
                <p className="page-subtitle">AI-curated courses tailored to your Learning DNA</p>
            </div>

            {/* Search & Filters */}
            <div className="card p-4">
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            className="input-field pl-9"
                            placeholder="Search courses, topics..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                    <select
                        className="input-field sm:w-48"
                        value={selectedDomain}
                        onChange={e => setSelectedDomain(e.target.value)}
                    >
                        {domains.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                    <select
                        className="input-field sm:w-40"
                        value={selectedDifficulty}
                        onChange={e => setSelectedDifficulty(e.target.value)}
                    >
                        <option value="All">All Levels</option>
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                    </select>
                </div>
            </div>

            {/* Recommended for you */}
            {profile?.domain && (
                <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
                        🎯 Recommended for your domain: <strong>{profile.domain}</strong>
                    </p>
                </div>
            )}

            {/* Course Grid */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((course, i) => {
                    const progress = mockProgress[course.id] || 0
                    const isEnrolled = progress > 0
                    return (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className="card-hover flex flex-col"
                        >
                            {/* Course thumbnail */}
                            <div className="h-36 rounded-t-2xl bg-gradient-to-br from-primary-500/20 to-accent-blue/20 flex items-center justify-center text-5xl relative overflow-hidden">
                                {['💻', '🤖', '🌐', '📊', '🔐'][i % 5]}
                                {isEnrolled && (
                                    <div className="absolute top-3 right-3">
                                        <Badge variant="green" size="sm">In Progress</Badge>
                                    </div>
                                )}
                            </div>

                            <div className="p-4 flex flex-col flex-1">
                                <div className="flex items-start justify-between gap-2 mb-2">
                                    <h3 className="font-poppins font-semibold text-gray-900 dark:text-white text-sm leading-tight">{course.title}</h3>
                                    <Badge variant={DIFFICULTY_BADGE[course.difficulty]} size="sm">
                                        {course.difficulty}
                                    </Badge>
                                </div>

                                <p className="text-xs text-gray-500 dark:text-gray-400 font-inter mb-3 leading-relaxed flex-1">
                                    {course.description}
                                </p>

                                <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{course.units} units</span>
                                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.estimatedHours}h</span>
                                    <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-400" />{course.rating}</span>
                                    <span className="flex items-center gap-1"><Users className="w-3 h-3" />{course.enrolled}</span>
                                </div>

                                {isEnrolled && (
                                    <div className="mb-3">
                                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                                            <span>Progress</span>
                                            <span>{progress}%</span>
                                        </div>
                                        <ProgressBar value={progress} size="sm" />
                                    </div>
                                )}

                                <div className="flex gap-2">
                                    <Link to={`/student/courses/${course.id}`} className="flex-1">
                                        <button className={`w-full text-sm py-2 rounded-xl font-medium transition-all ${isEnrolled ? 'btn-secondary text-xs py-2' : 'btn-primary text-xs py-2'}`}>
                                            {isEnrolled ? (progress === 100 ? 'Review' : 'Continue') : 'Start Course'}
                                        </button>
                                    </Link>
                                </div>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-1 mt-2">
                                    {course.tags.slice(0, 3).map(tag => (
                                        <span key={tag} className="text-[10px] bg-gray-100 dark:bg-dark-muted text-gray-500 px-2 py-0.5 rounded-full font-inter">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )
                })}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-16">
                    <div className="text-6xl mb-4">🔍</div>
                    <p className="text-gray-500 dark:text-gray-400 font-inter">No courses found. Try different filters.</p>
                </div>
            )}
        </div>
    )
}

export default CourseCatalog
