"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useSearchParams } from "next/navigation"
import { AlertCircle } from "lucide-react"
import { Suspense } from "react"

function AuthErrorContent() {
    const searchParams = useSearchParams()
    const error = searchParams.get("error")
    const errorDescription = searchParams.get("error_description")
    const errorCode = searchParams.get("error_code")

    return (
        <div className="flex h-screen w-full flex-col items-center justify-center gap-6 bg-background text-foreground p-4">
            <div className="h-20 w-20 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                <AlertCircle className="h-10 w-10" />
            </div>

            <div className="text-center space-y-2 max-w-md">
                <h1 className="text-3xl font-bold">Authentication Error</h1>
                <p className="text-muted-foreground">
                    {errorDescription || "There was an error signing you in. The link may be invalid or expired."}
                </p>
                {(errorCode || error) && (
                    <div className="mt-4 p-3 bg-muted rounded-lg text-xs font-mono text-left overflow-auto max-w-full">
                        {errorCode && <div>Code: {errorCode}</div>}
                        {error && <div>Type: {error}</div>}
                    </div>
                )}
            </div>

            <div className="flex gap-4">
                <Link href="/login">
                    <Button>Try Login Again</Button>
                </Link>
                <Link href="/">
                    <Button variant="outline">Go Home</Button>
                </Link>
            </div>
        </div>
    )
}

export default function AuthErrorPage() {
    return (
        <Suspense fallback={<div className="flex h-screen w-full items-center justify-center">Loading...</div>}>
            <AuthErrorContent />
        </Suspense>
    )
}
