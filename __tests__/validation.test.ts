import { describe, it, expect } from 'vitest'
import {
    draftSchema,
    publishSchema,
    imageGenerationSchema,
    generateResearchSchema,
    publishTestSchema,
    refreshAuditSchema,
} from '@/lib/validation'

describe('draftSchema', () => {
    it('accepts valid input', () => {
        const result = draftSchema.safeParse({
            topic: 'AI Content Marketing',
            researchData: { summary: 'A summary of research', keyPoints: ['point 1'] },
            config: { length: 'standard' },
        })
        expect(result.success).toBe(true)
    })

    it('rejects empty topic', () => {
        const result = draftSchema.safeParse({
            topic: '',
            researchData: { summary: 'test', keyPoints: [] },
            config: {},
        })
        expect(result.success).toBe(false)
    })
})

describe('publishSchema', () => {
    it('accepts valid publish data', () => {
        const result = publishSchema.safeParse({
            title: 'My Blog Post',
            content: '<p>Hello world</p>',
        })
        expect(result.success).toBe(true)
    })

    it('rejects settings with non-string values', () => {
        const result = publishSchema.safeParse({
            title: 'My Post',
            content: '<p>Content</p>',
            settings: { key: { nested: true } }, // should fail, only strings allowed
        })
        expect(result.success).toBe(false)
    })

    it('accepts settings with string values', () => {
        const result = publishSchema.safeParse({
            title: 'My Post',
            content: '<p>Content</p>',
            settings: { key: 'value' },
        })
        expect(result.success).toBe(true)
    })
})

describe('imageGenerationSchema', () => {
    it('accepts valid input', () => {
        const result = imageGenerationSchema.safeParse({
            blogTitle: 'AI in 2026',
            blogExcerpt: 'A comprehensive look at AI trends.',
        })
        expect(result.success).toBe(true)
    })

    it('rejects title over 300 chars', () => {
        const result = imageGenerationSchema.safeParse({
            blogTitle: 'X'.repeat(301),
            blogExcerpt: 'Short excerpt',
        })
        expect(result.success).toBe(false)
    })

    it('rejects excerpt over 2000 chars', () => {
        const result = imageGenerationSchema.safeParse({
            blogTitle: 'Valid title',
            blogExcerpt: 'X'.repeat(2001),
        })
        expect(result.success).toBe(false)
    })
})

describe('generateResearchSchema', () => {
    it('accepts valid topic', () => {
        const result = generateResearchSchema.safeParse({
            topic: 'Blockchain for Beginners',
        })
        expect(result.success).toBe(true)
    })

    it('rejects topic under 3 chars', () => {
        const result = generateResearchSchema.safeParse({ topic: 'AI' })
        expect(result.success).toBe(false)
    })

    it('rejects topic over 200 chars', () => {
        const result = generateResearchSchema.safeParse({
            topic: 'X'.repeat(201),
        })
        expect(result.success).toBe(false)
    })
})

describe('publishTestSchema', () => {
    it('accepts valid wordpress input', () => {
        const result = publishTestSchema.safeParse({
            platform: 'wordpress',
            credentials: { url: 'https://example.com', username: 'admin', password: 'pass123' },
        })
        expect(result.success).toBe(true)
    })

    it('rejects unsupported platform', () => {
        const result = publishTestSchema.safeParse({
            platform: 'tumblr',
            credentials: { token: 'abc' },
        })
        expect(result.success).toBe(false)
    })

    it('rejects empty credentials', () => {
        const result = publishTestSchema.safeParse({
            platform: 'wordpress',
            credentials: {},
        })
        expect(result.success).toBe(false)
    })
})

describe('refreshAuditSchema', () => {
    it('accepts valid UUID and maxPosts', () => {
        const result = refreshAuditSchema.safeParse({
            connectionId: '550e8400-e29b-41d4-a716-446655440000',
            maxPosts: 10,
        })
        expect(result.success).toBe(true)
    })

    it('rejects non-UUID connectionId', () => {
        const result = refreshAuditSchema.safeParse({
            connectionId: 'not-a-uuid',
            maxPosts: 5,
        })
        expect(result.success).toBe(false)
    })

    it('rejects maxPosts above 50', () => {
        const result = refreshAuditSchema.safeParse({
            connectionId: '550e8400-e29b-41d4-a716-446655440000',
            maxPosts: 100,
        })
        expect(result.success).toBe(false)
    })

    it('defaults maxPosts to 5', () => {
        const result = refreshAuditSchema.safeParse({
            connectionId: '550e8400-e29b-41d4-a716-446655440000',
        })
        expect(result.success).toBe(true)
        if (result.success) {
            expect(result.data.maxPosts).toBe(5)
        }
    })
})
