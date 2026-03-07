import { BlogAuthor } from '@/lib/blog-types'
import Image from 'next/image'
import { Linkedin, Twitter, Globe } from 'lucide-react'

export function BlogAuthorCard({ author }: { author: BlogAuthor }) {
    return (
        <div className="mt-16 p-8 bg-white/3 backdrop-blur-xl rounded-2xl border border-white/6">
            <div className="flex gap-6 items-start">
                {author.avatar_url && (
                    <div className="relative h-20 w-20 rounded-full overflow-hidden shrink-0">
                        <Image
                            src={author.avatar_url}
                            alt={author.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                )}

                <div className="flex-1">
                    <h3 className="text-xl font-black mb-2">About {author.name}</h3>
                    {author.bio && (
                        <p className="text-muted-foreground mb-4">{author.bio}</p>
                    )}

                    {author.expertise && author.expertise.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                            {author.expertise.map((skill) => (
                                <span
                                    key={skill}
                                    className="text-xs font-bold bg-primary/10 text-primary px-3 py-1 rounded-full"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="flex gap-4">
                        {author.linkedin_url && (
                            <a
                                href={author.linkedin_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors"
                            >
                                <Linkedin className="h-5 w-5" />
                            </a>
                        )}
                        {author.twitter_url && (
                            <a
                                href={author.twitter_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors"
                            >
                                <Twitter className="h-5 w-5" />
                            </a>
                        )}
                        {author.website_url && (
                            <a
                                href={author.website_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors"
                            >
                                <Globe className="h-5 w-5" />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
