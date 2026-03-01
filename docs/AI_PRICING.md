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

### Starter Plan ($59, 100 posts)
- 90 standard posts: $4.86
- 10 text posts: $1.31
- **Total Cost: $6.17**
- **Margin: 89.5%** ✅

### Pro Plan ($99, 300 posts)
- 270 standard posts: $15.12
- 30 text posts: $3.93
- **Total Cost: $19.05**
- **Margin: 80.8%** ✅

### Agency Plan ($149, 1000 posts)
- 900 standard posts: $90.90
- 100 text posts: $13.10
- **Total Cost: $104**
- **Margin: 30.2%**

**Note:** Consider pricing Agency at $199 for 55.7% margin.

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

**Capacity: ~750 blog posts per hour**
