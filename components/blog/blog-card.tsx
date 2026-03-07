import Image from 'next/image'
import Link from 'next/link'
import { BlogPost } from '@/lib/blog-types'
import { Calendar, User } from 'lucide-react'
import { format } from 'date-fns'

export function BlogCard({ post }: { post: BlogPost }) {
    return (
        <Link href={`/blog/${post.slug}`}>
            <article className="group h-full flex flex-col rounded-2xl border border-white/6 bg-white/3 backdrop-blur-xl overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-300">
                {post.featured_image && (
                    <div className="relative h-48 w-full overflow-hidden">
                        <Image
                            src={post.featured_image}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                    </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                    {post.category && (
                        <span className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                            {post.category}
                        </span>
                    )}
                    <h3 className="text-xl font-black mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                    </h3>
                    {post.excerpt && (
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                            {post.excerpt}
                        </p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        {post.published_at && (
                            <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {format(new Date(post.published_at), 'MMM d, yyyy')}
                            </div>
                        )}
                        {post.author && (
                            <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {post.author.name}
                            </div>
                        )}
                    </div>
                </div>
            </article>
        </Link>
    )
}
