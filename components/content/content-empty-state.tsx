"use client"

import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { FileText, Plus, Upload, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ContentEmptyStateProps {
    type?: 'empty' | 'no-results'
    onCreateNew?: () => void
}

export function ContentEmptyState({ type = 'empty', onCreateNew }: ContentEmptyStateProps) {
    const router = useRouter()

    const handleCreate = () => {
        if (onCreateNew) {
            onCreateNew()
        } else {
            router.push('/dashboard/new')
        }
    }

    if (type === 'no-results') {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-16 px-4 text-center"
            >
                <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center mb-4">
                    <FileText className="w-8 h-8 text-ink-muted" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No matching content</h3>
                <p className="text-ink-muted max-w-sm mb-6">
                    Try adjusting your filters or search query to find what you&apos;re looking for.
                </p>
                <Button variant="outline" onClick={() => window.location.reload()}>
                    Clear all filters
                </Button>
            </motion.div>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 px-4 text-center bg-linear-to-b from-surface/20 to-transparent rounded-2xl border border-dashed"
        >
            {/* Illustration */}
            <div className="relative mb-8">
                <div className="w-24 h-24 rounded-2xl bg-linear-to-br from-violet/20 to-violet/5 flex items-center justify-center">
                    <Sparkles className="w-12 h-12 text-violet" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-violet/10 flex items-center justify-center">
                    <Plus className="w-4 h-4 text-violet" />
                </div>
            </div>

            {/* Content */}
            <h2 className="text-2xl font-bold mb-3">Start creating content</h2>
            <p className="text-ink-muted max-w-md mb-8 text-balance">
                Your content library is empty. Generate your first AI-powered blog post
                and watch your library grow.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
                <Button
                    onClick={handleCreate}
                    className="bg-linear-to-r from-violet to-teal hover:opacity-90 shadow-lg shadow-violet/25"
                >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Create your first post
                </Button>
                <Button variant="outline">
                    <Upload className="w-4 h-4 mr-2" />
                    Import existing content
                </Button>
            </div>

            {/* Hint */}
            <p className="text-xs text-ink-muted mt-8">
                💡 Tip: Our AI can generate complete blog posts from just a topic or keyword
            </p>
        </motion.div>
    )
}
