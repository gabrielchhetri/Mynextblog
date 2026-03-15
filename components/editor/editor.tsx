"use client"

import * as React from "react"
import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Image from "@tiptap/extension-image"
import Placeholder from "@tiptap/extension-placeholder"

import { Markdown } from "tiptap-markdown"
import { useDebouncedCallback } from "use-debounce"
import { createClient } from "@/lib/supabase-client"

import { EditorToolbar } from "./toolbar"
import { EditorShell } from "./editor-shell"
import { AIBlock } from "./extensions/ai-block"
import TaskList from "@tiptap/extension-task-list"
import TaskItem from "@tiptap/extension-task-item"
import { SlashCommand, slashCommandSuggestion } from "./extensions/slash-command"
import { PublishDialog } from "./publish-dialog"
import { EditorBubbleMenu } from "./bubble-menu"
import { EditorFloatingMenu } from "./floating-menu"
import BubbleMenuExtension from "@tiptap/extension-bubble-menu"
import FloatingMenuExtension from "@tiptap/extension-floating-menu"
import { SeoSidebar } from "./seo-sidebar" // Import Sidebar is handled in Layout now but we remove it from here if not needed directly
import { EditorLayout } from "./editor-layout"

interface EditorProps {
    draftId: string
    userId: string
}

export default function Editor({ draftId, userId }: EditorProps) {
    const supabase = createClient()
    const [title, setTitle] = React.useState("Untitled Post")
    const [status, setStatus] = React.useState<string>("draft")
    const [featuredImage, setFeaturedImage] = React.useState<string | null>(null)
    const [isSaving, setIsSaving] = React.useState(false)
    const [isPublishDialogOpen, setIsPublishDialogOpen] = React.useState(false)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [initialContent, setInitialContent] = React.useState<any>(null)
    const [isSeoSidebarOpen, setIsSeoSidebarOpen] = React.useState(true)
    const [isTemplateSidebarOpen, setIsTemplateSidebarOpen] = React.useState(false)
    const [deviceWidth, setDeviceWidth] = React.useState<'desktop' | 'tablet' | 'mobile'>('desktop')

    // Save Function
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const saveDraft = React.useCallback(async (editor: any) => {
        setIsSaving(true)
        try {
            let currentTitle = "Untitled Post"
            const content = editor.getJSON()

            // Extract title from first H1
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            editor.state.doc.descendants((node: any) => {
                if (node.type.name === 'heading' && node.attrs.level === 1) {
                    currentTitle = node.textContent
                    return false // Stop iteration
                }
                return true
            })

            setTitle(currentTitle)

            const { error } = await supabase
                .from("drafts")
                .update({
                    title: currentTitle,
                    content,
                    updated_at: new Date().toISOString()
                })
                .eq("id", draftId)

            if (error) {
                console.error("Error saving draft:", error)
            }
        } catch (err) {
            console.error("Save error:", err)
        } finally {
            setIsSaving(false)
        }
    }, [draftId, supabase])

    // Debounced Save
    const debouncedSave = useDebouncedCallback((editor) => {
        saveDraft(editor)
    }, 3000)

    // Load Content Effect
    React.useEffect(() => {
        const fetchDraft = async () => {
            const { data, error } = await supabase
                .from("drafts")
                .select("content, title, status, featured_image")
                .eq("id", draftId)
                .single()

            if (data && !error) {
                if (data.title) setTitle(data.title)
                if (data.status) setStatus(data.status)
                if (data.featured_image) setFeaturedImage(data.featured_image)
                if (data.content && Object.keys(data.content).length > 0) {
                    setInitialContent(data.content)
                }
            }
        }
        fetchDraft()
    }, [draftId, supabase])


    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit,
            Image,
            AIBlock,
            TaskList,
            TaskItem.configure({
                nested: true,
            }),
            SlashCommand.configure({
                suggestion: slashCommandSuggestion,
            }),
            Markdown,
            BubbleMenuExtension,
            FloatingMenuExtension,
            Placeholder.configure({
                placeholder: "Start writing your blog post...",
            }),
        ],
        content: initialContent, // This works because useEditor will re-initialize if this changes? No, it doesn't.
        // We need to handle content updates separately or conditionally render.
        editorProps: {
            attributes: {
                class: "prose prose-lg dark:prose-invert mx-auto focus:outline-none max-w-none min-h-125 px-8 py-4",
            },
        },
        onUpdate: ({ editor }) => {
            debouncedSave(editor)
        },
    })

    // Update editor content when initialContent is loaded
    React.useEffect(() => {
        if (editor && initialContent && !editor.isDestroyed) {
            // Avoid resetting if the user has already started typing (race condition)
            // But for initial load, editor.isEmpty should be true or we check a loaded flag
            if (editor.isEmpty) {
                editor.commands.setContent(initialContent)
            }
        }
    }, [editor, initialContent])

    if (!editor) {
        return null
    }

    // Helper to get title/content for publish
    const getArticleValues = () => {
        let title = "Untitled Post"
        // Use storage to get markdown, safeguard if extension fails or returns undefined
        const content = editor.storage.markdown?.getMarkdown() || editor.getHTML()

        editor.state.doc.descendants((node) => {
            if (node.type.name === 'heading' && node.attrs.level === 1) {
                title = node.textContent
                return false
            }
            return true
        })

        return { title, content, featuredImage }
    }



    const handleInsertTemplate = (templateId: string) => {
        if (!editor) return

        let content = ""
        switch (templateId) {
            case "devblog":
                content = "<h1>Technical Guide</h1><p>Introduction to the technical concept...</p><h2>Architecture</h2><p>Description of the system...</p><h2>Implementation</h2><pre><code>// Your code here</code></pre><h2>Conclusion</h2>"
                break
            case "novela":
                content = "<h1>Story Title</h1><p class='lead'>A compelling opening for your story...</p><h2>The Beginning</h2><p>Setting the scene...</p><h2>The Turning Point</h2><p>Deepening the narrative...</p>"
                break
            case "purist":
                content = "<h1>Minimalist Thought</h1><p>A clean start for your ideas. Focus on the core message here.</p>"
                break
            default:
                content = `<h1>${templateId.charAt(0).toUpperCase() + templateId.slice(1)} Article</h1><p>Start writing your content using the ${templateId} style...</p>`
        }

        // Append or replace? Let's append for now or insert at cursor
        editor.commands.insertContent(content)
        setIsTemplateSidebarOpen(false)
    }

    return (
        <EditorShell>
            <EditorToolbar
                title={title}
                status={status}
                isSaving={isSaving}
                onPublish={() => setIsPublishDialogOpen(true)}
                onToggleSeo={() => setIsSeoSidebarOpen(!isSeoSidebarOpen)}
                onToggleTemplates={() => setIsTemplateSidebarOpen(!isTemplateSidebarOpen)}
                onSetDeviceWidth={setDeviceWidth}
                deviceWidth={deviceWidth}
            />

            <EditorLayout
                editor={editor}
                isTemplateSidebarOpen={isTemplateSidebarOpen}
                isSeoSidebarOpen={isSeoSidebarOpen}
                onInsertTemplate={handleInsertTemplate}
                deviceWidth={deviceWidth}
            >
                {/* Featured Image Banner */}
                {featuredImage && (
                    <div className="mb-6 rounded-xl overflow-hidden border border-white/6">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={featuredImage}
                            alt={title}
                            className="w-full h-auto max-h-80 object-cover"
                        />
                    </div>
                )}
                <EditorBubbleMenu editor={editor} />
                <EditorFloatingMenu editor={editor} />
                <EditorContent editor={editor} />
            </EditorLayout>

            <PublishDialog
                isOpen={isPublishDialogOpen}
                onOpenChange={setIsPublishDialogOpen}
                articleValues={getArticleValues()}
            />
        </EditorShell>
    )
}
