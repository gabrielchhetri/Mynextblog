import { Competitor } from '@/lib/comparison-types'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function AlternativeCTA({ competitor }: { competitor: Competitor }) {
    return (
        <section className="py-24 bg-gradient-to-br from-primary/5 to-primary/10">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-black mb-6">
                    The Best {competitor.name} Alternative
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Join thousands of content creators who switched from {competitor.name} to MyNextBlog
                    for complete publishing automation.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/dashboard">
                        <Button
                            size="lg"
                            className="h-14 px-8 text-lg font-bold"
                            style={{ background: '#E8321A' }}
                        >
                            Start Free Trial →
                        </Button>
                    </Link>
                    <Link href={`/compare/mynextblog-vs-${competitor.slug}`}>
                        <Button
                            size="lg"
                            variant="outline"
                            className="h-14 px-8 text-lg font-bold"
                        >
                            See Detailed Comparison
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
