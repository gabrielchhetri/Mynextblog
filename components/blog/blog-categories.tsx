'use client'

import Link from 'next/link'
import { BLOG_CATEGORIES } from '@/lib/blog-types'
import { cn } from '@/lib/utils'

export function BlogCategories({ activeCategory }: { activeCategory?: string }) {
    return (
        <div className="flex flex-wrap gap-3">
            <Link
                href="/blog"
                className={cn(
                    "px-4 py-2 rounded-xl text-sm font-bold transition-all",
                    !activeCategory
                        ? "bg-primary text-white"
                        : "bg-white/6 hover:bg-white/10"
                )}
            >
                All Posts
            </Link>
            {BLOG_CATEGORIES.map((category) => (
                <Link
                    key={category}
                    href={`/blog?category=${encodeURIComponent(category)}`}
                    className={cn(
                        "px-4 py-2 rounded-xl text-sm font-bold transition-all",
                        activeCategory === category
                            ? "bg-primary text-white"
                            : "bg-white/6 hover:bg-white/10"
                    )}
                >
                    {category}
                </Link>
            ))}
        </div>
    )
}
