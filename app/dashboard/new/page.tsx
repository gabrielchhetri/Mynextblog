"use client"

import { useState, useEffect, Suspense, type ElementType } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { type User } from "@supabase/supabase-js"
import { createClient } from "@/lib/supabase-client"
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

function NewCampaignPageContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const supabase = createClient()
    const { activeWorkspace } = useWorkspace()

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
    const [profile, setProfile] = useState<{ credits_remaining: number } | null>(null)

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

            setProfile(profileData)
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

        if ((profile?.credits_remaining ?? 1) <= 0) {
            setError('No credits remaining. Please purchase more credits.')
            return
        }

        setError('')
        setCurrentStep('research')

        try {
            // Step 1: Research
            console.log('🔍 Step 1: Research')
            const researchRes = await fetch('/api/generate/research', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ topic }),
            })

            if (!researchRes.ok) {
                const errorData = await researchRes.json()
                throw new Error(errorData.error || 'Research failed')
            }

            const researchData = await researchRes.json()
            setResearch(researchData.research)

            // Step 2: Content Generation
            setCurrentStep('content')
            console.log('✍️ Step 2: Content Generation')

            const contentRes = await fetch('/api/generate/content', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    topic,
                    research: researchData.research,
                    templateId: selectedTemplate?.id
                }),
            })

            if (!contentRes.ok) {
                const errorData = await contentRes.json()
                throw new Error(errorData.error || 'Content generation failed')
            }

            const contentData = await contentRes.json()
            setContent(contentData.content)
            setTitle(contentData.title)

            // Step 3: Image Generation (via API route)
            setCurrentStep('image')
            console.log('🖼️ Step 3: Image Generation')

            const imageRes = await fetch('/api/generate/image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    blogTitle: contentData.title,
                    blogExcerpt: contentData.content.substring(0, 300),
                }),
            })

            if (!imageRes.ok) {
                const errorData = await imageRes.json()
                throw new Error(errorData.error || 'Image generation failed')
            }

            const imageData = await imageRes.json()
            setImageUrl(imageData.imageUrl)

            // Step 4: SEO Optimization
            setCurrentStep('seo')
            console.log('🔍 Step 4: SEO Optimization')

            const seoRes = await fetch('/api/generate/seo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: contentData.title,
                    content: contentData.content
                }),
            })

            if (!seoRes.ok) {
                const errorData = await seoRes.json()
                throw new Error(errorData.error || 'SEO generation failed')
            }

            const seoData = await seoRes.json()
            setSeo(seoData.seo)

            // Step 5: Save to Database
            setCurrentStep('saving')
            console.log('💾 Step 5: Saving to database')

            const { data: draft, error: saveError } = await supabase
                .from('drafts')
                .insert({
                    user_id: user.id,
                    workspace_id: activeWorkspace?.id || null,
                    title: contentData.title,
                    topic: topic,
                    content: contentData.content,
                    featured_image: imageData.imageUrl,
                    metadata: {
                        word_count: contentData.wordCount,
                        seo_title: seoData.seo.seoTitle,
                        meta_description: seoData.seo.metaDescription,
                        focus_keyword: seoData.seo.focusKeyword,
                        slug: seoData.seo.slug,
                        research: researchData.research,
                        image_model: imageData.modelUsed,
                        needs_text_in_image: imageData.needsText,
                        template_used: contentData.templateUsed,
                    },
                    status: 'draft',
                })
                .select()
                .single()

            if (saveError) {
                throw new Error('Failed to save draft: ' + saveError.message)
            }

            // Deduct credit
            await supabase
                .from('profiles')
                .update({
                    credits_remaining: (profile?.credits_remaining ?? 1) - 1
                })
                .eq('id', user.id)

            console.log('✅ All steps complete!')
            setCurrentStep('complete')

            // Redirect to editor after 2 seconds
            setTimeout(() => {
                router.push(`/dashboard/editor/${draft.id}`)
            }, 2000)

        } catch (err: unknown) {
            console.error('❌ Generation error:', err)
            setError(err instanceof Error ? err.message : 'Generation failed')
            setCurrentStep('error')
        }
    }

    const isGenerating = currentStep !== 'idle' && currentStep !== 'complete' && currentStep !== 'error'

    return (
        <div className="max-w-4xl mx-auto py-8 px-6" data-page="new-campaign">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => router.push('/dashboard')}
                    className="rounded-xl"
                >
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                    <h1 className="text-3xl font-black">Generate New Blog Post</h1>
                    <p className="text-muted-foreground">
                        AI-powered content creation with Claude Sonnet 4.6 and FLUX AI
                    </p>
                </div>
            </div>

            {/* Credits Display */}
            {profile && (
                <Card className="p-4 mb-6 border-l-4 border-l-primary">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-bold">Credits Remaining</p>
                            <p className="text-2xl font-black text-primary">{profile.credits_remaining}</p>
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
                <Card className="p-8">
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
                                className="h-14 text-lg"
                                autoFocus
                            />
                            <p className="text-xs text-muted-foreground mt-2">
                                Be specific for better results. AI will research and write a complete blog post.
                            </p>
                        </div>

                        {/* Template Selection Toggle */}
                        <div>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setShowTemplateSelector(!showTemplateSelector)}
                                className="w-full justify-between"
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
                            <div className="border-t pt-6">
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
                            className="w-full h-14 text-lg font-bold"
                        >
                            <Sparkles className="h-5 w-5 mr-2" />
                            Generate Blog Post with AI
                        </Button>

                        <div className="text-center text-xs text-muted-foreground">
                            This will use 1 credit • Takes about 60-90 seconds
                        </div>
                    </div>
                </Card>
            )}

            {/* Generation Progress */}
            {isGenerating && (
                <Card className="p-8">
                    <div className="space-y-8">
                        <div className="text-center">
                            <h2 className="text-2xl font-black mb-2">
                                Generating Your Blog Post
                            </h2>
                            <p className="text-muted-foreground">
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
                                        className={`flex items-start gap-4 p-4 rounded-xl border-2 transition-all ${isActive
                                                ? 'border-primary bg-primary/5'
                                                : isComplete
                                                    ? 'border-teal bg-teal/5'
                                                    : 'border-border bg-muted'
                                            }`}
                                    >
                                        <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${isActive
                                                ? 'bg-primary text-white'
                                                : isComplete
                                                    ? 'bg-teal text-white'
                                                    : 'bg-muted-foreground/20'
                                            }`}>
                                            {isActive && <Loader2 className="h-5 w-5 animate-spin" />}
                                            {isComplete && <CheckCircle2 className="h-5 w-5" />}
                                            {!isActive && !isComplete && <Icon className="h-5 w-5" />}
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <h3 className="font-bold">{stepInfo.title}</h3>
                                                {stepInfo.model && (
                                                    <span className="text-xs font-bold text-primary px-2 py-1 bg-primary/10 rounded-full">
                                                        {stepInfo.model}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-muted-foreground">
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
                <Card className="p-8">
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
                            <p className="text-muted-foreground">
                                Redirecting to editor...
                            </p>
                        </div>

                        {title && (
                            <div className="p-4 bg-muted rounded-xl">
                                <p className="text-sm text-muted-foreground mb-1">Title</p>
                                <p className="font-bold">{title}</p>
                            </div>
                        )}
                    </div>
                </Card>
            )}

            {/* Error State */}
            {currentStep === 'error' && (
                <Card className="p-8">
                    <div className="text-center space-y-6">
                        <div className="h-20 w-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
                            <AlertCircle className="h-10 w-10 text-destructive" />
                        </div>

                        <div>
                            <h2 className="text-2xl font-black mb-2">Generation Failed</h2>
                            <p className="text-muted-foreground mb-4">{error}</p>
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
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        }>
            <NewCampaignPageContent />
        </Suspense>
    )
}
