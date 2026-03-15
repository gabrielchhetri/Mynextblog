"use client"

import { useState, useEffect, useMemo, Suspense, type ElementType } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { type User } from "@supabase/supabase-js"
import { createClient } from "@/lib/supabase-client"
import { calculatePostCost } from "@/lib/pricing"
import { getMaxWordCount } from "@/lib/tier-limits"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Sparkles, ArrowLeft, Loader2, CheckCircle2, AlertCircle, Image as ImageIcon, Search, FileText, Tag } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useWorkspace } from "@/lib/workspace-context"
import { TemplateSelector } from "@/components/dashboard/template-selector"
import { type BlogTemplate } from "@/lib/blog-templates"

type GenerationStep = 'idle' | 'research' | 'content' | 'image' | 'seo' | 'saving' | 'complete' | 'error'

interface StepInfo {
    step: GenerationStep
    title: string
    description: string
    model?: string
    icon: ElementType
}

const STEPS: StepInfo[] = [
    {
        step: 'research',
        title: 'AI Research',
        description: 'Analyzing topic and creating outline',
        model: 'Claude Haiku 4.5',
        icon: Search,
    },
    {
        step: 'content',
        title: 'Content Generation',
        description: 'Writing your blog post',
        model: 'Claude Sonnet 4.6',
        icon: FileText,
    },
    {
        step: 'image',
        title: 'Image Generation',
        description: 'Creating featured image',
        model: 'FLUX AI',
        icon: ImageIcon,
    },
    {
        step: 'seo',
        title: 'SEO Optimization',
        description: 'Generating meta tags and keywords',
        model: 'Claude Haiku 4.5',
        icon: Tag,
    },
]

function extractErrorMessage(errorData: Record<string, unknown>, fallback: string): string {
    if (typeof errorData.error === 'string') return errorData.error
    if (Array.isArray(errorData.error)) {
        // Zod validation errors come as an array of issue objects
        return errorData.error.map((e: { message?: string }) => e.message || 'Validation error').join(', ')
    }
    return fallback
}

function NewCampaignPageContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const supabase = useMemo(() => createClient(), [])
    const { activeWorkspace } = useWorkspace()
    const postCost = calculatePostCost(1)

    const [topic, setTopic] = useState(searchParams.get('topic') || '')
    const [currentStep, setCurrentStep] = useState<GenerationStep>('idle')
    const [error, setError] = useState<string>('')
    const [selectedTemplate, setSelectedTemplate] = useState<BlogTemplate | undefined>()
    const [showTemplateSelector, setShowTemplateSelector] = useState(false)

    // Generation data
    const [research, setResearch] = useState<Record<string, unknown> | null>(null)
    const [content, setContent] = useState<string>('')
    const [title, setTitle] = useState<string>('')
    const [imageUrl, setImageUrl] = useState<string>('')
    const [seo, setSeo] = useState<Record<string, unknown> | null>(null)

    const [user, setUser] = useState<User | null>(null)
    const [profile, setProfile] = useState<{ credits_remaining: number; tier?: string } | null>(null)

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) {
                router.push('/login')
                return
            }
            setUser(user)

            const { data: profileData } = await supabase
                .from('profiles')
                .select('tier, credits_remaining')
                .eq('id', user.id)
                .single()

            setProfile(profileData ? { credits_remaining: profileData.credits_remaining, tier: profileData.tier } : null)
        }
        getUser()
    }, [supabase, router])

    const handleGenerate = async () => {
        if (!topic.trim()) {
            setError('Please enter a topic')
            return
        }

        if (!user) {
            setError('Please log in to generate content')
            return
        }

        if ((profile?.credits_remaining ?? 0) < postCost) {
            setError(`Not enough credits. Generating a post requires ${postCost} credits. You have ${profile?.credits_remaining ?? 0}.`)
            return
        }

        setError('')
        setCurrentStep('research')

        try {
            // Step 1: Research
            console.log('🔍 Step 1: Research')
            const researchRes = await fetch('/api/ai/research', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ topic, config: {} }),
            })

            if (!researchRes.ok) {
                const errorData = await researchRes.json()
                throw new Error(extractErrorMessage(errorData, 'Research failed'))
            }

            const researchData = await researchRes.json()
            setResearch(researchData.research || researchData)

            // Step 2: Content Generation
            setCurrentStep('content')
            console.log('✍️ Step 2: Content Generation')

            const contentRes = await fetch('/api/ai/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    topic,
                    research: researchData.research || researchData,
                    templateId: selectedTemplate?.id
                }),
            })

            if (!contentRes.ok) {
                const errorData = await contentRes.json()
                throw new Error(extractErrorMessage(errorData, 'Content generation failed'))
            }

            const contentData = await contentRes.json()
            setContent(contentData.content)
            setTitle(contentData.title)

            // Step 3: Image Generation
            setCurrentStep('image')
            console.log('🖼️ Step 3: Image Generation')

            const imageRes = await fetch('/api/ai/image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: `Editorial photography for blog post: ${contentData.title}, minimal, high quality`,
                }),
            })

            let generatedImageUrl = ''
            if (imageRes.ok) {
                const imageData = await imageRes.json()
                generatedImageUrl = imageData.url || ''
            }
            setImageUrl(generatedImageUrl)

            // Step 4: SEO Optimization
            setCurrentStep('seo')
            console.log('🔍 Step 4: SEO Optimization')

            const seoRes = await fetch('/api/ai/draft', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    topic,
                    researchData: researchData.research || researchData,
                    config: { seoOnly: true }
                }),
            })

            let seoMeta = {}
            if (seoRes.ok) {
                const seoData = await seoRes.json()
                seoMeta = {
                    seoTitle: seoData.title || contentData.title,
                    metaDescription: seoData.metaDescription || '',
                    focusKeyword: topic,
                    slug: topic.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                }
            }
            setSeo(seoMeta)

            // Step 5: Save to Database
            setCurrentStep('saving')
            console.log('💾 Step 5: Saving to database')

            // Prepend featured image at the top of the content if available
            const researchObj = researchData.research || researchData
            let finalContent = contentData.content || ''

            if (generatedImageUrl) {
                const imageMarkdown = `![Featured image for ${contentData.title}](${generatedImageUrl})\n\n`
                finalContent = imageMarkdown + finalContent
            }
            if (researchObj.sources?.length) {
                const sourcesSection = '\n\n---\n\n## Sources\n\n' +
                    researchObj.sources
                        .map((s: { title: string; url: string; snippet?: string }, i: number) =>
                            `${i + 1}. [${s.title}](${s.url})${s.snippet ? ' — ' + s.snippet : ''}`
                        )
                        .join('\n')
                // Only append if content doesn't already have a Sources/References section
                if (!finalContent.match(/##\s*(Sources|References|Further Reading)/i)) {
                    finalContent += sourcesSection
                }
            }

            const { data: draft, error: saveError } = await supabase
                .from('drafts')
                .insert({
                    user_id: user.id,
                    workspace_id: activeWorkspace?.id || null,
                    title: contentData.title,
                    topic: topic,
                    content: finalContent,
                    featured_image: generatedImageUrl,
                    metadata: {
                        word_count: finalContent?.split(' ').length || 0,
                        seo: seoMeta,
                        research: researchData.research || researchData,
                        template_used: selectedTemplate?.id,
                    },
                    status: 'draft',
                })
                .select()
                .single()

            if (saveError || !draft) {
                throw new Error('Failed to save draft: ' + (saveError?.message || 'No data returned'))
            }

            // Credits are deducted atomically by each ai/* route via RPC
            // No manual credit deduction needed here

            console.log('✅ All steps complete!')
            setCurrentStep('complete')

            // Redirect to editor after 2 seconds
            setTimeout(() => {
                router.push(`/editor/${draft.id}`)
            }, 2000)

        } catch (err: unknown) {
            console.error('❌ Generation error:', err)
            setError(err instanceof Error ? err.message : 'Generation failed')
            setCurrentStep('error')
        }
    }

    const isGenerating = currentStep !== 'idle' && currentStep !== 'complete' && currentStep !== 'error'

    return (
        <div className="mx-auto max-w-5xl px-2 py-4 md:px-4" data-page="new-campaign">
            {/* Header */}
            <div className="page-shell mb-8 flex items-center gap-4 px-5 py-5 md:px-7" data-section="new-campaign-header">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => router.push('/dashboard')}
                    className="rounded-full"
                >
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                    <p className="mb-1 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-violet">Creation Flow</p>
                    <h1 className="text-3xl font-black">Generate New Blog Post</h1>
                    <p className="text-ink-muted">
                        AI-powered content creation with Claude Sonnet 4.6 and FLUX AI
                    </p>
                </div>
            </div>

            {/* Credits Display */}
            {profile && (
                <Card className="mb-6 border-border bg-surface shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-bold">Credits Remaining</p>
                            <p className="text-2xl font-black text-violet">{profile.credits_remaining}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-ink-muted mb-1">Word limit per post</p>
                            <p className="text-lg font-bold">{getMaxWordCount(profile.tier).toLocaleString()} words</p>
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => router.push('/dashboard/settings/billing')}
                        >
                            Buy More
                        </Button>
                    </div>
                </Card>
            )}

            {/* Topic Input */}
            {currentStep === 'idle' && (
                <Card className="border-border bg-surface p-8 shadow-lg">
                    <div className="space-y-6">
                        <div>
                            <label className="text-sm font-bold mb-2 block">
                                What&apos;s your blog post about?
                            </label>
                            <Input
                                placeholder="e.g., How to Use AI for Content Marketing in 2026"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && !showTemplateSelector && handleGenerate()}
                                className="h-14 rounded-2xl bg-surface-2 text-lg"
                                autoFocus
                            />
                            <p className="text-xs text-ink-muted mt-2">
                                Be specific for better results. AI will research and write a complete blog post.
                            </p>
                        </div>

                        {/* Template Selection Toggle */}
                        <div>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setShowTemplateSelector(!showTemplateSelector)}
                                className="w-full justify-between rounded-2xl bg-surface-2"
                            >
                                <span>
                                    {selectedTemplate
                                        ? `Template: ${selectedTemplate.name}`
                                        : 'Choose Template (Optional)'}
                                </span>
                                <Sparkles className="h-4 w-4" />
                            </Button>
                        </div>

                        {/* Template Selector */}
                        {showTemplateSelector && (
                            <div className="border-t border-border pt-6">
                                <TemplateSelector
                                    onSelect={(template) => {
                                        setSelectedTemplate(template)
                                    }}
                                    selectedTemplate={selectedTemplate}
                                />
                            </div>
                        )}

                        {error && (
                            <div className="flex items-center gap-2 p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive">
                                <AlertCircle className="h-5 w-5 shrink-0" />
                                <p className="text-sm font-medium">{error}</p>
                            </div>
                        )}

                        <Button
                            onClick={handleGenerate}
                            disabled={!topic.trim() || isGenerating}
                            className="h-14 w-full rounded-full bg-ink text-lg font-bold text-white hover:bg-ink/90"
                        >
                            <Sparkles className="h-5 w-5 mr-2" />
                            Generate Blog Post with AI
                        </Button>

                        <div className="text-center text-xs text-ink-muted">
                            This will use {postCost} credits • Takes about 60-90 seconds
                        </div>
                    </div>
                </Card>
            )}

            {/* Generation Progress */}
            {isGenerating && (
                <Card className="border-border bg-surface p-8 shadow-lg">
                    <div className="space-y-8">
                        <div className="text-center">
                            <h2 className="text-2xl font-black mb-2">
                                Generating Your Blog Post
                            </h2>
                            <p className="text-ink-muted">
                                AI is working its magic... This takes about 60-90 seconds
                            </p>
                        </div>

                        <div className="space-y-4">
                            {STEPS.map((stepInfo, index) => {
                                const isActive = currentStep === stepInfo.step
                                const isComplete = STEPS.findIndex(s => s.step === currentStep) > index
                                const Icon = stepInfo.icon

                                return (
                                    <motion.div
                                        key={stepInfo.step}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className={`flex items-start gap-4 rounded-2xl border-2 p-4 transition-all ${isActive
                                            ? 'border-violet bg-violet/5'
                                            : isComplete
                                                ? 'border-teal bg-teal/5'
                                                : 'border-border bg-surface-2/60'
                                            }`}
                                    >
                                        <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${isActive
                                            ? 'bg-violet text-white'
                                            : isComplete
                                                ? 'bg-teal text-white'
                                                : 'bg-ink-muted/20'
                                            }`}>
                                            {isActive && <Loader2 className="h-5 w-5 animate-spin" />}
                                            {isComplete && <CheckCircle2 className="h-5 w-5" />}
                                            {!isActive && !isComplete && <Icon className="h-5 w-5" />}
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <h3 className="font-bold">{stepInfo.title}</h3>
                                                {stepInfo.model && (
                                                    <span className="rounded-full bg-violet/10 px-2 py-1 text-xs font-bold text-violet">
                                                        {stepInfo.model}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-ink-muted">
                                                {stepInfo.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>
                </Card>
            )}

            {/* Complete State */}
            {currentStep === 'complete' && (
                <Card className="border-border bg-surface p-8 shadow-lg">
                    <div className="text-center space-y-6">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", duration: 0.5 }}
                            className="h-20 w-20 rounded-full bg-teal/10 flex items-center justify-center mx-auto"
                        >
                            <CheckCircle2 className="h-10 w-10 text-teal" />
                        </motion.div>

                        <div>
                            <h2 className="text-2xl font-black mb-2">
                                Blog Post Generated!
                            </h2>
                            <p className="text-ink-muted">
                                Redirecting to editor...
                            </p>
                        </div>

                        {title && (
                            <div className="rounded-2xl bg-surface-2 p-4">
                                <p className="text-sm text-ink-muted mb-1">Title</p>
                                <p className="font-bold">{title}</p>
                            </div>
                        )}
                    </div>
                </Card>
            )}

            {/* Error State */}
            {currentStep === 'error' && (
                <Card className="border-border bg-surface p-8 shadow-lg">
                    <div className="text-center space-y-6">
                        <div className="h-20 w-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
                            <AlertCircle className="h-10 w-10 text-destructive" />
                        </div>

                        <div>
                            <h2 className="text-2xl font-black mb-2">Generation Failed</h2>
                            <p className="text-ink-muted mb-4">{error}</p>
                            <Button onClick={() => setCurrentStep('idle')}>
                                Try Again
                            </Button>
                        </div>
                    </div>
                </Card>
            )}
        </div>
    )
}

export default function NewCampaignPage() {
    return (
        <Suspense fallback={
            <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-ink-muted" />
            </div>
        }>
            <NewCampaignPageContent />
        </Suspense>
    )
}
