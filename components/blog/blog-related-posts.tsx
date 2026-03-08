import { BlogPost } from '@/lib/blog-types'
import { BlogCard } from './blog-card'

export function BlogRelatedPosts({ posts }: { posts: BlogPost[] }) {
    return (
        <section className="py-16 border-t border-white/6">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-3xl font-black mb-8">Related Articles</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <BlogCard key={post.id} post={post} />
                    ))}
                </div>
            </div>
        </section>
    )
}
