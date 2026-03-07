# MyNextBlog AI Pricing & Cost Structure

## AI Models Configuration

### Content Generation
- **Research**: Claude Haiku 4.5 ($1/$5 per MTok)
- **Main Content**: Claude Sonnet 4.6 ($3/$15 per MTok)
- **SEO Optimization**: Claude Haiku 4.5 ($1/$5 per MTok)

### Image Generation
- **Starter Tier**: FLUX Schnell ($0.003/image)
- **Pro Tier**: FLUX Dev ($0.005/image)
- **Agency Tier**: FLUX Pro ($0.05/image)
- **Text in Images**: Ideogram v2 ($0.08/image) - auto-selected when needed
- **Fallback**: Stable Diffusion XL ($0.01/image)

### Developer Tools (Non-User-Facing)
- **Imagen 4 Standard**: ~$0.04/image — high-quality production assets (hero images, illustrations, backgrounds)
- **Imagen 4 Fast**: ~$0.02/image — quick iterations during asset creation
- Uses `GEMINI_API_KEY` (same Google API key as Gemini fallback)
- NOT included in user cost calculations — developer-only, no credit deduction
- Route: `POST /api/ai/imagen` (auth + rate limited)

## Cost Per Blog Post

### Standard Blog Post (No Text in Image)

**Starter Tier:**
- AI Content: $0.051
- Image (FLUX Schnell): $0.003
- **Total: $0.054**

**Pro Tier:**
- AI Content: $0.051
- Image (FLUX Dev): $0.005
- **Total: $0.056**

**Agency Tier:**
- AI Content: $0.051
- Image (FLUX Pro): $0.05
- **Total: $0.101**

### Blog Post with Text in Image (10% of posts)

All tiers use Ideogram v2:
- AI Content: $0.051
- Image (Ideogram v2): $0.08
- **Total: $0.131**

## Profit Margins

### Trial Plan ($1, 17 credits)
- One-time $1 payment — covers ~1 full post with image
- Designed as a low-risk trial, not a revenue tier

### Starter Plan ($49, 100 credits)
- ~7 full posts with images (14 credits each)
- 90% standard posts (6.3 posts): $0.34
- 10% text posts (0.7 posts): $0.09
- **Total Cost: ~$0.43**
- **Margin: 99.1%**

### Pro Plan ($99, 300 credits)
- ~21 full posts with images (14 credits each)
- 90% standard posts (18.9 posts): $1.06
- 10% text posts (2.1 posts): $0.28
- **Total Cost: ~$1.34**
- **Margin: 98.6%**

### Agency Plan ($199, 1,000 credits)
- ~71 full posts with images (14 credits each)
- 90% standard posts (63.9 posts): $6.45
- 10% text posts (7.1 posts): $0.93
- **Total Cost: ~$7.38**
- **Margin: 96.3%**

> **Note:** Margins are extremely healthy because LTD pricing is based on credits, not posts. Users may also use credits for research-only, SEO-only, or image-only actions, which cost fewer credits but similar API costs.

## Smart Image Selection

The system automatically detects when text is needed:

**Will use Ideogram v2 (text):**
- "Top 10 Tips for X"
- "5 Ways to Improve Y"
- Quote-focused posts
- Statistics with percentages

**Will use FLUX (no text):**
- General how-to articles
- Narrative content
- Educational posts
- Story-based content

## Rate Limits

- Claude Sonnet: 50 req/min, 30K tokens/min
- Claude Haiku: 50 req/min, 50K tokens/min
- Replicate: No hard limits (pay per use)
- Imagen 4: Shared quota under Google AI (same as Gemini)

**Capacity: ~750 blog posts per hour**
