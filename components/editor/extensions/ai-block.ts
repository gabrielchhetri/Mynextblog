import { Node, mergeAttributes } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'
import AIBlockComponent from './ai-block-view'

export const AIBlock = Node.create({
    name: 'aiBlock',
    group: 'block',
    content: 'inline*', // Can contain text

    addAttributes() {
        return {
            status: { default: 'done' }, // 'generating' | 'done' | 'error'
            prompt: { default: null },
            model: { default: 'claude-3' },
        }
    },

    parseHTML() {
        return [{ tag: 'ai-block' }]
    },

    renderHTML({ HTMLAttributes }) {
        return ['ai-block', mergeAttributes(HTMLAttributes), 0]
    },

    addNodeView() {
        return ReactNodeViewRenderer(AIBlockComponent)
    },
})
