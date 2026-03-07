'use client'

import { BlogPost } from '@/lib/blog-types'
import Image from 'next/image'
import DOMPurify from 'isomorphic-dompurify'
import { format } from 'date-fns'
import { Calendar, Clock } from 'lucide-react'

export function BlogPostContent({ post }: { post: BlogPost }) {
    // Calculate reading time (rough estimate: 200 words per minute)
    const wordCount = JSON.stringify(post.content).split(' ').length
    const readingTime = Math.ceil(wordCount / 200)

    return (
        <div>
            {/* Header */}
            <header className="mb-12">
                {post.category && (
                    <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-4">
                        {post.category}
                    </span>
                )}
                <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
                    {post.title}
                </h1>

                <div className="flex items-center gap-6 text-sm text-muted-foreground mb-8">
                    {post.published_at && (
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            {format(new Date(post.published_at), 'MMMM d, yyyy')}
                        </div>
                    )}
                    <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {readingTime} min read
                    </div>
                </div>

                {post.featured_image && (
                    <div className="relative w-full h-100 rounded-2xl overflow-hidden mb-8">
                        <Image
                            src={post.featured_image}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                        />
                    </div>
                )}
            </header>

            {/* Content */}
            <div
                className="prose prose-lg max-w-none
                    prose-headings:font-black prose-headings:tracking-tight
                    prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
                    prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
                    prose-p:leading-relaxed prose-p:mb-6
                    prose-a:text-primary prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
                    prose-strong:font-bold prose-strong:text-ink
                    prose-ul:my-6 prose-ol:my-6
                    prose-li:my-2
                    prose-img:rounded-2xl prose-img:my-8
                    prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-6 prose-blockquote:italic
                    prose-code:text-primary prose-code:bg-white/6 prose-code:px-2 prose-code:py-1 prose-code:rounded"
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(renderContent(post.content)) }}
            />

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
                <div className="mt-12 pt-8 border-t border-border">
                    <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-3 py-1 bg-white/6 rounded-full text-xs font-bold"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

// Helper to render Tiptap JSON to HTML
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function renderContent(content: any): string {
    // Simple renderer - you can use @tiptap/html or similar for production
    if (!content || !content.content) return ''

    // Safety check for array map
    if (!Array.isArray(content.content)) return ''

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return content.content.map((node: any) => {
        if (node.type === 'paragraph') {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return `<p>${node.content?.map((n: any) => n.text || '').join('') || ''}</p>`
        }
        if (node.type === 'heading') {
            const level = node.attrs?.level || 2
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return `<h${level}>${node.content?.map((n: any) => n.text || '').join('') || ''}</h${level}>`
        }
        // Basic list support
        if (node.type === 'bulletList') {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return `<ul>${node.content?.map((li: any) => `<li>${li.content?.map((p: any) => p.content?.map((n: any) => n.text || '').join('') || '').join('')}</li>`).join('') || ''}</ul>`
        }
        if (node.type === 'orderedList') {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return `<ol>${node.content?.map((li: any) => `<li>${li.content?.map((p: any) => p.content?.map((n: any) => n.text || '').join('') || '').join('')}</li>`).join('') || ''}</ol>`
        }
        return ''
    }).join('')
}

