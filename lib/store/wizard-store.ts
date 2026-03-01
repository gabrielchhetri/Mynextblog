import { create } from 'zustand'

export type BlogLength = 'quick' | 'standard' | 'comprehensive'
export type WritingStyle = 'professional' | 'conversational' | 'technical' | 'casual' | 'academic'
export type Language = 'en' | 'es' | 'fr' | 'de' | 'pt-br' | 'hi'

export interface Source {
    name: string
    url: string
    title?: string
    snippet?: string
}

interface WizardState {
    currentStep: number
    topic: string
    researchFindings: string | null

    config: {
        length: BlogLength
        style: WritingStyle
        audience: string
        keywords: string[]
        primaryKeyword: string
        secondaryKeywords: string[]
        referenceUrl: string
        toneSlider: number // 0 = Formal, 100 = Casual
        enableInternalLinks: boolean
        tone: string
        includeElements: {
            statistics: boolean
            examples: boolean
            caseStudies: boolean
            actionableTips: boolean
        }
        excludeDomains: string[]
        preferDomains: string[]
        brandVoice: string
        selectedTemplateId: string
        templateCustomization: {
            accentColor: string
            fontPairing: 'sans' | 'serif' | 'mono'
        }
        language: Language
        qaRequired: boolean
        modelProfile: 'standard' | 'premium'
    }

    generatedContent: {
        title: string
        content: string
        metaDescription: string
        tags: string[]
        sources: Source[]
        featuredImage?: string
    } | null

    metrics: {
        aiScore: number
        seoScore: number
        readability: string
        wordCount: number
    } | null

    // Actions
    setResearchData: (topic: string, summary: string, sources: Source[]) => void
    setGeneratedContent: (content: WizardState['generatedContent']) => void
    setMetrics: (metrics: WizardState['metrics']) => void
    setStep: (step: number) => void
    setTopic: (topic: string) => void
    updateConfig: (updates: Partial<WizardState['config']>) => void
    nextStep: () => void
    prevStep: () => void
    reset: () => void
}

const initialConfig: WizardState['config'] = {
    length: 'standard',
    style: 'professional',
    audience: '',
    keywords: [],
    primaryKeyword: '',
    secondaryKeywords: [],
    referenceUrl: '',
    toneSlider: 50,
    enableInternalLinks: true,
    tone: 'neutral',
    includeElements: {
        statistics: true,
        examples: true,
        caseStudies: false,
        actionableTips: true
    },
    excludeDomains: [],
    preferDomains: [],
    brandVoice: 'default',
    selectedTemplateId: 'aurora',
    templateCustomization: {
        accentColor: '#3b82f6', // Default blue
        fontPairing: 'sans'
    },
    language: 'en',
    qaRequired: false,
    modelProfile: 'standard'
}

export const useWizardStore = create<WizardState>((set) => ({
    currentStep: 1,
    topic: '',

    config: {
        length: 'standard',
        style: 'professional',
        audience: '',
        keywords: [],
        primaryKeyword: '',
        secondaryKeywords: [],
        referenceUrl: '',
        toneSlider: 50,
        enableInternalLinks: true,
        tone: 'neutral',
        includeElements: {
            statistics: true,
            examples: true,
            caseStudies: false,
            actionableTips: true
        },
        excludeDomains: [],
        preferDomains: [],
        brandVoice: 'default',
        selectedTemplateId: 'aurora',
        templateCustomization: {
            accentColor: '#3b82f6', // Default blue
            fontPairing: 'sans'
        },
        language: 'en',
        qaRequired: false,
        modelProfile: 'standard'
    },

    researchFindings: null,
    generatedContent: null,
    metrics: null,

    setResearchData: (topic: string, summary: string, sources: Source[]) => set({
        topic,
        researchFindings: summary,
        generatedContent: null,
        metrics: null,
        currentStep: 1, // Start at step 1 with the topic pre-filled
        config: {
            ...useWizardStore.getState().config,
            audience: 'Readers interested in ' + topic
        }
    }),
    setGeneratedContent: (generatedContent) => set({ generatedContent }),
    setMetrics: (metrics) => set({ metrics }),

    setStep: (step) => set({ currentStep: step }),
    setTopic: (topic) => set({ topic }),
    updateConfig: (updates) => set((state) => ({
        config: { ...state.config, ...updates }
    })),
    nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 5) })),
    prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),
    reset: () => set({
        currentStep: 1,
        topic: '',
        config: initialConfig,
        researchFindings: null,
        generatedContent: null,
        metrics: null
    })
}))
