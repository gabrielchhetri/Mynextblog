import { z } from 'zod'

export const LANGUAGE_ENUM = z.enum(['en', 'es', 'fr', 'de', 'pt-br', 'hi']).default('en')

export const researchSchema = z.object({
  topic: z.string().min(3, 'Topic must be at least 3 characters').max(200, 'Topic too long'),
  config: z.object({
    audience: z.string().max(100).optional(),
    length: z.string().max(50).optional(),
  }).optional(),
  language: LANGUAGE_ENUM,
})

export const generateSchema = z.object({
  research: z.object({
    title: z.string().max(300),
    summary: z.string().max(5000),
    outline: z.string().max(3000),
    keyPoints: z.array(z.string()).max(20),
    keywords: z.array(z.string()).max(20),
  }).passthrough(),
  context: z.string().max(2000).optional(),
  language: LANGUAGE_ENUM,
})

export const optimizeSchema = z.object({
  content: z.string().min(1).max(50000, 'Content too large'),
  keyword: z.string().max(100).optional(),
  instructions: z.string().max(500).optional(),
})

export const ideasSchema = z.object({
  niche: z.string().min(3, 'Niche too short').max(100, 'Niche too long'),
})

export const imageSchema = z.object({
  prompt: z.string().min(10, 'Prompt too short').max(500, 'Prompt too long'),
})

// ── New schemas for previously unvalidated routes (audit fixes C-3, M-4) ──────

export const draftSchema = z.object({
  topic: z.string().min(3, 'Topic must be at least 3 characters').max(200, 'Topic too long'),
  researchData: z.object({
    summary: z.string().max(5000),
    keyPoints: z.array(z.string()).max(20),
    sources: z.array(z.object({
      title: z.string().max(200).optional(),
      url: z.string().max(500).optional(),
      snippet: z.string().max(500).optional(),
    })).max(20).optional(),
  }).passthrough(),
  config: z.object({
    audience: z.string().max(100).optional(),
    tone: z.string().max(50).optional(),
    style: z.string().max(50).optional(),
    length: z.string().max(50).optional(),
  }).optional(),
})

export const publishSchema = z.object({
  title: z.string().min(1, 'Title is required').max(300, 'Title too long'),
  content: z.string().min(1, 'Content is required').max(500000, 'Content too large'),
  status: z.enum(['draft', 'published', 'scheduled']).default('published'),
  scheduledAt: z.string().optional().nullable(),
  metaDescription: z.string().max(500).optional(),
  settings: z.record(z.string(), z.unknown()).optional(),
})

export const contentGenerationSchema = z.object({
  topic: z.string().min(1, 'Topic is required').max(200, 'Topic too long'),
  research: z.object({
    outline: z.object({
      introduction: z.string().max(2000).optional(),
      sections: z.array(z.object({
        title: z.string().max(200),
        points: z.array(z.string().max(500)),
      })).max(20).optional(),
      conclusion: z.string().max(2000).optional(),
    }).optional(),
    keywords: z.array(z.string()).max(20).optional(),
    targetAudience: z.string().max(200).optional(),
    tone: z.string().max(50).optional(),
  }).passthrough().optional(),
  templateId: z.string().max(100).optional(),
})

export const seoGenerationSchema = z.object({
  title: z.string().min(1, 'Title is required').max(300, 'Title too long'),
  content: z.string().min(1, 'Content is required').max(500000, 'Content too large'),
})

