import { useState, useCallback } from 'react'
import toast from 'react-hot-toast'
import aiService from '../services/aiService'

export const useAI = () => {
    const [isGenerating, setIsGenerating] = useState(false)
    const [error, setError] = useState(null)
    const [lastResult, setLastResult] = useState(null)

    const execute = useCallback(async (fn, ...args) => {
        setIsGenerating(true)
        setError(null)
        try {
            const result = await fn(...args)
            setLastResult(result)
            return result
        } catch (err) {
            setError(err.message)
            toast.error('AI service error. Using simulation mode.')
            return null
        } finally {
            setIsGenerating(false)
        }
    }, [])

    const analyzeStyle = useCallback((youtuber) =>
        execute(aiService.analyzeTeachingStyle, youtuber), [execute])

    const generateLesson = useCallback((profile, mastery, attention) =>
        execute(aiService.generateLessonConfig, profile, mastery, attention), [execute])

    const generateReport = useCallback((sessions) =>
        execute(aiService.generateAttentionReport, sessions), [execute])

    const generatePost = useCallback((profile, topic, tone) =>
        execute(aiService.generateLinkedInPost, profile, topic, tone), [execute])

    const generateNotes = useCallback((topic, content, profile) =>
        execute(aiService.generateAutoNotes, topic, content, profile), [execute])

    const generatePath = useCallback((profile, completed, score) =>
        execute(aiService.generateLearningPath, profile, completed, score), [execute])

    const generateQuiz = useCallback((topic, difficulty, count) =>
        execute(aiService.generateQuiz, topic, difficulty, count), [execute])

    return {
        isGenerating,
        error,
        lastResult,
        analyzeStyle,
        generateLesson,
        generateReport,
        generatePost,
        generateNotes,
        generatePath,
        generateQuiz,
    }
}

export default useAI
