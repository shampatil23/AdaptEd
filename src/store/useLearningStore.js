import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const MOCK_QUESTIONS = [
    { id: 'm1', title: 'How do I understand backpropagation intuitively?', description: 'I know the math but cant build intuition...', domain: 'Data Science & AI', authorName: 'Arjun S.', upvotes: 12, answers: 3, createdAt: Date.now() - 3600000 },
    { id: 'm2', title: 'Best resources for system design interviews?', description: 'Preparing for FAANG interviews...', domain: 'Computer Science', authorName: 'Priya M.', upvotes: 8, answers: 5, createdAt: Date.now() - 7200000 },
]

const useLearningStore = create(
    persist(
        (set, get) => ({
            // Mastery tracking
            masteryMap: {},
            completedTopics: [],
            currentCourse: null,
            currentUnit: null,
            learningPath: [],
            setLearningPath: (path) => set({ learningPath: path }),

            // Quiz state
            quizHistory: [],
            currentQuiz: null,
            quizScore: null,

            // Notes & LinkedIn
            notes: [],
            linkedinPosts: [],

            // Session data
            currentSession: null,
            sessions: [],

            // Achievements & Community
            achievements: [],
            badges: [],
            questions: MOCK_QUESTIONS,
            leaderboard: [],

            // --- MASTERY ---
            updateMastery: async (topicId, score, userId) => {
                const { masteryMap } = get()
                set({ masteryMap: { ...masteryMap, [topicId]: score } })
            },

            completeTopic: async (topicId, userId) => {
                const { completedTopics } = get()
                if (!completedTopics.includes(topicId)) {
                    set({ completedTopics: [...completedTopics, topicId] })
                }
            },

            // --- QUIZ ---
            setCurrentQuiz: (quiz) => set({ currentQuiz: quiz, quizScore: null }),

            submitQuiz: async (answers, quiz, userId) => {
                const { quizHistory } = get()
                let correct = 0
                quiz.questions.forEach((q, i) => { if (answers[i] === q.correctAnswer) correct++ })
                const score = Math.round((correct / quiz.questions.length) * 100)
                const record = { quizId: quiz.id, topic: quiz.topic, score, correct, total: quiz.questions.length, timestamp: Date.now() }

                set({ quizScore: score, quizHistory: [record, ...quizHistory].slice(0, 50), currentQuiz: null })
                return { score, correct, total: quiz.questions.length }
            },

            // --- NOTES ---
            addNote: async (note, userId) => {
                const { notes } = get()
                const newNote = { id: `note_${Date.now()}`, ...note, createdAt: Date.now(), userId }
                set({ notes: [newNote, ...notes] })
                return newNote
            },

            deleteNote: async (noteId, userId) => {
                const { notes } = get()
                set({ notes: notes.filter(n => n.id !== noteId) })
            },

            loadNotes: async (userId) => { /* Mocked locally via Zustand persist */ },

            // --- LINKEDIN POSTS ---
            addLinkedInPost: async (post, userId) => {
                const { linkedinPosts } = get()
                const newPost = { id: `post_${Date.now()}`, ...post, createdAt: Date.now() }
                set({ linkedinPosts: [newPost, ...linkedinPosts] })
                return newPost
            },

            // --- SESSIONS ---
            startSession: (course, unit) => {
                const session = { id: `sess_${Date.now()}`, courseId: course?.id, unitId: unit?.id, startTime: Date.now(), focusScore: 100, distractionEvents: [], duration: 0 }
                set({ currentSession: session })
                return session
            },

            updateSessionFocus: (score, distractionEvent = null) => {
                const { currentSession } = get()
                if (!currentSession) return
                const updates = { focusScore: score, duration: Date.now() - currentSession.startTime }
                if (distractionEvent) updates.distractionEvents = [...(currentSession.distractionEvents || []), distractionEvent]
                set({ currentSession: { ...currentSession, ...updates } })
            },

            endSession: async (userId) => {
                const { currentSession, sessions } = get()
                if (!currentSession) return
                const finalSession = { ...currentSession, endTime: Date.now(), duration: Date.now() - currentSession.startTime }
                set({ sessions: [finalSession, ...sessions].slice(0, 100), currentSession: null })
                return finalSession
            },

            loadSessions: async (userId) => { /* Mocked locally via Zustand persist */ },

            // --- ACHIEVEMENTS ---
            unlockAchievement: async (achievement, userId) => {
                const { achievements } = get()
                if (achievements.find(a => a.id === achievement.id)) return
                const newAch = { ...achievement, unlockedAt: Date.now() }
                set({ achievements: [...achievements, newAch] })
                return newAch
            },

            loadAchievements: async (userId) => { /* Mocked locally */ },

            // --- LEADERBOARD & COMMUNITY ---
            loadLeaderboard: async () => { /* Leaderboard is mocked in the component */ },
            updateLeaderboard: async (userId, profile) => { },

            loadQuestions: async () => { /* Handled locally */ },
            postQuestion: async (question, userId, profile) => {
                const { questions } = get()
                const q = { ...question, id: `q_${Date.now()}`, authorId: userId, authorName: profile.displayName, domain: profile.domain, upvotes: 0, answers: 0, createdAt: Date.now() }
                set({ questions: [q, ...questions] })
                return q
            },
        }),
        {
            name: 'adapted-learning',
            partialize: (state) => ({
                masteryMap: state.masteryMap,
                completedTopics: state.completedTopics,
                achievements: state.achievements,
                notes: state.notes,
                linkedinPosts: state.linkedinPosts,
                quizHistory: state.quizHistory,
                sessions: state.sessions,
                questions: state.questions,
            }),
        }
    )
)

export default useLearningStore
