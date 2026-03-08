import { NodeViewWrapper, NodeViewContent, NodeViewProps } from '@tiptap/react'
import { Sparkles } from 'lucide-react'

// Simple view for now, effectively a wrapper
export default function AIBlockComponent({ node }: NodeViewProps) {
    const isGenerating = node.attrs.status === 'generating'
    const prompt = node.attrs.prompt || 'AI generated content'

    return (
        <NodeViewWrapper className="group relative my-4 rounded-lg border border-violet/20 bg-violet/5 p-4 transition-all hover:bg-violet/10">
            <div className="flex items-center gap-2 mb-2 text-xs font-medium text-violet uppercase tracking-wider select-none">
                <Sparkles className="h-3 w-3" />
                {isGenerating ? 'Generating...' : 'AI Content'}
            </div>

            {/* Content Area */}
            <NodeViewContent className="min-h-[1.5em] text-ink/90 outline-none" />

            {/* Prompt debug (hidden in production usually) */}
            {!isGenerating && (
                <div className="mt-2 text-xs text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity select-none">
                    Generated from: &quot;{prompt}&quot;
                </div>
            )}
        </NodeViewWrapper>
    )
}
