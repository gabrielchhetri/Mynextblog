export type TemplateCategory = 'modern' | 'minimalist' | 'developer' | 'classic'

export interface BlogTemplate {
    id: string
    name: string
    category: TemplateCategory
    description: string
    features: string[]
    useCases: string[]
    color: string
    tags: string[]
}

export const BLOG_TEMPLATES: BlogTemplate[] = [
    // 🎨 MODERN / MINIMALIST
    {
        id: 'purist',
        name: 'Purist',
        category: 'minimalist',
        description: 'Clean, full-featured Gatsby-inspired theme focusing on typography and whitespace.',
        features: ['High readability', 'Content-first', 'Subtle transitions'],
        useCases: ['Personal blog', 'Thought leadership', 'Case studies'],
        color: 'from-zinc-100 to-zinc-300',
        tags: ['Clean', 'Gatsby', 'Minimalist']
    },
    {
        id: 'novela',
        name: 'Novela',
        category: 'modern',
        description: 'Premium editorial layout with beautiful imagery integration and dark mode support.',
        features: ['Rich typography', 'Editorial feel', 'Auto dark mode'],
        useCases: ['Storytelling', 'Lifestyle', 'Tech explainers'],
        color: 'from-slate-900 to-slate-700',
        tags: ['Editorial', 'Premium', 'Modern']
    },
    {
        id: 'clean-blog',
        name: 'Clean Blog',
        category: 'classic',
        description: 'The standard for modern blogs. Bold hero headers and clean, single-column reading.',
        features: ['Responsive headers', 'Single column', 'SEO optimized'],
        useCases: ['General blogging', 'Business updates', 'Product news'],
        color: 'from-gray-800 to-gray-600',
        tags: ['Bootstrap', 'Professional', 'Standard']
    },
    {
        id: 'devblog',
        name: 'DevBlog',
        category: 'developer',
        description: 'Optimized for technical content with code syntax highlighting and sidebars for documentation.',
        features: ['Code blocks', 'Tech-centric UI', 'Project sidebars'],
        useCases: ['Tutorials', 'Dev logs', 'Documentation'],
        color: 'from-teal-600 to-emerald-800',
        tags: ['Technical', 'Code', 'Developer']
    },
    {
        id: 'massively',
        name: 'Massively',
        category: 'modern',
        description: 'Highly visual, text-heavy layout with parallax scrolling and bold typography.',
        features: ['Image-heavy', 'Parallax effects', 'Immersive'],
        useCases: ['Travel', 'Visual stories', 'Photography'],
        color: 'from-indigo-900 to-purple-800',
        tags: ['Immersive', 'Visual', 'Narrative']
    },
    {
        id: 'future-imperfect',
        name: 'Future Imperfect',
        category: 'classic',
        description: 'Magazine-style layout with sidebars, related posts, and rich metadata display.',
        features: ['Rich metadata', 'Magazine sidebar', 'Clean headers'],
        useCases: ['Opinion pieces', 'Magazines', 'Reviews'],
        color: 'from-blue-50 to-blue-100',
        tags: ['Magazine', 'Review', 'Classic']
    },
    {
        id: 'lumen',
        name: 'Lumen',
        category: 'minimalist',
        description: 'Minimalist vertical navigation with focus on reading and simple branding.',
        features: ['Vertical nav', 'Author-centric', 'Ultra-minimalist'],
        useCases: ['Portfolios', 'Personal journals', 'Niche blogs'],
        color: 'from-stone-50 to-stone-200',
        tags: ['Minimalist', 'Unique', 'Focused']
    },
    {
        id: 'revista',
        name: 'Revista',
        category: 'modern',
        description: 'Dynamic magazine and news layout with multi-column support and grid displays.',
        features: ['Multi-column', 'News grid', 'Live categories'],
        useCases: ['News outlets', 'Industry portals', 'Roundups'],
        color: 'from-rose-600 to-orange-500',
        tags: ['News', 'Dynamic', 'Grid']
    },
    {
        id: 'blogy',
        name: 'Blogy',
        category: 'modern',
        description: 'Versatile lifestyle and magazine template with a contemporary, airy feel.',
        features: ['Responsive grid', 'Category filters', 'Modern cards'],
        useCases: ['Fashion', 'Food', 'Design blogs'],
        color: 'from-amber-400 to-pink-500',
        tags: ['Lifestyle', 'Contemporary', 'Vibrant']
    },
    {
        id: 'avision',
        name: 'Avision',
        category: 'developer',
        description: 'Strategic tech-focused layout with featured section carousels and tag management.',
        features: ['Featured carousel', 'Tag clouds', 'Tech news focused'],
        useCases: ['Gadget reviews', 'Tech news', 'SaaS blogs'],
        color: 'from-blue-600 to-cyan-500',
        tags: ['Tech', 'Strategic', 'News']
    }
]

