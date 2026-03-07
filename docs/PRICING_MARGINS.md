# MyNextBlog Pricing & Profit Margins

## Pricing Tiers (Lifetime Deals)

All prices from `lib/pricing.ts` (single source of truth).

### Trial Plan - $1
- Credits: 17 (one-time, not recurring)
- ~1 full post with image (14 credits per post)
- 7-day Pro trial with full access
- $1 refund if not satisfied

### Starter Plan - $49
- Credits: 100/month
- ~7 full posts with images per month
- Cost per post: $0.054 (90% standard) + $0.131 (10% with text)
- Total monthly cost if all credits used: ~$0.43
- **Margin: 99.1%**

### Pro Plan - $99
- Credits: 300/month
- ~21 full posts with images per month
- Cost per post: $0.056 (90% standard) + $0.131 (10% with text)
- Total monthly cost if all credits used: ~$1.34
- **Margin: 98.6%**

### Agency Plan - $199
- Credits: 1,000/month
- ~71 full posts with images per month
- Cost per post: $0.101 (90% standard) + $0.131 (10% with text)
- Total monthly cost if all credits used: ~$7.38
- **Margin: 96.3%**

> **Why margins are so high:** LTD pricing uses credits, not posts. 1 full post = 14 credits (research + writing + 1 image + SEO). Users often use credits for individual actions (research-only, SEO-only), so actual API costs per credit are even lower.

## Revenue Projections

**If you get 100 users:**
- 50 Starter ($49): $2,450 revenue, ~$22 cost = **~$2,428 profit**
- 30 Pro ($99): $2,970 revenue, ~$40 cost = **~$2,930 profit**
- 20 Agency ($199): $3,980 revenue, ~$148 cost = **~$3,832 profit**

**Total: $9,400 revenue, ~$210 cost = ~$9,190 profit (97.8% margin)**

## Credit Top-Up Packs (Additional Revenue)

| Pack | Price | Credits | $/Credit |
|------|-------|---------|----------|
| Small | $9 | 30 | $0.30 |
| Medium | $19 | 80 | $0.24 |
| Large | $39 | 200 | $0.20 |
| XL | $79 | 500 | $0.16 |

Top-up credits never expire and are not affected by monthly resets.

## Competitive Analysis

| Provider | Plan | Monthly Cost | Annual Cost | MyNextBlog LTD |
|----------|------|--------------|-------------|----------------|
| Jasper | Pro | $49 | $588 | $49 (one-time) |
| Copy.ai | Pro | $49 | $588 | $49 (one-time) |
| Writesonic | Business | $19 | $228 | $49 (one-time) |

**ROI for customers:**
- Starter saves $539 in year 1 vs Jasper
- Pro saves $489 in year 1 vs Jasper
- Agency saves $389 in year 1 vs Jasper

## Pricing Strategy Notes

- LTD model means one-time revenue per user, but credit top-ups provide recurring revenue
- Trial at $1 removes purchase friction while filtering out non-serious users
- Agency at $199 maintains extremely healthy margins while offering 10x the credits of Starter
- Credit system allows flexible usage (not locked to "posts") which increases perceived value
- All tiers include all 6 languages — no premium pricing for non-English content

## Operational / Developer Costs

Imagen 4 (Google) is used internally by the development team to generate production static assets — hero images, section backgrounds, illustrations, and marketing visuals. These assets are saved to `public/images/` and served as static files.

- **Imagen 4 Standard**: ~$0.04 per generated asset
- **Imagen 4 Fast**: ~$0.02 per generated asset (quick iterations)
- NOT part of the user-facing credit system — developer-only tool
- Uses the same `GEMINI_API_KEY` (no additional API costs beyond Google AI quota)
- Dev UI: `/dashboard/dev/imagen` — auth protected, rate limited
