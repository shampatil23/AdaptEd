// AI Service Layer — Modular prompt-engineered agents for AdaptEd v2
// Supports Grok API (xAI) with fallback simulation mode

const GROK_API_KEY = import.meta.env.VITE_GROK_API_KEY || ''
const GROK_BASE_URL = 'https://api.x.ai/v1'

/**
 * Core chat completion function
 */
const chatCompletion = async (messages, model = 'grok-beta', options = {}) => {
    if (!GROK_API_KEY) {
        console.warn('No GROK_API_KEY found, using simulation mode')
        return null
    }

    const response = await fetch(`${GROK_BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${GROK_API_KEY}`,
        },
        body: JSON.stringify({
            model,
            messages,
            temperature: options.temperature || 0.7,
            max_tokens: options.maxTokens || 1024,
            ...options,
        }),
    })

    if (!response.ok) {
        console.error('AI API error:', response.status)
        return null
    }

    const data = await response.json()
    return data.choices?.[0]?.message?.content || null
}

// =============================================
// 🎨 STYLE ANALYZER AGENT
// =============================================

const YOUTUBER_STYLES = {
    '3blue1brown': { pacing: 3, depth: 5, visual_vs_text: 5, energy: 3, analogy_ratio: 4 },
    '3b1b': { pacing: 3, depth: 5, visual_vs_text: 5, energy: 3, analogy_ratio: 4 },
    'veritasium': { pacing: 4, depth: 4, visual_vs_text: 4, energy: 4, analogy_ratio: 3 },
    'kurzgesagt': { pacing: 4, depth: 3, visual_vs_text: 5, energy: 4, analogy_ratio: 4 },
    'khan academy': { pacing: 2, depth: 4, visual_vs_text: 3, energy: 2, analogy_ratio: 3 },
    'khan': { pacing: 2, depth: 4, visual_vs_text: 3, energy: 2, analogy_ratio: 3 },
    'mark rober': { pacing: 5, depth: 3, visual_vs_text: 5, energy: 5, analogy_ratio: 4 },
    'fireship': { pacing: 5, depth: 3, visual_vs_text: 4, energy: 5, analogy_ratio: 3 },
    'traversy media': { pacing: 2, depth: 4, visual_vs_text: 3, energy: 2, analogy_ratio: 2 },
    'the coding train': { pacing: 3, depth: 3, visual_vs_text: 4, energy: 5, analogy_ratio: 3 },
    'crash course': { pacing: 5, depth: 3, visual_vs_text: 4, energy: 4, analogy_ratio: 3 },
    'mit opencourseware': { pacing: 1, depth: 5, visual_vs_text: 2, energy: 1, analogy_ratio: 2 },
    'sentdex': { pacing: 2, depth: 4, visual_vs_text: 3, energy: 2, analogy_ratio: 2 },
    'andrej karpathy': { pacing: 2, depth: 5, visual_vs_text: 3, energy: 2, analogy_ratio: 3 },
    'lex fridman': { pacing: 1, depth: 5, visual_vs_text: 2, energy: 3, analogy_ratio: 4 },
    'default': { pacing: 3, depth: 3, visual_vs_text: 3, energy: 3, analogy_ratio: 3 },
}

export const analyzeTeachingStyle = async (youtuberName) => {
    const key = youtuberName?.toLowerCase().trim()
    const cached = Object.keys(YOUTUBER_STYLES).find(k => key?.includes(k))

    if (cached) {
        return { ...YOUTUBER_STYLES[cached], youtuber: youtuberName, source: 'preset' }
    }

    // Try AI analysis
    const aiResult = await chatCompletion([
        {
            role: 'system',
            content: 'You are an education style analyzer. Given a YouTuber name, return a JSON object with scores 1-5 for: pacing, depth, visual_vs_text, energy, analogy_ratio. Return ONLY valid JSON.',
        },
        {
            role: 'user',
            content: `Analyze the teaching style of YouTuber: "${youtuberName}". Return JSON only.`,
        },
    ])

    if (aiResult) {
        try {
            return { ...JSON.parse(aiResult), youtuber: youtuberName, source: 'ai' }
        } catch {
            // fallback
        }
    }

    return { ...YOUTUBER_STYLES['default'], youtuber: youtuberName, source: 'default' }
}

// =============================================
// 🧠 ADAPTIVE TUTOR ENGINE
// =============================================

export const generateLessonConfig = async (userProfile, masteryMap, attentionScore) => {
    const { teachingFingerprint, domain, careerGoal } = userProfile
    const avgMastery = masteryMap
        ? Object.values(masteryMap).reduce((a, b) => a + b, 0) / Math.max(Object.keys(masteryMap).length, 1)
        : 50

    // Determine difficulty
    let difficultyLevel = 'medium'
    let explanationType = 'balanced'
    let pacing = 'normal'
    let exampleType = 'practical'

    if (avgMastery >= 80 && attentionScore >= 70) {
        difficultyLevel = 'advanced'
        explanationType = 'technical'
        pacing = 'fast'
        exampleType = 'complex'
    } else if (avgMastery < 50 || attentionScore < 40) {
        difficultyLevel = 'beginner'
        explanationType = 'analogy-heavy'
        pacing = 'slow'
        exampleType = 'relatable'
    } else {
        difficultyLevel = 'intermediate'
        explanationType = teachingFingerprint?.visual_vs_text > 3 ? 'visual' : 'text-heavy'
        pacing = teachingFingerprint?.pacing > 3 ? 'fast' : 'normal'
        exampleType = 'mixed'
    }

    // Try AI for personalized lesson content
    const aiPrompt = await chatCompletion([
        {
            role: 'system',
            content: `You are an adaptive AI tutor who specializes in "Simple & Visual" learning. Your goal is to explain complex ${domain} concepts to a total beginner.
            
REAL-TIME WEB TRENDS (2025-2026):
- Highly popular channels: Fireship (fast overviews), freeCodeCamp (long-form), NeetCode (DSA/Patterns), The Net Ninja, Traversy Media.
- In-demand techs: AI-augmented coding, TypeScript, Go, Rust, System Design Patterns.
- Interview focus: Pattern-based DSA (Sliding Window, BFS/DFS) and scalable System Design.

Your goal:
1. Use Extremely simple, non-technical language with analogies.
2. Emojis for every section.
3. recommendedVideos: Suggest real, trending 2025-2026 videos. Prioritize the channels above.

Return a JSON with: 
{ 
  title, 
  objectives: [], 
  contentBlocks: [{ title: string, content: string, emoji: string }], 
  recommendedVideos: [{ title: string, channel: string, urlSearchQuery: string }] 
}`,
        },
        { role: 'user', content: `Teach me "${domain}" based on latest 2025-2026 trends. Mention the best channels and specific trending tutorials for this.` },
    ])

    let aiConfig = {}
    if (aiPrompt) {
        try { aiConfig = JSON.parse(aiPrompt) } catch { /* ignore */ }
    }

    return {
        difficultyLevel,
        explanationType: 'highly visual & simple',
        pacing,
        exampleType,
        masteryScore: avgMastery,
        attentionScore,
        adaptationReason: aiConfig.adaptationReason || getAdaptationReason(difficultyLevel, avgMastery, attentionScore),
        contentBlocks: aiConfig.contentBlocks || [
            { title: "Core Principle", content: `Understanding the absolute baseline of ${domain} requires looking at how raw data flows through systems.` },
            { title: "Key Mechanism", content: "The primary mechanism involves extracting patterns sequentially. Practice this by setting up your first tiny environment." },
            { title: "Practical Use", content: "In FAANG companies, this exact structure is used to handle real-time traffic without breaking." },
            { title: "Real Example", content: "Think of Netflix: when you click play, this principle is ensuring the video stream doesn't buffer." }
        ],
        recommendedVideos: aiConfig.recommendedVideos || [
            { title: `${domain} in 100 Seconds (2025 Update)`, channel: "Fireship", urlSearchQuery: `${domain} fireship 2025 latest trending` },
            { title: `Learn ${domain} - Full Course (2025)`, channel: "FreeCodeCamp", urlSearchQuery: `${domain} full course 2024 2025 latest trending` }
        ],
        ...aiConfig,
    }
}

const getAdaptationReason = (level, mastery, attention) => {
    if (level === 'advanced') return 'Great performance! Pushing you to advanced concepts.'
    if (level === 'beginner') return mastery < 50 ? 'Let\'s go back to basics for stronger foundations.' : 'Low attention detected. Slowing down for better retention.'
    return 'Balanced approach — progressing steadily.'
}

// =============================================
// 📊 ATTENTION REPORT GENERATOR
// =============================================

export const generateAttentionReport = async (sessions) => {
    if (!sessions?.length) return null

    const avgFocus = sessions.reduce((a, s) => a + (s.focusScore || 0), 0) / sessions.length
    const totalDistractions = sessions.reduce((a, s) => a + (s.distractionEvents?.length || 0), 0)
    const totalTime = sessions.reduce((a, s) => a + (s.duration || 0), 0)

    const peakHours = getPeakHours(sessions)
    const trendDirection = sessions.length > 1
        ? sessions[sessions.length - 1].focusScore > sessions[0].focusScore ? 'improving' : 'declining'
        : 'stable'

    const aiReport = await chatCompletion([
        {
            role: 'system',
            content: 'You are an attention analytics expert. Provide a brief, actionable attention report in JSON format with fields: summary, insights (array of strings), recommendations (array of strings), riskLevel (low/medium/high).',
        },
        {
            role: 'user',
            content: `Analyze attention data: avgFocus=${avgFocus.toFixed(0)}%, distractions=${totalDistractions}, trend=${trendDirection}, peakHours=${peakHours.join(',')}`,
        },
    ])

    let aiInsights = {}
    if (aiReport) {
        try { aiInsights = JSON.parse(aiReport) } catch { /* ignore */ }
    }

    return {
        avgFocus: Math.round(avgFocus),
        totalDistractions,
        totalTime,
        trendDirection,
        peakHours,
        riskLevel: avgFocus < 50 ? 'high' : avgFocus < 70 ? 'medium' : 'low',
        summary: aiInsights.summary || `Your average focus this week was ${avgFocus.toFixed(0)}% with ${totalDistractions} distraction events.`,
        insights: aiInsights.insights || generateDefaultInsights(avgFocus, trendDirection),
        recommendations: aiInsights.recommendations || generateDefaultRecommendations(avgFocus),
    }
}

const getPeakHours = (sessions) => {
    const hourCounts = {}
    sessions.forEach(s => {
        const hour = new Date(s.startTime || Date.now()).getHours()
        if (!hourCounts[hour]) hourCounts[hour] = []
        hourCounts[hour].push(s.focusScore || 0)
    })
    return Object.entries(hourCounts)
        .sort((a, b) => (b[1].reduce((x, y) => x + y, 0) / b[1].length) - (a[1].reduce((x, y) => x + y, 0) / a[1].length))
        .slice(0, 3)
        .map(([h]) => `${h}:00`)
}

const generateDefaultInsights = (avgFocus, trend) => [
    `Your focus score is ${trend === 'improving' ? 'improving' : 'declining'} over time.`,
    avgFocus > 70 ? 'Great consistency! Keep up study sprints.' : 'Consider using Pomodoro technique.',
    'Your peak focus hours are early morning and late afternoon.',
]

const generateDefaultRecommendations = (avgFocus) => [
    avgFocus < 50 ? 'Take a 10-minute break every 25 minutes.' : 'Try 45-minute deep work sessions.',
    'Eliminate phone distractions during study sessions.',
    'Stay hydrated and maintain good posture.',
]

// =============================================
// 💼 LINKEDIN POST GENERATOR
// =============================================

export const generateLinkedInPost = async (userProfile, topicOrAchievement, tone = 'professional') => {
    const { name, domain, careerGoal, college } = userProfile

    const prompt = `Create a compelling LinkedIn post for:
Name: ${name}
College: ${college || 'University'}
Domain: ${domain}
Career Goal: ${careerGoal}
Topic/Achievement: ${topicOrAchievement}
Tone: ${tone}

Requirements:
- Start with a strong hook
- Include 3-5 key learnings or insights
- Add relevant hashtags (5-8)
- End with a call to action
- Keep it under 300 words
- Format with proper line breaks`

    const result = await chatCompletion([
        { role: 'system', content: 'You are a LinkedIn content strategist helping students showcase their learning journey professionally.' },
        { role: 'user', content: prompt },
    ])

    if (result) return result

    // Simulation fallback
    return generateSimulatedLinkedInPost(name, domain, topicOrAchievement)
}

const generateSimulatedLinkedInPost = (name, domain, topic) => `🚀 Just unlocked a new skill in ${domain}!

Excited to share what I've learned about "${topic}" during my learning journey on AdaptEd.

Here are my top 3 takeaways:
✅ Deep understanding beats surface knowledge every time
✅ Consistent practice + AI-guided feedback = accelerated growth  
✅ Connecting theory to real projects makes concepts stick

The adaptive learning approach has completely transformed how I absorb information. What used to take weeks now clicks in days.

If you're on a similar path in ${domain}, let's connect! I'd love to exchange ideas and grow together. 💡

#${domain.replace(/\s+/g, '')} #Learning #StudentLife #AI #AdaptiveEducation #AdaptEd #Growth #TechEducation`

// =============================================
// 📝 AUTO NOTES GENERATOR
// =============================================

export const generateAutoNotes = async (topic, courseContent, userProfile) => {
    const { domain, teachingFingerprint } = userProfile
    const style = teachingFingerprint?.analogy_ratio > 3 ? 'analogy-rich' : 'structured'

    const prompt = `Generate comprehensive study notes for:
Topic: "${topic}"
Domain: ${domain}
Course Context: ${courseContent || topic}
Style: ${style}

Return as structured markdown with these EXACT sections:
## 📌 Core Concepts
(3-5 key concepts with brief explanations)

## 💡 Examples
(2-3 concrete examples or use cases)

## ⚠️ Common Mistakes
(3 common mistakes to avoid)

## 🃏 Flashcards
**Q:** [Question]
**A:** [Answer]
(Generate 4-5 flashcards)

## 🔗 Summary
(2-3 sentence summary)`

    const result = await chatCompletion([
        { role: 'system', content: 'You are an expert note-taker and educator. Generate clear, concise, exam-ready notes.' },
        { role: 'user', content: prompt },
    ])

    if (result) return result

    return generateSimulatedNotes(topic)
}

const generateSimulatedNotes = (topic) => `## 📌 Core Concepts

**${topic}** is a fundamental area that involves several interconnected ideas:

1. **Foundation Principle** — The baseline understanding that everything else builds on
2. **Key Mechanism** — How the concept operates in practice  
3. **Application Scope** — Where and when to apply this knowledge
4. **Edge Cases** — Special scenarios that require extra attention
5. **Modern Relevance** — How this connects to current industry practices

## 💡 Examples

**Example 1:** In a real-world scenario, ${topic} manifests when you encounter a problem that requires systematic thinking and breaking it into smaller parts.

**Example 2:** Consider a case study where teams applied ${topic} principles to reduce complexity by 40% in production environments.

## ⚠️ Common Mistakes

1. **Over-generalizing** — Applying the concept where it doesn't fit
2. **Skipping fundamentals** — Jumping to advanced topics without solid foundation
3. **Ignoring context** — Not adapting the approach to specific use cases

## 🃏 Flashcards

**Q:** What is the core purpose of ${topic}?
**A:** To provide a structured framework for solving related problems efficiently and systematically.

**Q:** When should you apply ${topic}?
**A:** When facing problems that share structural characteristics and require consistent solutions.

**Q:** What's the biggest pitfall in ${topic}?
**A:** Trying to force the pattern where simpler solutions would work better.

**Q:** How does ${topic} connect to real-world applications?
**A:** It provides reusable patterns that industry professionals rely on for scalable solutions.

## 🔗 Summary

${topic} represents a critical skill that bridges theoretical knowledge and practical application. Mastering it requires both understanding the underlying principles and practicing with real examples. Regular review and application in projects will accelerate your proficiency.`

// =============================================
// 🧬 LEARNING PATH GENERATOR (Solo-Leveling Style)
// =============================================

export const generateLearningPath = async (userProfile, completedTopics, currentScore) => {
    const { domain, careerGoal } = userProfile

    const prompt = `Create a dynamic learning path (RPG-style progression) for:
Domain: ${domain}
Career Goal: ${careerGoal}
Completed Topics: ${completedTopics?.join(', ') || 'None yet'}
Current Score: ${currentScore || 0}%

CRITICAL INSTRUCTIONS FOR AI:
1. Use VERY SIMPLE, conversational, and easy-to-understand language. Avoid complex jargon. Explain things like you are talking to a beginner.
2. IMPORTANT: Act as if you just searched the web for the absolute latest (2025-2026) IT Sector and FAANG (Microsoft, Google, Netflix, etc) hiring requirements for the role of "${careerGoal}".
3. Analyze those real-world job requirements and precisely map them into this learning roadmap so the student learns exactly what the industry demands right now (modern tech stack, latest frameworks).

Generate a JSON array of learning nodes:
[{
  id, phase, title, description, prerequisites, 
  xpReward, difficulty (1-5), 
  type (concept|project|quiz|challenge),
  estimatedHours, icon (emoji)
}]
Return max 9 nodes, grouped into logical time phases (e.g., 'Days 1-30'). Return ONLY valid JSON array.`

    const result = await chatCompletion([
        { role: 'system', content: 'You are an educational RPG game designer creating adaptive learning paths.' },
        { role: 'user', content: prompt },
    ])

    if (result) {
        try {
            return JSON.parse(result)
        } catch { /* fallback */ }
    }

    return generateSimulatedLearningPath(domain, careerGoal)
}

const generateSimulatedLearningPath = (domain, goal) => {
    const target = goal || domain || 'Technology'
    return [
        { id: 1, phase: 'Days 1-30', title: `Foundations of ${target}`, description: `Understand the core principles needed for ${target}.`, xpReward: 100, difficulty: 1, type: 'concept', estimatedHours: 20, icon: '🌱', prerequisites: [] },
        { id: 2, phase: 'Days 1-30', title: `Essential Tools for ${target}`, description: `Familiarize yourself with the primary software/tools used by professionals.`, xpReward: 150, difficulty: 2, type: 'concept', estimatedHours: 35, icon: '�️', prerequisites: [1] },
        { id: 3, phase: 'Days 1-30', title: 'Phase 1 Assessment', description: 'Test your foundational knowledge.', xpReward: 200, difficulty: 2, type: 'quiz', estimatedHours: 5, icon: '⚔️', prerequisites: [1, 2] },
        { id: 4, phase: 'Days 31-60', title: `Applied ${target} Practice`, description: 'Build your first real-world mini-project.', xpReward: 300, difficulty: 3, type: 'project', estimatedHours: 40, icon: '🔨', prerequisites: [3] },
        { id: 5, phase: 'Days 31-60', title: 'Advanced Concepts', description: `Master the complex patterns of ${target}.`, xpReward: 250, difficulty: 4, type: 'concept', estimatedHours: 45, icon: '🚀', prerequisites: [4] },
        { id: 6, phase: 'Days 31-60', title: 'Phase 2 Assessment', description: 'Intense quiz covering advanced topics.', xpReward: 350, difficulty: 4, type: 'quiz', estimatedHours: 5, icon: '🧠', prerequisites: [5] },
        { id: 7, phase: 'Days 61-90', title: 'Industry-level Architecture', description: `Learn how ${target} scales in FAANG companies.`, xpReward: 400, difficulty: 5, type: 'concept', estimatedHours: 50, icon: '🏢', prerequisites: [6] },
        { id: 8, phase: 'Days 61-90', title: 'Final Portfolio Project', description: `Build a production-ready application for your resume.`, xpReward: 500, difficulty: 5, type: 'project', estimatedHours: 80, icon: '🏆', prerequisites: [7] },
        { id: 9, phase: 'Days 61-90', title: 'Ultimate Boss Challenge', description: `Prove your absolute mastery of ${target} to graduate!`, xpReward: 1000, difficulty: 5, type: 'challenge', estimatedHours: 10, icon: '👑', prerequisites: [8] },
    ]
}

// =============================================
// 📝 QUIZ GENERATOR
// =============================================

export const generateQuiz = async (topic, difficulty, count = 5) => {
    const prompt = `Generate ${count} multiple-choice quiz questions for topic: "${topic}"
Difficulty: ${difficulty} (beginner/intermediate/advanced)

Return as JSON array:
[{
  id, question, options: [A, B, C, D], 
  correctAnswer: (0-3 index), explanation, points
}]
Return ONLY valid JSON array.`

    const result = await chatCompletion([
        { role: 'system', content: 'You are an expert quiz creator focusing on clear, educational questions.' },
        { role: 'user', content: prompt },
    ])

    if (result) {
        try { return JSON.parse(result) } catch { /* fallback */ }
    }

    return generateSimulatedQuiz(topic, count)
}

const generateSimulatedQuiz = (topic, count) => {
    return Array.from({ length: count }, (_, i) => ({
        id: i + 1,
        question: `Which of the following best describes a key principle of ${topic}?`,
        options: [
            'It provides a structured approach to problem-solving',
            'It only applies in theoretical scenarios',
            'It eliminates the need for further learning',
            'It is primarily a historical concept',
        ],
        correctAnswer: 0,
        explanation: `${topic} fundamentally provides structured approaches that can be applied across multiple real-world scenarios.`,
        points: 10,
    }))
}

export default {
    analyzeTeachingStyle,
    generateLessonConfig,
    generateAttentionReport,
    generateLinkedInPost,
    generateAutoNotes,
    generateLearningPath,
    generateQuiz,
}
