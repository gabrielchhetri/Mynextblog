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
  topic: z.string().min(3).max(200).optional(),
  research: z.object({
    title: z.string().max(300),
    summary: z.union([z.string(), z.record(z.string(), z.unknown())]),
    outline: z.union([z.string(), z.array(z.unknown()), z.record(z.string(), z.unknown())]).optional(),
    keyPoints: z.array(z.string()).max(20),
    keywords: z.array(z.string()).max(20).optional(),
  }).passthrough(),
  templateId: z.string().max(100).optional(),
  context: z.string().max(5000).optional(),
  language: LANGUAGE_ENUM,
})

export const optimizeSchema = z.object({
  content: z.string().min(1).max(50000, 'Content too large'),
  keyword: z.string().max(100).optional(),
  instructions: z.string().max(500).optional(),
  language: LANGUAGE_ENUM,
})

export const ideasSchema = z.object({
  niche: z.string().min(3, 'Niche too short').max(100, 'Niche too long'),
  language: LANGUAGE_ENUM,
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
    seoOnly: z.boolean().optional(),
  }).optional(),
  language: LANGUAGE_ENUM,
})

export const publishSchema = z.object({
  draftId: z.string().uuid().optional(),
  platform: z.enum(['wordpress', 'ghost', 'medium', 'linkedin', 'twitter/x', 'webflow']).optional(),
  title: z.string().min(1, 'Title is required').max(300, 'Title too long'),
  content: z.string().min(1, 'Content is required').max(500000, 'Content too large'),
  status: z.enum(['draft', 'published', 'scheduled']).default('published'),
  scheduledAt: z.string().optional().nullable(),
  metaDescription: z.string().max(500).optional(),
  settings: z.record(z.string(), z.union([
    z.string().max(1000),
    z.number(),
    z.boolean(),
    z.null(),
    z.array(z.string().max(200)),
  ])).optional(),
})




// ── Imagen 4 (developer tool — production asset generation) ─────────────────
export const imagenSchema = z.object({
  prompt: z.string().min(5, 'Prompt too short').max(2000, 'Prompt too long'),
  aspectRatio: z.enum(['1:1', '16:9', '9:16', '4:3', '3:4']).default('16:9'),
  numberOfImages: z.number().int().min(1).max(4).default(1),
  negativePrompt: z.string().max(1000).optional(),
  model: z.enum(['standard', 'fast']).default('standard'),
})

export const imageGenerationSchema = z.object({
  blogTitle: z.string().min(1, 'Blog title is required').max(300, 'Title too long'),
  blogExcerpt: z.string().min(1, 'Blog excerpt is required').max(2000, 'Excerpt too long'),
})

export const generateResearchSchema = z.object({
  topic: z.string().min(3, 'Topic must be at least 3 characters').max(200, 'Topic too long'),
})

export const publishTestSchema = z.object({
  platform: z.enum(['wordpress', 'webflow', 'linkedin', 'ghost', 'twitter/x', 'medium'], {
    error: 'Unsupported platform',
  }),
  credentials: z.record(z.string(), z.string().max(2000)).refine(
    obj => Object.keys(obj).length > 0,
    { message: 'At least one credential field is required' }
  ),
})

export const refreshAuditSchema = z.object({
  connectionId: z.string().uuid('Invalid connection ID'),
  maxPosts: z.number().int().min(1).max(50).default(5),
})

