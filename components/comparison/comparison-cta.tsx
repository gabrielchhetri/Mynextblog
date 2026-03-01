import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function ComparisonCTA() {
    return (
        <section className="py-24 bg-gradient-to-br from-primary/5 to-primary/10">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-black mb-6">
                    Ready to Try MyNextBlog?
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                    Start your 7-day free trial. No credit card required.
                </p>
                <Link href="/dashboard">
                    <Button
                        size="lg"
                        className="h-14 px-8 text-lg font-bold"
                        style={{ background: '#E8321A' }}
                    >
                        Start Free Trial →
                    </Button>
                </Link>
            </div>
        </section>
    )
}
