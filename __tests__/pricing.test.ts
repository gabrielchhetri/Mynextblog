import { describe, it, expect } from 'vitest'
import {
    PRICING_TIERS,
    CREDIT_COSTS,
    calculatePostCost,
} from '@/lib/pricing'

describe('PRICING_TIERS', () => {
    it('defines exactly 4 tiers', () => {
        expect(Object.keys(PRICING_TIERS)).toHaveLength(4)
    })

    it('all tiers have required fields', () => {
        for (const tier of Object.values(PRICING_TIERS)) {
            expect(tier).toHaveProperty('name')
            expect(tier).toHaveProperty('credits')
            expect(typeof tier.credits).toBe('number')
            expect(tier.credits).toBeGreaterThanOrEqual(0)
        }
    })

    it('trial tier has 17 credits', () => {
        expect(PRICING_TIERS.trial.credits).toBe(17)
    })

    it('paid tiers have positive credits', () => {
        expect(PRICING_TIERS.starter.credits).toBeGreaterThan(0)
        expect(PRICING_TIERS.pro.credits).toBeGreaterThan(0)
        expect(PRICING_TIERS.agency.credits).toBeGreaterThan(0)
    })
})

describe('CREDIT_COSTS', () => {
    it('all costs are positive integers', () => {
        for (const [key, cost] of Object.entries(CREDIT_COSTS)) {
            expect(cost, `CREDIT_COSTS.${key}`).toBeGreaterThan(0)
            expect(Number.isInteger(cost), `CREDIT_COSTS.${key} is integer`).toBe(true)
        }
    })

    it('has all required cost entries', () => {
        expect(CREDIT_COSTS).toHaveProperty('research')
        expect(CREDIT_COSTS).toHaveProperty('writing')
        expect(CREDIT_COSTS).toHaveProperty('image')
        expect(CREDIT_COSTS).toHaveProperty('seo')
        expect(CREDIT_COSTS).toHaveProperty('optimize')
        expect(CREDIT_COSTS).toHaveProperty('ideas')
        expect(CREDIT_COSTS).toHaveProperty('section_regeneration')
    })
})

describe('calculatePostCost', () => {
    it('returns correct cost for 1 image', () => {
        const expected =
            CREDIT_COSTS.research +
            CREDIT_COSTS.writing +
            CREDIT_COSTS.image * 1 +
            CREDIT_COSTS.seo
        expect(calculatePostCost(1)).toBe(expected)
    })

    it('returns correct cost for 0 images', () => {
        const expected =
            CREDIT_COSTS.research +
            CREDIT_COSTS.writing +
            CREDIT_COSTS.seo
        expect(calculatePostCost(0)).toBe(expected)
    })

    it('returns correct cost for 3 images', () => {
        const expected =
            CREDIT_COSTS.research +
            CREDIT_COSTS.writing +
            CREDIT_COSTS.image * 3 +
            CREDIT_COSTS.seo
        expect(calculatePostCost(3)).toBe(expected)
    })

    it('defaults to 1 image when called without args', () => {
        expect(calculatePostCost()).toBe(calculatePostCost(1))
    })

    it('1 image = 14 credits (documented value)', () => {
        expect(calculatePostCost(1)).toBe(14)
    })
})
