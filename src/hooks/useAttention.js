import { useState, useEffect, useRef, useCallback } from 'react'
import useLearningStore from '../store/useLearningStore'
import useAuthStore from '../store/useAuthStore'

const INACTIVITY_THRESHOLD = 30000 // 30 seconds
const FOCUS_CHECK_INTERVAL = 5000   // 5 seconds
const DISTRACTION_PROBABILITY = 0.1 // 10% chance per interval

export const useAttention = (courseId = null, unitId = null) => {
    const [focusScore, setFocusScore] = useState(100)
    const [isTracking, setIsTracking] = useState(false)
    const [distractionCount, setDistractionCount] = useState(0)
    const [lastActivity, setLastActivity] = useState(Date.now())
    const [sessionStartTime, setSessionStartTime] = useState(null)
    const [attentionHistory, setAttentionHistory] = useState([])
    const [isDistracted, setIsDistracted] = useState(false)

    const intervalRef = useRef(null)
    const inactivityRef = useRef(null)
    const { updateSessionFocus, endSession, startSession, currentSession } = useLearningStore()
    const { user, profile } = useAuthStore()

    // Track user activity
    const handleActivity = useCallback(() => {
        setLastActivity(Date.now())
        if (isDistracted) {
            setIsDistracted(false)
            setFocusScore(prev => Math.min(100, prev + 5))
        }
    }, [isDistracted])

    useEffect(() => {
        const events = ['mousedown', 'mousemove', 'keydown', 'scroll', 'touchstart', 'click']
        events.forEach(e => window.addEventListener(e, handleActivity, { passive: true }))
        return () => events.forEach(e => window.removeEventListener(e, handleActivity))
    }, [handleActivity])

    // Simulate focus tracking
    const simulateFocusCheck = useCallback(() => {
        const timeSinceActivity = Date.now() - lastActivity
        const inactivityPenalty = timeSinceActivity > INACTIVITY_THRESHOLD ? 15 : 0
        const randomDrop = Math.random() < DISTRACTION_PROBABILITY ? Math.random() * 20 : 0
        const recovery = Math.random() < 0.3 ? 3 : 0

        setFocusScore(prev => {
            const newScore = Math.max(10, Math.min(100, prev - inactivityPenalty - randomDrop + recovery))

            if (newScore < 50 && !isDistracted) {
                setIsDistracted(true)
                setDistractionCount(c => c + 1)
                const event = {
                    type: inactivityPenalty > 0 ? 'inactivity' : 'random',
                    timestamp: Date.now(),
                    scoreDrop: prev - newScore,
                }
                updateSessionFocus(newScore, event)
            } else {
                updateSessionFocus(newScore)
            }

            setAttentionHistory(prev_h => [...prev_h, { score: newScore, time: Date.now() }].slice(-30))
            return newScore
        })
    }, [lastActivity, isDistracted, updateSessionFocus])

    const startTracking = useCallback((course = null, unit = null) => {
        if (isTracking) return
        setIsTracking(true)
        setSessionStartTime(Date.now())
        setFocusScore(100)
        setDistractionCount(0)
        setAttentionHistory([])
        startSession(course, unit)

        intervalRef.current = setInterval(simulateFocusCheck, FOCUS_CHECK_INTERVAL)
    }, [isTracking, simulateFocusCheck, startSession])

    const stopTracking = useCallback(async () => {
        if (!isTracking) return null
        clearInterval(intervalRef.current)
        setIsTracking(false)
        const session = await endSession(user?.uid)
        return session
    }, [isTracking, endSession, user])

    // Page visibility tracking
    useEffect(() => {
        const handleVisibility = () => {
            if (document.hidden && isTracking) {
                setFocusScore(prev => Math.max(10, prev - 20))
                setIsDistracted(true)
                setDistractionCount(c => c + 1)
            } else if (!document.hidden && isDistracted) {
                setIsDistracted(false)
            }
        }
        document.addEventListener('visibilitychange', handleVisibility)
        return () => document.removeEventListener('visibilitychange', handleVisibility)
    }, [isTracking, isDistracted])

    useEffect(() => {
        return () => {
            clearInterval(intervalRef.current)
            clearTimeout(inactivityRef.current)
        }
    }, [])

    const getFocusLevel = () => {
        if (focusScore >= 80) return { label: 'High Focus', color: 'green', emoji: '🎯' }
        if (focusScore >= 60) return { label: 'Moderate', color: 'yellow', emoji: '⚠️' }
        if (focusScore >= 40) return { label: 'Low Focus', color: 'orange', emoji: '😵' }
        return { label: 'Distracted', color: 'red', emoji: '❌' }
    }

    const getSessionDuration = () => {
        if (!sessionStartTime) return 0
        return Math.floor((Date.now() - sessionStartTime) / 1000)
    }

    return {
        focusScore,
        isTracking,
        isDistracted,
        distractionCount,
        attentionHistory,
        focusLevel: getFocusLevel(),
        sessionDuration: getSessionDuration(),
        startTracking,
        stopTracking,
    }
}

export default useAttention
