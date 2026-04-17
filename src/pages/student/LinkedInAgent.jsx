import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Linkedin, Sparkles, Copy, Check, X, Briefcase, ChevronDown } from 'lucide-react'
import useAI from '../../hooks/useAI'
import useAuthStore from '../../store/useAuthStore'
import useLearningStore from '../../store/useLearningStore'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { AIThinking } from '../../components/ui/Loader'
import { copyToClipboard, timeAgo } from '../../utils'
import toast from 'react-hot-toast'

const TONES = [
    { value: 'professional', label: '💼 Professional', desc: 'Formal and polished' },
    { value: 'conversational', label: '🗣️ Conversational', desc: 'Friendly and engaging' },
    { value: 'storytelling', label: '📖 Storytelling', desc: 'Narrative driven' },
    { value: 'inspirational', label: '🚀 Inspirational', desc: 'Motivating and uplifting' },
]

const LinkedInAgent = () => {
    const [topic, setTopic] = useState('')
    const [tone, setTone] = useState('professional')
    const [generatedPost, setGeneratedPost] = useState('')
    const [copied, setCopied] = useState(false)
    const [showPreview, setShowPreview] = useState(false)

    const { profile } = useAuthStore()
    const { linkedinPosts, addLinkedInPost } = useLearningStore()
    const { generatePost, isGenerating } = useAI()

    const handleGenerate = async () => {
        if (!topic.trim()) return toast.error('Enter a topic or achievement first')
        const post = await generatePost(profile, topic, tone)
        if (post) {
            setGeneratedPost(post)
            setShowPreview(true)
            await addLinkedInPost({ content: post, topic, tone }, profile?.uid)
            toast.success('Post generated & saved! 🎉')
        }
    }

    const handleCopy = async () => {
        await copyToClipboard(generatedPost)
        setCopied(true)
        toast.success('Copied to clipboard!')
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="space-y-6 max-w-4xl">
            {/* Header */}
            <div className="page-header">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                        <Linkedin className="w-5 h-5 text-white" />
                    </div>
                    <h1 className="page-title mb-0">LinkedIn Agent</h1>
                    <Badge variant="ai">AI Powered</Badge>
                </div>
                <p className="page-subtitle">Transform your learnings into compelling LinkedIn posts that build your personal brand</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* Generator */}
                <div className="card p-6 space-y-5">
                    <h3 className="section-title">Create New Post</h3>

                    <div className="ai-highlight p-4">
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            🤖 Describe your learning achievement or topic, and AI will craft a professional LinkedIn post that showcases your growth.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="input-label">Topic or Achievement</label>
                            <textarea
                                className="input-field resize-none"
                                rows={3}
                                placeholder="e.g., Just completed a machine learning course and built my first neural network. Learned about backpropagation, gradient descent..."
                                value={topic}
                                onChange={e => setTopic(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="input-label">Post Tone</label>
                            <div className="grid grid-cols-2 gap-2">
                                {TONES.map(t => (
                                    <button
                                        key={t.value}
                                        onClick={() => setTone(t.value)}
                                        className={`p-3 rounded-xl border-2 text-left transition-all ${tone === t.value ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30' : 'border-gray-200 dark:border-dark-border hover:border-gray-300'}`}
                                    >
                                        <p className={`text-sm font-medium ${tone === t.value ? 'text-primary-700 dark:text-primary-400' : 'text-gray-700 dark:text-gray-300'}`}>{t.label}</p>
                                        <p className="text-xs text-gray-400 mt-0.5">{t.desc}</p>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {isGenerating && <AIThinking message="Crafting your LinkedIn post..." />}

                        <Button
                            onClick={handleGenerate}
                            isLoading={isGenerating}
                            className="w-full"
                            variant="ai"
                            icon={Sparkles}
                        >
                            Generate Post
                        </Button>
                    </div>
                </div>

                {/* Preview */}
                <div className="space-y-4">
                    {generatedPost ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="card p-5"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="section-title">Post Preview</h3>
                                <div className="flex gap-2">
                                    <Button
                                        onClick={handleCopy}
                                        variant="secondary"
                                        size="sm"
                                        icon={copied ? Check : Copy}
                                    >
                                        {copied ? 'Copied!' : 'Copy'}
                                    </Button>
                                    <a
                                        href={`https://www.linkedin.com/posting/?text=${encodeURIComponent(generatedPost)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary py-2 px-4 text-xs rounded-xl"
                                    >
                                        <Linkedin className="w-3 h-3" />
                                        Post to LinkedIn
                                    </a>
                                </div>
                            </div>

                            {/* LinkedIn Preview Card */}
                            <div className="border border-gray-200 dark:border-dark-border rounded-2xl overflow-hidden">
                                {/* Profile header */}
                                <div className="flex items-center gap-3 p-4 border-b border-gray-100 dark:border-dark-border">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold">
                                        {profile?.displayName?.[0] || 'S'}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">{profile?.displayName}</p>
                                        <p className="text-xs text-gray-400">{profile?.domain} Student • {profile?.college}</p>
                                        <p className="text-xs text-gray-400">Just now • 🌐</p>
                                    </div>
                                </div>

                                {/* Post content */}
                                <div className="p-4">
                                    <p className="text-sm text-gray-700 dark:text-gray-300 font-inter leading-relaxed whitespace-pre-wrap">
                                        {generatedPost}
                                    </p>
                                </div>

                                {/* Engagement bar */}
                                <div className="px-4 py-3 border-t border-gray-100 dark:border-dark-border flex gap-4 text-xs text-gray-400">
                                    <span>👍 Like</span>
                                    <span>💬 Comment</span>
                                    <span>🔁 Repost</span>
                                    <span>📤 Send</span>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <div className="card p-8 text-center">
                            <div className="text-6xl mb-4">💼</div>
                            <h3 className="font-poppins font-semibold text-gray-900 dark:text-white mb-2">Ready to Share Your Growth?</h3>
                            <p className="text-sm text-gray-400 font-inter">Generate a post to preview it here</p>
                        </div>
                    )}

                    {/* Post history */}
                    {linkedinPosts.length > 0 && (
                        <div className="card p-4">
                            <h4 className="text-sm font-poppins font-semibold text-gray-700 dark:text-gray-300 mb-3">Recent Posts</h4>
                            <div className="space-y-2">
                                {linkedinPosts.slice(0, 5).map(post => (
                                    <div
                                        key={post.id}
                                        className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-dark-muted cursor-pointer hover:bg-gray-100 dark:hover:bg-dark-border transition-colors"
                                        onClick={() => { setGeneratedPost(post.content); setShowPreview(true) }}
                                    >
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">{post.topic}</p>
                                            <p className="text-[10px] text-gray-400">{timeAgo(post.createdAt)}</p>
                                        </div>
                                        <Badge variant="blue" size="sm">{post.tone}</Badge>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default LinkedInAgent
