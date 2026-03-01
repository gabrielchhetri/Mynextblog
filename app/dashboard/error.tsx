'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

export default function DashboardError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    useEffect(() => {
        console.error('Dashboard error boundary caught:', error)
    }, [error])

    return (
        <div className="flex h-[60vh] items-center justify-center flex-col gap-4 text-center p-8">
            <h2 className="text-xl font-semibold">Dashboard error</h2>
            <p className="text-muted-foreground">Failed to load this section. Your data is safe.</p>
            <Button variant="outline" onClick={reset}>Reload section</Button>
        </div>
    )
}
