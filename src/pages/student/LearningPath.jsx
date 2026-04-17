import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Map, Lock, CheckCircle, Zap, Play, Star, ChevronRight, Rocket, Crown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useAI from '../../hooks/useAI'
import useAuthStore from '../../store/useAuthStore'
import useLearningStore from '../../store/useLearningStore'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { AIThinking } from '../../components/ui/Loader'
import { ACHIEVEMENT_DEFINITIONS } from '../../constants'
import toast from 'react-hot-toast'

const RARITY_COLORS = {
    common: 'border-gray-300 dark:border-dark-border',
    uncommon: 'border-primary-400 shadow-green',
    rare: 'border-accent-blue shadow-ai',
    epic: 'border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]',
    legendary: 'border-yellow-400 shadow-[0_0_20px_rgba(234,179,8,0.4)]',
}

const TYPE_ICONS = {
    concept: '📚',
    project: '🔨',
    quiz: '⚔️',
    challenge: '👑',
}

const LearningPath = () => {
    const [selectedNode, setSelectedNode] = useState(null)
    const [showAchievement, setShowAchievement] = useState(null)
    const { profile } = useAuthStore()
    const { completedTopics, achievements, unlockAchievement, learningPath, setLearningPath } = useLearningStore()
    const { generatePath, isGenerating } = useAI()
    const navigate = useNavigate()

    useEffect(() => {
        if (!learningPath || learningPath.length === 0) {
            loadPath()
        }
    }, [])

    const loadPath = async () => {
        const generatedPath = await generatePath(profile, completedTopics, profile?.xp || 0)
        if (generatedPath) setLearningPath(generatedPath)
    }

    const isNodeUnlocked = (node) => {
        if (!node.prerequisites?.length) return true
        return node.prerequisites.every(prereq => completedTopics.includes(String(prereq)))
    }

    const isNodeComplete = (node) => completedTopics.includes(String(node.id))

    const handleStartNode = (node) => {
        setSelectedNode(null)
        // Route to course viewer and let the next AI model (CourseViewer's configure lesson) take over!
        navigate(`/student/courses/${node.id}`, { state: { node } })
    }

    const path = learningPath || []

    // Group path by phase
    const phasesMap = path.reduce((acc, node) => {
        const p = node.phase || 'Phase 1'
        if (!acc[p]) acc[p] = []
        acc[p].push(node)
        return acc
    }, {})
    const phaseNames = Object.keys(phasesMap)

    const totalXP = path.reduce((a, n) => a + (n.xpReward || 0), 0)
    const completedCount = path.filter(n => isNodeComplete(n)).length

    const lineColors = [
        'from-blue-500 via-sky-400 to-blue-400',
        'from-red-500 via-rose-400 to-red-400',
        'from-orange-500 via-yellow-400 to-orange-400',
        'from-primary-500 via-accent-blue to-primary-400'
    ]

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="page-title">Learning Path</h1>
                    <p className="page-subtitle">Your personalized RPG journey to mastery ⚔️</p>
                </div>
                <Button onClick={loadPath} isLoading={isGenerating} variant="ai" icon={Rocket}>
                    Regenerate Path
                </Button>
            </div>

            {/* Progress overview */}
            <div className="grid grid-cols-3 gap-4">
                {[
                    { label: 'Nodes Completed', value: `${completedCount}/${path.length}`, icon: '✅' },
                    { label: 'Total XP Available', value: totalXP.toLocaleString(), icon: '⚡' },
                    { label: 'Current Rank', value: profile?.level ? `Level ${profile.level}` : 'Level 1', icon: '🏆' },
                ].map(({ label, value, icon }) => (
                    <div key={label} className="card p-4 text-center">
                        <div className="text-3xl mb-1">{icon}</div>
                        <p className="text-xl font-poppins font-bold text-gray-900 dark:text-white">{value}</p>
                        <p className="text-xs text-gray-400 font-inter">{label}</p>
                    </div>
                ))}
            </div>

            {isGenerating && (
                <div className="flex justify-center">
                    <AIThinking message="AI is crafting your personalized path..." />
                </div>
            )}

            {/* Serpentine Winding Path */}
            <div className="py-12 space-y-24">
                {phaseNames.map((phaseName, phaseIndex) => {
                    const phaseNodes = phasesMap[phaseName]
                    const isLeftToRight = phaseIndex % 2 === 0
                    const gradients = lineColors[phaseIndex % lineColors.length]

                    return (
                        <div key={phaseName} className="relative">
                            {/* The thick thematic roadmap line */}
                            <div className={`absolute top-1/2 left-0 right-0 h-8 opacity-20 rounded-full z-0 bg-gradient-to-r ${isLeftToRight ? gradients : [...gradients.split(' ')].reverse().join(' ')}`} />

                            {/* Curve connecting to the NEXT phase */}
                            {phaseIndex < phaseNames.length - 1 && (
                                <div className={`absolute top-1/2 h-32 w-16 opacity-30 z-0
                                    ${isLeftToRight
                                        ? '-right-8 border-r-8 border-b-8 rounded-br-[40px] border-blue-500'
                                        : '-left-8 border-l-8 border-b-8 rounded-bl-[40px] border-red-500'}`}
                                />
                            )}
                            {/* Lead-in from PREVIOUS phase */}
                            {phaseIndex > 0 && (
                                <div className={`absolute -top-[6rem] h-24 w-16 opacity-30 z-0
                                    ${isLeftToRight
                                        ? '-left-8 border-l-8 border-t-8 rounded-tl-[40px] border-orange-500'
                                        : '-right-8 border-r-8 border-t-8 rounded-tr-[40px] border-rose-500'}`}
                                />
                            )}

                            {/* Phase Header */}
                            <div className={`absolute -top-10 ${isLeftToRight ? 'left-2' : 'right-2'}`}>
                                <h3 className="text-sm font-poppins font-bold uppercase tracking-widest text-gray-900 dark:text-white bg-white/80 dark:bg-dark-bg/80 px-3 py-1 rounded-full shadow-sm">
                                    🚀 {phaseName}
                                </h3>
                            </div>

                            {/* Node Row */}
                            <div className={`flex w-full relative z-10 ${isLeftToRight ? 'flex-row' : 'flex-row-reverse'} justify-between items-center`}>
                                {phaseNodes.map((node, i) => {
                                    const unlocked = isNodeUnlocked(node)
                                    const complete = isNodeComplete(node)

                                    return (
                                        <div key={node.id} className="w-1/3 px-2 flex justify-center">
                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                                className={`w-full max-w-[280px] ${!unlocked ? 'opacity-60 saturate-50' : ''}`}
                                                onClick={() => unlocked && setSelectedNode(node)}
                                            >
                                                <div className={`card-hover p-4 border-2 bg-white dark:bg-dark-card cursor-pointer transition-all duration-300 relative ${RARITY_COLORS[node.rarity || 'common']} ${complete ? 'border-primary-500 shadow-green scale-[1.02]' : ''}`}>

                                                    {/* Central Icon Pin */}
                                                    <div className={`absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-4 flex items-center justify-center bg-white dark:bg-dark-card z-20 ${complete ? 'border-primary-500 text-primary-500' : unlocked ? `border-gray-800 dark:border-white shadow-lg` : 'border-gray-300 dark:border-dark-border'}`}>
                                                        {complete ? <CheckCircle className="w-5 h-5 bg-primary-500 text-white rounded-full" /> : <span className="text-xl">{node.icon || TYPE_ICONS[node.type] || '📌'}</span>}
                                                    </div>

                                                    <div className="mt-4 text-center">
                                                        <h4 className="font-poppins font-bold text-sm text-gray-900 dark:text-white line-clamp-1">{node.title}</h4>
                                                        <p className="text-[10px] text-gray-400 font-inter mb-2 uppercase tracking-wide">{node.type} • {node.estimatedHours}h</p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400 font-inter line-clamp-2 h-8 leading-tight mb-3">
                                                            {node.description}
                                                        </p>
                                                    </div>

                                                    <div className="flex items-center justify-between border-t border-gray-100 dark:border-dark-border pt-3">
                                                        <Badge variant="yellow" size="sm">⚡ {node.xpReward}</Badge>
                                                        {node.difficulty && (
                                                            <div className="flex gap-0.5">
                                                                {Array.from({ length: node.difficulty }).map((_, di) => <Star key={di} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Node detail modal */}
            <AnimatePresence>
                {selectedNode && (
                    <div className="modal-backdrop" onClick={() => setSelectedNode(null)}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="w-full max-w-md modal-content"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="text-center mb-5">
                                <div className="text-5xl mb-3">{selectedNode.icon || '📌'}</div>
                                <h3 className="text-xl font-poppins font-bold text-gray-900 dark:text-white">{selectedNode.title}</h3>
                                <p className="text-gray-400 text-sm font-inter mt-1">{selectedNode.description}</p>
                            </div>
                            <div className="grid grid-cols-3 gap-3 mb-5">
                                <div className="text-center p-3 bg-gray-50 dark:bg-dark-muted rounded-xl">
                                    <p className="text-lg font-bold text-primary-600">⚡{selectedNode.xpReward}</p>
                                    <p className="text-xs text-gray-400">XP Reward</p>
                                </div>
                                <div className="text-center p-3 bg-gray-50 dark:bg-dark-muted rounded-xl">
                                    <p className="text-lg font-bold text-gray-800 dark:text-white">{selectedNode.estimatedHours}h</p>
                                    <p className="text-xs text-gray-400">Est. Time</p>
                                </div>
                                <div className="text-center p-3 bg-gray-50 dark:bg-dark-muted rounded-xl">
                                    <p className="text-lg font-bold text-gray-800 dark:text-white">{'⭐'.repeat(selectedNode.difficulty || 1)}</p>
                                    <p className="text-xs text-gray-400">Difficulty</p>
                                </div>
                            </div>
                            <Button onClick={() => handleStartNode(selectedNode)} className="w-full" icon={Play}>
                                Start Learning Now
                            </Button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Achievement popup */}
            <AnimatePresence>
                {showAchievement && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, x: '-50%' }}
                        animate={{ opacity: 1, y: 0, x: '-50%' }}
                        exit={{ opacity: 0, y: 50, x: '-50%' }}
                        className="fixed bottom-8 left-1/2 z-50"
                    >
                        <div className="glass-card px-6 py-4 flex items-center gap-4 border-2 border-yellow-400 shadow-[0_0_30px_rgba(234,179,8,0.4)]">
                            <div className="text-4xl">{showAchievement.icon}</div>
                            <div>
                                <p className="text-xs text-yellow-500 font-bold uppercase tracking-wide">Achievement Unlocked!</p>
                                <p className="font-poppins font-bold text-gray-900 dark:text-white">{showAchievement.title}</p>
                                <p className="text-xs text-gray-400">{showAchievement.description}</p>
                            </div>
                            <Badge variant="yellow">+{showAchievement.xpReward} XP</Badge>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default LearningPath
