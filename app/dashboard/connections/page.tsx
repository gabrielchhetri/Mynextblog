import { Suspense } from "react"
import ConnectionsClient from "./connections-client"
import { Loader2 } from "lucide-react"

export const dynamic = "force-dynamic"

export default function ConnectionsPage() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><Loader2 className="w-8 h-8 animate-spin" /></div>}>
            <ConnectionsClient />
        </Suspense>
    )
}
