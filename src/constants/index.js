// App-wide constants for AdaptEd v2

export const APP_NAME = 'AdaptEd'
export const APP_VERSION = '2.0.0'

// User Roles
export const ROLES = {
    STUDENT: 'student',
    MENTOR: 'mentor',
    PARENT: 'parent',
    ADMIN: 'admin',
}

// Domains
export const DOMAINS = [
    'Computer Science',
    'Data Science & AI',
    'Web Development',
    'Mobile Development',
    'Cybersecurity',
    'Cloud Computing',
    'Machine Learning',
    'Blockchain',
    'UI/UX Design',
    'Product Management',
    'Digital Marketing',
    'Finance & Economics',
    'Biology & Medicine',
    'Physics',
    'Mathematics',
    'Environmental Science',
    'Psychology',
    'Law',
    'Business Administration',
    'Other',
]

// Universities (Sample)
export const UNIVERSITIES = [
    'IIT Bombay', 'IIT Delhi', 'IIT Madras', 'IIT Kanpur',
    'NIT Trichy', 'NIT Surathkal', 'BITS Pilani',
    'Delhi University', 'Mumbai University', 'Pune University',
    'VIT Vellore', 'Manipal University', 'SRM University',
    'Anna University', 'Osmania University',
    'Other',
]

// Years
export const STUDY_YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate', 'PhD']

// Career Goals
export const CAREER_GOALS = [
    'Software Engineer at FAANG',
    'Data Scientist',
    'Full-Stack Developer',
    'AI/ML Engineer',
    'DevOps Engineer',
    'Cybersecurity Analyst',
    'Product Manager',
    'UI/UX Designer',
    'Startup Founder',
    'Research Scientist',
    'Cloud Architect',
    'Freelancer',
    'Government Job',
    'Other',
]

// Quiz difficulty
export const DIFFICULTY_LEVELS = {
    BEGINNER: 'beginner',
    INTERMEDIATE: 'intermediate',
    ADVANCED: 'advanced',
}

// Achievements — Solo Leveling Style
export const ACHIEVEMENT_DEFINITIONS = [
    { id: 'first_lesson', title: 'First Steps', description: 'Completed your first lesson', icon: '🌱', xpReward: 50, rarity: 'common' },
    { id: 'quiz_perfect', title: 'Flawless Victory', description: 'Scored 100% on a quiz', icon: '💯', xpReward: 200, rarity: 'rare' },
    { id: 'week_streak', title: 'Week Warrior', description: '7-day learning streak', icon: '🔥', xpReward: 300, rarity: 'rare' },
    { id: 'first_note', title: 'Note Taker', description: 'Generated your first AI notes', icon: '📝', xpReward: 100, rarity: 'common' },
    { id: 'linkedin_post', title: 'Professional', description: 'Created a LinkedIn post', icon: '💼', xpReward: 150, rarity: 'common' },
    { id: 'mastery_50', title: 'Half-Way Hero', description: 'Reached 50% mastery in any topic', icon: '⚡', xpReward: 200, rarity: 'uncommon' },
    { id: 'mastery_100', title: 'Grand Master', description: 'Achieved 100% mastery in a topic', icon: '🏆', xpReward: 500, rarity: 'legendary' },
    { id: 'mentor_booked', title: 'Wisdom Seeker', description: 'Booked your first mentor session', icon: '🧙', xpReward: 100, rarity: 'common' },
    { id: 'community_10', title: 'Community Pillar', description: 'Posted 10 community questions', icon: '🏛️', xpReward: 250, rarity: 'uncommon' },
    { id: 'focus_hero', title: 'Focus Hero', description: 'Maintained 90%+ focus for a full session', icon: '🎯', xpReward: 300, rarity: 'rare' },
    { id: 'path_complete', title: 'Path Walker', description: 'Completed a full learning path', icon: '🗺️', xpReward: 1000, rarity: 'epic' },
    { id: 'rank_top10', title: 'Elite Scholar', description: 'Reached top 10 on the leaderboard', icon: '👑', xpReward: 500, rarity: 'epic' },
]

// Level ranks
export const LEVEL_RANKS = [
    { minLevel: 1, rank: 'E', title: 'Novice', color: '#94a3b8' },
    { minLevel: 5, rank: 'D', title: 'Apprentice', color: '#22c55e' },
    { minLevel: 10, rank: 'C', title: 'Explorer', color: '#3b82f6' },
    { minLevel: 20, rank: 'B', title: 'Adept', color: '#a855f7' },
    { minLevel: 35, rank: 'A', title: 'Master', color: '#f59e0b' },
    { minLevel: 50, rank: 'S', title: 'Legend', color: '#ef4444' },
    { minLevel: 75, rank: 'SS', title: 'Monarch', color: '#ec4899' },
]

export const getRankByLevel = (level) => {
    const ranks = [...LEVEL_RANKS].reverse()
    return ranks.find(r => level >= r.minLevel) || LEVEL_RANKS[0]
}

// Course catalog (mock)
export const MOCK_COURSES = [
    {
        id: 'cs101',
        title: 'CS Fundamentals',
        domain: 'Computer Science',
        description: 'Core concepts every CS student needs to master',
        thumbnail: null,
        units: 8,
        estimatedHours: 24,
        difficulty: 'beginner',
        tags: ['algorithms', 'data structures', 'oop'],
        instructor: 'AI Tutor',
        rating: 4.8,
        enrolled: 1240,
    },
    {
        id: 'ml201',
        title: 'Machine Learning A-Z',
        domain: 'Data Science & AI',
        description: 'From regression to deep learning — adaptive & personalized',
        thumbnail: null,
        units: 12,
        estimatedHours: 40,
        difficulty: 'intermediate',
        tags: ['python', 'tensorflow', 'neural networks'],
        instructor: 'AI Tutor',
        rating: 4.9,
        enrolled: 2100,
    },
    {
        id: 'web301',
        title: 'Modern Web Development',
        domain: 'Web Development',
        description: 'React, Node.js, and beyond — full stack mastery',
        thumbnail: null,
        units: 10,
        estimatedHours: 35,
        difficulty: 'intermediate',
        tags: ['react', 'nodejs', 'typescript'],
        instructor: 'AI Tutor',
        rating: 4.7,
        enrolled: 890,
    },
    {
        id: 'ds101',
        title: 'Data Science Kickstart',
        domain: 'Data Science & AI',
        description: 'Python, pandas, visualization and your first ML model',
        thumbnail: null,
        units: 6,
        estimatedHours: 18,
        difficulty: 'beginner',
        tags: ['python', 'pandas', 'matplotlib'],
        instructor: 'AI Tutor',
        rating: 4.6,
        enrolled: 1580,
    },
    {
        id: 'sec401',
        title: 'Ethical Hacking & Security',
        domain: 'Cybersecurity',
        description: 'Hands-on ethical hacking and security fundamentals',
        thumbnail: null,
        units: 9,
        estimatedHours: 30,
        difficulty: 'advanced',
        tags: ['security', 'networking', 'penetration testing'],
        instructor: 'AI Tutor',
        rating: 4.9,
        enrolled: 760,
    },
]

// Mentor mock data
export const MOCK_MENTORS = [
    { id: 'm1', name: 'Dr. Priya Sharma', domain: 'Data Science & AI', rating: 4.9, sessions: 120, price: 500, availability: ['Mon 3PM', 'Wed 5PM', 'Fri 4PM'], bio: 'PhD from IIT Bombay, AI researcher with 8 years experience' },
    { id: 'm2', name: 'Rahul Verma', domain: 'Web Development', rating: 4.8, sessions: 85, price: 400, availability: ['Tue 6PM', 'Thu 7PM', 'Sat 11AM'], bio: 'Senior engineer at a top startup, React & Node.js expert' },
    { id: 'm3', name: 'Aisha Khan', domain: 'Computer Science', rating: 4.7, sessions: 200, price: 350, availability: ['Mon 10AM', 'Wed 3PM', 'Sun 2PM'], bio: 'FAANG software engineer, algorithms & system design specialist' },
    { id: 'm4', name: 'Vikram Nair', domain: 'Cybersecurity', rating: 5.0, sessions: 60, price: 600, availability: ['Fri 6PM', 'Sat 4PM', 'Sun 11AM'], bio: 'Certified ethical hacker, 10+ years in security industry' },
]

// Focus thresholds
export const FOCUS_THRESHOLDS = {
    HIGH: 80,
    MEDIUM: 60,
    LOW: 40,
}

// Quiz score thresholds
export const QUIZ_THRESHOLDS = {
    EXCELLENT: 80,
    AVERAGE: 50,
    POOR: 0,
}

// Nav items per role
export const STUDENT_NAV = [
    { path: '/student/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { path: '/student/courses', label: 'My Courses', icon: 'BookOpen' },
    { path: '/student/learning-path', label: 'Learning Path', icon: 'Map' },
    { path: '/student/notes', label: 'Notes', icon: 'FileText' },
    { path: '/student/linkedin', label: 'LinkedIn Agent', icon: 'Linkedin' },
    { path: '/student/community', label: 'Community', icon: 'Users' },
    { path: '/student/leaderboard', label: 'Leaderboard', icon: 'Trophy' },
]

export const MENTOR_NAV = [
    { path: '/mentor/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { path: '/mentor/students', label: 'My Students', icon: 'GraduationCap' },
    { path: '/mentor/sessions', label: 'Sessions', icon: 'Calendar' },
    { path: '/mentor/community', label: 'Community', icon: 'Users' },
]

export const PARENT_NAV = [
    { path: '/parent/dashboard', label: 'Overview', icon: 'LayoutDashboard' },
    { path: '/parent/focus', label: 'Focus Analytics', icon: 'Activity' },
    { path: '/parent/alerts', label: 'Alerts', icon: 'Bell' },
]

export const ADMIN_NAV = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { path: '/admin/users', label: 'Users', icon: 'Users' },
    { path: '/admin/ai-logs', label: 'AI Logs', icon: 'Terminal' },
    { path: '/admin/courses', label: 'Courses', icon: 'BookOpen' },
]
